import {
  ACESFilmicToneMapping, Color, DirectionalLight, MathUtils, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator,
  PointLight, Scene, Vector3, WebGLRenderer, type MeshPhysicalMaterial, type Object3D, type WebGLRenderTarget,
} from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import type { Review } from '../content'
import { FLEET, STOCK, type Build, type VehicleId } from '../fleet'
import { Car } from './car'
import { City } from './city'
import { Tyres } from './effects'
import { Exam, type ExamState } from './exam'
import {
  BAY_FLOOR, BLOCK_X, BLOCK_Z, CUSTOMS, EXAM_START, findRoute, inside, LAMP_GAP, LIMIT, nearest, offset, PARK_Z, REACH, SCHOOL, START, type P2, type Rect,
} from './map'
import { createLight, sampleLight } from './palette'
import { BAY, demoPose, NEIGHBOURS, PARK_PATH, ParkingLesson, type ParkingState } from './parking'
import { CAR, corners, Drive, MPH, walkClear, type Impact, type Pose } from './physics'
import { BIKES, Places, SPOTS, type SpotId } from './places'
import { GuideLine, Road } from './road'
import { shared } from './shared'
import { createSky } from './sky'
import { Traffic } from './traffic'

export type Mode = 'intro' | 'drive' | 'walk' | 'customs'
export type View = 'chase' | 'hood' | 'inside'
export type PlaceId = 'school' | 'customs' | 'parking' | 'exam'
export type Action = 'out' | 'in' | 'parking' | 'exam' | SpotId
export type Key = 'gas' | 'brake' | 'left' | 'right' | 'hand' | 'run'

export interface Telemetry { mph: number; over: boolean; x: number; z: number; yaw: number; throttle: number; slip: number; hit: number; walking: boolean }
export interface Ui {
  mode: Mode
  veil: boolean
  prompt: { id: Action; text: string } | null
  view: View
  goal: PlaceId | null
  vehicle: VehicleId
  loading: boolean
  build: Build
  doors: boolean
  day: number
  parking: ParkingState
  exam: ExamState
}
export interface EngineOptions {
  canvas: HTMLCanvasElement
  base: string
  reviews: Review[]
  events: { ready(): void; telemetry(t: Telemetry): void; ui(state: Ui): void; open(spot: SpotId): void }
}

const GUIDE = { go: new Color('#3df5b0'), slow: new Color('#ffc72c'), stop: new Color('#ff3b30') }
const GOALS: PlaceId[] = ['school', 'customs', 'parking', 'exam']
const KEYS: Record<string, Key> = {
  KeyW: 'gas', ArrowUp: 'gas', KeyS: 'brake', ArrowDown: 'brake', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  Space: 'hand', ShiftLeft: 'run', ShiftRight: 'run',
}
/** Times of day the clock button steps through. */
export const DAYS = [0, 0.27, 0.55, 1]
const EYE = 1.64
const { damp, clamp, lerp, smoothstep } = MathUtils
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const forward = (yaw: number): P2 => [-Math.sin(yaw), -Math.cos(yaw)]

export class Engine {
  private readonly renderer: WebGLRenderer
  private readonly scene = new Scene()
  private readonly camera = new PerspectiveCamera(40, 1, 0.08, 6000)
  private readonly city: City
  private readonly places = new Places()
  private readonly traffic = new Traffic()
  private readonly tyres = new Tyres()
  private readonly road = new Road()
  private readonly line = new GuideLine(this.road.guide)
  private readonly light = createLight()
  private readonly sun = new DirectionalLight('#fff', 1)
  private readonly lamp = new PointLight('#ffb066', 0, 26, 1.6)
  private readonly hall = new PointLight('#fff2dd', 90, 26, 1.7)
  private readonly studioKey = new DirectionalLight('#eaf4ff', 0)
  private readonly pmrem: PMREMGenerator
  private readonly envScene = new Scene()
  private readonly envPanels: Mesh[] = []
  private env?: WebGLRenderTarget
  private envKey = ''
  private envAt = 0

  private readonly ui: Ui = {
    mode: 'intro', veil: false, prompt: null, view: 'chase', goal: 'school', vehicle: 'centenario', loading: true, build: { ...STOCK }, doors: false, day: 0,
    parking: { playing: false, time: 0, bumps: 0, done: false, started: false },
    exam: { active: false, say: '', faults: [], result: null, progress: 0 },
  }

  private time = 0
  private last = 0
  private frame = 0
  private width = 1
  private height = 1
  private arrival = 0
  private tod = 0
  private todTo: number | null = null
  private todWay = 1

  private readonly drive = new Drive()
  private readonly held = new Set<Key>()
  private paused = false
  private shake = 0
  private readonly cars = new Map<VehicleId, Promise<Car>>()
  private car?: Car
  private scan = 1
  private doors = 0
  private studio = 0
  private neighbours: (Object3D | null)[] = []
  private displays: 'no' | 'loading' | 'yes' = 'no'

  /* On foot */
  private readonly foot = { x: 0, z: 0, yaw: 0, pitch: 0, step: 0 }

  /* Workshop: slides the car onto its mark, and turns it round on the way out */
  private berth: { from: Pose; to: Pose; t: number; leave: boolean } | null = null

  private readonly lesson = new ParkingLesson()
  private readonly exam = new Exam()
  private route: P2[] = []
  private routeAt = 0
  private routeAge = 9
  private readonly visited = new Set<PlaceId>()

  /* Camera */
  private camYaw = 0
  private readonly orbit = { yaw: 0, pitch: 0, held: false, rest: 0 }
  private readonly eye = new Vector3()
  private readonly look = new Vector3()
  private readonly fromEye = new Vector3()
  private readonly fromLook = new Vector3()
  private fromFov = 40
  private fov = 40
  private blend = 1
  private readonly offset = { x: 0, y: 0 }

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
    this.city = new City(options.reviews)

    const query = new URLSearchParams(location.search), wanted = query.get('quality')
    if (wanted !== null) this.quality = this.lockedQuality = Number(wanted)
    else if (window.matchMedia('(pointer: coarse)').matches) this.quality = 1

    this.hall.position.set(56, 3.7, SCHOOL.door.z)
    this.scene.add(
      createSky(), this.city.group, this.places.group, this.traffic.group, this.tyres.group, this.road.mesh, this.line.mesh,
      this.sun, this.sun.target, this.lamp, this.hall, this.studioKey, this.studioKey.target,
    )

    // What the paint reflects: the sky, plus the tubes of the workshop ceiling while the car is inside.
    this.envScene.add(createSky())
    const panel = (w: number, h: number, x: number, y: number, z: number, power: number) => {
      const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(power, power, power), side: 2, transparent: true }))
      m.position.set(x, y, z)
      m.lookAt(0, 0, 0)
      this.envPanels.push(m)
      this.envScene.add(m)
    }
    for (const z of [-3.6, -1.2, 1.2, 3.6]) panel(9, 0.45, 0, 5, z, 9)
    panel(1, 4.4, 6, 1.8, -2, 3)
    panel(1, 4.4, -6, 1.8, 2, 3)

    this.drive.place(START)
    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(canvas)
    window.addEventListener('resize', this.resize)
    document.addEventListener('visibilitychange', this.onVisibility)
    window.addEventListener('keydown', this.onKey)
    window.addEventListener('keyup', this.onKey)
    window.addEventListener('blur', this.onBlur)
    document.addEventListener('mousemove', this.onMouse)
    this.resize()
    void this.start()
  }

  private async start() {
    this.frame = requestAnimationFrame(this.tick)
    const car = await this.load('centenario')
    if (this.disposed) return
    car.setBuild(this.ui.build)
    // Compile and upload before the car is shown, so it does not arrive with a stutter.
    this.scene.add(car.group)
    car.group.visible = false
    await this.renderer.compileAsync(car.group, this.camera, this.scene)
    if (this.disposed) return
    car.group.visible = true
    this.car = car
    if (this.ui.mode === 'intro') this.arrival = 1
    this.emit({ loading: false })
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

  /** The two cars around the practice bay, fetched shortly before they are needed. */
  private async loadNeighbours() {
    if (this.neighbours.length) return
    this.neighbours = [null, null]
    try {
      const pair = await Promise.all([this.load('mclaren'), this.load('aventador')])
      if (this.disposed) return
      this.neighbours = pair.map((car, i) => {
        const copy = clone(car.group.children[0])
        copy.rotation.set(0, 0, 0)
        copy.traverse((o) => {
          const m = o as Mesh, paint = m.material as MeshPhysicalMaterial
          if (!m.isMesh || paint.name !== 'paint') return
          m.material = paint.clone()
          ;(m.material as MeshPhysicalMaterial).color.set(i ? '#0d4fb8' : '#e8edf0')
        })
        const at = NEIGHBOURS[i]
        copy.position.set(at.x, 0, at.z)
        copy.rotation.y = at.yaw
        this.road.parked[i].set(at.x, at.z, at.yaw, 1)
        this.scene.add(copy)
        return copy
      })
    } catch { this.neighbours = [] }
  }

  /** The motorcycles in the school window. */
  private async loadDisplays() {
    if (this.displays !== 'no') return
    this.displays = 'loading'
    await Promise.all(BIKES.map(async (b) => {
      try {
        const bike = await this.load(b.id)
        if (this.disposed) return
        bike.group.position.set(b.x, 0.12, b.z)
        bike.group.rotation.y = b.yaw
        bike.update({ travel: 0, steer: 0.25, lights: 0, flare: 0, brake: 0, time: 0 })
        this.scene.add(bike.group)
      } catch { /* The window stays empty. Nothing else depends on it. */ }
    }))
    this.displays = 'yes'
  }

  private emit(change: Partial<Ui>) {
    Object.assign(this.ui, change)
    this.options.events.ui({ ...this.ui })
  }

  /* ---------------------------------------------------------------- controls */

  private readonly onKey = (e: KeyboardEvent) => {
    const down = e.type === 'keydown', key = KEYS[e.code]
    if (!down) { if (key) this.held.delete(key); return }
    const el = e.target as HTMLElement
    if (this.paused || e.metaKey || e.ctrlKey || e.altKey || el.closest?.('input, textarea, select, [role="dialog"]')) return
    // Space and Enter belong to a focused button until the visitor starts to drive.
    if (key === 'hand' && el.closest?.('button, a')) return
    if (key) {
      if (key !== 'run') e.preventDefault()
      if (el.closest?.('button')) el.blur()
      if (key === 'gas' && this.ui.mode === 'intro') this.begin()
      return void this.held.add(key)
    }
    if (e.repeat) return
    if (e.code === 'KeyE') this.act()
    if (e.code === 'KeyC') this.cycleView()
    if (e.code === 'KeyR') this.recover()
  }
  private readonly onBlur = () => this.held.clear()
  private readonly onMouse = (e: MouseEvent) => {
    if (document.pointerLockElement !== this.options.canvas) return
    this.foot.yaw -= clamp(e.movementX, -90, 90) * 0.0023
    this.foot.pitch = clamp(this.foot.pitch - clamp(e.movementY, -90, 90) * 0.0021, -1.1, 1.1)
  }

  /** Touch pedals and pads. */
  press(key: Key, on: boolean) {
    if (on) { this.held.add(key); if (key === 'gas' && this.ui.mode === 'intro') this.begin() } else this.held.delete(key)
  }
  /** While a panel is open the car coasts to a stop and keys belong to the page. */
  pause(on: boolean) {
    this.paused = on
    if (on) { this.held.clear(); if (document.pointerLockElement) document.exitPointerLock() }
  }

  begin() {
    if (this.ui.mode !== 'intro' || !this.car) return
    this.arrival = 0
    this.cut()
    this.camYaw = this.drive.pose.yaw
    this.emit({ mode: 'drive' })
  }

  cycleView() {
    if (this.ui.mode !== 'drive' || this.lesson.state.playing) return
    const views: View[] = this.car?.spec.seat ? ['chase', 'hood', 'inside'] : ['chase', 'hood']
    this.cut()
    this.emit({ view: views[(views.indexOf(this.ui.view) + 1) % views.length] })
  }
  nextDay() {
    const i = DAYS.findIndex((d) => d > (this.todTo ?? this.tod) + 0.12), day = i < 0 ? 0 : i
    this.todTo = DAYS[day]
    this.emit({ day })
  }

  grab() { this.orbit.held = true }
  drag(dx: number, dy: number) {
    if (this.ui.mode === 'walk') {
      this.foot.yaw += dx * 0.0042
      this.foot.pitch = clamp(this.foot.pitch + dy * 0.0036, -1.1, 1.1)
      return
    }
    this.orbit.yaw -= dx * 0.006
    this.orbit.pitch = clamp(this.orbit.pitch + dy * 0.004, -0.2, 0.85)
    this.orbit.rest = 1.4
  }
  release() { this.orbit.held = false }

  /** The E key: whatever the prompt says. */
  act() {
    const { mode, prompt } = this.ui
    if (this.ui.veil) return
    if (prompt) {
      if (prompt.id === 'out') return this.getOut()
      if (prompt.id === 'in') return this.getIn()
      if (prompt.id === 'parking') return this.startParking()
      if (prompt.id === 'exam') return this.startExam()
      return this.options.events.open(prompt.id)
    }
    if (mode === 'drive' && Math.abs(this.drive.speed) < 0.8 && !this.lesson.state.playing) this.getOut()
  }

  private getOut() {
    const { x, z, yaw } = this.drive.pose
    this.drive.place(this.drive.pose)
    const [rx, rz] = [Math.cos(yaw), -Math.sin(yaw)]
    const solids = [...this.places.solids, ...this.city.solids]
    let spot: P2 = [x - rx * 1.75, z - rz * 1.75]
    for (const s of [-1.75, 1.75]) {
      const want: P2 = [x + rx * s, z + rz * s], got = walkClear(want[0], want[1], 0.35, solids, this.traffic.boxes)
      if (Math.hypot(got[0] - want[0], got[1] - want[1]) < 0.3) { spot = got; break }
    }
    Object.assign(this.foot, { x: spot[0], z: spot[1], pitch: 0, yaw: inside(SCHOOL.lot, x, z) ? Math.atan2(spot[0] - SCHOOL.door.x, spot[1] - SCHOOL.door.z) : yaw })
    this.doors = 1
    this.cut()
    this.held.clear()
    this.emit({ mode: 'walk', prompt: null })
    this.lockPointer()
  }
  private getIn() {
    if (document.pointerLockElement) document.exitPointerLock()
    this.doors = 1
    this.cut()
    this.held.clear()
    this.camYaw = this.drive.pose.yaw
    this.emit({ mode: 'drive', prompt: null })
  }
  /** Mouse look on foot. If the browser says no, dragging still works. */
  lockPointer() {
    if (!window.matchMedia('(pointer: fine)').matches || document.pointerLockElement) return
    try { void Promise.resolve(this.options.canvas.requestPointerLock()).catch(() => {}) } catch { /* Dragging still works. */ }
  }

  /** Back onto the nearest street, facing along it. */
  recover() {
    if (this.ui.mode !== 'drive') return
    this.behind(() => {
      const { x, z, yaw } = this.drive.pose, [dx, dz] = offset(x, z), [fx, fz] = forward(yaw)
      if (Math.abs(dx) < Math.abs(dz)) { const s = Math.sign(fz) || -1; this.drive.place({ x: x - dx - s * 5.35, z: clamp(z, -596, -4), yaw: s < 0 ? 0 : Math.PI }) }
      else { const s = Math.sign(fx) || 1; this.drive.place({ x: clamp(x, -156, 156), z: z - dz + s * 5.35, yaw: s > 0 ? -Math.PI / 2 : Math.PI / 2 }) }
      this.camYaw = this.drive.pose.yaw
    })
  }

  /** Runs a jump cut behind a short fade. */
  private behind(jump: () => void) {
    if (this.ui.veil) return
    this.emit({ veil: true })
    setTimeout(() => {
      if (this.disposed) return
      this.held.clear()
      jump()
      this.blend = 1
      this.orbit.yaw = this.orbit.pitch = 0
      this.routeAge = 9
      this.emit({ veil: false })
    }, 280)
  }

  /** Takes the visitor straight to a place. `spot` puts them in front of a board, on foot. */
  visit(place: PlaceId, spot?: SpotId) {
    if (!this.car) return
    this.stopExam()
    this.lesson.stop()
    this.arrival = 0
    if (document.pointerLockElement) document.exitPointerLock()
    this.behind(() => {
      this.berth = null
      if (place === 'school') {
        const { stall } = SCHOOL
        this.drive.place({ x: stall.x, z: stall.z, yaw: -Math.PI / 2 })
        const s = SPOTS.find((q) => q.id === spot) ?? { x: 47.6, z: SCHOOL.door.z, face: -Math.PI / 2 }
        Object.assign(this.foot, { x: s.x, z: s.z, yaw: s.face, pitch: 0.04 })
        this.visited.add('school')
        this.emit({ mode: 'walk', prompt: null, view: 'chase', parking: { ...this.lesson.state }, goal: this.nextGoal() })
        if (spot) this.options.events.open(spot)
      } else if (place === 'customs') {
        this.drive.place({ ...CUSTOMS.spot, yaw: -Math.PI / 2 })
        this.enterCustoms(true)
      } else if (place === 'parking') {
        this.emit({ mode: 'drive', prompt: null, view: 'chase' })
        this.beginParking()
      } else {
        this.emit({ mode: 'drive', prompt: null, view: 'chase' })
        this.beginExam()
      }
    })
  }

  private nextGoal() { return GOALS.find((g) => !this.visited.has(g)) ?? null }

  /* ---------------------------------------------------------------- workshop */

  private enterCustoms(now = false) {
    this.visited.add('customs')
    this.berth = { from: { ...this.drive.pose }, to: { ...CUSTOMS.spot, yaw: -Math.PI / 2 }, t: now ? 1 : 0, leave: false }
    this.held.clear()
    this.cut()
    this.orbit.yaw = 0
    this.orbit.pitch = 0
    this.emit({ mode: 'customs', prompt: null, view: 'chase', goal: this.nextGoal() })
  }
  leaveCustoms() {
    if (this.ui.mode !== 'customs' || this.berth?.leave) return
    this.berth = { from: { ...this.drive.pose }, to: { ...CUSTOMS.spot, yaw: this.drive.pose.yaw + Math.PI }, t: 0, leave: true }
    this.emit({ doors: false })
  }
  toggleDoors() { this.emit({ doors: !this.ui.doors }) }
  setBuild(change: Partial<Build>) {
    const build = { ...this.ui.build, ...change }
    this.car?.setBuild(build)
    this.emit({ build })
  }
  async selectVehicle(id: VehicleId) {
    if (id === this.ui.vehicle && this.car?.spec.id === id) return
    this.emit({ vehicle: id, loading: true, doors: false })
    let car: Car
    try {
      car = await this.load(id)
      await this.renderer.compileAsync(car.group, this.camera, this.scene)
    } catch {
      if (this.ui.vehicle === id && this.car) this.emit({ vehicle: this.car.spec.id, loading: false })
      return
    }
    if (this.disposed || this.ui.vehicle !== id) return
    if (this.car !== car) {
      if (this.car) { this.car.setScan(1); this.scene.remove(this.car.group) }
      this.scene.add(car.group)
      this.car = car
      this.doors = 0
      this.scan = 0
    }
    car.setBuild(this.ui.build)
    this.emit({ loading: false })
  }

  /* ----------------------------------------------------------------- lessons */

  startParking() { this.stopExam(); this.behind(() => this.beginParking()) }
  private beginParking() {
    void this.loadNeighbours()
    this.visited.add('parking')
    this.drive.place(demoPose(0))
    this.lesson.start()
    this.emit({ prompt: null, parking: { ...this.lesson.state }, goal: this.nextGoal() })
  }
  stopParking() {
    this.lesson.stop()
    this.cut()
    this.camYaw = this.drive.pose.yaw
    this.emit({ parking: { ...this.lesson.state } })
  }
  startExam() { this.lesson.stop(); this.behind(() => this.beginExam()) }
  private beginExam() {
    void this.loadNeighbours()
    this.visited.add('exam')
    this.drive.place(EXAM_START)
    this.camYaw = 0
    this.exam.start()
    this.emit({ prompt: null, parking: { ...this.lesson.state }, exam: this.exam.state, goal: this.nextGoal() })
  }
  stopExam() {
    if (!this.exam.state.active) return
    if (this.exam.parking) { this.cut(); this.camYaw = this.drive.pose.yaw }
    this.exam.stop()
    this.emit({ exam: this.exam.state })
  }

  /* ------------------------------------------------------------------ layout */

  private readonly resize = () => {
    const c = this.options.canvas
    this.width = c.clientWidth || window.innerWidth
    this.height = c.clientHeight || window.innerHeight
    this.applyQuality()
  }
  private applyQuality() {
    const cap = [1.75, 1.5, 1.15, 0.85][this.quality] ?? 0.85
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, cap))
    this.renderer.setSize(this.width, this.height, false)
    const k = this.quality === 0 ? 0.55 : 0.4
    this.road.setMirror(this.quality < 2, Math.round(this.width * k), Math.round(this.height * k))
    this.city.thin([1, 0.75, 0.6, 0.4][this.quality] ?? 0.4)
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
    this.held.clear()
    if (!document.hidden && !this.disposed) { this.last = 0; this.frame = requestAnimationFrame(this.tick) }
  }

  /* -------------------------------------------------------------------- loop */

  private readonly tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick)
    const ms = this.last ? now - this.last : 16
    this.last = now
    this.watch(ms)
    // Slow devices take several small steps, so the car drives the same everywhere.
    let left = Math.min(ms / 1000, 0.25)
    while (left > 0.0005) { const dt = Math.min(left, 1 / 40); this.simulate(dt); left -= dt }
    this.present(Math.min(ms / 1000, 0.1))
    this.renderer.render(this.scene, this.camera)
  }

  private hitNow = 0
  private travel = 0
  private slip = 0

  private simulate(dt: number) {
    const { mode } = this.ui, d = this.drive
    this.time += dt
    const playing = this.lesson.state.playing

    if (mode === 'drive') {
      const h = this.held
      const throttle = (h.has('gas') ? 1 : 0) - (h.has('brake') ? 1 : 0), steer = (h.has('left') ? 1 : 0) - (h.has('right') ? 1 : 0)
      const boxed = inside(BAY_FLOOR, d.pose.x, d.pose.z, 2)
      const floor: Rect[] = this.places.open.customs > 0.85 || d.pose.x > 30 && boxed ? [BAY_FLOOR] : []
      if (boxed && d.pose.x > 26 && Math.abs(d.speed) > 4.5) d.speed = damp(d.speed, 4.5 * Math.sign(d.speed), 6, dt)
      const near = this.neighbours[0] ? NEIGHBOURS.map((n) => corners(n, 0.95, 2.25, 2.25)) : []
      const stopNow = this.paused || this.ui.veil || (playing && this.lesson.state.done) || !!this.exam.state.result
      const hit: Impact | null = d.step(dt, stopNow ? { throttle: Math.abs(d.speed) > 0.6 ? -Math.sign(d.speed) : 0, steer: 0, hand: true } : { throttle, steer, hand: h.has('hand') }, floor, [...this.traffic.boxes, ...near], playing || (this.exam.parking && Math.abs(d.speed) < 3))
      if (hit?.what === 'car') this.traffic.bump(d.pose)
      if (hit) { this.shake = Math.min(1, hit.speed / 6); this.hitNow = Math.max(this.hitNow, hit.speed) }
      if (playing && this.lesson.step(dt, d.pose, d.speed, throttle !== 0 || steer !== 0, !!hit)) this.emit({ parking: { ...this.lesson.state } })
      if (this.exam.update(dt, this.time, d.pose, d.speed, d.onCurb, hit)) this.emit({ exam: this.exam.state })
      if (boxed && d.pose.x > 35 && Math.cos(d.pose.yaw + Math.PI / 2) > 0.3 && !this.ui.veil) this.enterCustoms()
    }
    this.travel += d.speed * dt
    const hard = this.held.has('gas') && d.speed > 0 && d.speed < 5 && mode === 'drive' && !playing
    this.slip = mode === 'drive' ? clamp(Math.abs(d.slide) / 5 + (this.held.has('hand') && Math.abs(d.speed) > 4 ? 0.4 : 0) + (hard ? 0.25 : 0) + (d.pull < -11 ? 0.3 : 0), 0, 1) : 0
    this.tyres.update(dt, d.pose, this.slip)

    if (this.berth && this.berth.t < 1) {
      const b = this.berth
      b.t = Math.min(1, b.t + dt / (b.leave ? 1.5 : 1.1))
      const k = b.t * b.t * (3 - 2 * b.t), before = d.pose
      const pose = { x: lerp(b.from.x, b.to.x, k), z: lerp(b.from.z, b.to.z, k), yaw: b.from.yaw + (b.leave ? Math.PI : turnTo(b.from.yaw, b.to.yaw)) * k }
      if (!b.leave) this.travel += Math.hypot(pose.x - before.x, pose.z - before.z)
      d.place(pose)
      if (b.t === 1 && b.leave) {
        this.berth = null
        this.cut()
        this.camYaw = d.pose.yaw
        this.emit({ mode: 'drive' })
      }
    }

    if (mode === 'walk' && !this.paused) this.walk(dt)
    this.traffic.update(dt, this.time, d.pose)
    this.shake = Math.max(0, this.shake - dt * 2.5)
  }

  private walk(dt: number) {
    const f = this.foot, h = this.held
    const go = (h.has('gas') ? 1 : 0) - (h.has('brake') ? 1 : 0), aside = (h.has('right') ? 1 : 0) - (h.has('left') ? 1 : 0)
    const locked = !!document.pointerLockElement
    // Without mouse look, left and right turn instead of stepping sideways.
    if (!locked) f.yaw -= aside * dt * 1.9
    const pace = h.has('run') ? 5 : 2.9, [fx, fz] = forward(f.yaw)
    let mx = fx * go, mz = fz * go
    if (locked) { mx += -fz * aside; mz += fx * aside }
    const l = Math.hypot(mx, mz)
    if (!l) return
    const box = corners(this.drive.pose, CAR.half, CAR.front, CAR.back)
    const solids = [...this.places.solids, ...this.city.solids]
    const [x, z] = walkClear(f.x + (mx / l) * pace * dt, f.z + (mz / l) * pace * dt, 0.32, solids, [box, ...this.traffic.boxes])
    f.step += Math.hypot(x - f.x, z - f.z)
    f.x = clamp(x, -BLOCK_X - 14, BLOCK_X + 14)
    f.z = clamp(z, -3 * BLOCK_Z - 14, 14)
  }

  private findPrompt(): Ui['prompt'] {
    const { mode } = this.ui, { pose, speed } = this.drive, v = Math.abs(speed)
    if (mode === 'walk') {
      const f = this.foot
      const spot = SPOTS.filter((s) => Math.hypot(s.x - f.x, s.z - f.z) < s.r).sort((a, b) => Math.hypot(a.x - f.x, a.z - f.z) - Math.hypot(b.x - f.x, b.z - f.z))[0]
      if (spot && f.x > SCHOOL.hall.x0) return { id: spot.id, text: spot.prompt }
      return Math.hypot(pose.x - f.x, pose.z - f.z) < 3.4 ? { id: 'in', text: 'Get in' } : null
    }
    if (mode !== 'drive' || this.lesson.state.playing || this.exam.state.active || v > 3) return null
    const north = Math.cos(pose.yaw) > 0.7
    if (inside(SCHOOL.lot, pose.x, pose.z) && pose.x > 13 && v < 1.2) return { id: 'out', text: 'Get out and walk in' }
    if (north && pose.x > 1 && pose.x < 9 && Math.abs(pose.z - PARK_Z) < 22) return { id: 'parking', text: 'Practice parking here' }
    if (north && pose.x > 1 && pose.x < 9 && Math.abs(pose.z - EXAM_START.z) < 12) return { id: 'exam', text: 'Start the driving test' }
    return null
  }

  private present(dt: number) {
    const d = this.drive, { pose } = d, { mode } = this.ui, car = this.car

    const prompt = this.findPrompt()
    if (prompt?.id !== this.ui.prompt?.id) this.emit({ prompt })
    if (mode === 'walk' && !this.visited.has('school') && inside(SCHOOL.hall, this.foot.x, this.foot.z)) { this.visited.add('school'); this.emit({ goal: this.nextGoal() }) }
    if (inside({ x0: 8, x1: 72, z0: -160, z1: -60 }, pose.x, pose.z)) void this.loadDisplays()
    if (pose.z < -330 && Math.abs(pose.x) < 40) void this.loadNeighbours()

    /* Light. The clock runs slowly while you are out. */
    if (this.todTo !== null) {
      this.tod += clamp(this.todTo - this.tod, -dt * 0.45, dt * 0.45)
      if (Math.abs(this.todTo - this.tod) < 0.001) { this.todTo = null; this.todWay = this.tod >= 1 ? -1 : 1 }
    } else if (mode !== 'intro' && !this.paused) {
      this.tod += (this.todWay * dt) / 420
      if (this.tod > 1 || this.tod < 0) { this.todWay *= -1; this.tod = clamp(this.tod, 0, 1) }
      const day = DAYS.reduce((best, v, i) => (Math.abs(v - this.tod) < Math.abs(DAYS[best] - this.tod) ? i : best), 0)
      if (day !== this.ui.day) this.emit({ day })
    }
    sampleLight(this.tod, this.light)
    const indoors = inside(CUSTOMS.hall, pose.x, pose.z)
    this.studio = damp(this.studio, indoors ? 1 : 0, 5, dt)
    this.applyLight(pose)

    /* Places */
    const toCustoms = inside({ x0: 3, x1: 31, z0: -309, z1: -276 }, pose.x, pose.z)
    this.places.update(dt, (mode === 'drive' && (toCustoms || indoors)) || !!this.berth?.leave, mode === 'walk' && Math.abs(this.foot.x - SCHOOL.door.x) < 4 && Math.abs(this.foot.z - SCHOOL.door.z) < 3.4)
    this.city.update(this.time, this.camera.position.x, this.camera.position.z)

    /* The car */
    let entrance = 0
    if (this.arrival > 0) {
      this.arrival = Math.max(0, this.arrival - dt / 1.9)
      entrance = this.arrival ** 3 * 13
      this.travel += this.arrival * this.arrival * 20 * dt
    }
    this.scan = Math.min(1, this.scan + dt / 1.25)
    this.doors = damp(this.doors, this.ui.doors ? 1 : 0, this.ui.doors ? 4 : 2.6, dt)
    const lights = 0.3 + 0.7 * this.light.night
    const braking = this.arrival > 0 && this.arrival < 0.55 || (mode === 'drive' && (this.held.has('brake') && d.speed > 0.2 || this.held.has('hand') || this.paused))
    if (car) {
      car.group.position.set(pose.x, d.onCurb ? 0.05 * Math.abs(Math.sin(this.travel * 1.3)) : 0, pose.z + entrance)
      car.group.rotation.y = pose.yaw
      car.setScan(this.scan)
      car.setDoors(this.doors)
      car.showSign(true)
      car.lean(clamp(d.pull * 0.0019, -0.024, 0.02), clamp(-d.turning * 0.0024, -0.03, 0.03))
      car.update({ travel: this.travel, steer: d.steer, lights, flare: 1 - this.studio * 0.6, brake: braking ? 1 : 0, time: this.time })
      const { glow } = this.ui.build
      if (glow && car.spec.paintable) { const c = new Color(glow); shared.uGlow.value.set(c.r, c.g, c.b, 0.9 + 1.5 * this.light.night) }
      else shared.uGlow.value.w = 0
      shared.uCar.value.set(pose.x, pose.z + entrance, pose.yaw, lights * (1 - this.studio * 0.8))
    } else shared.uCar.value.set(0, 900, 0, 0)
    this.travel = 0
    shared.uTime.value = this.time
    this.guide(dt, mode)

    this.placeCamera(dt)
    if (car) {
      this.eye.copy(this.camera.position)
      car.group.updateMatrixWorld()
      car.faceLamps(car.group.worldToLocal(this.eye).z)
    }

    const mph = Math.abs(d.speed) * MPH, walking = mode === 'walk'
    this.options.events.telemetry({
      mph, over: mph > LIMIT + 4, x: walking ? this.foot.x : pose.x, z: walking ? this.foot.z : pose.z, yaw: walking ? this.foot.yaw : pose.yaw,
      throttle: this.held.has('gas') && mode === 'drive' ? 1 : 0, slip: this.slip, hit: this.hitNow, walking,
    })
    this.hitNow = 0
  }

  /** The green line: to the next place, along the test route, or into the parking space. */
  private guide(dt: number, mode: Mode) {
    const { pose, speed } = this.drive, playing = this.lesson.state.playing || this.exam.parking
    const mph = Math.abs(speed) * MPH
    this.road.guide.value.lerp(mph > LIMIT + 12 ? GUIDE.stop : mph > LIMIT + 4 ? GUIDE.slow : GUIDE.go, 1 - Math.exp(-dt * 6))
    this.road.bay.set(BAY.x, PARK_Z, playing ? 1 : this.ui.goal === 'parking' || this.exam.state.active ? 0.6 : 0, this.lesson.state.done && playing ? 1 : 0)

    let show = 0
    if (playing) {
      show = 1
      this.line.update(PARK_PATH, 0, 1, 0.3)
    } else if (this.exam.state.active && !this.exam.state.result) {
      show = 1
      this.line.update(this.exam.path, this.exam.at + 3)
    } else if (this.ui.goal && (mode === 'drive' || mode === 'intro')) {
      this.routeAge += dt
      const [i, off] = nearest(this.route, pose.x, pose.z, this.routeAt, 60)
      if (off < 10) this.routeAt = i
      if (!this.route.length || this.routeGoal !== this.ui.goal || (off > 10 && this.routeAge > 1)) {
        this.route = this.plan(this.ui.goal, pose)
        this.routeGoal = this.ui.goal
        this.routeAt = 0
        this.routeAge = 0
      }
      show = this.routeAt < this.route.length - 4 ? 1 : 0
      this.line.update(this.route, this.routeAt + 3)
    }
    this.line.strength.value = damp(this.line.strength.value, show * (0.6 + 0.4 * this.light.night), 6, dt)
  }
  private routeGoal: PlaceId | null = null

  private plan(goal: PlaceId, pose: Pose): P2[] {
    const mark = { school: { x: 5.35, z: SCHOOL.stall.z + 12 }, customs: { x: 5.35, z: CUSTOMS.door.z + 11 }, parking: { x: 5.35, z: PARK_Z - 6 }, exam: { x: 5.35, z: EXAM_START.z } }[goal]
    const path = findRoute(pose.x, pose.z, pose.yaw, mark)
    const end = goal === 'school' ? SCHOOL.stall : goal === 'customs' ? CUSTOMS.spot : null
    if (!end) return path
    // Turn off the avenue: a quarter circle, then straight in
    const [ax, az] = path[path.length - 1], R = 9
    for (let i = 1; i <= 14; i++) {
      const u = i / 14, v = 1 - u
      path.push([v * v * ax + 2 * u * v * ax + u * u * (ax + R + 2), v * v * az + 2 * u * v * end.z + u * u * end.z])
    }
    for (let x = ax + R + 3; x < end.x; x += 1) path.push([x, end.z])
    return path
  }

  /* ------------------------------------------------------------------ camera */

  /** Starts a smooth move from wherever the camera is now. */
  private cut() {
    this.fromEye.copy(this.eye.copy(this.camera.position))
    this.fromLook.copy(this.look)
    this.fromFov = this.fov
    this.blend = 0
  }

  private placeCamera(dt: number) {
    const { pose, speed } = this.drive, { mode, view } = this.ui, aspect = this.width / this.height, tall = aspect < 0.85
    const [fx, fz] = forward(pose.yaw), cam = this.camera, o = this.orbit
    let fov: number, shift: P2 = [0, 0]
    const overhead = this.lesson.state.playing || (this.exam.parking && this.exam.state.active)

    if (!o.held && mode !== 'customs') {
      o.rest -= dt
      if (o.rest < 0) { o.yaw = damp(turnTo(0, o.yaw), 0, 3, dt); o.pitch = damp(o.pitch, 0, 3, dt) }
    }
    if (mode === 'customs' && !o.held && !this.paused) o.yaw += dt * 0.09

    if (mode === 'intro') {
      const wide = aspect < 1.25 ? 1 + (1.25 - aspect) * 0.9 : 1
      this.look.set(pose.x + 0.9, 1.75, pose.z - 3)
      this.eye.set(this.look.x - 4.2 * wide, 1.75 - 0.5 * wide, this.look.z + 10.4 * wide)
      this.eye.x = Math.max(this.eye.x, -8)
      fov = 40
      shift = tall ? [-0.04, 0.25] : [0.1, 0.1]
    } else if (mode === 'walk') {
      const f = this.foot, [lx, lz] = forward(f.yaw), c = Math.cos(f.pitch)
      this.eye.set(f.x, EYE + Math.sin(f.step * 4.4) * 0.022, f.z)
      this.look.set(f.x + lx * c * 4, this.eye.y + Math.sin(f.pitch) * 4, f.z + lz * c * 4)
      fov = tall ? 74 : 62
    } else if (mode === 'customs') {
      const a = o.yaw + 2.5, r = tall ? 8 : 6.4, up = clamp(1.35 + o.pitch * 4.2, 0.4, 4.6)
      this.look.set(pose.x, 0.62, pose.z)
      this.eye.set(clamp(pose.x + Math.sin(a) * r, CUSTOMS.hall.x0 + 0.9, CUSTOMS.hall.x1 - 0.9), up, clamp(pose.z + Math.cos(a) * r, CUSTOMS.hall.z0 + 1.5, CUSTOMS.hall.z1 - 1.5))
      fov = tall ? 58 : 46
      shift = tall ? [0, -0.16] : [-0.15, 0.02]
    } else if (overhead) {
      this.look.set(BAY.x - 2.2, 0, PARK_Z - 2.4)
      this.eye.set(BAY.x - (tall ? 4 : 5.4), tall ? 20 : 12.5, PARK_Z + (tall ? 9 : 7.5))
      fov = 42
    } else if (view === 'chase') {
      // Look where the car is going, not only where it points
      const drift = clamp(this.drive.slide * 0.03, -0.35, 0.35)
      this.camYaw += turnTo(this.camYaw, pose.yaw - drift) * (1 - Math.exp(-(2.6 + Math.min(Math.abs(speed), 14) * 0.28) * dt))
      const a = this.camYaw + o.yaw, v = Math.min(Math.abs(speed) / 38, 1), dist = (tall ? 8 : 6.1) + v * 1.3 - clamp(this.drive.pull * 0.05, -0.5, 0.5)
      const high = 2.05 + o.pitch * 7, [bx, bz] = forward(a)
      let k = 1
      while (k > 0.3 && this.blocked(pose.x - bx * dist * k, pose.z - bz * dist * k)) k -= 0.1
      this.eye.set(pose.x - bx * dist * k, high * (0.7 + 0.3 * k), pose.z - bz * dist * k)
      this.look.set(pose.x + bx * 3.5, 1.15 - o.pitch * 1.5, pose.z + bz * 3.5)
      fov = (tall ? 62 : 50) + v * 17
    } else {
      const seat = view === 'inside', a = pose.yaw + o.yaw, [lx, lz] = forward(a)
      const ahead = seat ? -0.36 : 0.25, left = seat ? 0.4 : 0, y = seat ? 0.97 : 1.3
      // Left of forward is (fz, -fx)
      this.eye.set(pose.x + fx * ahead + fz * left, y, pose.z + fz * ahead - fx * left)
      this.look.set(this.eye.x + lx * 4, y - 0.18 - o.pitch * 3, this.eye.z + lz * 4)
      fov = tall ? 80 : 64 + Math.min(Math.abs(speed) / 38, 1) * 8
    }

    if (this.shake > 0.01) { this.eye.x += Math.sin(this.time * 71) * this.shake * 0.09; this.eye.y += Math.sin(this.time * 57) * this.shake * 0.07 }
    if (mode === 'drive' && !overhead) this.eye.y += Math.sin(this.time * 31) * Math.min(Math.abs(speed), 40) * (this.drive.onCurb ? 0.0016 : 0.00012)

    this.blend = Math.min(1, this.blend + dt / 0.95)
    if (this.blend < 1) {
      const k = this.blend * this.blend * (3 - 2 * this.blend)
      this.eye.lerpVectors(this.fromEye, this.eye, k)
      this.look.lerpVectors(this.fromLook, this.look, k)
      fov = lerp(this.fromFov, fov, k)
    }
    this.fov = fov
    cam.position.copy(this.eye)
    cam.position.y = Math.max(0.35, cam.position.y)
    cam.lookAt(this.look)
    cam.fov = fov
    cam.aspect = aspect
    this.offset.x = this.blend === 1 && mode === 'intro' ? -shift[0] : damp(this.offset.x, -shift[0], 5, dt)
    this.offset.y = this.blend === 1 && mode === 'intro' ? -shift[1] : damp(this.offset.y, -shift[1], 5, dt)
    cam.setViewOffset(this.width, this.height, this.offset.x * this.width, this.offset.y * this.height, this.width, this.height)
    // Interiors need a close near plane. Streets are better off without one.
    cam.near = view === 'inside' && mode === 'drive' ? 0.06 : 0.14
    cam.updateProjectionMatrix()
  }

  private blocked(x: number, z: number) {
    if (inside(CUSTOMS.hall, this.drive.pose.x, this.drive.pose.z)) return !inside(CUSTOMS.hall, x, z, -0.6) && !inside(BAY_FLOOR, x, z)
    const [dx, dz] = offset(x, z)
    if (Math.abs(dx) < REACH || Math.abs(dz) < REACH) return false
    return this.places.solids.some((r) => inside(r, x, z, 0.4)) || inside(SCHOOL.hall, x, z, 0.4) || inside(CUSTOMS.hall, x, z, 0.4) || this.city.solids.some((r) => inside(r, x, z, 0.4))
  }

  /* ------------------------------------------------------------------- light */

  private applyLight(pose: Pose) {
    const l = this.light, u = shared, s = this.studio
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
    this.renderer.toneMappingExposure = lerp(l.exposure, 1.05, s)
    this.sun.color.copy(l.sun)
    this.sun.target.position.set(pose.x, 0, pose.z)
    this.sun.position.copy(l.sunDir).multiplyScalar(50)
    this.sun.position.y = Math.max(this.sun.position.y, 6)
    this.sun.position.add(this.sun.target.position)
    this.sun.intensity = l.sunPower * 1.1 * (1 - s)
    // One soft key light: from above in the workshop, from behind the camera at night.
    const [bx, bz] = forward(this.camYaw)
    this.studioKey.target.position.set(pose.x, 0, pose.z)
    this.studioKey.position.set(pose.x - bx * 13 * (1 - s) + 3 * s, 6, pose.z - bz * 13 * (1 - s) - 4 * s)
    this.studioKey.intensity = 1.1 * s + 1.5 * l.night * (1 - s)
    this.scene.environmentIntensity = 1 + 1.2 * Math.max(0, l.night - 0.4) * (1 - s)

    // The nearest street lamp sweeps over the paint as the car passes beneath it.
    const [dx, dz] = offset(pose.x, pose.z), ns = Math.abs(dx) < Math.abs(dz)
    const snap = (v: number) => Math.round(v / LAMP_GAP) * LAMP_GAP
    if (ns) this.lamp.position.set(pose.x - dx + Math.sign(dx || 1) * 8.8, 7.6, snap(pose.z))
    else this.lamp.position.set(snap(pose.x), 7.6, pose.z - dz + Math.sign(dz || 1) * 8.8)
    const along = ns ? pose.z - this.lamp.position.z : pose.x - this.lamp.position.x
    this.lamp.intensity = 150 * l.night * (1 - s) * smoothstep(LAMP_GAP / 2 - Math.abs(along), 0, 6)

    // The reflections only need a refresh when the light has visibly changed.
    const key = `${Math.round(this.tod * 50)}|${Math.round(s * 12)}`
    if (key === this.envKey || (this.env && performance.now() - this.envAt < 120)) return
    this.envKey = key
    this.envAt = performance.now()
    for (const p of this.envPanels) {
      p.visible = s > 0.02
      ;(p.material as MeshBasicMaterial).opacity = s
    }
    u.uStudio.value = s
    const old = this.env
    this.env = this.pmrem.fromScene(this.envScene, 0.015, 0.1, 100)
    this.scene.environment = this.env.texture
    u.uStudio.value = 0
    old?.dispose()
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.frame)
    this.resizeObserver.disconnect()
    window.removeEventListener('resize', this.resize)
    document.removeEventListener('visibilitychange', this.onVisibility)
    window.removeEventListener('keydown', this.onKey)
    window.removeEventListener('keyup', this.onKey)
    window.removeEventListener('blur', this.onBlur)
    document.removeEventListener('mousemove', this.onMouse)
    if (document.pointerLockElement === this.options.canvas) document.exitPointerLock()
    this.env?.dispose()
    this.pmrem.dispose()
    this.renderer.dispose()
  }
}
