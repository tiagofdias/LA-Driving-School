import {
  ACESFilmicToneMapping, Color, DirectionalLight, MathUtils, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator,
  PointLight, Scene, Vector3, WebGLRenderer, type MeshPhysicalMaterial, type WebGLRenderTarget,
} from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { FLEET, PAINTS, type PaintId, type VehicleId } from '../fleet'
import { Car } from './car'
import { createLight, sampleLight } from './palette'
import { BAY, demoPose, NEIGHBOURS, ParkingGame, type ParkingState, type Pose } from './parking'
import { GuideLine, Road } from './road'
import { LAMP_GAP, shared } from './shared'
import { createSky } from './sky'
import { PARK_AT, REVIEW_AT, Timeline, type Shot } from './timeline'
import { createBillboard, createGantry, World, type Review } from './world'

export interface Telemetry { mph: number; fast: boolean; section: number }
export interface GarageState { vehicle: VehicleId; loading: boolean; paint: PaintId; doors: boolean; inside: boolean }
export interface EngineEvents {
  ready(): void
  telemetry(t: Telemetry): void
  garage(s: GarageState): void
  parking(s: ParkingState & { playing: boolean }): void
}
export interface EngineOptions {
  canvas: HTMLCanvasElement
  base: string
  reducedMotion: boolean
  reviews: Review[]
  events: EngineEvents
}

const GUIDE = { go: new Color('#3df5b0'), slow: new Color('#ffc72c'), stop: new Color('#ff3b30') }
const damp = MathUtils.damp

export class Engine {
  private readonly renderer: WebGLRenderer
  private readonly scene = new Scene()
  private readonly camera = new PerspectiveCamera(40, 1, 0.08, 1600)
  private readonly timeline = new Timeline()
  private readonly world = new World()
  private readonly road = new Road()
  private readonly line = new GuideLine(this.road.guide)
  private readonly light = createLight()
  private readonly sun = new DirectionalLight('#fff', 1)
  private readonly lamp = new PointLight('#ffb066', 0, 26, 1.6)
  private readonly studioKey = new DirectionalLight('#dffcf2', 0)
  private readonly pmrem: PMREMGenerator
  private readonly envScene = new Scene()
  private readonly envPanels: Mesh[] = []
  private env?: WebGLRenderTarget
  private envKey = ''
  private envAt = 0

  private readonly shot = {} as Shot
  private scroll = 0
  private lastDist = 0
  private cruise = 0
  private speed = 0
  private brake = 0
  private time = 0
  private last = 0
  private frame = 0
  private width = 1
  private height = 1
  private arrival = 0
  /** How far behind its mark the car still is. The camera waits at the mark. */
  private entrance = 0
  private readonly look = new Vector3()
  private readonly eye = new Vector3()

  private readonly cars = new Map<VehicleId, Promise<Car>>()
  private car?: Car
  /** The last thing with four wheels. Nobody wants a riderless motorbike in the outside lane. */
  private driver?: Car
  private readonly garage: GarageState = { vehicle: 'centenario', loading: true, paint: 'signal', doors: false, inside: false }
  private scan = 1
  private doors = 0
  private inside = 0
  private turn = { yaw: 0, velocity: 0, pitch: 0, held: false }
  private neighbours: Mesh['parent'][] = []

  private readonly game = new ParkingGame()
  private playing = false
  private play = 0
  private gamePose: Pose = demoPose(1)
  private boards: { object: ReturnType<typeof createBillboard>; at: number }[] = []
  private portrait?: boolean

  private quality = 0
  private readonly lockedQuality?: number
  private samples: number[] = []
  private readonly resizeObserver: ResizeObserver
  private disposed = false

  constructor(private readonly options: EngineOptions) {
    const { canvas } = options
    this.renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false })
    this.renderer.toneMapping = ACESFilmicToneMapping
    this.pmrem = new PMREMGenerator(this.renderer)

    const wanted = new URLSearchParams(location.search).get('quality')
    if (wanted !== null) this.quality = this.lockedQuality = Number(wanted)
    else if (window.matchMedia('(pointer: coarse)').matches) this.quality = 1

    const sky = createSky()
    this.scene.add(sky, this.world.group, this.road.mesh, this.line.mesh, this.sun, this.sun.target, this.lamp, this.studioKey)
    this.studioKey.position.set(3, 6, -4)
    this.scene.environmentIntensity = 1

    // What the paint reflects: the sky, plus soft boxes that fade in for the garage.
    this.envScene.add(createSky())
    const panel = (w: number, h: number, x: number, y: number, z: number, power: number) => {
      const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(power, power, power), side: 2, transparent: true }))
      m.position.set(x, y, z)
      m.lookAt(0, 0, 0)
      this.envPanels.push(m)
      this.envScene.add(m)
    }
    panel(7, 1.1, 0, 5, -2.4, 8)
    panel(7, 1.1, 0, 5, 2.4, 8)
    panel(1, 4.4, 6, 1.8, -2, 5)
    panel(1, 4.4, -6, 1.8, 2, 5)
    panel(9, 0.35, 0, 0.9, -7, 6)

    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(document.body)
    window.addEventListener('resize', this.resize)
    document.addEventListener('visibilitychange', this.onVisibility)
    this.resize()
    this.scroll = window.scrollY
    this.timeline.sample(this.scroll, this.shot)
    this.lastDist = this.shot.dist

    this.world.addStop(createGantry('Lessons', 'Next 4 stops'), 145)
    this.world.addStop(createGantry('Parking practice', 'Right lane'), PARK_AT - 34)
    this.world.addStop(createGantry('Student reviews', 'Next 4 billboards'), REVIEW_AT[0] - 34)
    this.world.addStop(createGantry('Prices', 'Pick your lane'), 985)

    void this.start()
  }

  private async start() {
    this.frame = requestAnimationFrame(this.tick)
    const car = await this.load('centenario')
    if (this.disposed) return
    car.setPaint(PAINTS[0].hex)
    // Compile and upload before the car is shown, so it does not arrive with a stutter.
    this.scene.add(car.group)
    car.group.visible = false
    await this.renderer.compileAsync(car.group, this.camera, this.scene)
    if (this.disposed) return
    car.group.visible = true
    this.car = this.driver = car
    this.arrival = this.options.reducedMotion || window.scrollY > 40 ? 0 : 1
    this.emitGarage({ loading: false })
    this.options.events.ready()
  }

  private load(id: VehicleId) {
    let car = this.cars.get(id)
    if (!car) {
      car = Car.load(FLEET.find((v) => v.id === id)!, this.options.base)
      car.catch(() => this.cars.delete(id))
      this.cars.set(id, car)
    }
    return car
  }

  /** Parked cars for the lesson, fetched shortly before they are needed. */
  private async loadNeighbours() {
    if (this.neighbours.length) return
    this.neighbours = [null, null]
    const [a, b] = await Promise.all([this.load('mclaren'), this.load('aventador')])
    if (this.disposed) return
    this.neighbours = [a, b].map((car) => {
      const copy = clone(car.group.children[0])
      copy.traverse((o) => {
        const m = o as Mesh
        const paint = m.material as MeshPhysicalMaterial
        if (!m.isMesh || paint.name !== 'paint') return
        m.material = paint.clone()
        ;(m.material as MeshPhysicalMaterial).color.set(car === a ? '#e8edf0' : '#0d4fb8')
      })
      copy.visible = false
      this.scene.add(copy)
      return copy
    })
  }

  /* ---------------------------------------------------------------- controls */

  async selectVehicle(id: VehicleId) {
    if (id === this.garage.vehicle && this.car?.spec.id === id) return
    this.emitGarage({ vehicle: id, loading: true, doors: false, inside: false })
    let car: Car
    try {
      car = await this.load(id)
      await this.renderer.compileAsync(car.group, this.camera, this.scene)
    } catch {
      if (this.garage.vehicle === id && this.car) this.emitGarage({ vehicle: this.car.spec.id, loading: false })
      return
    }
    if (this.disposed || this.garage.vehicle !== id) return
    this.use(car)
    this.scan = this.options.reducedMotion ? 1 : 0
    if (car.spec.paintable) car.setPaint(PAINTS.find((p) => p.id === this.garage.paint)!.hex)
    if (!car.spec.bike) this.driver = car
    this.emitGarage({ loading: false })
  }

  private use(car: Car) {
    if (this.car === car) return
    if (this.car) { this.car.setScan(1); this.scene.remove(this.car.group) }
    this.scene.add(car.group)
    car.group.visible = true
    this.car = car
    this.doors = this.inside = 0
  }

  setPaint(id: PaintId) {
    this.car?.setPaint(PAINTS.find((p) => p.id === id)!.hex)
    this.emitGarage({ paint: id })
  }
  toggleDoors() { this.emitGarage({ doors: !this.garage.doors }) }
  toggleInside() { this.emitGarage({ inside: !this.garage.inside, doors: false }) }

  grab() { this.turn.held = true }
  drag(dx: number, dy: number) {
    this.turn.yaw += dx * 0.006
    this.turn.velocity = dx * 0.006
    this.turn.pitch = MathUtils.clamp(this.turn.pitch + dy * 0.003, -0.25, 0.9)
  }
  release() { this.turn.held = false }

  startParking() {
    this.game.reset()
    this.playing = true
    this.emitParking()
  }
  stopParking() {
    this.playing = false
    this.game.controls.throttle = this.game.controls.steer = 0
    this.emitParking()
  }
  steer(throttle: number, steer: number) {
    this.game.controls.throttle = throttle
    this.game.controls.steer = steer
  }

  private emitGarage(change: Partial<GarageState>) {
    Object.assign(this.garage, change)
    this.options.events.garage({ ...this.garage })
  }
  private emitParking() { this.options.events.parking({ ...this.game.state, playing: this.playing }) }

  /* ------------------------------------------------------------------ layout */

  private readonly resize = () => {
    this.width = document.documentElement.clientWidth
    this.height = window.innerHeight
    const portrait = this.width / this.height < 0.85
    if (portrait !== this.portrait) {
      this.portrait = portrait
      this.world.backdrop.position.set(portrait ? -34 : 0, portrait ? -26 : 0, 0)
      this.boards.forEach((b) => this.world.removeStop(b.object))
      this.boards = this.options.reviews.map((r, i) => {
        const b = createBillboard(r, i, portrait), side = i % 2 ? -1 : 1
        b.position.x = side > 0 ? (portrait ? 9 : 11.4) : (portrait ? -7 : -10)
        b.rotation.y = side * -0.42
        this.world.addStop(b, REVIEW_AT[i])
        return { object: b, at: REVIEW_AT[i] }
      })
    }
    this.applyQuality()
    this.timeline.measure()
  }

  private applyQuality() {
    const cap = [1.75, 1.5, 1.15, 0.85][this.quality] ?? 0.85
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, cap))
    this.renderer.setSize(this.width, this.height, false)
    const k = this.quality === 0 ? 0.55 : 0.4
    this.road.setMirror(this.quality < 2, Math.round(this.width * k), Math.round(this.height * k))
  }

  /** Watches real frame times and gives up detail, never smoothness. */
  private watch(ms: number) {
    if (this.lockedQuality !== undefined || ms > 250) return
    this.samples.push(ms)
    if (this.samples.length < 45) return
    const median = this.samples.sort((a, b) => a - b)[22]
    this.samples = []
    if (median > 22 && this.quality < 3) { this.quality++; this.applyQuality() }
  }

  private readonly onVisibility = () => {
    cancelAnimationFrame(this.frame)
    if (!document.hidden && !this.disposed) { this.last = 0; this.frame = requestAnimationFrame(this.tick) }
  }

  /* -------------------------------------------------------------------- loop */

  private readonly tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick)
    const ms = this.last ? now - this.last : 16
    this.last = now
    this.watch(ms)
    this.update(Math.min(ms / 1000, 0.05))
    this.renderer.render(this.scene, this.camera)
  }

  private update(dt: number) {
    const { reducedMotion } = this.options
    const s = this.shot
    this.time += reducedMotion ? 0 : dt
    this.scroll = reducedMotion ? window.scrollY : damp(this.scroll, window.scrollY, 7, dt)
    this.timeline.sample(this.scroll, s)

    /* Road speed */
    const cruise = reducedMotion ? 0 : s.cruise
    this.cruise += cruise * dt
    // While the street is out of sight, line it up with the parking bays again.
    if (s.studio > 0.98) this.cruise = 0
    const travel = s.dist - this.lastDist
    this.lastDist = s.dist
    const velocity = reducedMotion ? 0 : Math.abs(travel) / dt + cruise
    const before = this.speed
    this.speed = damp(this.speed, velocity, velocity > this.speed ? 9 : 4, dt)
    this.brake = damp(this.brake, before - this.speed > 0.12 && this.speed > 1 ? 1 : 0, 8, dt)
    const mph = 105 * (1 - Math.exp(-this.speed / 170))
    const fast = mph > 65
    const guide = this.road.guide.value
    guide.lerp(fast ? GUIDE.stop : mph > 52 ? GUIDE.slow : GUIDE.go, 1 - Math.exp(-dt * 6))
    this.options.events.telemetry({ mph, fast, section: s.dist })

    /* Light */
    sampleLight(s.tod, this.light)
    this.applyLight(s)

    /* Which car, and where */
    if (s.studio < 0.05 && this.car?.spec.bike && this.driver) {
      this.use(this.driver)
      this.scan = 1
      this.emitGarage({ vehicle: this.driver.spec.id, doors: false, inside: false })
    }
    if (s.studio < 0.5 && (this.garage.doors || this.garage.inside)) this.emitGarage({ doors: false, inside: false })
    if (s.dist > PARK_AT - 220 && s.dist < PARK_AT + 60) void this.loadNeighbours()

    const lane = (g: number) => s.lane + (3.6 * (0.5 - 0.5 * Math.cos(g * 0.021)) - 0) * s.weave
    const g = s.dist + this.cruise
    const slope = (lane(g + 1) - lane(g - 1)) / 2
    const pose: Pose = { x: lane(g), z: 0, yaw: -Math.atan(slope) }
    let steer = -slope * 0.5
    const bayZ = s.dist - PARK_AT
    if (s.parkMix > 0) {
      const d = demoPose(s.park), k = s.parkMix
      pose.x = MathUtils.lerp(pose.x, d.x, k)
      pose.z = MathUtils.lerp(pose.z, d.z + bayZ, k)
      pose.yaw = MathUtils.lerp(pose.yaw, d.yaw, k)
      steer = MathUtils.lerp(steer, d.steer, k)
    }

    /* The playable lesson takes over from the scripted one */
    this.play = damp(this.play, this.playing ? 1 : 0, 5, dt)
    let rolled = travel + cruise * dt
    if (this.playing) {
      const { bumps, done } = this.game.state, clock = Math.floor(this.game.state.time * 10)
      this.game.step(dt)
      rolled = this.game.speed * dt
      steer = this.game.steer
      this.gamePose = this.game.pose
      if (bumps !== this.game.state.bumps || done !== this.game.state.done || clock !== Math.floor(this.game.state.time * 10)) this.emitParking()
    }
    if (this.play > 0.002) {
      const k = this.playing ? 1 : this.play
      pose.x = MathUtils.lerp(pose.x, this.gamePose.x, k)
      pose.z = MathUtils.lerp(pose.z, this.gamePose.z + bayZ, k)
      pose.yaw = MathUtils.lerp(pose.yaw, this.gamePose.yaw, k)
    }
    if (s.parkMix > 0.5 && !this.playing) rolled = -travel - (s.park - this.lastPark) * 9
    this.lastPark = s.park

    /* First arrival: the car drives in from behind the camera and stops */
    if (this.arrival > 0) {
      this.arrival = Math.max(0, this.arrival - dt / 1.9)
      const e = this.arrival * this.arrival * this.arrival
      this.entrance = e * 26
      pose.z += this.entrance
      rolled += this.arrival * this.arrival * 40 * dt
      if (this.arrival < 0.55 && this.arrival > 0) this.brake = 1
    }

    /* Garage extras */
    this.scan = Math.min(1, this.scan + dt / 1.25)
    this.doors = damp(this.doors, this.garage.doors ? 1 : 0, 4, dt)
    this.inside = damp(this.inside, this.garage.inside ? 1 : 0, 3.2, dt)
    if (!this.turn.held) {
      this.turn.velocity = damp(this.turn.velocity, 0, 3, dt)
      const idle = s.studio > 0.9 && !reducedMotion && !this.garage.inside ? 0.12 : 0
      this.turn.yaw += this.turn.velocity + idle * dt * (Math.abs(this.turn.velocity) < 0.002 ? 1 : 0)
      if (s.studio < 0.9) {
        this.turn.yaw = damp(Math.atan2(Math.sin(this.turn.yaw), Math.cos(this.turn.yaw)), 0, 5, dt)
        this.turn.pitch = damp(this.turn.pitch, 0, 5, dt)
      }
    }
    const spin = this.turn.yaw * MathUtils.smoothstep(s.studio, 0.3, 0.9)

    const car = this.car
    if (car) {
      car.group.position.set(pose.x, 0, pose.z)
      car.group.rotation.set(0, pose.yaw + spin * (1 - this.inside), 0)
      car.setScan(this.scan)
      car.setDoors(this.doors)
      car.showSign(s.studio < 0.5)
      const lights = s.lights * (0.3 + 0.7 * this.light.night)
      const braking = Math.max(this.brake, this.playing && this.game.controls.throttle <= 0 && Math.abs(this.game.speed) > 0.05 ? 0.7 : 0)
      car.update({ travel: rolled, steer, lights, flare: 1 - s.studio, brake: braking * (1 - s.studio), time: this.time })
      shared.uCar.value.set(pose.x, pose.z, car.group.rotation.y, lights * (1 - s.studio * 0.8))
    } else shared.uCar.value.set(pose.x, 400, 0, 0)

    this.road.size.set(car?.spec.bike ? 0.3 : 0.98, car?.spec.bike ? 0.95 : 2.3)

    this.neighbours.forEach((n, i) => {
      const at = NEIGHBOURS[i], slot = this.road.parked[i]
      slot.set(at.x, at.z + bayZ, at.yaw, n && bayZ > -160 && bayZ < 30 ? 1 - s.studio : 0)
      if (!n) return
      n.visible = slot.w > 0.02
      n.position.set(slot.x, 0, slot.y)
      n.rotation.set(0, slot.z, 0)
    })
    this.road.bay.set(BAY.x, bayZ, Math.max(s.bay, this.play) * (1 - s.studio), this.game.state.done && this.playing ? 1 : 0)

    /* World */
    shared.uTime.value = this.time
    shared.uDist.value = g
    const still = 1 - s.parkMix
    shared.uBend.value.set(Math.sin(g * 0.0061) * 0.00042 * s.weave * still, Math.sin(g * 0.0043 + 1) * 0.00009 * still * s.weave)
    this.world.update(s.dist, s.studio, this.boards)

    const demo = Math.max(s.bay * s.parkMix, this.play)
    this.line.strength.value = s.line * (1 - 0.35 * (1 - this.light.night))
    this.line.update((i) => {
      const t = i / (GuideLine.POINTS - 1)
      const ahead = 2.9 + t * 62
      const free: [number, number] = [lane(g + ahead), pose.z - ahead]
      if (demo < 0.01) return free
      const q = this.playing ? t : s.park + t * (1 - s.park)
      const d = demoPose(q)
      return [MathUtils.lerp(free[0], d.x, demo), MathUtils.lerp(free[1], d.z + bayZ, demo)]
    })

    /* Street lamps sweep over the paint as the car passes beneath them */
    const phase = ((g % LAMP_GAP) + LAMP_GAP) % LAMP_GAP
    const lampZ = phase > LAMP_GAP / 2 ? phase - LAMP_GAP : phase
    this.lamp.position.set(7, 7.6, lampZ)
    this.lamp.intensity = 150 * this.light.night * (1 - s.studio) * MathUtils.smoothstep(LAMP_GAP / 2 - Math.abs(lampZ), 0, 6)

    this.placeCamera(s, pose, dt)
    if (car) {
      this.eye.copy(this.camera.position)
      car.faceLamps(car.group.worldToLocal(this.eye).z)
    }
  }
  private lastPark = 0

  private placeCamera(s: Shot, pose: Pose, dt: number) {
    const aspect = this.width / this.height
    const wide = aspect < 1.25 ? 1 + (1.25 - aspect) * (s.studio > 0.5 ? 1.12 : 0.9) : 1
    const cam = this.camera
    // The camera rides with the car, but only follows part of its sideways movement.
    const anchorX = MathUtils.lerp(pose.x, BAY.x - 2, s.parkMix), anchorZ = MathUtils.lerp(pose.z - this.entrance, s.dist - PARK_AT - 1.5, s.parkMix)
    const bikeZoom = s.studio > 0.3 && this.car?.spec.bike ? 1 - 0.34 * s.studio : 1
    const k = wide * bikeZoom

    this.look.set(anchorX + s.look[0], s.look[1] * (bikeZoom < 1 ? 1.05 : 1), anchorZ + s.look[2])
    this.eye.set(anchorX + s.look[0] + (s.cam[0] - s.look[0]) * k, s.look[1] + (s.cam[1] - s.look[1]) * k, anchorZ + s.look[2] + (s.cam[2] - s.look[2]) * k)
    this.eye.y += this.turn.pitch * 4 * s.studio
    // Stay over the road: beyond this are palm trunks.
    if (s.studio < 0.5) this.eye.x = MathUtils.clamp(this.eye.x, -8.6, 8.6)
    let fov = s.fov

    if (this.play > 0.002) {
      const p = this.play
      const tall = aspect < 0.85
      this.look.lerp(new Vector3(BAY.x - 2.2, 0, s.dist - PARK_AT - 2.4), p)
      this.eye.lerp(new Vector3(BAY.x - (tall ? 4 : 5.4), tall ? 20 : 12.5, s.dist - PARK_AT + (tall ? 9 : 7.5)), p)
      this.eye.x += Math.sin(this.time * 60) * this.game.shake * 0.05
      fov = MathUtils.lerp(fov, 42, p)
    }
    if (this.inside > 0.002) {
      const i = this.inside * this.inside * (3 - 2 * this.inside)
      const yaw = this.turn.yaw * 0.7
      const seat = new Vector3(pose.x - 0.4, 0.97, pose.z + 0.36)
      this.eye.lerp(seat, i)
      this.look.lerp(new Vector3(seat.x + Math.sin(yaw) * 3, 0.86 - this.turn.pitch, seat.z - Math.cos(yaw) * 3), i)
      fov = MathUtils.lerp(fov, aspect < 1 ? 82 : 62, i)
    }

    const back = MathUtils.smoothstep(this.look.z - this.eye.z, -2, 4)
    shared.uBehind.value = 22 + back * 150
    this.road.mesh.position.z = -135 + back * 150
    cam.position.copy(this.eye)
    cam.position.y = Math.max(0.35, cam.position.y)
    if (this.speed > 2 && !this.options.reducedMotion) cam.position.y += Math.sin(this.time * 31) * Math.min(this.speed, 60) * 0.00012
    cam.lookAt(this.look)
    cam.fov = fov
    cam.aspect = aspect
    const shift = aspect < 0.85 ? s.shiftTall : s.shift
    const free = 1 - Math.max(this.play, this.inside)
    this.offset.x = damp(this.offset.x, -shift[0] * free, 12, dt)
    this.offset.y = damp(this.offset.y, -shift[1] * free, 12, dt)
    cam.setViewOffset(this.width, this.height, this.offset.x * this.width, this.offset.y * this.height, this.width, this.height)
  }
  private readonly offset = { x: 0, y: 0 }

  private applyLight(s: Shot) {
    const l = this.light, u = shared
    u.uStudio.value = s.studio
    u.uZenith.value.copy(l.zenith)
    u.uMid.value.copy(l.mid)
    u.uHorizon.value.copy(l.horizon)
    u.uSun.value.copy(l.sun)
    u.uFog.value.copy(l.fog)
    u.uAmbient.value.copy(l.ambient)
    u.uSunDir.value.copy(l.sunDir)
    u.uSunPower.value = l.sunPower
    u.uNight.value = l.night
    u.uHaze.value = l.haze
    this.renderer.toneMappingExposure = MathUtils.lerp(l.exposure, 1, s.studio)
    this.sun.color.copy(l.sun)
    this.sun.position.copy(l.sunDir).multiplyScalar(50)
    this.sun.position.y = Math.max(this.sun.position.y, 6)
    this.sun.intensity = l.sunPower * 1.1 * (1 - s.studio)
    // One soft key light: from the front in the garage, from behind the camera on the night drive.
    this.studioKey.position.set(3 - 6 * (1 - s.studio), 6, -4 + 13 * (1 - s.studio))
    this.studioKey.intensity = 0.9 * s.studio + 1.7 * l.night * (1 - s.studio)
    this.scene.environmentIntensity = 1 + 1.2 * Math.max(0, l.night - 0.4) * (1 - s.studio)

    // The reflections only need a refresh when the light has visibly changed.
    const key = `${Math.round(s.tod * 50)}|${Math.round(s.studio * 12)}`
    if (key === this.envKey || (this.env && performance.now() - this.envAt < 120)) return
    this.envKey = key
    this.envAt = performance.now()
    for (const p of this.envPanels) {
      p.visible = s.studio > 0.02
      ;(p.material as MeshBasicMaterial).opacity = s.studio
    }
    const old = this.env
    this.env = this.pmrem.fromScene(this.envScene, 0.015, 0.1, 100)
    this.scene.environment = this.env.texture
    old?.dispose()
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.frame)
    this.resizeObserver.disconnect()
    window.removeEventListener('resize', this.resize)
    document.removeEventListener('visibilitychange', this.onVisibility)
    this.env?.dispose()
    this.pmrem.dispose()
    this.renderer.dispose()
  }
}
