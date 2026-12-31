import { Color, CustomToneMapping, type DepthTexture, Frustum, type BufferGeometry, type Group, type InstancedMesh, type Material, MathUtils, Matrix4, PCFShadowMap, PerspectiveCamera, Sphere, Vector3, WebGLRenderer, type Light, type Mesh, type Object3D, type ShaderMaterial, type Sprite, type Texture } from 'three'
import type { Review } from '../content'
import { FLEET, STOCK, type Build, type VehicleId } from '../fleet'
import { CAST, loadAssets, loadMoves, loadPerson, loadProps } from './assets'
import { Chase } from './chase'
import { Car } from './car'
import { Cones } from './cones'
import { Eggs, type Found, type Trick } from './eggs'
import { DrillRun, DRILLS, fits, IDLE, type DrillId, type DrillState } from './drills'
import { Tyres } from './effects'
import { Dog, loadDog } from './dog'
import { allProps } from './events'
import { sampleProp } from './props'
import { handset } from './surprises'
import { Exam, QUIET, type ExamState } from './exam'
import { GuideLine, SpaceMark } from './ground'
import { BAY_FLOOR, BLOCK_X, BLOCK_Z, CUSTOMS, findRoute, inside, LIMIT, nearest, offset, onRoad, PARK_Z, REACH, SCHOOL, YARD, type P2, type Rect } from './map'
import { LOOKS, TODAY } from './palette'
import { People, type Person } from './people'
import { CAR, corners, Drive, MPH, placeFrom, walkClear, type Impact, type Pose } from './physics'
import './film'
import { card, sharpenFacades, type Facades } from './buildings'
import { BIKES, SEAT, SPOTS, type SpotId } from './places'
import { lotAt, turnIn } from './route'
import { Fold } from './fold'
import { Giants, type Fight } from './giants'
import { loadTitans } from './titans'
import { shared } from './shared'
import type { Stowaway } from './dino'
import type { Era, Tale } from './era'
import { nausea, SICK, Sick, type Nausea } from './sick'
import { Stage } from './stage'
import { Times, type Where } from './times'
import { breathe, nextFrame } from './build'
import { Meter } from './meter'
import { Pace } from './pace'
import { Upscale } from './upscale'
import { River } from './river'
import { Small } from './small'
import { Heist } from './heist'
import { Quake } from './quake'
import { Snore } from './doze'
import { Donut } from './donut'
import type { Cry, Adventure, Host, Now } from './adventure'
import { Moon } from './moon'
import { Movie } from './movie'
import { Sunken } from './sunken'
import { Ufo } from './ufo'
import { Traffic } from './traffic'

/** The way the street runs that a car stands on, in the direction the car faces. */
const streetYaw = (p: Pose) => { const [dx, dz] = offset(p.x, p.z), base = Math.abs(dx) < Math.abs(dz) ? 0 : Math.PI / 2; return Math.cos(p.yaw - base) < 0 ? base + Math.PI : base }

/** Seconds of the camera's way into the workshop and out of it. */
/** Seconds: the car rolling up to the workshop, the camera going round it inside, and the car rolling out again. */
const ARRIVE = 1.9, ENTER = 4.6, LEAVE = 2.4

export type Mode = 'drive' | 'walk' | 'customs'
export type View = 'chase' | 'hood' | 'inside'
export type PlaceId = 'school' | 'customs' | 'yard' | 'exam'
export type Action = 'moon' | 'out' | 'in' | 'yard' | 'parallel' | SpotId
/** `dash` is the Run button for fingers: it runs where the stick points, or ahead. */
export type Key = 'gas' | 'brake' | 'left' | 'right' | 'hand' | 'run' | 'dash'

export interface Telemetry {
  mph: number; over: boolean; x: number; z: number; yaw: number; throttle: number; slip: number; hit: number; walking: boolean; blink: number
  /** 0 to 1, how bad the examiner feels. */
  sick: number
  /** 0 to 1, how close the time machine is to its jump, and how bright its flash is. */
  charge: number
  bang: number
  /** 0 to 1: the horn, an earthquake, someone who snores. */
  horn: number
  quake: number
  snore: number
  /** A phone that rings, and music on the street. */
  ring: number
  music: number
  /** 0 to 1, how close a siren is. */
  siren: number
  /** 0 to 1, how close a helicopter is. */
  rotor: number
  /** Battery or air that is left, how loud the flood is, and whether the ears are under water. */
  tank: number
  roar: number
  /** One noise that a story makes now. */
  cry: Cry | null
  deep: boolean
  /** The way to the marked spot, and how far along it the car is. */
  route: P2[] | null
  at: number
}
export interface Ui {
  mode: Mode
  /** The headline is up and the car waits for its driver. */
  intro: boolean
  veil: boolean
  /** The camera tells the story for a moment: black bars, no panels. */
  film: boolean
  prompt: { id: Action; text: string } | null
  view: View
  vehicle: VehicleId
  loading: boolean
  build: Build
  doors: boolean
  look: number
  blink: number
  drill: DrillState
  exam: ExamState
  waypoint: { x: number; z: number } | null
  /** Something hidden that has just been found. */
  egg: Found | null
  /** Which time the visitor is in. */
  era: Where
  /** What to do now, in the middle of a story. */
  hint: string | null
  /** A mirror shows what is behind the car. */
  mirror: boolean
  /** How much the police want this driver, in stars, and what the news calls it. */
  wanted: { stars: number; live?: string } | null
  /** Under water: in the car, or without it. */
  dive: 'sub' | 'swim' | null
  fight: Fight | null
}
export interface EngineOptions {
  canvas: HTMLCanvasElement
  base: string
  reviews: Review[]
  events: { progress(share: number): void; ready(): void; telemetry(t: Telemetry): void; ui(state: Ui): void; open(spot: SpotId): void }
}

const GUIDE = { go: new Color('#3df5b0'), slow: new Color('#ffc72c'), stop: new Color('#ff3b30') }
const KEYS: Record<string, Key> = {
  KeyW: 'gas', ArrowUp: 'gas', KeyS: 'brake', ArrowDown: 'brake', KeyA: 'left', ArrowLeft: 'left', KeyJ: 'left', KeyD: 'right', ArrowRight: 'right', KeyL: 'right',
  Space: 'hand', ShiftLeft: 'run', ShiftRight: 'run',
}
const EYE = 1.64
/**
 * Sharpness steps, as a share of what the screen could show. A fast graphics card draws more than that, which calms edges
 * and fine patterns while the car moves. Devices that cannot keep up draw less.
 */
const SHARP = [1.4, 1.2, 1, 0.85, 0.72, 0.6, 0.5], USUAL = 2, NO_SHADOWS = SHARP.length - 1
/** The most pixels drawn per frame, about 1440p, and the most per point of the page. */
const PIXELS = 3_700_000, DENSE = 1.6
/** Pixels per point of the page on the canvas of a phone. The city is drawn with fewer and then stretched, see upscale.ts. */
const FINE = 2.25
/** Where the last visit left the sharpness, so that nobody starts with a slow picture again. */
const KEPT = 'la-sharpness-3', KEPT_TOUCH = 'la-sharpness-touch-1'
/** Milliseconds per frame that may go into preparing what comes next. */
const SPARE = 4
const { damp, clamp, lerp } = MathUtils
interface RenderItem { id: number; object: Object3D; geometry: BufferGeometry; material: Material; groupOrder: number; renderOrder: number; z: number }
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
/** The car has stood still for this long when the film cuts to the window. */
const BEAT = 0.55
const forward = (yaw: number): P2 => [-Math.sin(yaw), -Math.cos(yaw)]

export class Engine {
  private readonly renderer: WebGLRenderer
  private readonly camera = new PerspectiveCamera(40, 1, 0.14, 9000)
  private stage!: Stage
  private facades!: Facades
  private traffic!: Traffic
  private people!: People
  private exam!: Exam
  private line!: GuideLine
  private mark!: SpaceMark
  /** The motorcycles in the school. Heavy models, so only there when someone could see them. */
  private readonly bikes: Group[] = []
  private readonly view = new Vector3()
  private readonly tyres = new Tyres()
  private readonly cones = new Cones()
  private readonly sick = new Sick()
  /** Where the examiner's bad moment is, and whether the camera has turned to it. */
  private ill: number | null = null
  private nausea?: Nausea
  private readonly eggs = new Eggs((found, trick) => this.reveal(found, trick))
  private readonly quake = new Quake()
  private readonly snore = new Snore()
  private dog: Dog | null = null
  private readonly handset = handset()
  private call = 0
  private donut!: Donut
  private giants!: Giants
  private stories: Adventure[] = []
  private heist!: Heist
  /** A story holds the school's front door open. */
  private gate = false
  private moon!: Moon
  private sunken!: Sunken
  /** The one that is going on. */
  private story: Adventure | null = null
  /** How flat the visitor's car is, and how fast that changes. It springs back. */
  private squash = { k: 0, v: 0, held: 0 }
  /** Seconds that the horn still sounds. */
  private horned = 0
  private eggLeft = 0
  private times!: Times
  private party = false
  private ready = false

  private readonly ui: Ui = {
    mode: 'drive', intro: true, veil: false, film: false, prompt: null, view: 'chase', vehicle: 'centenario', loading: true, build: { ...STOCK }, doors: false, look: 0, blink: 0,
    drill: { ...IDLE }, exam: QUIET, waypoint: null, egg: null, era: 'now', hint: null, mirror: false, wanted: null, dive: null, fight: null,
  }

  private time = 0
  private last = 0
  private frame = 0
  private width = 1
  private height = 1

  private readonly drive = new Drive()
  private readonly held = new Set<Key>()
  private paused = false
  private shake = 0
  private readonly cars = new Map<VehicleId, Promise<Car>>()
  private car?: Car
  private scan = 1
  private doors = 0
  private studio = 0
  /** Turn signals switch themselves off after the turn. */
  private blinkFrom = 0
  private blinkTurned = false
  private folk: Person[] = []

  /* On foot */
  private readonly foot = { x: 0, z: 0, yaw: 0, pitch: 0, step: 0 }

  /** The short film in front of the workshop, on the way in or out. The change of place itself is hidden behind a fade. */
  private clip: { from: Pose; t: number; out: boolean; /** Speed at the start, in m/s. */ v: number } | null = null
  /** How far the camera has come on its way round the car in the workshop. */
  private swing = 1
  /** Seconds the camera takes for its current move. */
  private span = 1
  /** Seconds of film left. Any key or click hurries it along. */
  private reel = 0
  private hurry = 1
  /** Share of its full distance that the camera behind the car has room for. */
  private boom = 1

  private readonly drill = new DrillRun()
  private coneHits = 0
  private route: P2[] = []
  /** A story has laid out the way, and nobody else changes it. */
  private guided = false
  private routeAt = 0
  private routeAge = 9

  /* Camera */
  private camYaw = 0
  private readonly orbit = { yaw: 0, pitch: 0, held: false, rest: 0 }
  private readonly eye = new Vector3()
  private readonly look = new Vector3()
  private readonly fromEye = new Vector3()
  private readonly fromLook = new Vector3()
  private readonly focus = new Vector3()
  private fromFov = 40
  private fov = 40
  private blend = 1
  private readonly offset = { x: 0, y: 0 }

  /** Phones and tablets. Their graphics chips slow down whenever they have little to do, so only a try shows what they can do. */
  private readonly touch = window.matchMedia('(pointer: coarse)').matches
  private readonly kept = this.touch ? KEPT_TOUCH : KEPT
  private readonly upscale: Upscale | null
  private level = USUAL
  private readonly locked?: number
  private samples: number[] = []
  private readonly meter: Meter
  private readonly pace = new Pace()
  /** Things that are being loaded, and until when that may still slow the picture down. */
  private busy = 0
  private calmAt = 0
  private readonly resizeObserver: ResizeObserver
  private disposed = false

  constructor(private readonly options: EngineOptions) {
    const { canvas } = options
    this.renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false })
    this.renderer.toneMapping = CustomToneMapping
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false
    const query = new URLSearchParams(location.search), wanted = query.get('quality')
    if (wanted !== null) this.level = this.locked = clamp((Number(wanted) || 0) + USUAL, 0, SHARP.length - 1)
    else {
      if (this.touch) this.level = USUAL + 1
      // Private windows may refuse
      try { this.level = clamp(Number(localStorage.getItem(this.kept) ?? this.level) || 0, 0, SHARP.length - 1) } catch { /* starts as usual */ }
      // One bad day, a hot phone or a low battery, does not count for the next visit
      if (this.touch) this.level = Math.min(this.level, USUAL + 2)
    }
    this.upscale = this.touch ? new Upscale(this.renderer) : null
    this.renderer.setOpaqueSort(this.nearFirst)
    // Asking whether a shader was built right makes the processor wait for the graphics card
    this.renderer.debug.checkShaderErrors = query.get('debug') === 'check'
    card.renderer = this.renderer
    card.pause = async () => { await this.frameEnd(); return !this.disposed }
    this.meter = new Meter(this.renderer.getContext() as WebGL2RenderingContext)

    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(canvas)
    window.addEventListener('resize', this.resize)
    document.addEventListener('visibilitychange', this.onVisibility)
    window.addEventListener('keydown', this.onKey)
    window.addEventListener('keyup', this.onKey)
    window.addEventListener('blur', this.onBlur)
    document.addEventListener('mousemove', this.onMouse)
  }

  /** Loads and prepares the whole city first. Nothing has to be fetched or compiled once the car moves. */
  async start() {
    const { base, reviews, events } = this.options, coarse = window.matchMedia('(pointer: coarse)').matches
    const [assets, car] = await Promise.all([loadAssets(base, (share) => events.progress(share * 0.8)), this.load('centenario')])
    if (this.disposed) return
    this.facades = assets.facades
    const stage = new Stage(this.renderer)
    await stage.build(assets, reviews)
    this.traffic = new Traffic(assets.traffic)
    await breathe()
    this.people = new People(assets, coarse ? 8 : 20)
    await breathe()
    if (this.disposed) return stage.dispose()
    this.stage = stage
    this.donut = new Donut(this.stage.scene.getObjectByName('donut')!, this.traffic)
    await breathe()
    this.moon = new Moon((thing) => this.working(this.show(thing, true)))
    this.sunken = new Sunken((thing) => this.working(this.show(thing, true)))
    this.giants = new Giants(() => this.working(loadTitans(base).then(async (all) => { for (const g of [all.robot, all.monster]) await this.show(g.object, true); return all })))
    await breathe()
    this.heist = new Heist(this.people, this.traffic, (thing) => this.working(this.show(thing, true)), async () => { for (const role of ['m2', 'guard'] as const) if (!this.people.has(role)) this.people.arrive(role, await loadPerson(base, role)) })
    await breathe()
    this.stories = [new Ufo(), new Movie(this.people, this.traffic), this.moon, new Fold(this.stage.scene, this.stage.sky, this.stage.sun), new Chase(this.traffic), this.sunken, this.giants, new River(assets, (thing) => this.working(this.show(thing, true)), () => this.ui.build.paint), new Small((thing) => this.working(this.show(thing, true)), (open) => { this.gate = open }), this.heist]
    await breathe()
    this.exam = new Exam(this.traffic, this.people, this.cones)
    this.times = new Times(base, { assets, people: this.people, show: (thing, big) => this.show(thing, big), swap: (era, start) => this.changeTime(era, start), emit: (change) => this.emit(change), done: (speed) => this.arriveInTime(speed) })
    this.line = new GuideLine(this.stage.ground.guide)
    this.mark = new SpaceMark(this.stage.ground)
    const { scene } = this.stage
    this.traffic.seen = (x, z) => { this.ball.center.set(x, 0.7, z); return this.frustum.intersectsSphere(this.ball) }
    scene.add(this.traffic.group, this.people.group, this.tyres.group, this.cones.mesh, this.line.mesh, this.mark.group, this.exam.props, this.eggs.group, this.sick.group, this.quake.group, this.snore.group, this.handset, this.donut.shade, this.times.fx.group, ...this.stories.map((s) => s.group))
    await breathe()
    if (this.disposed) return
    car.setBuild(this.ui.build)
    scene.add(car.group)
    this.car = car
    this.beginExam(true)
    events.progress(0.88)
    this.stage.setShadows(this.level < NO_SHADOWS, false)
    await this.warm(scene)
    if (this.disposed) return
    events.progress(1)
    this.resize()
    // The first pictures in full size take longer, so nobody sees them yet
    for (let i = 0; i < 3; i++) {
      this.step(1 / 60)
      this.present(1 / 60)
      this.renderer.shadowMap.needsUpdate = this.stage.shadows && !(i % 2)
      this.renderer.render(this.stage.scene, this.camera)
      await this.calm()
      if (this.disposed) return
    }
    this.ready = true
    this.emit({ loading: false })
    this.frame = requestAnimationFrame(this.tick)
    events.ready()
    void this.working(this.finish(coarse)).catch((error) => console.warn('Part of the city is missing.', error))
  }

  /** The rest of the city, in small steps between frames: more people, the motorcycles, and the cars LA Customs can bring out. */
  private async finish(coarse: boolean) {
    const { base } = this.options, { people } = this, furniture = loadProps(base)
    furniture.catch(() => {})
    await sharpenFacades(base, this.facades, this.renderer, async () => { await this.calm(); return !this.disposed }).catch((error) => console.warn('The buildings stay a little soft.', error))
    if (this.disposed) return
    const props = await furniture
    await this.upload(props, this.calm)
    if (this.disposed) return
    const group = this.stage.props.fill(props)
    this.stage.props.update(this.camera.position)
    await this.renderer.compileAsync(group, this.camera, this.stage.scene)
    await this.frameEnd()
    if (this.disposed) return
    await this.draw(group, this.calm)
    if (this.disposed) return
    this.stage.props.group.add(group)
    void loadMoves(base).then((m) => people.learn(m), () => {})
    void loadDog(base).then(async (body) => { const dog = new Dog(body); await this.show(dog.object); if (this.disposed) return; this.people.group.add(dog.object); this.exam.dog = this.dog = dog }).catch(() => {})
    for (const role of CAST) {
      if (people.has(role)) continue
      const scene = await loadPerson(base, role)
      await this.upload(scene, this.calm)
      if (this.disposed) return
      people.arrive(role, scene)
    }
    people.open()
    if (!coarse) for (const b of BIKES) {
      const bike = await this.prepare(b.id)
      if (this.disposed) return
      if (!bike) continue
      bike.group.position.set(b.x, 0.12, b.z)
      bike.group.rotation.y = b.yaw
      bike.update({ travel: 0, steer: 0.25, lights: 0, flare: 0, brake: 0, time: 0 })
      this.stage.scene.add(bike.group)
      this.bikes.push(bike.group)
    }
    this.stocked = true
    void this.stock()
  }
  /** Counts something that loads. Slow frames in the meantime say nothing about the device. */
  private async working<T>(job: Promise<T>): Promise<T> {
    this.busy++
    try { return await job } finally { this.busy--; this.calmAt = performance.now() + 1500 }
  }
  private stocked = false
  /** The rest of the garage is only fetched for those who come to LA Customs, one car after the other. */
  private async stock() {
    if (!this.stocked) return
    this.stocked = false
    for (const v of FLEET) {
      if (v.bike) continue
      if (this.disposed || this.ui.mode !== 'customs') break
      await this.calm()
      await this.prepare(v.id, this.indoors)
    }
    this.stocked = true
  }

  /** Shows everything to the graphics card once, very small. */
  private async warm(scene: Object3D) {
    const props = allProps(), hidden: Object3D[] = [], culled: Object3D[] = []
    props.add(sampleProp())
    scene.add(props)
    this.step(1 / 60)
    this.present(1 / 60)
    this.renderer.shadowMap.needsUpdate = true
    scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true } if (o.frustumCulled) { culled.push(o); o.frustumCulled = false } })
    await this.renderer.compileAsync(scene, this.camera)
    await this.upload(scene, breathe)
    if (this.disposed) return
    // On the canvas itself, behind the loading screen: another target would need its own set of shaders
    this.renderer.setPixelRatio(1)
    this.renderer.setSize(64, 64, false)
    // The first use of a shader waits until it is built, so each has a turn before everything is drawn at once
    const seen = new Set<unknown>(), meshes: Object3D[] = [], first: Object3D[] = []
    scene.traverse((o) => {
      const m = (o as Mesh).material
      if (!m || (o as unknown as Light).isLight) return
      meshes.push(o)
      if (![m].flat().every((one) => seen.has(one))) { first.push(o); for (const one of [m].flat()) seen.add(one) }
    })
    const layers = meshes.map((o) => o.layers.mask)
    for (const o of meshes) o.layers.mask = 0
    for (let i = 0; i < first.length && !this.disposed; i += 8) {
      const some = first.slice(i, i + 8)
      for (const o of some) o.layers.mask = 1
      this.renderer.render(this.stage.scene, this.camera)
      for (const o of some) o.layers.mask = 0
      await breathe(12)
    }
    meshes.forEach((o, i) => { o.layers.mask = layers[i] })
    if (this.disposed) return
    this.renderer.shadowMap.needsUpdate = true
    this.renderer.render(this.stage.scene, this.camera)
    for (const o of hidden) o.visible = false
    for (const o of culled) o.frustumCulled = true
    scene.remove(props)
  }

  private readonly frameEnd = nextFrame
  /** The short films at LA Customs. Nothing else may get in their way. */
  private get filming() { return !!this.clip || (this.ui.mode === 'customs' && (this.ui.film || this.ui.veil)) }
  /**
   * The next moment for work in the background: not during a film at LA Customs, nor before the graphics card is done with
   * what it got last. The processor alone cannot tell how busy the card is.
   */
  private readonly calm = () => this.lull(false)
  /** The same for cars nobody has asked for yet. They only move while the visitor is in the workshop. */
  private readonly indoors = () => this.lull(true)
  private async lull(workshop: boolean) {
    const held = () => this.filming || (workshop && this.ui.mode !== 'customs' && !this.ui.loading)
    const gl = this.renderer.getContext() as WebGL2RenderingContext, done = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
    const since = performance.now(), wait = held() && this.busy > 0
    if (wait) this.busy--
    do await this.frameEnd()
    while (!this.disposed && (held() || (done && performance.now() - since < 400 && gl.getSyncParameter(done, gl.SYNC_STATUS) !== gl.SIGNALED)))
    if (wait) this.busy++
    gl.deleteSync(done)
  }
  /** Sends the pictures of a model to the graphics card, one at a time. */
  private async upload(root: Object3D, pause = this.frameEnd as () => Promise<unknown>) {
    const textures = new Set<Texture>()
    root.traverse((o) => { const m = (o as Mesh).material; if (m) for (const one of [m].flat()) for (const v of [...Object.values(one), ...Object.values((one as ShaderMaterial).uniforms ?? ({} as Record<string, { value: unknown }>)).map((u) => u?.value)]) if ((v as Texture | null)?.isTexture && !(v as Texture).isRenderTargetTexture && !(v as DepthTexture).isDepthTexture && (v as Texture).image) textures.add(v as Texture) })
    for (const t of textures) {
      if (this.disposed) return
      await pause()
      if (t.version && !this.renderer.properties.has(t) && (t.image instanceof ImageBitmap || t.image instanceof HTMLCanvasElement) && t.image.width * t.image.height > 9e5) await this.strips(t, t.image, pause)
      else this.renderer.initTexture(t)
    }
  }
  /** A large picture goes over in strips, one per frame. */
  private async strips(t: Texture, image: ImageBitmap | HTMLCanvasElement, pause: () => Promise<unknown>) {
    const { renderer } = this, { state } = renderer, gl = renderer.getContext() as WebGL2RenderingContext, { width, height } = image, rows = Math.max(64, Math.round(8e5 / width)), over = t.flipY && !(image instanceof ImageBitmap)
    // Only the room for it, without the picture
    t.source.dataReady = false
    renderer.initTexture(t)
    t.source.dataReady = true
    const { __webglTexture: to } = renderer.properties.get(t) as { __webglTexture: WebGLTexture }
    for (let y = 0; y < height; y += rows) {
      const high = Math.min(rows, height - y), strip = await createImageBitmap(image, 0, over ? height - y - high : y, width, high, { imageOrientation: over ? 'flipY' : 'from-image', premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
      if (y) await pause()
      if (this.disposed) return
      state.bindTexture(gl.TEXTURE_2D, to)
      state.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
      state.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
      state.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, gl.RGBA, gl.UNSIGNED_BYTE, strip)
      if (y + rows >= height && t.generateMipmaps) gl.generateMipmap(gl.TEXTURE_2D)
      strip.close()
    }
  }
  private readonly prepared = new Map<VehicleId, Promise<Car | null>>()
  /** A vehicle that can be shown without a hitch: loaded, compiled, and drawn once in a corner of a few pixels. */
  private prepare(id: VehicleId, pause = this.calm) {
    let job = this.prepared.get(id)
    if (!job) {
      job = this.working(this.load(id).then(async (car) => {
        if (car === this.car) return car
        car.setBuild(this.ui.build)
        await this.upload(car.group, pause)
        await this.renderer.compileAsync(car.group, this.camera, this.stage.scene)
        await this.draw(car.group, pause)
        car.setBuild(this.ui.build)
        return car
      })).catch(() => { this.prepared.delete(id); return null })
      this.prepared.set(id, job)
    }
    return job
  }
  /** Gets something new onto the graphics card without a hitch. A whole world is drawn piece by piece. */
  private async show(thing: Object3D, big = false) {
    await this.upload(thing, this.calm)
    await this.compile(thing)
    if (this.disposed) return
    if (big) return this.draw(thing, this.calm)
    await this.frameEnd()
    if (!this.disposed) this.sketch(thing)
  }
  /** Builds the shaders one after the other. All at once would keep the graphics card from showing any pictures. */
  private async compile(thing: Object3D) {
    const first = new Map<string, Object3D>(), jobs: Promise<unknown>[] = []
    thing.traverse((o) => {
      const { material, isInstancedMesh, isSkinnedMesh } = o as InstancedMesh & { isSkinnedMesh?: boolean }
      if (material) first.set([[material].flat().map((m) => (m as Material).uuid), isInstancedMesh, isSkinnedMesh].join(), o)
    })
    for (const o of first.values()) {
      await this.calm()
      if (this.disposed) return
      const { children } = o
      o.children = []
      jobs.push(this.renderer.compileAsync(o, this.camera, this.stage.scene))
      o.children = children
    }
    await Promise.all(jobs)
  }
  /** Draws every part once in a corner, as many per frame as there is time for. Parts seen before in the same dress are skipped. */
  private readonly drawn = new WeakMap<Object3D, unknown>()
  private async draw(thing: Object3D, pause = this.frameEnd as () => Promise<unknown>) {
    const parts: Object3D[] = []
    thing.traverse((o) => { if (((o as Mesh).isMesh || (o as Sprite).isSprite) && this.drawn.get(o) !== (o as Mesh).material) parts.push(o) })
    let start = -1e9
    for (const o of parts) {
      if (performance.now() - start > SPARE) { await pause(); start = performance.now() }
      if (this.disposed) return
      // Its children have their own turn
      const { parent, children } = o, at = parent?.children.indexOf(o) ?? -1
      o.children = []
      this.sketch(o)
      o.children = children
      this.drawn.set(o, (o as Mesh).material)
      if (parent) { o.parent = parent; parent.children.splice(at, 0, o) }
    }
  }
  private sketch(group: Object3D) {
    const { renderer } = this, { scene } = this.stage, others = scene.children.filter((o) => o.visible && !(o as Light).isLight), culled: Object3D[] = [], hidden: Object3D[] = []
    for (const o of others) o.visible = false
    // Parts that are off for now, such as a wing, are drawn too
    group.traverse((o) => {
      if (o.frustumCulled) { culled.push(o); o.frustumCulled = false }
      if (!o.visible) { hidden.push(o); o.visible = true }
    })
    scene.add(group)
    renderer.setScissorTest(true)
    renderer.setScissor(0, 0, 4, 4)
    renderer.setViewport(0, 0, 4, 4)
    renderer.render(scene, this.camera)
    renderer.setScissorTest(false)
    renderer.setViewport(0, 0, this.width, this.height)
    scene.remove(group)
    for (const o of culled) o.frustumCulled = true
    for (const o of hidden) o.visible = false
    for (const o of others) o.visible = true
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

  private emit(change: Partial<Ui>) {
    Object.assign(this.ui, change)
    this.options.events.ui({ ...this.ui })
  }

  /* ---------------------------------------------------------------- controls */

  private readonly onKey = (e: KeyboardEvent) => {
    const down = e.type === 'keydown', bare = !!this.story?.bare, key = KEYS[e.code] ?? (bare ? ({ ArrowLeft: 'left', ArrowRight: 'right' } as const)[e.code as 'ArrowLeft'] : undefined) ?? (e.code === 'KeyF' && (this.story?.armed || e.type === 'keyup') ? 'run' : undefined)
    if (!down) { if (key) this.held.delete(key); return }
    if (this.reel && !e.repeat && this.ill === null) this.hurry = 4
    if (this.ready && !this.paused && !e.repeat && this.free) this.eggs.key(e.code)
    const el = e.target as HTMLElement
    if (!this.ready || this.paused || e.metaKey || e.ctrlKey || e.altKey || el.closest?.('input, textarea, select, [role="dialog"]')) return
    // Space and Enter belong to a focused button until the visitor starts to drive.
    if (key === 'hand' && el.closest?.('button, a')) return
    // While driving, the arrows are the turn signals and A and D steer. J and L do the same on keyboards without arrows
    const side = e.code === 'ArrowLeft' || e.code === 'KeyJ' ? 1 : e.code === 'ArrowRight' || e.code === 'KeyL' ? -1 : 0
    if (this.ui.mode === 'drive' && side && !bare) {
      e.preventDefault()
      if (el.closest?.('button')) el.blur()
      if (!e.repeat) this.signal(side)
      return
    }
    if (key) {
      if (key !== 'run') e.preventDefault()
      if (el.closest?.('button')) el.blur()
      if (key === 'gas') this.begin()
      return void this.held.add(key)
    }
    if (e.repeat || bare) return
    if (e.code === 'KeyF' || (e.code === 'KeyE' && this.ui.mode === 'walk')) this.act()
    else if (e.code === 'KeyQ') this.signal(1)
    else if (e.code === 'KeyE') this.signal(-1)
    if (e.code === 'KeyC') this.cycleView()
    if (e.code === 'KeyH') this.horn()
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
    if (on) { this.held.add(key); if (key === 'gas') this.begin() } else this.held.delete(key)
  }
  /** Where the thumb holds the stick: x to the right, y ahead, both up to 1. */
  steer(x: number, y: number) { this.stick.x = x; this.stick.y = y }
  private readonly stick = { x: 0, y: 0 }
  private get side() { const h = this.held; return clamp((h.has('right') ? 1 : 0) - (h.has('left') ? 1 : 0) + this.stick.x, -1, 1) }
  private get ahead() {
    const h = this.held, y = (h.has('gas') ? 1 : 0) - (h.has('brake') ? 1 : 0) + this.stick.y
    return h.has('dash') && !y && !this.side ? 1 : clamp(y, -1, 1)
  }
  /** Turn signals: 1 is left, -1 is right. The same key again switches them off. */
  signal(side: number) {
    if (this.ui.mode !== 'drive') return
    this.begin()
    this.blinkFrom = this.drive.pose.yaw
    this.blinkTurned = false
    this.emit({ blink: this.ui.blink === side ? 0 : side })
  }
  /** While a panel is open the car coasts to a stop and keys belong to the page. */
  pause(on: boolean) {
    this.paused = on
    if (on) { this.held.clear(); if (document.pointerLockElement) document.exitPointerLock() }
  }

  /** The headline goes, the test starts. */
  begin() {
    if (!this.ui.intro || !this.ready) return
    this.cut(2.4)
    this.camYaw = this.drive.pose.yaw
    this.emit({ intro: false })
  }

  horn() {
    if (this.ui.mode !== 'drive' || !this.ready || this.ui.veil) return
    this.horned = 0.32
    if (this.stowaway?.hatched) this.squeak = true
    this.story?.heard?.()
    if (this.times.era || this.times.trip) return
    this.exam.honk()
    // The same sign wakes something else at night
    if (this.free && this.giants.asleep(this.stage.light.night)) {
      const answer = this.giants.honk(this.time, this.drive.pose)
      if (answer) this.shake = Math.max(this.shake, answer * 0.3)
      if (answer === 1) this.host.tell('Something growled', 'That was not a subway. Honk again.', 5)
      return
    }
    if (!this.idle || !this.quake.honk(this.time, this.drive.pose)) return
    this.traffic.evacuate()
    this.people.panic = true
    this.held.clear()
    this.orbit.yaw = this.orbit.pitch = 0
    this.setWaypoint(null)
    this.roll(99)
    this.emit({ prompt: null, view: 'chase', blink: 0, egg: null })
  }
  /** What a story may do with the rest of the game. */
  private readonly host: Host = ((e) => ({
    drive: e.drive,
    film: (on) => { e.held.clear(); e.orbit.yaw = e.orbit.pitch = 0; if (on) { e.roll(99); e.emit({ prompt: null, view: 'chase', blink: 0, egg: null }) } else { e.reel = 0; e.camYaw = e.drive.pose.yaw; e.blend = 1; e.emit({ film: false }) } },
    tell: (title, text, seconds = 7) => { e.eggLeft = seconds; e.emit({ egg: { title, text } }) },
    hint: (hint) => { if (hint !== e.ui.hint) e.emit({ hint }) },
    fight: (f) => { const g = e.ui.fight; if (!f || !g ? f !== g : f.me !== g.me || f.foe !== g.foe || f.beam !== g.beam || f.arms?.heat !== g.arms?.heat || f.arms?.ready !== g.arms?.ready || f.arms?.jammed !== g.arms?.jammed) e.emit({ fight: f }) },
    fade: (jump) => { const { story } = e; e.behind(() => { if (e.story === story) jump() }, false, true, true) },
    shake: (force) => { e.shake = Math.max(e.shake, force) },
    bang: (force) => { e.hitNow = Math.max(e.hitNow, force) },
    evacuate: () => { e.traffic.evacuate(); e.people.away = true; e.setWaypoint(null) },
    travel: (era, start) => e.times.visit(era, start),
    wanted: (stars, live) => e.emit({ wanted: { stars, live } }),
    guide: (path) => { e.setWaypoint(null); if (path) { const [x, z] = path[path.length - 1]; e.guided = true; e.route = path; e.emit({ waypoint: { x, z } }) } },
    light: (look) => { e.lent ??= { look: e.ui.look, paint: e.ui.build.paint }; e.setLook(look, true) },
    paint: (paint) => { e.lent ??= { look: e.ui.look, paint: e.ui.build.paint }; if (e.car?.spec.paintable) e.setBuild({ paint }) },
    over: () => e.endStory(),
  } satisfies Host))(this)
  private narrate(dt: number, hit: Impact | null) {
    const { held } = this, now: Now = { time: this.time, blink: this.ui.blink, hit, gas: held.has('gas'), brake: held.has('brake'), side: this.side, ahead: this.ahead, hand: held.has('hand'), fire: held.has('run') || held.has('dash'), veil: this.ui.veil, timed: !!this.car?.spec.time }
    if (this.story) this.story.update(dt, now, this.host)
    else if (this.free && this.ui.mode === 'drive') for (const s of this.stories) if (s.watch(dt, this.drive, now, this.stage.light.night)) { this.story = s; s.begin(this.host); break }
  }
  /** What a story has changed about the light and the car, as it was before. */
  private lent: { look: number; paint: string } | null = null
  private endStory() {
    if (!this.story) return
    this.story.reset()
    this.story = null
    if (this.lent) { const { look, paint } = this.lent; this.lent = null; this.setLook(look, true); if (paint !== this.ui.build.paint) this.setBuild({ paint }) }
    if (this.guided) this.setWaypoint(null)
    this.people.away = false
    this.reel = 0
    this.camYaw = this.drive.pose.yaw
    this.blend = 1
    this.boom = 1
    this.emit({ hint: null, fight: null, film: false, wanted: null })
  }

  /** What the doughnut does on its way through town. */
  private runaway(dt: number, hit: Impact | null) {
    const { donut, squash } = this, d = this.drive
    if (hit && this.idle && donut.knock(hit, d.pose)) { this.stage.redraw(); this.held.clear(); this.orbit.yaw = this.orbit.pitch = 0; this.roll(99); this.emit({ prompt: null, view: 'chase', blink: 0, egg: null }) }
    const news = donut.update(dt, d.pose), n = donut.flat.length
    if (donut.phase) this.shake = Math.max(this.shake, donut.phase === 'down' ? 0 : 0.12)
    if (news === 'go') {
      this.reel = 0
      this.camYaw = d.pose.yaw
      this.blend = 1
      this.eggLeft = 6
      this.emit({ film: false, egg: { title: 'It’s only a doughnut', text: 'A two-ton doughnut, on its way downtown. After it!' } })
    } else if (news === 'down') {
      this.eggLeft = 9
      this.emit({ egg: { title: `${n} ${n === 1 ? 'car' : 'cars'} flattened`, text: 'Nobody saw you hit that shop. Drive away slowly and act normal.' } })
    } else if (news === 'squash' && !squash.held) { squash.held = 1.2; squash.k = 1; squash.v = 0; this.shake = 1; this.hitNow = 9; d.speed *= 0.2 }
    // Flat for a moment, then back into shape with a wobble
    squash.held = Math.max(0, squash.held - dt)
    if (squash.held > 0.5) squash.k = 1
    else if (squash.k || squash.v) { squash.v += (-squash.k * 260 - squash.v * 7) * dt; squash.k += squash.v * dt; if (Math.abs(squash.k) + Math.abs(squash.v) < 0.01) squash.k = squash.v = 0 }
  }
  /** What the earthquake wants from the rest of the game. */
  private tremble(dt: number) {
    const { quake } = this, d = this.drive
    if (!quake.phase) return
    const news = quake.update(dt, d.pose)
    this.shake = Math.max(this.shake, quake.force * (quake.holds ? 0.45 : 0.3))
    if (quake.place) d.place(quake.place)
    else if (quake.holds && !this.ui.film) { this.held.clear(); this.roll(99) }
    if (news === 'go') {
      this.reel = 0
      this.camYaw = d.pose.yaw
      this.blend = 1
      this.boom = 1
      this.eggLeft = 6
      this.emit({ film: false, egg: { title: 'The Big One', text: 'The street is breaking up behind you. Drive south, and don’t look back.' } })
    } else if (news) this.behind(() => {
      quake.mend()
      this.people.panic = false
      this.reel = 0
      if (news === 'lost') d.place({ x: 5.35, z: -470, yaw: 0 })
      else d.place(d.pose)
      this.camYaw = d.pose.yaw
      this.eggLeft = 9
      this.emit({ film: false, egg: news === 'lost' ? { title: 'The city got you', text: 'Your car is in the shop, and so is Broadway. Honk three times at the sign on the hill to try again.' } : { title: 'You outran the Big One', text: 'It was only a 6.7. The city had Broadway fixed by Tuesday.' } })
    }, false)
  }

  cycleView() {
    if (this.ui.mode !== 'drive' || this.careful || this.ill !== null) return
    const views: View[] = this.car?.spec.seat ? ['chase', 'hood', 'inside'] : ['chase', 'hood']
    this.cut()
    this.emit({ view: views[(views.indexOf(this.ui.view) + 1) % views.length] })
  }
  /** Driving or walking about with nothing else going on. */
  private get free() { return this.idle && !this.times.era && !this.times.trip }
  private get idle() { return !this.story && !this.quake.phase && this.donut.phase !== 'loose' && !this.ui.intro && !this.ui.veil && !this.ui.film && this.ui.mode !== 'customs' && !this.exam.state.active && !this.exam.state.report && !this.drill.state.id }
  private reveal(egg: Found, trick?: Trick) {
    this.eggLeft = 7
    this.emit({ egg })
    if (trick === 'gold') this.setBuild({ paint: '#d9a21b', rims: '#d9a21b', finish: 'Chrome', glow: '#ffb400' })
    if (trick === 'sign') this.stage.renameSign()
    if (trick === 'party') this.party = !this.party
    if (trick === 'warp') { this.shake = 1; this.setLook(this.ui.look === 3 ? 1 : 3) }
  }
  nextLook() { if (this.ui.era === 'now') this.setLook((this.ui.look + 1) % TODAY) }
  private setLook(look: number, now = false) { this.stage.setLook(look, now); this.emit({ look }) }

  grab() { this.orbit.held = true; if (this.reel && this.ill === null) this.hurry = 4 }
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

  /** Whatever the prompt says. */
  act() {
    const { mode, prompt } = this.ui
    if (this.ui.veil || this.clip || this.times.era || this.times.trip || this.quake.phase || this.story) return
    if (prompt) {
      if (prompt.id === 'moon') { this.story = this.moon; return this.moon.begin(this.host) }
      if (prompt.id === 'out') return this.getOut()
      if (prompt.id === 'in') return this.getIn()
      if (prompt.id === 'parallel') return this.startDrill('parallel')
      if (prompt.id === 'yard') return this.anyDrill()
      return this.options.events.open(prompt.id)
    }
    if (mode === 'drive' && Math.abs(this.drive.speed) < 0.8 && !this.drill.state.id && !this.exam.state.active) this.getOut()
  }

  /** Sits down in the classroom for the written test, and gets up again. */
  sit(on: boolean) {
    this.seated = on && this.ui.mode === 'walk'
    if (this.ui.mode !== 'walk') return
    Object.assign(this.foot, { x: on ? SEAT.x : SEAT.up, z: SEAT.z, yaw: -Math.PI / 2, pitch: on ? -0.02 : 0 })
    this.cut(1.1)
  }
  private seated = false

  private getOut() {
    const { x, z, yaw } = this.drive.pose
    this.drive.place(this.drive.pose)
    const [rx, rz] = [Math.cos(yaw), -Math.sin(yaw)]
    let spot: P2 = [x - rx * 1.75, z - rz * 1.75]
    for (const s of [-1.75, 1.75]) {
      const want: P2 = [x + rx * s, z + rz * s], got = walkClear(want[0], want[1], 0.35, this.stage.solids, this.traffic.boxes)
      if (Math.hypot(got[0] - want[0], got[1] - want[1]) < 0.3) { spot = got; break }
    }
    Object.assign(this.foot, { x: spot[0], z: spot[1], pitch: 0, yaw: inside(SCHOOL.lot, x, z) ? Math.atan2(spot[0] - SCHOOL.door.x, spot[1] - SCHOOL.door.z) : yaw })
    this.doors = 1
    this.cut(1.9)
    this.roll(1.5)
    this.held.clear()
    this.emit({ mode: 'walk', prompt: null, blink: 0 })
    this.lockPointer()
  }
  private getIn() {
    if (document.pointerLockElement) document.exitPointerLock()
    this.doors = 1
    this.cut(1.9)
    this.roll(1.5)
    this.held.clear()
    this.camYaw = this.drive.pose.yaw
    this.emit({ mode: 'drive', prompt: null })
  }
  /** Mouse look on foot. If the browser says no, dragging still works. */
  lockPointer() {
    if (!window.matchMedia('(pointer: fine)').matches || document.pointerLockElement) return
    try { void Promise.resolve(this.options.canvas.requestPointerLock()).catch(() => {}) } catch { /* Dragging still works. */ }
  }

  /** Back onto the nearest street, facing along it. In a lesson, back to its start. */
  recover() {
    if (this.ui.mode !== 'drive' || this.ui.intro || this.exam.state.report || this.clip || this.ill !== null || this.times.trip || this.quake.phase) return
    const { era } = this.times
    if (era && !this.story) return this.behind(() => { const { x, z, yaw } = this.drive.pose; this.drive.place({ x: era.start.x, z: clamp(z, era.stop.z, era.start.z), yaw: Math.cos(yaw) > 0 || x === 0 ? 0 : Math.PI }); this.camYaw = this.drive.pose.yaw }, false, true)
    if (this.drill.state.id) return this.startDrill(this.drill.state.id)
    this.behind(() => {
      if (this.exam.yard) this.drive.place(this.exam.yard.start)
      else if (this.exam.state.active) this.drive.place(this.exam.place)
      else {
        const { x, z, yaw } = this.drive.pose, [dx, dz] = offset(x, z), [fx, fz] = forward(yaw)
        if (Math.abs(dx) < Math.abs(dz)) { const s = Math.sign(fz) || -1; this.drive.place({ x: x - dx - s * 5.35, z: clamp(z, -596, -4), yaw: s < 0 ? 0 : Math.PI }) }
        else { const s = Math.sign(fx) || 1; this.drive.place({ x: clamp(x, -156, 156), z: z - dz + s * 5.35, yaw: s > 0 ? -Math.PI / 2 : Math.PI / 2 }) }
      }
      this.camYaw = this.drive.pose.yaw
    }, false)
  }

  /** Hands the picture to the camera for a few seconds. */
  private roll(seconds: number) {
    this.reel = seconds
    this.hurry = 1
    this.emit({ film: true })
  }

  /** The world changes while the screen is dark. */
  private lookToday = 0
  private changeTime(era: Era | null, start: Pose) {
    const was = this.stage.era?.id
    if (era && !this.stage.era) this.lookToday = this.ui.look
    era?.tale?.begin()
    if (this.told) { this.told = false; this.reel = 0; this.emit({ film: false }) }
    if (this.ui.mirror || this.ui.hint) this.emit({ mirror: false, hint: null })
    this.stage.setEra(era)
    this.setLook(!era ? this.lookToday : era.look < 0 ? this.ui.look : era.look, true)
    this.drive.place(start)
    this.held.clear()
    this.camYaw = start.yaw
    this.orbit.yaw = this.orbit.pitch = 0
    this.boom = 1
    this.emit({ prompt: null, waypoint: null, blink: 0, view: 'chase', look: this.ui.look })
    if (!era && was === 'dino') void this.smuggle()
    if (!era) { this.people.gather(start.x, start.z - 60); this.traffic.clear(start.x, start.z - 40, 0, 60) }
  }
  /** Nobody checked the car before the drive home. */
  private stowaway: Stowaway | null = null
  private async smuggle() {
    if (!this.car?.spec.time) return
    if (!this.stowaway) {
      const it = new (await import('./dino')).Stowaway()
      await it.load(this.options.base)
      await this.show(it.group)
      if (this.disposed) return
      this.stage.scene.add(it.group)
      this.stowaway = it
    }
    this.stowaway.board()
  }
  /** The noise it makes, now and then or when somebody honks. */
  private peep(): Cry | null { const s = this.stowaway; if (!s || !this.squeak) return null; this.squeak = false; return 'chirp' }
  private squeak = false
  private arriveInTime(speed: number) {
    this.drive.place(this.drive.pose)
    this.drive.speed = speed
    this.camYaw = this.drive.pose.yaw
    this.cut(1.1)
    this.reel = 0
    const { era } = this.times
    this.eggLeft = 9
    this.emit({ film: false, egg: !era ? { title: 'Back to the present', text: 'Same car, same city. Your lesson has not even started yet.' } : era.id === 'past' ? { title: 'Los Angeles, 1879', text: 'Mind the horses. Drive 88 mph again to get back.' } : era.id === 'dino' ? { title: 'Los Angeles, 66 million years ago', text: 'No signs, no lanes, no exits. Drive north and look around.' } : { title: 'Los Angeles, 2085', text: 'Mind the traffic, also the one above you. Drive 88 mph again to get back.' } })
  }

  /** Runs a jump cut behind a fade. With `arrive` the camera then comes down to the car in one long move, or makes the move it is given. */
  private behind(jump: () => void, arrive: boolean | (() => void) = true, stay = false, told = false) {
    if (this.ui.veil) return
    this.emit({ veil: true })
    setTimeout(() => {
      if (this.disposed) return
      this.held.clear()
      if (!told) this.endStory()
      if (!stay) this.times.home()
      if (this.quake.phase) { this.quake.mend(); this.people.panic = false }
      this.donut.home()
      jump()
      this.blend = 1
      this.wasCareful = this.careful
      this.orbit.yaw = this.orbit.pitch = 0
      this.routeAge = 9
      this.people.gather(this.drive.pose.x, this.drive.pose.z)
      this.boom = 1
      if (typeof arrive === 'function') arrive()
      else if (arrive) this.arrive()
      this.unveil()
    }, arrive ? 620 : 280)
  }
  /** Everything in the new place is drawn behind the fade, until the pictures come at an even pace. */
  private unveil() {
    const start = performance.now()
    let last = start, calm = 0
    const look = () => {
      if (this.disposed) return
      const now = performance.now()
      calm = now - last < 34 ? calm + 1 : 0
      last = now
      if (calm > 3 || now - start > 1200) this.emit({ veil: false })
      else requestAnimationFrame(look)
    }
    requestAnimationFrame(look)
  }
  private arrive() {
    const { mode } = this.ui, { pose } = this.drive
    if (mode === 'customs') return
    this.cut(3)
    this.roll(2.4)
    // Indoors there is no room to fly, so the camera only leans in
    if (mode === 'walk') { this.fromEye.set(this.foot.x, EYE, this.foot.z); this.fromFov = 84; this.lean = true; return }
    const [x, z] = placeFrom(pose, -5, -15)
    this.fromEye.set(x, 8.5, z)
    this.fromLook.set(pose.x, 1, pose.z)
    this.fromFov = 38
  }
  private lean = false

  /** Takes the visitor straight to a place. `spot` puts them in front of a board, on foot. */
  visit(place: PlaceId, spot?: SpotId) {
    if (!this.ready) return
    if (document.pointerLockElement) document.exitPointerLock()
    if (place === 'exam') return this.startExam()
    this.behind(() => {
      this.leaveLessons()
      this.clip = null
      this.emit({ intro: false, prompt: null, view: 'chase', blink: 0 })
      if (place === 'school') {
        this.drive.place({ ...SCHOOL.stall, yaw: -Math.PI / 2 })
        const s = SPOTS.find((q) => q.id === spot) ?? { x: 47.6, z: SCHOOL.door.z, face: -Math.PI / 2 }
        Object.assign(this.foot, { x: s.x, z: s.z, yaw: s.face, pitch: 0.04 })
        this.emit({ mode: 'walk' })
        if (spot) this.options.events.open(spot)
      } else if (place === 'customs') {
        this.enterCustoms()
      } else {
        this.drive.place({ x: YARD.gate.x0 - 8, z: (YARD.gate.z0 + YARD.gate.z1) / 2, yaw: Math.PI / 2 })
        this.camYaw = Math.PI / 2
        this.emit({ mode: 'drive' })
      }
    })
  }

  /** Marks a spot on the map, or clears it. */
  setWaypoint(to: { x: number; z: number } | null) {
    if (this.guided && to) return
    this.guided = false
    this.routeAge = 9
    this.route = []
    this.emit({ waypoint: to && { x: clamp(to.x, -BLOCK_X - 9, BLOCK_X + 9), z: clamp(to.z, -3 * BLOCK_Z - 9, 9) } })
  }

  /* ---------------------------------------------------------------- workshop */

  /** The car reaches the workshop: from here to its place inside nobody has to steer. */
  private rollIn() {
    this.clip = { from: { ...this.drive.pose }, t: 0, out: false, v: this.drive.speed }
    this.held.clear()
    this.orbit.yaw = this.orbit.pitch = 0
    this.blend = 1
    this.roll(ARRIVE + 1)
    if (this.exam.state.active) this.exam.finish()
    this.emit({ prompt: null, view: 'chase', blink: 0, exam: this.exam.state, waypoint: null })
  }
  private enterCustoms() {
    this.clip = null
    this.drive.place({ ...CUSTOMS.spot, yaw: -Math.PI / 2 })
    this.swing = 0
    this.roll(ENTER - 0.8)
    this.blend = 1
    this.emit({ mode: 'customs', prompt: null, view: 'chase', blink: 0, exam: this.exam.state, waypoint: null })
    void this.stock()
  }
  leaveCustoms() {
    if (this.ui.mode !== 'customs' || this.ui.veil) return
    this.emit({ doors: false })
    this.behind(() => {
      const from = { x: 25, z: CUSTOMS.spot.z, yaw: Math.PI / 2 }
      this.drive.place(from)
      this.clip = { from, t: 0, out: true, v: 3.2 }
      this.camYaw = from.yaw
      this.traffic.clear(9, from.z, 6, 20)
      this.emit({ mode: 'drive' })
    }, () => {
      this.cut(LEAVE + 0.8)
      this.roll(LEAVE)
      this.fromEye.set(14.5, 1.1, CUSTOMS.spot.z + 7.5)
      this.fromLook.set(24, 0.9, CUSTOMS.spot.z)
      this.fromFov = 40
    })
  }
  /** Moves the car through the film. */
  private playClip(c: NonNullable<Engine['clip']>, dt: number) {
    const d = this.drive, { door } = CUSTOMS
    c.t += (dt * this.hurry) / (c.out ? LEAVE : ARRIVE)
    if (c.out) {
      const k = Math.min(1, c.t)
      d.place({ ...c.from, x: c.from.x - 8 * k * (0.35 + 0.65 * k) })
      d.speed = c.v
      if (c.t >= 1) { this.clip = null; d.speed = 1.5 }
      return
    }
    // A smooth bend from wherever the car turned in to the middle of the door
    const k = Math.min(1, c.t), back = c.v < 0 ? -1 : 1, [fx, fz] = forward(c.from.yaw), to = { x: 26.6, z: door.z }, l = Math.hypot(to.x - c.from.x, to.z - c.from.z)
    const at = (t: number): P2 => {
      const a = 2 * t ** 3 - 3 * t * t + 1, b = t ** 3 - 2 * t * t + t, e = 1 - a, g = t ** 3 - t * t
      return [a * c.from.x + b * l * fx * back + e * to.x + g * l, a * c.from.z + b * l * fz * back + e * to.z]
    }
    const p = at(k), q = at(k + 0.01), n = k < 0.99 ? Math.atan2(-(q[0] - p[0]) * back, -(q[1] - p[1]) * back) : d.pose.yaw
    d.place({ x: p[0], z: p[1], yaw: n })
    d.speed = (back * l) / ARRIVE
    if (c.t > 0.8 && !this.ui.veil) this.behind(() => this.enterCustoms(), false)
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
    const car = await this.prepare(id)
    if (!car) {
      if (this.ui.vehicle === id && this.car) this.emit({ vehicle: this.car.spec.id, loading: false })
      return
    }
    if (this.disposed || this.ui.vehicle !== id) return
    if (this.car !== car) {
      if (this.car) { this.car.setScan(1); this.stage.scene.remove(this.car.group) }
      this.stage.scene.add(car.group)
      this.car = car
      this.doors = 0
      this.scan = 0
    }
    car.setBuild(this.ui.build)
    this.emit({ loading: false })
    if (car.spec.time) void this.frameEnd().then(() => this.times.prepare())
  }

  /* ----------------------------------------------------------------- lessons */

  private leaveLessons() {
    if (this.drill.state.id) { this.drill.stop(); this.cones.set([]); this.traffic.setGuests([]) }
    if (this.exam.state.active) this.exam.stop()
    this.emit({ drill: { ...this.drill.state }, exam: this.exam.state })
  }

  /** A maneuver in the yard, never the same one twice in a row. */
  anyDrill() {
    const now = this.drill.state.id, list = DRILLS.filter((d) => d.id !== now && d.id !== 'parallel')
    this.startDrill(list[Math.floor(Math.random() * list.length)].id)
  }
  /** Takes the exam to the practice yard, or back to the street. */
  private moveExam(to: 'yard' | 'street') {
    this.behind(() => {
      if (!this.exam.state.active || this.exam.move !== to) return
      const drill = to === 'yard' ? this.exam.enterYard() : null
      this.cones.set(drill?.cones ?? [])
      this.traffic.setGuests(drill?.cars ?? [])
      this.drive.place(drill?.start ?? this.exam.leaveYard())
      this.camYaw = this.drive.pose.yaw
      this.routeAt = 0
      this.emit({ blink: 0, exam: this.exam.state })
    })
  }
  startDrill(id: DrillId) {
    this.behind(() => {
      this.leaveLessons()
      this.clip = null
      this.drill.start(id)
      this.cones.set(this.drill.drill.cones)
      this.traffic.setGuests(this.drill.drill.cars ?? [])
      this.drive.place(this.drill.drill.start)
      if (id === 'parallel') this.traffic.makeRoom(this.drive.pose, 0, true)
      this.camYaw = this.drive.pose.yaw
      this.emit({ mode: 'drive', intro: false, prompt: null, view: 'chase', blink: 0, drill: { ...this.drill.state } })
    })
  }
  stopDrill() {
    this.leaveLessons()
    this.cut()
    this.camYaw = this.drive.pose.yaw
  }

  startExam(wish?: string[]) {
    if (!this.ready) return
    this.behind(() => { this.leaveLessons(); this.beginExam(false, wish) })
  }
  private beginExam(first: boolean, wish?: string[]) {
    // The first test shows the city at its best. After that it can be any hour, and it may rain.
    const looks = first ? [0, 0, 5, 1] : LOOKS.slice(0, TODAY).map((_, i) => i).filter((i) => i !== this.ui.look)
    this.setLook(looks[Math.floor(Math.random() * looks.length)], true)
    this.clip = null
    this.drive.place(this.exam.start(wish))
    this.sick.clear()
    this.ill = null
    this.camYaw = this.drive.pose.yaw
    this.people.gather(this.drive.pose.x, this.drive.pose.z)
    this.emit({ mode: 'drive', intro: first, view: 'chase', prompt: null, blink: 0, exam: this.exam.state, waypoint: null })
  }
  /** Ends the test, or puts its report away. */
  stopExam() {
    if (!this.exam.state.active) return
    this.exam.stop()
    this.emit({ exam: this.exam.state })
  }

  private get careful() { return (!!this.drill.state.id && this.drill.drill.careful) || (this.exam?.state.active && this.exam.careful) }
  /** The maneuver with cones or cars that is going on, in a lesson or in the exam. */
  private get maneuver() { return this.drill.state.id ? this.drill.drill : this.exam?.yard ?? null }

  /* ------------------------------------------------------------------ layout */

  private readonly resize = () => {
    const c = this.options.canvas
    this.width = c.clientWidth || window.innerWidth
    this.height = c.clientHeight || window.innerHeight
    this.applyLevel()
  }
  private applyLevel() {
    // The canvas of a phone keeps its size, so its sharpness can change while somebody drives
    const ratio = this.upscale ? this.fine : this.density(this.level), { renderer } = this, { width, height } = renderer.domElement
    if (renderer.getPixelRatio() !== ratio || width !== Math.floor(this.width * ratio) || height !== Math.floor(this.height * ratio)) {
      renderer.setPixelRatio(ratio)
      renderer.setSize(this.width, this.height, false)
    }
    this.stage?.setShadows(this.level < NO_SHADOWS, this.ready)
  }
  private get fine() { return Math.min(window.devicePixelRatio, FINE, Math.sqrt(PIXELS / (this.width * this.height))) }
  /** Pixels drawn per point of the page. Very large windows get a cap on the number of pixels, not only on their density. */
  private density(level: number) {
    const most = Math.sqrt(PIXELS / (this.width * this.height)), usual = Math.min(window.devicePixelRatio, DENSE, most)
    if (this.upscale) return Math.min(usual * SHARP[level], this.fine)
    return Math.min(usual * SHARP[level], Math.max(usual, Math.min(most, DENSE)))
  }
  /** The frame time that made the picture less sharp, until it is clear whether that helped. */
  private slower = 0
  private before = 0
  /** Frames until less sharpness, or more, may be tried again. Each vain try doubles the wait. */
  private rest = 0
  private smooth = 0
  /** Milliseconds that the samples took so far. */
  private took = 0
  private readonly wait = { less: 900, more: this.touch ? 240 : 1500 }
  /** Watches real frame times and gives up sharpness, never smoothness. */
  private loaded = false
  private watch(ms: number) {
    // The workshop says nothing about how the street will run
    if (this.locked !== undefined || ms > 1500) return
    // While something loads, slow frames say nothing about how the game will run
    if (this.ui.mode === 'customs' || this.studio > 0.01) return this.forget()
    const loading = this.busy > 0 || performance.now() < this.calmAt
    if (loading !== this.loaded) { this.loaded = loading; this.forget() }
    if (loading) {
      // Only the graphics card can tell what a picture costs it, whatever else is going on
      this.samples.push(ms)
      if (this.samples.length < 90) return
      const { pace } = this, now = performance.now(), late = this.samples.filter((t) => t > pace.due * 1.5).length / 90, gpu = this.meter.take(12)
      this.samples = []
      // A faster pace may be tried all the same, and goes again if it was too much
      if (late < 0.05 ? pace.hurry(now, gpu) : late > 0.3 && pace.trying && pace.ease(now)) return this.forget()
      if (gpu !== null && gpu > Math.max(this.pace.due, 14)) this.fit(gpu, Math.max(this.pace.due, 14))
      return
    }
    this.rest--
    this.samples.push(ms)
    // Very slow devices do not have to suffer through 40 frames first
    const n = this.samples.length
    this.took += ms
    if (n < 40 && (n < 12 || this.took < 1500)) return
    this.took = 0
    const { pace } = this, now = performance.now(), late = this.samples.filter((t) => t > pace.due * 1.5).length / n
    // Not the frame in the middle: a picture that hangs every third time has a fine one, and still stutters
    const usual = this.samples.sort((a, b) => a - b)[Math.floor(n * 0.7)], { wait } = this, gpu = this.meter.take()
    this.samples = []
    if (pace.idle(usual, gpu)) return
    if (this.slower) {
      // A screen that shows 50 pictures a second, or a busy processor, gains nothing from a blurry city
      const vain = usual > this.slower * 0.93
      this.slower = 0
      if (vain) { this.rest = wait.less; wait.less *= 2; this.sharpen(this.before); return }
    }
    // A fast screen that is missed now and then: first the extra sharpness goes, then every second picture, evenly
    if (late > 0.15 && pace.due < 12) {
      if (gpu !== null && this.level < USUAL && this.cost(gpu, USUAL) < pace.due * 0.75) return this.fit(gpu, pace.due * 0.75)
      if (pace.ease(now)) return this.forget()
    }
    if (late < 0.03 && pace.hurry(now, gpu)) return this.forget()
    // The usual picture is on time and some are not: a warm phone slows down, and that is felt long before the average shows it
    if (this.touch && usual <= 19.5 && late > 0.12 && this.level < SHARP.length - 1) {
      wait.more = Math.min(wait.more * 2, 3600)
      this.smooth = 0
      return this.sharpen(this.level + 1)
    }
    // A phone that has to wait for its processor gains nothing from a blurry city
    if (this.touch && gpu !== null && usual > 19.5) {
      if (gpu < 12.5) return
      if (this.smooth >= 0) { this.smooth = 0; return this.fit(gpu, 12.5) }
    }
    if (gpu !== null && !this.touch) {
      // The graphics card says how long it really needs, so nothing has to be tried out
      if ((usual > 19.5 || late > 0.15) && gpu > 12.5) this.fit(gpu, 12.5)
      // More than the screen can show only comes from time that is really left over. A new picture size takes a moment, so nobody may be driving
      else if (this.level > 0 && Math.abs(this.drive.speed) < 0.5 && this.density(this.level - 1) > this.density(this.level) && this.cost(gpu, this.level - 1) < (this.level > USUAL ? 10.5 : Math.min(7, usual * 0.6))) this.sharpen(this.level - 1)
      return
    }
    if (usual > 19.5) {
      // Too slow right after more sharpness: that was too much, and the next try has to wait longer
      if (this.smooth < 0) { wait.more *= 2; this.smooth = 0; this.sharpen(this.level + 1); return }
      this.smooth = 0
      if (this.rest > 0 || this.level === SHARP.length - 1) return
      this.slower = usual
      this.before = this.level
      this.sharpen(this.level + (usual > 32 ? 2 : 1))
    } else {
      this.smooth = Math.max(0, this.smooth) + 40
      if (this.level > (this.touch ? 0 : USUAL) && this.density(this.level - 1) > this.density(this.level) && this.smooth > wait.more) { this.sharpen(this.level - 1); this.smooth = -1 }
    }
  }
  /** What a picture would cost the graphics card with another sharpness. */
  private cost(gpu: number, level: number) { return gpu * (this.density(level) / this.density(this.level)) ** 2 }
  /** As sharp as the time allows. */
  private fit(gpu: number, time: number) {
    let l = this.level
    while (l < SHARP.length - 1 && this.cost(gpu, l) > time) l++
    if (l !== this.level) this.sharpen(l)
  }
  /** Times from another place or another sharpness say nothing about this one. */
  private forget() { this.samples = []; this.took = 0; this.meter.take() }
  private sharpen(level: number) {
    this.level = clamp(level, 0, SHARP.length - 1)
    try { localStorage.setItem(this.kept, String(this.level)) } catch { /* only for this visit then */ }
    this.applyLevel()
    this.forget()
  }
  /**
   * What is near is drawn first, so that what it covers costs nothing. Things at a similar distance stay
   * together by material, which saves the processor some work. The ground and other wide things come last.
   */
  private readonly nearFirst = (a: RenderItem, b: RenderItem) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || this.band(a) - this.band(b) || a.material.id - b.material.id || a.z - b.z || a.id - b.id
  private readonly bands = new Map<Object3D, number>()
  private band({ object, geometry }: RenderItem) {
    let band = this.bands.get(object)
    if (band === undefined) {
      const ball = (object as InstancedMesh).boundingSphere ?? geometry.boundingSphere
      if (!ball) band = 9
      else {
        const { center, radius } = this.near.copy(ball).applyMatrix4(object.matrixWorld)
        const d = center.distanceTo(this.camera.position)
        band = radius > 150 ? 9 : d < 12 ? 0 : d < 30 ? 1 : d < 60 ? 2 : d < 110 ? 3 : d < 190 ? 4 : 5
      }
      this.bands.set(object, band)
    }
    return band
  }
  private readonly near = new Sphere()
  private readonly onVisibility = () => {
    cancelAnimationFrame(this.frame)
    this.held.clear()
    if (!document.hidden && !this.disposed && this.ready) { this.last = 0; this.frame = requestAnimationFrame(this.tick) }
  }

  /* -------------------------------------------------------------------- loop */

  private readonly tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick)
    if (!this.pace.turn(now)) return
    const began = performance.now(), ms = this.last ? now - this.last : 16
    this.last = now
    this.watch(ms)
    const dt = Math.min(ms / 1000, 0.25)
    this.step(dt)
    this.present(Math.min(dt, 0.1))
    // Shadows move slowly enough to be drawn every other frame
    this.renderer.shadowMap.needsUpdate = this.stage.shadows && (this.odd = !this.odd)
    this.meter.begin()
    this.paint()
    this.meter.end()
    this.pace.worked(performance.now() - began)
  }

  private paint() {
    const { renderer, upscale } = this, ratio = renderer.getPixelRatio(), k = this.density(this.level) / ratio, small = upscale && k < 0.98
    const { width, height } = renderer.domElement, w = Math.round(width * k), h = Math.round(height * k)
    if (small) {
      renderer.setViewport(0, 0, w / ratio, h / ratio)
      renderer.setScissor(0, 0, w / ratio, h / ratio)
      renderer.setScissorTest(true)
    }
    renderer.render(this.stage.scene, this.camera)
    if (this.ui.mirror && !this.times.trip) this.glass(small ? k : 1)
    if (!small) return
    renderer.setScissorTest(false)
    renderer.setViewport(0, 0, this.width, this.height)
    upscale.draw(w, h)
  }
  private odd = false
  private hitNow = 0
  private travel = 0
  private slip = 0

  /** Moves the world on. Slow devices take several small steps, so the car drives the same everywhere. */
  private step(dt: number) {
    let left = dt * (this.story?.pace ?? 1)
    while (left > 0.0005) { const d = Math.min(left, 1 / 40); this.simulate(d); left -= d }
    // People and other cars look right with one step per frame
    const { pose } = this.drive, at = this.ui.mode === 'walk' ? this.foot : pose, part = Math.min(dt, 0.1)
    const moving = this.traffic.cars.filter((c) => Math.abs(c.pose.x - at.x) < 110 && Math.abs(c.pose.z - at.z) < 110).map((c) => ({ x: c.pose.x, z: c.pose.z, v: c.v }))
    if (this.ui.mode === 'drive') moving.push({ x: pose.x, z: pose.z, v: Math.abs(this.drive.speed) })
    if (this.times.era) {
      this.people.ride(part)
      this.times.era.update(part, this.time, pose, this.drive.speed, this.camera.position)
      if (this.times.era.tale && !this.times.trip) this.follow(this.times.era.tale)
      this.traffic.obstacles.length = this.folk.length = 0
      return
    }
    this.people.update(part, this.time, at.x, at.z, moving, this.traffic.obstacles, this.traffic.seen)
    this.keepClear(part)
    this.traffic.update(part, this.time, pose)
    this.traffic.obstacles.length = 0
    this.folk = this.people.near(at.x, at.z, 7)
  }

  /** What the plot of another world asks for. */
  private follow(tale: Tale) {
    const { ui } = this, film = !!tale.shot
    if (film !== this.told) {
      this.told = film
      if (film) { this.held.clear(); this.orbit.yaw = this.orbit.pitch = 0; this.roll(99); this.emit({ prompt: null, view: 'chase', blink: 0, egg: null }) } else { this.reel = 0; this.camYaw = this.drive.pose.yaw; this.cut(0.9); this.emit({ film: false }) }
    }
    if (tale.mirror !== ui.mirror || tale.hint !== ui.hint) this.emit({ mirror: tale.mirror, hint: tale.hint })
    this.shake = Math.max(this.shake, tale.shake)
    tale.shake = 0
    if (tale.say) { const { title, text, long } = tale.say; tale.say = null; this.eggLeft = long ?? 7; this.emit({ egg: { title, text } }) }
    if (tale.push) { const { side, ahead, bang } = tale.push; tale.push = null; this.drive.shove(side, ahead); this.hitNow = Math.max(this.hitNow, bang) }
  }
  private told = false
  /** The mirror: a second, small picture of what is behind the car, on top of the first. Turned around, as mirrors do. */
  private readonly backwards = new PerspectiveCamera(30, 3, 0.2, 900)
  private glass(k: number) {
    const { renderer, backwards: cam } = this, { pose } = this.drive, gl = renderer.getContext(), { state } = renderer
    const { canvas } = this.options, frame = canvas.closest('.city')?.querySelector<HTMLElement>('.mirror')
    if (!frame) return
    const { left, top, width: w, height: h } = frame.getBoundingClientRect()
    const [x, z] = placeFrom(pose, 0, -2.2), [lx, lz] = placeFrom(pose, 0, -12)
    cam.position.set(x, 1.45, z)
    cam.lookAt(lx, 2.9, lz)
    cam.aspect = w / h
    cam.updateProjectionMatrix()
    cam.projectionMatrix.elements[0] *= -1
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
    // Left and right change places, and with them the front and the back of every triangle
    const turn = gl.frontFace, flip = () => { state.setFlipSided(true); state.setFlipSided(false) }
    gl.frontFace = (m: number) => turn.call(gl, m === gl.CW ? gl.CCW : gl.CW)
    flip()
    renderer.autoClear = false
    renderer.setScissorTest(true)
    renderer.setViewport(left * k, (this.height - top - h) * k, w * k, h * k)
    renderer.setScissor(left * k, (this.height - top - h) * k, w * k, h * k)
    renderer.clearDepth()
    renderer.shadowMap.needsUpdate = false
    renderer.render(this.stage.scene, cam)
    renderer.setScissorTest(false)
    renderer.setViewport(0, 0, this.width, this.height)
    renderer.autoClear = true
    gl.frontFace = turn
    flip()
  }

  private readonly frustum = new Frustum()
  private readonly ball = new Sphere(new Vector3(), 4)
  private readonly sight = new Matrix4()
  /** Seconds since the car last rolled back. */
  private forward = 9

  /** Nobody drives up behind a car that is parking or reversing. */
  private keepClear(dt: number) {
    const { pose, speed } = this.drive, { traffic } = this, drive = this.ui.mode === 'drive'
    this.forward = speed < -0.3 ? 0 : this.forward + dt
    if (drive && (this.drill.state.id === 'parallel' || this.exam.maneuvering || this.forward < 4) && onRoad(pose.x, pose.z)) {
      traffic.makeRoom(pose, streetYaw(pose))
      if (this.exam.turning) traffic.makeRoom(pose, streetYaw(pose) + Math.PI, false, true)
    } else if (!this.quake.phase && !this.story) traffic.giveBack(pose)
  }

  private simulate(dt: number) {
    const { mode } = this.ui, d = this.drive, h = this.held
    this.time += dt
    if (this.reel && !this.ui.veil) {
      this.reel = Math.max(0, this.reel - dt * this.hurry)
      if (!this.reel) this.emit({ film: false })
    }
    const report = !!this.exam.state.report

    const { times } = this, { era } = times, film = times.step(dt, this.time)
    if (film) {
      const v = times.trip?.v ?? d.speed
      d.place(film)
      d.speed = v
    } else if (this.clip) this.playClip(this.clip, dt)
    else if (mode === 'drive') {
      const throttle = (h.has('gas') ? 1 : 0) - (h.has('brake') ? 1 : 0), steer = -this.side
      const halt = this.paused || this.ui.veil || this.ui.intro || this.drill.state.done || report || this.exam.boarding || this.exam.ill !== null || this.quake.holds || this.donut.holds || !!this.story?.holds || !!era?.tale?.shot
      // Someone who walks into a standing car does not push it away
      const folk = Math.abs(d.speed) < 0.2 || (this.story?.y ?? 0) > 20 ? [] : this.folk.filter((p) => Math.abs(p.x - d.pose.x) < 5 && Math.abs(p.z - d.pose.z) < 5).map((p): P2[] => [[p.x - 0.25, p.z - 0.25], [p.x + 0.25, p.z - 0.25], [p.x + 0.25, p.z + 0.25], [p.x - 0.25, p.z + 0.25]])
      const v = d.speed
      // A key is either up or down. During the exam it presses the pedal only halfway, or 35 would be gone in two seconds.
      const hit: Impact | null = this.story?.own ? null : d.step(dt, halt ? { throttle: Math.abs(d.speed) > 0.6 ? -Math.sign(d.speed) : 0, steer: 0, hand: true } : { throttle: throttle > 0 && this.exam.state.active && !this.careful ? 0.6 : throttle, steer, hand: h.has('hand') }, era?.ground ?? this.story?.ground ?? [], era?.close ?? [...((this.story?.y ?? 0) > 20 ? [] : this.traffic.boxes), ...this.stories.flatMap((s) => (s === this.story ? s.boxes : s.solid)), ...this.exam.solid.map((o) => o.box)], folk, this.careful && Math.abs(d.speed) < 3.2)
      if (era?.tale) d.speed = Math.min(d.speed, era.tale.cap)
      if (hit?.what === 'car') this.traffic.bump(d.pose)
      if (hit) { this.shake = Math.min(1, hit.speed / 6); this.hitNow = Math.max(this.hitNow, hit.speed) }
      this.coneHits = this.cones.update(dt, d.pose, v)
      if (this.coneHits) this.hitNow = Math.max(this.hitNow, 2.2)
      this.selfCancel()
      if (this.drill.step(dt, d.pose, Math.abs(d.speed) * MPH, throttle !== 0 || steer !== 0, this.coneHits + (hit ? 1 : 0))) this.emit({ drill: { ...this.drill.state } })
      if (!this.ui.intro && !this.ui.veil && !this.paused && this.exam.update(dt, this.time, d.pose, d.speed, { throttle, brake: h.has('brake'), blink: this.ui.blink }, d.onCurb, hit, this.coneHits)) this.emit({ exam: this.exam.state })
      if (this.exam.thud) { this.hitNow = Math.max(this.hitNow, this.exam.thud); this.shake = Math.max(this.shake, this.exam.thud / 9); this.exam.thud = 0 }
      this.feelSick(dt)
      this.tremble(dt)
      this.runaway(dt, hit)
      this.narrate(dt, hit)
      if (this.exam.move && !this.ui.veil && !this.paused) this.moveExam(this.exam.move)
      times.drive(dt, d.pose, d.speed, !!this.car?.spec.time && !halt && this.idle && !this.party)
      if (times.trip) { this.held.clear(); this.reel = 99; this.hurry = 1; this.orbit.yaw = this.orbit.pitch = 0; this.traffic.clear(d.pose.x, d.pose.z, 0, 45); this.emit({ film: true, prompt: null, view: 'chase', blink: 0 }) }
      if (!halt && !era && !times.trip && !this.quake.phase && !this.story && !this.exam.yard && inside(CUSTOMS.apron, d.pose.x, d.pose.z) && d.pose.x > 14 && -Math.sin(d.pose.yaw) * d.speed > 0.4) this.rollIn()
    }
    this.travel += d.speed * dt
    const hard = h.has('gas') && d.speed > 0 && d.speed < 5 && mode === 'drive' && !this.careful
    this.slip = mode === 'drive' ? clamp(Math.abs(d.slide) / 5 + (h.has('hand') && Math.abs(d.speed) > 4 ? 0.4 : 0) + (hard ? 0.25 : 0) + (d.pull < -11 ? 0.3 : 0), 0, 1) : 0
    const dusty = era?.id === 'past' && !times.between
    this.tyres.update(dt, d.pose, dusty ? Math.max(this.slip, Math.min(0.5, Math.abs(d.speed) / 12)) : this.slip, dusty)
    this.eggs.update(dt, this.time, d.pose, Math.abs(d.speed) * MPH, mode === 'drive' && Math.abs(this.side) > 0.5, mode === 'walk' ? this.foot : null, this.free, !this.car?.spec.time)
    if (this.eggLeft > 0 && (this.eggLeft -= dt) <= 0) this.emit({ egg: null })

    if (mode === 'walk' && !this.paused) this.walk(dt)
    this.shake = Math.max(0, this.shake - dt * 2.5)
    this.horned = Math.max(0, this.horned - dt)
  }

  /** After an emergency stop the examiner needs the window, and the camera wants to see it. */
  private feelSick(dt: number) {
    const was = this.ill, now = this.exam.ill
    this.ill = now
    this.nausea = now === null ? undefined : nausea(now)
    if (now !== null && was === null) { this.sick.clear(); this.roll(SICK.end); this.orbit.yaw = this.orbit.pitch = 0 }
    if (now === null) shared.uFilm.value.w = 0
    if (now === null && was !== null) { this.reel = Math.min(this.reel, 0.01); this.blend = 1; this.camYaw = this.drive.pose.yaw; this.boom = 1 }
    const { mouth, facing } = this.people.examiner
    this.sick.update(dt, this.nausea?.flow ?? 0, mouth, facing)
  }

  /** The signal clicks off once the car has turned and runs straight again. */
  private selfCancel() {
    if (!this.ui.blink) return
    const turned = Math.abs(turnTo(this.blinkFrom, this.drive.pose.yaw))
    if (turned > 1.05) this.blinkTurned = true
    if (this.blinkTurned && Math.abs(this.drive.steer) < 0.03) this.emit({ blink: 0 })
  }

  private walk(dt: number) {
    const f = this.foot, h = this.held
    const go = this.ahead, aside = this.side
    const mouse = !!document.pointerLockElement
    // Without mouse look, left and right turn instead of stepping sideways.
    if (!mouse) f.yaw -= aside * dt * 1.9
    const pace = h.has('run') ? 5 : 2.9, [fx, fz] = forward(f.yaw)
    let mx = fx * go, mz = fz * go
    if (mouse) { mx += -fz * aside; mz += fx * aside }
    const l = Math.max(1, Math.hypot(mx, mz))
    if (!mx && !mz) return
    const box = corners(this.drive.pose, CAR.half, CAR.front, CAR.back)
    const folk = this.folk.filter((p) => Math.hypot(p.x - f.x, p.z - f.z) < 2).map((p): Rect => ({ x0: p.x - 0.25, x1: p.x + 0.25, z0: p.z - 0.25, z1: p.z + 0.25 }))
    const [x, z] = walkClear(f.x + (mx / l) * pace * dt, f.z + (mz / l) * pace * dt, 0.32, [...this.stage.solids, ...folk], [box, ...this.traffic.boxes])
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
    if (mode !== 'drive' || this.ui.intro || this.drill.state.id || this.exam.state.active || v > 3) return null
    if (inside(SCHOOL.lot, pose.x, pose.z) && pose.x > 13 && v < 1.2) return { id: 'out', text: 'Get out and walk in' }
    if (inside(YARD.lot, pose.x, pose.z)) return { id: 'yard', text: 'Practice a maneuver' }
    if (v < 1 && Moon.here(pose)) return { id: 'moon', text: 'Take the Moon exam' }
    if (Math.cos(pose.yaw) > 0.7 && pose.x > 1 && pose.x < 9 && Math.abs(pose.z - PARK_Z) < 22) return { id: 'parallel', text: 'Practice parking here' }
    return null
  }

  /** What the tunnel between two times hides. */
  private readonly offstage: Object3D[] = []
  private hideWorld() {
    const { marty, doc, fx } = this.times, keep = new Set<Object3D | undefined>([this.car?.group, fx.group, this.people.group, marty?.object, doc?.object])
    for (const o of [...this.stage.scene.children, ...this.people.group.children]) if (o.visible && !(o as Light).isLight && !keep.has(o)) { o.visible = false; this.offstage.push(o) }
  }

  private present(dt: number) {
    this.bands.clear()
    for (const o of this.offstage.splice(0)) o.visible = true
    const d = this.drive, { pose } = d, { mode } = this.ui, car = this.car, { stage } = this
    const prompt = this.times.era || this.times.trip || this.quake.phase || this.story ? null : this.findPrompt()
    if (prompt?.id !== this.ui.prompt?.id) this.emit({ prompt })

    const indoors = inside(CUSTOMS.hall, pose.x, pose.z) && mode !== 'walk'
    this.studio = damp(this.studio, indoors ? 1 : 0, 5, dt)
    stage.places.update(dt, mode === 'walk' && Math.abs(this.foot.x - SCHOOL.door.x) < 4 && Math.abs(this.foot.z - SCHOOL.door.z) < 3.4 || this.exam.boarding || this.gate)

    const shut = mode === 'customs'
    stage.setCity(!shut)
    const { times } = this, away = !!times.era
    for (const s of this.stories) s.present?.(!shut && !away && !this.exam.state.active && !this.drill.state.id, pose.x, pose.z)
    this.traffic.group.visible = this.cones.mesh.visible = this.eggs.group.visible = !shut && !away
    if (away) this.people.setCity(false)

    /* The car */
    this.scan = Math.min(1, this.scan + dt / 1.25)
    this.doors = this.sunken.doors || damp(this.doors, this.ui.doors ? 1 : 0, this.ui.doors ? 4 : 2.6, dt)
    const { phase } = this.sunken, dive = phase === 'sub' ? 'sub' : phase === 'swim' || phase === 'faint' ? 'swim' : null
    if (dive !== this.ui.dive) this.emit({ dive })
    const { night, wet } = stage.light, lights = 0.25 + 0.75 * Math.max(night, wet * 0.6)
    const braking = mode === 'drive' && (this.held.has('brake') && d.speed > 0.2 || this.held.has('hand') || this.paused || this.ui.intro)
    if (car) {
      car.group.position.set(pose.x, d.onCurb ? 0.05 * Math.abs(Math.sin(this.travel * 1.3)) + 0.05 : 0, pose.z)
      const { fall } = this.quake
      const { story } = this, up = story?.y ?? 0
      car.group.position.y += up
      car.group.rotation.set(-fall * fall * 0.95 + (story?.pitch ?? 0), pose.yaw, fall * 0.35 + (story?.roll ?? 0), 'YXZ')
      if (fall) car.group.position.y -= fall * fall * 9
      const flat = this.squash.k * 0.72
      car.group.scale.set(1 + flat * 0.12, 1 - flat, 1 + flat * 0.06).multiplyScalar(story?.size ?? 1)
      car.group.visible = !story?.bare
      car.setScan(this.scan)
      car.setDoors(this.doors)
      car.showSign(!car.spec.time || this.exam.state.active || !!this.drill.state.id)
      car.setCharge(times.charge)
      car.setPane(Math.max(this.nausea?.pane ?? 0, this.exam.adopted ? 1 : 0))
      car.tint(this.ui.view === 'inside' && mode === 'drive' ? 0.12 : 0.72)
      car.lean(clamp(d.pull * 0.0019, -0.024, 0.02), clamp(-d.turning * 0.0024, -0.03, 0.03))
      car.update({ travel: this.travel, steer: d.steer, lights, flare: 1 - this.studio * 0.6, brake: braking ? 1 : 0, time: this.time, blink: this.ui.blink, fold: this.story?.fold })
      this.sunken.hood = (car.spec.hood?.[0] ?? 1.3) - 0.42
      const { glow } = this.ui.build
      if (glow && car.spec.paintable) { const c = new Color(glow); shared.uGlow.value.set(c.r, c.g, c.b, 0.9 + 1.5 * night) }
      else shared.uGlow.value.w = 0
      if (this.party) { const c = new Color().setHSL((this.time * 0.45) % 1, 1, 0.5); shared.uGlow.value.set(c.r, c.g, c.b, 1.6 + Math.sin(this.time * 13) * 0.9) }
      if (times.charge > 0.01) shared.uGlow.value.set(0.25, 0.55, 1, times.charge * (1.2 + Math.sin(this.time * 47) * 0.5) * (0.6 + 1.6 * night))
      shared.uCar.value.set(up > 3 ? 1e5 : pose.x, pose.z, pose.yaw, times.between || story?.bare ? 0 : lights * (1 - this.studio * 0.8))
    }
    this.travel = 0
    times.fx.set(pose, times.charge, times.trip?.phase === 'run' ? clamp(times.trip.t / 1.6, 0, 1) : times.trip ? 0 : clamp((times.charge - 0.8) * 2, 0, 0.4), times.trip ? 0.7 : 1)
    this.seats(pose, mode)
    this.companion(dt, pose)
    const news = this.stowaway?.update(dt, this.time, pose, this.drive.speed, !!this.car?.spec.time && mode !== 'customs' && !times.trip && !away)
    if (news === 'egg') { this.eggLeft = 7; this.emit({ egg: { title: 'There is an egg on your car', text: 'It was not there in the morning. It is warm, and it moves.' } }) }
    else if (news === 'hatch') { this.squeak = true; this.eggLeft = 9; this.emit({ egg: { title: 'It’s a Triceratops', text: 'It thinks the DeLorean is its mother. Honk to say hello.' } }) }
    const { sleep } = this.exam, seat = car?.spec.cabin ?? car?.spec.dark, side = -Math.sign(seat?.x ?? -1), [zx, zz] = placeFrom(pose, side * 1.05, 0)
    this.snore.update(dt, sleep ? this.look.clone().set(zx, 1.25, zz) : null, sleep)
    shared.uTime.value = this.time
    this.guide(dt, mode)

    this.placeCamera(dt)
    this.camera.updateMatrixWorld()
    this.frustum.setFromProjectionMatrix(this.sight.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse))
    const cam = this.camera.position
    if (car) {
      car.group.updateMatrixWorld()
      car.shareLight()
      this.eye.copy(cam)
    }
    if (!away) this.traffic.draw(cam.x, cam.z)
    else shared.uSiren.value.w = 0
    // Shadows cover what lies in front of the camera
    this.focus.copy(this.look).sub(cam).setY(0)
    this.focus.setLength(mode === 'drive' && !this.careful ? 27 : 8).add(cam).setY(this.story?.y ?? 0)
    stage.update(dt, this.time, cam, this.camera.getWorldDirection(this.view), this.focus, this.studio)
    for (const b of this.bikes) b.visible = b.position.distanceToSquared(cam) < 55 * 55

    const mph = Math.abs(d.speed) * MPH, walking = mode === 'walk', silent = walking || !!this.story?.bare
    const loud = this.traffic.cars.reduce((d, c) => (c.siren ? Math.min(d, Math.hypot(c.pose.x - pose.x, c.pose.z - pose.z)) : d), Infinity)
    this.options.events.telemetry({
      mph, over: !away && mph > LIMIT + 4, charge: Math.max(times.charge, this.story?.hum ?? 0), bang: times.fx.flash, x: walking ? this.foot.x : pose.x, z: walking ? this.foot.z : pose.z, yaw: walking ? this.foot.yaw : pose.yaw,
      throttle: this.held.has('gas') && mode === 'drive' && !silent && this.ill === null ? 1 : 0, sick: this.nausea?.flow ?? 0, horn: this.horned > 0 ? 1 : 0, quake: this.quake.force, ring: this.exam.rings || this.stories.some((s) => s.rings) ? 1 : 0, music: this.exam.loud, snore: this.exam.sleep > 0.6 ? Math.max(0, Math.sin(this.time * 1.9)) : 0, slip: this.slip, hit: this.hitNow, walking: silent, blink: this.ui.blink,
      siren: clamp(1 - loud / 110, 0, 1), rotor: this.story?.rotor ?? 0, tank: this.sunken.tank, roar: this.story?.roar ?? 0, cry: this.story?.cry ?? this.times.era?.tale?.cries.shift() ?? this.peep(), deep: this.camera.position.y < shared.uSea.value.x,
      route: this.ui.waypoint && this.route.length ? this.route : null, at: this.routeAt,
    })
    this.hitNow = 0
    if (this.story) this.story.cry = null
    if (times.between) this.hideWorld()
  }

  /** The dog on the examiner's lap, with its head in the wind, and the phone in the examiner's hand. */
  private companion(dt: number, pose: Pose) {
    const { exam, dog, handset } = this, spec = this.car?.spec, cabin = spec?.cabin ?? spec?.dark, side = -Math.sign(cabin?.x ?? -1)
    this.call += ((exam.calling ? 1 : 0) - this.call) * Math.min(1, dt * 5)
    handset.visible = this.call > 0.3 && !!cabin && this.people.examiner.object.visible && exam.state.active
    if (handset.visible) { handset.position.copy(this.people.examiner.palm); handset.rotation.set(-0.7, pose.yaw + side * 0.5, 0, 'YXZ') }
    exam.side = side
    exam.lap = () => {
      const [height, back] = cabin?.hip ?? [0.3, 0.1], [x, z] = placeFrom(pose, side * (Math.abs(cabin?.x ?? 0.35) + 0.07), 0.18 - back)
      return { x, z, yaw: pose.yaw - side * 1.2, y: (cabin ? Math.max(height - 0.02, (cabin.sill[0] - 0.57)) : height) }
    }
    if (!dog) return
    if (exam.adopted) { const at = exam.lap(); dog.place(at.x, at.z, at.yaw, at.y); dog.doing = 'lap'; dog.object.visible = !!cabin && this.ui.mode === 'drive' }
    dog.wind = exam.adopted ? clamp(Math.abs(this.drive.speed) / 13, 0, 1) : 0
    if (dog.object.visible) dog.update(dt)
  }

  /** Who sits in the car. Where the windows are too dark to look in, nobody is drawn. */
  private seats(ground: Pose, mode: Mode) {
    const pose = { ...ground, y: this.story?.y ?? 0, pitch: this.story?.pitch, roll: this.story?.roll }
    const { examiner, instructor } = this.people, { nausea } = this, spec = this.car?.spec
    const cabin = this.scan >= 1 && mode !== 'customs' && !this.quake.fall && Math.abs(this.squash.k) < 0.2 && (this.story?.size ?? 1) === 1 && !this.story?.bare ? spec?.cabin ?? (nausea && nausea.out > 0.05 ? spec?.dark : undefined) : undefined
    const { marty, doc } = this.times, crew = !!spec?.time && !!marty && !!doc, driver = crew ? marty : this.people.driver
    const beside = this.exam.state.active ? examiner : this.drill.state.id ? instructor : crew ? doc : null
    const steer = this.drive.steer
    // Now and then the one on the other seat looks over to the driver
    const glance = Math.max(0, Math.sin(this.time * 0.7) - 0.75) * 3 * Math.sign(cabin?.x ?? 0)
    for (const p of [examiner, instructor]) { p.object.visible = p === examiner && this.exam.boarding; if (cabin && p === beside && !p.object.visible) this.people.seat(p, pose, cabin, false, 0, -glance, p === examiner ? nausea : undefined, p === examiner ? this.exam.sleep : 0, p === examiner ? this.call : 0) }
    this.people.driver.object.visible = false
    if (marty && doc) { marty.object.visible = doc.object.visible = false; if (cabin && beside === doc) this.people.seat(doc, pose, cabin, false, 0, -glance * 1.4) }
    // The driver cannot look away
    const stare = this.ill !== null && this.ill > 1 ? Math.min(1, (this.ill - 1) * 2) * Math.sign(cabin?.x ?? 0) * 0.95 : 0
    if (spec?.cabin && cabin && mode === 'drive' && !this.sunken.empty && !this.story?.vacant && !(this.ui.view === 'inside' && this.blend === 1 && this.ill === null)) this.people.seat(driver, pose, cabin, true, clamp(steer * 1.4, -0.7, 0.7), steer * 0.7 + stare)
  }

  /** The green line: to the marked spot, or through a maneuver. The examiner gives no such help. */
  private guide(dt: number, mode: Mode) {
    const { pose, speed } = this.drive, { ground } = this.stage, mph = Math.abs(speed) * MPH, { drill, maneuver } = this
    const free = !!maneuver || !!this.story
    ground.guide.value.lerp(mph > LIMIT + 12 && !free ? GUIDE.stop : mph > LIMIT + 4 && !free ? GUIDE.slow : GUIDE.go, 1 - Math.exp(-dt * 6))
    const space = maneuver ? maneuver.space : this.exam.state.active ? this.exam.target : null
    if (space) { ground.bay.set(space.x, space.z, space.yaw, 1); ground.bayShape.set(space.half, space.long, drill.state.done || fits(pose, space) ? 1 : 0, 0) }
    else ground.bay.w = damp(ground.bay.w, 0, 8, dt)
    this.mark.update(!maneuver, this.camera.position, this.time)

    let show = 0
    if (maneuver) {
      const { path } = maneuver
      if (maneuver.careful) this.line.update(path, 0, path.length / GuideLine.POINTS, 0.3)
      else {
        const [i, off] = nearest(path, pose.x, pose.z, this.routeAt, 25)
        if (off < 7) this.routeAt = i
        this.line.update(path, this.routeAt + 2)
      }
      show = drill.state.done ? 0 : 1
    } else if (this.ui.waypoint && !this.exam.state.active && mode === 'drive') {
      const to = this.ui.waypoint
      this.routeAge += dt
      const [i, off] = nearest(this.route, pose.x, pose.z, this.routeAt, 60)
      if (off < 10) this.routeAt = i
      if (!this.guided && (!this.route.length || (off > 10 && this.routeAge > 0.8))) {
        const lot = lotAt(to.x, to.z)
        this.route = lot ? turnIn(findRoute(pose.x, pose.z, pose.yaw, { x: 9, z: lot.end.z + 11 }), lot.end) : findRoute(pose.x, pose.z, pose.yaw, to)
        this.routeAt = 0
        this.routeAge = 0
      }
      const end = this.route[this.route.length - 1]
      if (!this.guided && Math.hypot(end[0] - pose.x, end[1] - pose.z) < 9) this.setWaypoint(null)
      else { show = 1; this.line.update(this.route, this.routeAt + 3) }
    }
    if (!maneuver && !this.ui.waypoint) this.routeAt = 0
    this.line.strength.value = damp(this.line.strength.value, show * (0.6 + 0.4 * this.stage.light.night), 6, dt)
  }

  /* ------------------------------------------------------------------ camera */

  /** Starts a smooth move from wherever the camera is now. */
  private cut(span = 1.2) {
    this.span = span
    this.hurry = 1
    this.lean = false
    this.fromEye.copy(this.eye.copy(this.camera.position))
    this.fromLook.copy(this.look)
    this.fromFov = this.fov
    this.blend = 0
  }
  private wasCareful = false

  private placeCamera(dt: number) {
    const { pose, speed } = this.drive, { mode, view } = this.ui, aspect = this.width / this.height, tall = aspect < 0.85
    const cam = this.camera, o = this.orbit
    let fov: number, shift: P2 = [0, 0]
    for (const s of [this.sunken, this.heist]) Object.assign(s.peek, { yaw: o.yaw, pitch: o.pitch })
    const shot = this.story?.shot(pose, tall) ?? this.quake.shot(pose, tall) ?? this.donut.shot(tall) ?? this.times.shot(tall) ?? this.times.era?.tale?.shot
    const above = this.careful && mode === 'drive'
    if (above !== this.wasCareful) { this.wasCareful = above; if (!this.ui.veil) this.cut(); if (!above) this.camYaw = pose.yaw }

    if (!o.held && mode !== 'customs') {
      o.rest -= dt
      if (o.rest < 0) { o.yaw = damp(turnTo(0, o.yaw), 0, 3, dt); o.pitch = damp(o.pitch, 0, 3, dt) }
    }
    if (mode === 'customs' && !o.held && !this.paused) o.yaw += dt * 0.09

    if (this.ui.intro) {
      const wide = aspect < 1.25 ? 1 + (1.25 - aspect) * 0.9 : 1, drift = Math.sin(this.time * 0.17) * 0.35
      const [lx, lz] = placeFrom(pose, -1.4, 6), [ex, ez] = placeFrom(pose, -4.6 * wide + drift, -6.4 * wide)
      this.look.set(lx, 1.5, lz)
      this.eye.set(ex, 1.55, ez)
      fov = 42
      shift = tall ? [-0.2, 0.2] : [0.05, 0.05]
    } else if (shot) {
      this.eye.set(...shot.eye)
      this.look.set(...shot.look)
      fov = shot.fov
      this.blend = 1
      if ('shake' in shot) this.shake = Math.max(this.shake, (shot.shake ?? 0) * 0.35)
    } else if (mode === 'walk') {
      const f = this.foot, [lx, lz] = forward(f.yaw), c = Math.cos(f.pitch)
      this.eye.set(f.x, this.seated ? 1.18 : EYE + Math.sin(f.step * 4.4) * 0.022, f.z)
      this.look.set(f.x + lx * c * 4, this.eye.y + Math.sin(f.pitch) * 4, f.z + lz * c * 4)
      fov = tall ? 74 : 62
    } else if (mode === 'customs') {
      if (!this.ui.veil) this.swing = Math.min(1, this.swing + (dt * (this.swing < 1 ? this.hurry : 1)) / ENTER)
      // Once round the car, never through it
      const k = this.swing * this.swing * (3 - 2 * this.swing), to = o.yaw + 2.5, dip = Math.sin(Math.PI * k)
      const a = to - turnTo(-2.4, to) * (1 - k), r = lerp(8.5, tall ? 8 : 6.4, k), up = Math.max(0.4, lerp(3.2, clamp(1.35 + o.pitch * 4.2, 0.4, 4.6), k) - dip * 0.8)
      const x = pose.x + Math.sin(a) * r, z = pose.z + Math.cos(a) * r, { hall } = CUSTOMS
      this.look.set(pose.x, 0.62, pose.z)
      this.eye.set(clamp(x, hall.x0 + 0.9, hall.x1 - 0.9), up, clamp(z, hall.z0 + 1.5, hall.z1 - 1.5))
      fov = lerp(34, tall ? 58 : 46, k)
      // The report stands on the left, the workshop panel on the right
      if (!this.ui.film) shift = tall ? [0, this.exam.state.report ? 0.2 : -0.16] : [this.exam.state.report ? 0.2 : -0.15, 0.02]
    } else if (this.clip && !this.clip.out) {
      // From beside the door, with the street behind the car
      this.look.set(pose.x, 0.7, pose.z)
      this.eye.set(27.6, 0.9 + this.clip.t * 0.25, CUSTOMS.door.z + 5.6)
      fov = tall ? 62 : 44
    } else if (this.ill !== null && this.ill > BEAT) {
      // Next to the front wheel, looking back at the window
      const seat = this.car?.spec.cabin ?? this.car?.spec.dark, side = -Math.sign(seat?.x ?? -1), [sill, door] = seat?.sill ?? [0.9, 0.9], back = seat?.hip[1] ?? 0, near = Math.min(1, this.ill / SICK.end)
      const [lx, lz] = placeFrom(pose, side * (door + 0.12), 0.1 - back), [ex, ez] = placeFrom(pose, side * (door + 0.95), 2.9 - back - near * 0.6)
      this.look.set(lx, sill - 0.3, lz)
      this.eye.set(ex, sill + 0.22, ez)
      shared.uFilm.value.set(ex + (ex - pose.x) * 0.4, sill + 1.3, ez + (ez - pose.z) * 0.1, 5)
      this.blend = 1
      fov = tall ? 58 : 40
    } else if (above) {
      const lesson = this.maneuver, s = lesson?.space ?? this.exam.space ?? { ...pose }, yaw = lesson?.start.yaw ?? s.yaw
      // Halfway to the space, but never so far that the car leaves the picture. Longer ways are seen from higher up.
      const d = Math.hypot(s.x - pose.x, s.z - pose.z), t = Math.min(0.5, (tall ? 3 : 7) / Math.max(d, 1)), up = clamp(d / 10, 1, 1.5)
      const [lx, lz] = placeFrom({ x: lerp(pose.x, s.x, t), z: lerp(pose.z, s.z, t), yaw }, -0.6, 0.6), [ex, ez] = placeFrom({ x: lx, z: lz, yaw }, (tall ? -2 : -3.4) * up, (tall ? -9.5 : -9) * up)
      const k = 1 - Math.exp(-dt * 3), jump = this.blend === 1 && Math.hypot(this.look.x - lx, this.look.z - lz) > 12
      this.look.set(jump ? lx : lerp(this.look.x, lx, this.blend < 1 ? 1 : k), 0, jump ? lz : lerp(this.look.z, lz, this.blend < 1 ? 1 : k))
      this.eye.set(this.look.x + ex - lx, (tall ? 24 : 12.6) * up, this.look.z + ez - lz)
      fov = 43
      if (tall) shift = [0, -0.09]
    } else if (view === 'chase') {
      // Look where the car is going, not only where it points
      const drift = clamp(this.drive.slide * 0.03, -0.35, 0.35)
      this.camYaw += turnTo(this.camYaw, pose.yaw - drift) * (1 - Math.exp(-(2.6 + Math.min(Math.abs(speed), 14) * 0.28) * dt))
      const a = this.camYaw + o.yaw + (this.times.era?.tale?.turn ?? 0), v = Math.min(Math.abs(speed) / 38, 1), dist = (tall ? 8 : 6.1) + (this.story?.back ?? 0) + v * 1.3 - clamp(this.drive.pull * 0.05, -0.5, 0.5)
      const high = 2.05 + (this.story?.back ?? 0) * 0.3 + o.pitch * 7, [bx, bz] = forward(a)
      let room = 1
      const lift = this.story?.y ?? 0, gaze = this.story?.gaze ?? this.times.era?.tale?.gaze ?? 0
      while ((lift < 5 || this.times.era?.id === 'small') && room > 0.3 && this.blocked(pose.x - bx * dist * room, pose.z - bz * dist * room)) room -= 0.02
      // Closes in quickly and backs off slowly, but always in one movement
      this.boom = this.blend === 0 || dt === 0 ? room : damp(this.boom, room, room < this.boom ? 12 : 2.5, dt)
      const k = this.boom
      this.eye.set(pose.x - bx * dist * k, high * (0.7 + 0.3 * k) + lift, pose.z - bz * dist * k)
      this.look.set(pose.x + bx * 3.5, 1.15 - o.pitch * 1.5 + lift + gaze * 1.7, pose.z + bz * 3.5)
      fov = (tall ? 62 : 50) + v * 17 + gaze * 13
    } else {
      const seat = view === 'inside', a = pose.yaw + o.yaw + (this.times.era?.tale?.turn ?? 0) * 0.7, [lx, lz] = forward(a), [up, ahead] = this.car?.spec.hood ?? [1.3, 0.25]
      const [ex, ez] = placeFrom(pose, seat ? -0.4 : 0, seat ? -0.36 : ahead), y = (seat ? 0.97 : up) + (this.story?.y ?? 0)
      this.eye.set(ex, y, ez)
      this.look.set(ex + lx * 4, y - 0.18 - o.pitch * 3 + (this.story?.gaze ?? 0) * 0.9, ez + lz * 4)
      fov = tall ? 80 : 64 + Math.min(Math.abs(speed) / 38, 1) * 8
    }

    if (this.shake > 0.01) { this.eye.x += Math.sin(this.time * 71) * this.shake * 0.09; this.eye.y += Math.sin(this.time * 57) * this.shake * 0.07 }
    if (mode === 'drive' && !above) this.eye.y += Math.sin(this.time * 31) * Math.min(Math.abs(speed), 40) * (this.drive.onCurb ? 0.0016 : 0.00012)

    if (!this.ui.veil) this.blend = Math.min(1, this.blend + (dt * this.hurry) / this.span)
    if (this.lean) this.fromLook.copy(this.look)
    if (this.blend < 1) {
      const k = this.blend * this.blend * (3 - 2 * this.blend)
      this.eye.lerpVectors(this.fromEye, this.eye, k)
      this.look.lerpVectors(this.fromLook, this.look, k)
      fov = lerp(this.fromFov, fov, k)
    }
    this.fov = fov
    cam.position.copy(this.eye)
    cam.position.y = Math.max(0.35, cam.position.y)
    if (this.story?.floor && !shot) cam.position.y = Math.max(cam.position.y, this.story.floor(cam.position.x, cam.position.z) + 0.7)
    cam.lookAt(this.look)
    cam.fov = fov
    cam.aspect = aspect
    const snap = this.blend === 1 && this.ui.intro
    this.offset.x = snap ? -shift[0] : damp(this.offset.x, -shift[0], 5, dt)
    this.offset.y = snap ? -shift[1] : damp(this.offset.y, -shift[1], 5, dt)
    cam.setViewOffset(this.width, this.height, this.offset.x * this.width, this.offset.y * this.height, this.width, this.height)
    // Interiors need a close near plane. Streets are better off without one.
    cam.near = view === 'inside' && mode === 'drive' && this.ill === null ? 0.06 : 0.2
    cam.updateProjectionMatrix()
  }

  private blocked(x: number, z: number) {
    if (this.times.era) return this.times.era.solids.some((r) => inside(r, x, z, 0.3))
    const { pose } = this.drive
    // Straight through the open gate of the workshop, whichever side the car is on
    const { hall, door } = CUSTOMS
    if (Math.abs(z - door.z) < 3.2 && x > hall.x0 - 1.5 && x < hall.x0 + 1.5) return false
    if ((x < hall.x0) !== (pose.x < hall.x0) && Math.abs(pose.z - door.z) < 6 && pose.x > 14 && pose.x < hall.x1) {
      const at = lerp(pose.z, z, (hall.x0 - pose.x) / (x - pose.x))
      return Math.abs(at - door.z) > 3.2
    }
    if (inside(CUSTOMS.hall, pose.x, pose.z)) return !inside(CUSTOMS.hall, x, z, -0.6) && !inside(BAY_FLOOR, x, z)
    const [dx, dz] = offset(x, z)
    if (Math.abs(dx) < REACH || Math.abs(dz) < REACH) return false
    return inside(SCHOOL.hall, x, z, 0.4) || inside(CUSTOMS.hall, x, z, 0.4) || this.stage.solids.some((r) => inside(r, x, z, 0.4))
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
    this.stage?.dispose()
    this.upscale?.dispose()
    this.renderer.dispose()
  }
}
