import { AdditiveBlending, DoubleSide, Group, Mesh, PlaneGeometry, Quaternion, ShaderMaterial, Vector3, type AnimationClip, type Mesh as Shape, type MeshStandardMaterial, type Object3D } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { Adventure, Air, ease, type Host, type Now } from './adventure'
import { gltf, type Assets } from './assets'
import { Blast } from './blast'
import { Boat } from './boat'
import { Builder, canvas, fitText, printed, seeded } from './build'
import { bed, bend, createRiver, DEEP, down, FROM, GATE, HEAD, O, PIERS, REACH, rim, rough, START, surface, tide, toRiver, toWorld, WEIRS } from './channel'
import type { Era } from './era'
import { cloth } from './materials'
import type { Drive, Pose } from './physics'
import type { Shot } from './quake'
import { Creature } from './sea'
import { COMMON, END, shared } from './shared'
import { Drops } from './water'

/** The tunnel at the east end of 6th Street. */
const MOUTH = { x: 174.55, z: -400 }
/** Seconds: out of the tunnel, until the water is there, the change into a boat, and how the prawn turns up. */
const ARRIVE = 4.2, RUSH = 4.6, CHANGE = 3.6, RISE = 5.2
/** Metres per second. */
const TIDE = 34
/** The river gets wide and calm before the last wall. The prawn stands there. */
const ARENA = 1158, NEST = 1274, SIZE = 3
/** Where a boat starts again once it has sunk. */
const POINTS = [150, 600, 1120]

type Phase = 'in' | 'arrive' | 'dry' | 'rush' | 'change' | 'ride' | 'rise' | 'boss' | 'won' | 'sunk' | 'out'
type Mood = 'wait' | 'aim' | 'down' | 'stuck' | 'free' | 'hurt'
interface Fish { c: Creature; on: boolean; x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number; roll: number; wet: boolean }
interface Junk { body: Object3D; s: number; u: number; home: [number, number]; r: number; free: boolean; at: Vector3; v: Vector3; spin: Vector3 }
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const near = (a: number, b: number, k: number, dt: number) => b + (a - b) * Math.exp(-k * dt)
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const q = new Quaternion(), qq = new Quaternion(), v = new Vector3(), w = new Vector3()

/* --------------------------------------------------------------- the prawn */

/** The giant river prawn. It looks up the river, and each long arm can point wherever it has to. */
class Prawn {
  readonly c: Creature
  private readonly arms: { base: Object3D; tip: Object3D }[]
  /** Where each arm wants to point, and how much it does so instead of swaying along with the body. */
  readonly aim = [{ at: new Vector3(), k: 0 }, { at: new Vector3(), k: 0 }]
  readonly shoulders = [new Vector3(), new Vector3()]
  readonly tips = [new Vector3(), new Vector3()]
  /** The middle of the head. */
  readonly face = new Vector3()
  private readonly head: Object3D
  constructor(body: Object3D, clip: AnimationClip | undefined) {
    this.c = new Creature(body, clip, 13, 0)
    const bone = (n: string) => { let f: Object3D | null = null; body.traverse((o) => { if (!f && (o.name === n || o.name.replace(/[._]/g, '') === n.replace(/[._]/g, ''))) f = o }); return f! as Object3D }
    this.arms = [['Bone.039_044', 'Bone.047_end_099'], ['Bone.038_038', 'Bone.046_end_098']].map(([a, b]) => ({ base: bone(a), tip: bone(b) }))
    this.head = bone('Bone.019_021')
  }
  settle() {
    const o = this.c.object
    o.updateMatrixWorld(true)
    this.arms.forEach(({ base, tip }, i) => {
      const { at, k } = this.aim[i]
      if (k > 0.001) {
        const from = base.getWorldPosition(this.shoulders[i]), was = tip.getWorldPosition(v).sub(from).normalize(), to = w.copy(at).sub(from).normalize()
        q.identity().slerp(qq.setFromUnitVectors(was, to), k)
        const mine = base.getWorldQuaternion(new Quaternion()).premultiply(q), over = base.parent!.getWorldQuaternion(new Quaternion()).invert()
        base.quaternion.copy(over.multiply(mine))
        base.updateMatrixWorld(true)
      }
      base.getWorldPosition(this.shoulders[i]); tip.getWorldPosition(this.tips[i])
    })
    this.head.getWorldPosition(this.face)
    this.c.settle()
  }
}

/* ------------------------------------------------------- things in the river */

/** Four things that every flood brings along: a shopping cart, a sofa, a palm trunk and a stop sign. */
function junk(): Object3D[] {
  const cart = new Builder(), wire = { rough: 0.3, metal: 0.9 }
  for (let i = 0; i <= 8; i++) { const k = i / 8; cart.beam([-0.3 - k * 0.06, 0.45, -0.5 + k], [-0.36 - k * 0.06, 1, -0.55 + k * 1.1], 0.013, '#c2c6ca', wire, 5); cart.beam([0.3 + k * 0.06, 0.45, -0.5 + k], [0.36 + k * 0.06, 1, -0.55 + k * 1.1], 0.013, '#c2c6ca', wire, 5); cart.beam([-0.3 - k * 0.06, 0.45, -0.5 + k], [0.3 + k * 0.06, 0.45, -0.5 + k], 0.013, '#c2c6ca', wire, 5) }
  for (let y = 0; y < 5; y++) { const h = 0.45 + y * 0.137, o = 0.3 + y * 0.015; for (const e of [-1, 1]) cart.beam([e * o, h, -0.5], [e * (o + 0.06), h, 0.52], 0.012, '#c2c6ca', wire, 5); cart.beam([-o, h, -0.51], [o, h, -0.51], 0.012, '#c2c6ca', wire, 5) }
  cart.beam([-0.46, 1.05, 0.62], [0.46, 1.05, 0.62], 0.03, '#d8262e', { rough: 0.4 }, 10)
  for (const e of [-1, 1]) { cart.beam([e * 0.42, 1.05, 0.62], [e * 0.3, 0.14, 0.4], 0.02, '#c2c6ca', wire); cart.beam([e * 0.3, 0.14, 0.45], [e * 0.24, 0.14, -0.5], 0.02, '#c2c6ca', wire); for (const z of [-0.45, 0.42]) cart.beam([e * 0.28 - 0.02, 0.07, z], [e * 0.28 + 0.02, 0.07, z], 0.07, '#202225', { rough: 0.8 }, 14) }
  const sofa = new Builder(), cloth_ = { rough: 0.95 }
  sofa.box(-1.05, 1.05, 0.12, 0.42, -0.42, 0.42, '#7c3b32', cloth_); sofa.box(-1.05, 1.05, 0.42, 0.92, 0.22, 0.46, '#6f342c', cloth_)
  for (const e of [-1, 1]) { sofa.box(e * 1.12 - 0.13, e * 1.12 + 0.13, 0.1, 0.68, -0.44, 0.46, '#6a3029', cloth_); sofa.box(e * 0.5 - 0.47, e * 0.5 + 0.47, 0.42, 0.56, -0.4, 0.24, '#8a463b', cloth_) }
  const palm = new Builder()
  for (let i = 0; i < 9; i++) palm.beam([0, 0.2 + Math.sin(i * 0.35) * 0.12, -2.6 + i * 0.6], [0, 0.2 + Math.sin((i + 1) * 0.35) * 0.12, -2 + i * 0.6], 0.2 + (i % 2) * 0.025, i % 2 ? '#6b5a45' : '#7a6850', { rough: 0.95 }, 10)
  for (let i = 0; i < 11; i++) { const a = i * 0.6; palm.beam([0, 0.25, -2.6], [Math.cos(a) * 1.1, 0.35 + Math.sin(a) * 0.6, -3.7], 0.035, '#4f5f2b', { rough: 0.9 }, 4) }
  const post = new Builder()
  post.beam([0, 0.2, 1.4], [0, 0.45, -1.2], 0.035, '#9da2a5'); post.home()
  const stop = new Group(), plate = new Mesh(new PlaneGeometry(0.8, 0.8), printed(canvas(256, 256, (c) => { c.fillStyle = '#b3121d'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#fff'; c.textAlign = 'center'; fitText(c, 'STOP', 128, 162, 216, 100, 800) }), 0.4))
  plate.position.set(0, 0.62, -1.15); plate.rotation.x = -0.9
  stop.add(post.mesh(), plate)
  return [cart.mesh(), sofa.mesh(), palm.mesh(), stop]
}

/** What the river looks like from 6th Street: a tunnel that goes down into the dark. */
function mouth() {
  const g = new Group(), b = new Builder(), stone = '#b8b0a0', { x, z } = MOUTH
  b.box(x - 0.55, x + 0.4, 0.1, 5.9, z - 5.6, z - 3.8, stone, { rough: 0.9 }); b.box(x - 0.55, x + 0.4, 0.1, 5.9, z + 3.8, z + 5.6, stone, { rough: 0.9 }); b.box(x - 0.55, x + 0.4, 4.7, 6.3, z - 5.6, z + 5.6, stone, { rough: 0.9 }); b.box(x - 0.75, x + 0.4, 6.3, 6.6, z - 5.8, z + 5.8, '#cfc8ba', { rough: 0.9 })
  for (const e of [-1, 1]) { b.box(x - 0.62, x - 0.5, 0.15, 1.5, z + e * 4.7 - 0.7, z + e * 4.7 + 0.7, '#ffc629', { rough: 0.5 }); for (let i = 0; i < 3; i++) b.beam([x - 0.64, 0.25 + i * 0.45, z + e * 4.7 - 0.62], [x - 0.64, 0.62 + i * 0.45, z + e * 4.7 + 0.62], 0.05, '#17181b', { rough: 0.6 }); b.box(x - 0.95, x - 0.55, 4.75, 4.95, z + e * 2 - 0.3, z + e * 2 + 0.3, '#ffe0a8', 2.4) }
  // The pavement goes down to the street here
  b.box(x - 3.4, x, 0.13, 0.155, z - 3.9, z + 3.9, '#5b5955', { rough: 0.95 })
  g.add(b.mesh())
  const hole = new Mesh(new PlaneGeometry(7.7, 4.8), printed(canvas(770, 480, (c) => {
    c.fillStyle = '#030303'; c.fillRect(0, 0, 770, 480)
    // One frame behind the other, smaller, lower and darker
    for (let i = 0; i < 15; i++) {
      const k = 1 / (1 + i * 0.34), y = 262 + (1 - k) * 92, l = Math.round(62 * k ** 1.5), X = (u: number) => 385 + u * 385 * k, Y = (h: number) => y + h * 262 * k
      c.fillStyle = `rgb(${(l * 0.62 | 0) + 2},${l * 0.6 | 0},${l * 0.54 | 0})`; c.fillRect(X(-1), Y(-1), X(1) - X(-1), Y(0.84) - Y(-1))
      c.fillStyle = `rgb(${l * 0.55 | 0},${l * 0.53 | 0},${l * 0.5 | 0})`; c.beginPath(); c.moveTo(X(-1), Y(0.84)); c.lineTo(X(1), Y(0.84)); c.lineTo(X(0.8), Y(0.7)); c.lineTo(X(-0.8), Y(0.7)); c.fill()
      if (i % 2) { c.fillStyle = `rgba(255,190,110,${0.9 * k + 0.1})`; for (const e of [-1, 1]) c.fillRect(X(e * 0.5) - 26 * k, Y(-0.93), 52 * k, 9 * k) }
    }
    c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, 770, 480)
  }), 0.5))
  // Nothing shines in there
  hole.material.metalness = 1
  hole.rotation.y = -Math.PI / 2
  hole.position.set(x - 0.02, 2.4, z)
  const board = new Mesh(new PlaneGeometry(6.6, 1.15), printed(canvas(1320, 230, (c) => { c.fillStyle = '#12492f'; c.fillRect(0, 0, 1320, 230); c.strokeStyle = '#fff'; c.lineWidth = 7; c.strokeRect(10, 10, 1300, 210); c.fillStyle = '#fff'; c.textAlign = 'center'; fitText(c, 'LA River', 470, 160, 760, 140, 800); fitText(c, 'Dry since 1938', 1010, 100, 480, 58, 650); fitText(c, 'Please do not honk', 1010, 168, 480, 50, 650) }), 0.8))
  board.rotation.y = -Math.PI / 2
  board.position.set(x - 0.58, 5.5, z)
  g.add(hole, board)
  return g
}

/** A red strip on the water, where the next claw comes down. */
const warning = () => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 0 } }, transparent: true, depthWrite: false, depthTest: false, side: DoubleSide, blending: AdditiveBlending,
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `${COMMON} varying vec2 vUv; uniform float uPower; void main() { float x = abs(vUv.x - 0.5) * 2.0, edge = smoothstep(0.8, 0.94, x) * step(x, 0.99) + 0.28, dash = 0.6 + 0.4 * step(0.5, fract(vUv.y * 9.0 - uTime * 2.6)); gl_FragColor = vec4(vec3(1.0, 0.13, 0.05) * edge * dash * uPower * smoothstep(0.0, 0.12, vUv.y), 1.0); ${END} }`,
})

/* --------------------------------------------------------------- the story */

/** The LA River comes back, and whoever is in it had better be able to float. */
export class River extends Adventure {
  private phase: Phase | null = null
  private t = 0
  private era?: Era
  private asked = false
  private ready = false
  private readonly front = tide.uFront
  private readonly boat = new Boat()
  private readonly fleet = new Group()
  private readonly spray = new Drops(0)
  private readonly mist = new Blast(200)
  private readonly mark = new Mesh(new PlaneGeometry(4.4, 1).rotateX(-Math.PI / 2).translate(0, 0, -0.5), warning())
  private readonly mouth = mouth()
  private readonly fish: Fish[] = []
  private readonly carp: Creature[] = []
  private prawn?: Prawn
  private readonly things: Junk[] = []
  private readonly rand = seeded(6)
  private time = 0
  /** The boat: its speed over ground, how fast it turns, and what is left of it. */
  private vx = 0
  private vz = 0
  private turn = 0
  private hull = 1
  private safe = 0
  private hop = 0
  private jumps = 0
  private sank = 0
  private point = 0
  private due = 0
  private guest: Fish | null = null
  private guestAt = 0
  private told = 0
  private honked = false
  private slow = 0
  private readonly air = new Air(12, (x, z) => { const r = toRiver(x, z); return surface(r.s, r.u, this.time, this.front.value) - 0.24 })
  /** The fight. */
  private foe = 3
  private mood: Mood = 'wait'
  private moodT = 0
  private arm = 0
  private ps = NEST
  private pu = 0
  private low = 0
  private readonly target = new Vector3()
  /** Handed to the rest of the game: the wheels lie flat, and how loud the water is. */
  override fold = 0
  override roar = 0

  constructor(private readonly assets: Assets, private readonly show: (thing: Object3D) => Promise<void>, private readonly paint: () => string) {
    super()
    this.mark.renderOrder = 9
    this.fleet.add(this.boat.group, this.mark, this.spray.points, this.mist.mesh)
    this.group.add(this.mouth, this.fleet)
    this.reset()
  }

  override present(_free: boolean, x: number, z: number) {
    this.mouth.visible = this.phase === null || this.phase === 'in' || this.phase === 'out'
    // The river is built for those who come down 6th Street
    if (!this.asked && x > 70 && x < 400 && Math.abs(z - MOUTH.z) < 25) this.build()
  }
  private build() {
    this.asked = true
    void (async () => {
      const era = this.era = await createRiver(this.assets)
      const { scene, animations } = await gltf.loadAsync(`${import.meta.env.BASE_URL}models/river.glb`), world = new Group()
      scene.traverse((o) => { const m = o as Shape; if (!m.isMesh) return; const from = m.material as MeshStandardMaterial; m.material = cloth(from.map, from.normalMap, 0.32); m.castShadow = m.receiveShadow = true })
      const make = (kind: string, reach: number, i: number) => new Creature(clone(scene.getObjectByName(kind)!), animations.find((a) => a.name === kind), reach, (i * 0.37) % 1)
      for (let i = 0; i < 8; i++) { const c = make(i % 2 ? 'cutthroat' : 'rainbow', 0.9, i); this.fish.push({ c, on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0, roll: 0, wet: false }); world.add(c.object) }
      for (let i = 0; i < 6; i++) { const c = make('carp', 1, i); this.carp.push(c); world.add(c.object) }
      this.prawn = new Prawn(scene.getObjectByName('prawn')!, animations.find((a) => a.name === 'prawn'))
      this.prawn.c.object.scale.setScalar(SIZE)
      world.add(this.prawn.c.object)
      const kinds = junk(), places: [number, number, number][] = [[268, -5, 0], [300, 6, 1], [322, -1, 2], [385, 3, 0], [402, -8, 3], [470, 7, 1], [492, -4, 0], [530, 2, 2], [566, -9, 0], [598, 8, 3], [676, -6, 1], [704, 4, 0], [735, -2, 2], [812, 6, 0], [836, -7, 1], [862, 1, 3], [948, -5, 2], [982, 7, 0], [1020, -1, 1], [1052, 6, 0], [1080, -7, 2], [1116, 2, 3]]
      for (const [s, u, k] of places) { const body = clone(kinds[k]); world.add(body); this.things.push({ body, s, u, home: [s, u], r: [0.75, 1.2, 1.1, 0.7][k], free: false, at: new Vector3(), v: new Vector3(), spin: new Vector3() }) }
      era.group.add(world)
      this.animals(0, null)
      await this.show(era.group)
      this.ready = true
    })()
  }

  watch(_dt: number, d: Drive) {
    const p = d.pose
    return p.x > 165.5 && Math.abs(p.z - MOUTH.z) < 6.6 && Math.sin(p.yaw) < -0.75 && d.speed > 0.5
  }
  begin(host: Host) {
    if (!this.asked) this.build()
    this.phase = 'in'
    this.t = this.sank = this.jumps = this.told = this.guestAt = this.point = 0
    this.hull = 1
    this.foe = 3
    this.honked = false
    this.own = this.holds = true
    this.boat.color(this.paint())
    host.evacuate()
    host.film(true)
  }
  override heard() { if (this.phase === 'dry') this.honked = true }

  private go(phase: Phase) { this.phase = phase; this.t = 0 }
  private get up() { return this.phase === 'ride' || this.phase === 'rise' || this.phase === 'boss' || this.phase === 'won' || this.phase === 'sunk' || this.phase === 'change' }

  update(dt: number, now: Now, host: Host) {
    this.t += dt
    this.time = now.time
    const { t } = this, d = host.drive
    this.spray.update(dt, now.time, 0)
    this.mist.update(dt)
    this.roar = near(this.roar, this.phase === 'rush' ? ease(t / RUSH) : this.up ? 0.35 + 0.3 * Math.min(1, rough(-d.pose.z)) : 0, 3, dt)
    if (this.front.value > FROM && this.phase !== 'rush' && this.phase !== 'change') this.front.value = Math.min(1600, this.front.value + 60 * dt)
    if (this.phase !== 'in' && this.phase !== 'out') this.animals(dt, d.pose)
    switch (this.phase) {
      case 'in': {
        const p = d.pose
        d.speed = near(d.speed, 7, 2, dt)
        d.pose = { x: p.x + d.speed * dt, z: near(p.z, MOUTH.z, 2, dt), yaw: p.yaw + turnTo(p.yaw, -Math.PI / 2) * Math.min(1, dt * 4) }
        // Whoever was quick waits in the dark for a moment
        if (d.pose.x > MOUTH.x + 3) { d.pose.x = MOUTH.x + 3; d.speed = 0 }
        if (t > 0.5 && !now.veil && this.ready) host.fade(() => {
          this.front.value = -999
          host.travel(this.era!, START)
          this.go('arrive')
          this.arrive(d, 0)
        })
        return
      }
      case 'arrive':
        if (now.veil) return
        this.arrive(d, t)
        if (t > ARRIVE) {
          this.go('dry')
          this.own = this.holds = false
          d.place(d.pose)
          host.film(false)
          host.tell('The Los Angeles River', 'Fifty-one miles of concrete, and no water. Have a look around. What was that about honking?', 8)
          host.hint('Honk')
        }
        return
      case 'dry': {
        const { s } = toRiver(d.pose.x, d.pose.z)
        this.y = bed(s)
        if (!this.honked && s < 175) return
        this.go('rush')
        this.holds = true
        host.hint(null)
        host.film(true)
        this.front.value = s - 4 - TIDE * RUSH
        return
      }
      case 'rush': return this.rush(dt, host)
      case 'change': return this.change(dt, host)
      case 'rise': return this.rise(dt, host)
      case 'sunk':
        this.y -= dt * 0.9
        this.roll += dt * 0.35
        this.pitch += dt * 0.12
        this.foam(d, 5, 3)
        if (t > 1.7 && !now.veil) host.fade(() => {
          const s = POINTS[this.point], at = toWorld(s, 0)
          this.sank++
          this.hull = 1
          this.safe = 3
          this.foe = 3
          for (const j of this.things) { j.free = false; [j.s, j.u] = j.home }
          d.place({ ...at, yaw: down(s) })
          this.vx = -Math.sin(down(s)) * 9
          this.vz = -Math.cos(down(s)) * 9
          this.roll = this.pitch = this.turn = 0
          this.go('ride')
          this.air.start(d.pose)
          this.y = this.air.y
          host.film(false)
          host.tell('Pumped dry', 'The school keeps a second one in the same color. Keep off the concrete this time.', 6)
        })
        return
      case 'out': return this.out(dt, host)
      default: if (!now.veil) this.sail(dt, now, host)
    }
  }

  /** Out of the storm drain, a quarter turn, and there it all is. */
  private arrive(d: Drive, t: number) {
    const k = Math.min(t, ARRIVE), turn = ease((k - 1.5) / 2.1), run = 5.2 * k, straight = Math.min(run, 9.2), rest = Math.max(0, run - 9.2) / 7.6, a = Math.min(rest, Math.PI / 2)
    const at = toWorld(8 + Math.sin(0) + 7.6 * (1 - Math.cos(a)) + Math.max(0, rest - Math.PI / 2) * 7.6, -21 + straight + 7.6 * Math.sin(a))
    d.pose = { ...at, yaw: -Math.PI / 2 + a }
    d.speed = 5.2
    d.steer = a > 0 && a < 1.5 ? 0.3 : 0
    this.y = bed(8)
    this.turn = turn
  }

  private rush(dt: number, host: Host) {
    const { t } = this, d = host.drive, r = toRiver(d.pose.x, d.pose.z)
    this.y = bed(r.s)
    this.front.value += TIDE * dt
    host.shake(0.1 + 0.5 * ease(t / RUSH))
    this.wall(dt)
    if (t < RUSH) return
    this.go('change')
    this.own = true
    this.pace = 0.6
    this.vx = 0
    this.vz = -3
    host.bang(6)
  }
  /** Dirty mist and drops along the edge of the flood. */
  private wall(dt: number) {
    this.due += dt * 60
    while (this.due > 1) {
      this.due--
      const u = (this.rand() - 0.5) * 38, s = this.front.value - 2 - this.rand() * 5, at = toWorld(s, u)
      this.mist.puff(at.x, bed(s) + 2.5 + this.rand() * 2.6, at.z, [(this.rand() - 0.5) * 6, 2 + this.rand() * 5, -TIDE * (0.7 + this.rand() * 0.4)], 3.2, 0.9 + this.rand() * 0.7, 0)
      this.spray.add(at.x, bed(s) + 2.8 + this.rand() * 2, at.z, (this.rand() - 0.5) * 7, 3 + this.rand() * 7, -TIDE * (0.8 + this.rand() * 0.4), 0.25 + this.rand() * 0.4, 0.9)
    }
  }

  private change(dt: number, host: Host) {
    const { t } = this, d = host.drive, k = Math.min(1, t / CHANGE), r = toRiver(d.pose.x, d.pose.z)
    this.front.value += TIDE * dt
    if (t < 1.4) this.wall(dt * 0.6)
    // Up it goes with the first wave, and takes its time to come down
    const lift = surface(r.s, r.u, this.time, this.front.value) - 0.24 + 1.5 * Math.sin(Math.min(1, t / 2.7) * Math.PI)
    this.y = near(this.y, lift, 5, dt)
    this.pitch = 0.34 * Math.sin(Math.min(1, t / 2.4) * Math.PI) * (1 - 0.4 * k)
    this.roll = 0.2 * Math.sin(t * 2.4) * (1 - k)
    this.fold = ease(t / 0.8)
    this.boat.set(clamp((t - 0.35) / 2.75, 0, 1))
    if (this.boat.out.value > 0.3 && this.boat.out.value < 0.98) host.shake(0.1)
    const speed = 3 + 11 * ease((t - 1.6) / 2)
    this.vz = -Math.cos(down(r.s)) * speed
    this.vx = -Math.sin(down(r.s)) * speed
    d.pose = { x: d.pose.x + this.vx * dt, z: d.pose.z + this.vz * dt, yaw: d.pose.yaw + turnTo(d.pose.yaw, down(r.s)) * Math.min(1, dt * 1.6) }
    d.speed = speed
    this.place(d)
    if (t > 2.7 && this.told < 1) { this.told = 1; host.bang(7); host.shake(0.7); this.burst(d, 60) }
    if (t < CHANGE) return
    this.pace = 1
    this.go('ride')
    this.holds = false
    this.hop = 2.5
    this.back = 4.2
    this.air.start(d.pose)
    this.air.y = this.y
    this.air.pitch = this.pitch
    host.film(false)
    host.tell('Autobahn? No. Aquabahn.', 'Your car is a boat now. That was in the owner’s manual, on page 812.', 7)
    host.hint('Ride the river to the last tunnel. Steer clear of the bridges')
  }

  /** The hull goes where the car goes. */
  private place(d: Drive) {
    const g = this.boat.group, out = this.boat.out.value
    g.position.set(d.pose.x, this.y, d.pose.z)
    g.rotation.set(this.pitch, d.pose.yaw, this.roll, 'YXZ')
    this.boat.spin(this.time * (8 + Math.abs(d.speed) * 1.4))
    tide.uHull.value = this.y
    tide.uBoat.value.set(out > 0.8 ? d.pose.x : 0, d.pose.z, d.pose.yaw, d.speed)
  }
  /** Water that flies up on both sides of the bow. */
  private burst(d: Drive, n: number, high = 1) {
    const { x, z, yaw } = d.pose, c = Math.cos(yaw), s = Math.sin(yaw)
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1, ahead = -1 + this.rand() * 4.5, out = 2.5 + this.rand() * 5, fly = 0.55 + this.rand() * 0.5
      this.spray.add(x + c * side * 1.4 - s * ahead, this.y + 0.35, z - s * side * 1.4 - c * ahead, this.vx * fly + c * side * out, (2 + this.rand() * 5) * high, this.vz * fly - s * side * out, 0.16 + this.rand() * 0.34, 0.8 + this.rand() * 0.5)
    }
  }
  private foam(d: Drive, n: number, wide: number) { for (let i = 0; i < n; i++) if (this.rand() < 0.4) this.splash(d.pose.x + (this.rand() - 0.5) * wide, this.y + 0.4, d.pose.z + (this.rand() - 0.5) * wide, 2, 0.6) }
  private splash(x: number, y: number, z: number, n: number, big: number) {
    for (let i = 0; i < n; i++) { const a = this.rand() * 6.283, r = this.rand() * 2.6 * big; this.spray.add(x + Math.cos(a) * r * 0.2, y, z + Math.sin(a) * r * 0.2, Math.cos(a) * r, (1.8 + this.rand() * 3.4) * big, Math.sin(a) * r, (0.12 + this.rand() * 0.26) * big, 0.5 + this.rand() * 0.5) }
  }
  private hurt(host: Host, much: number) {
    if (this.safe > 0) return
    this.hull = Math.max(0, this.hull - much)
    this.safe = 0.7
    host.bang(3 + much * 12)
    host.shake(0.4 + much * 2)
    if (this.hull > 0) return
    this.go('sunk')
    host.hint(null)
    host.film(true)
    host.tell('Glug', 'Boats do not like concrete either.', 4)
  }

  /** The ride and the fight: throttle, rudder, and a river that has plans of its own. */
  private sail(dt: number, now: Now, host: Host) {
    const d = host.drive, { air } = this, p = d.pose, r = toRiver(p.x, p.z), arena = r.s > ARENA || this.phase === 'boss', way = down(r.s), flying = air.time > 0.12
    this.safe = Math.max(0, this.safe - dt)
    const A = rough(r.s), current = this.phase === 'won' ? 5 : arena ? 1.2 : 7.5 + 4.5 * Math.min(1, A) + (WEIRS.some((o) => Math.abs(r.s - o.s) < 16) ? 4 : 0)
    // Rudder
    const steer = (now.left ? 1 : 0) - (now.right ? 1 : 0), fast = Math.hypot(this.vx, this.vz)
    this.turn = near(this.turn, flying ? this.turn * 0.4 : steer * (now.hand ? 2.1 : 1.35), steer ? 3.4 : 5, dt)
    let yaw = p.yaw + this.turn * dt
    if (!arena) { const off = turnTo(way, yaw); yaw += (steer ? 0 : -off * Math.min(1, dt * 0.9)) - (Math.abs(off) > 1 ? (off - Math.sign(off)) * Math.min(1, dt * 6) : 0) }
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw), wx = -Math.sin(way) * current, wz = -Math.cos(way) * current
    let go = (this.vx - wx) * fx + (this.vz - wz) * fz, side = (this.vx - wx) * -fz + (this.vz - wz) * fx
    if (!flying) {
      go += ((now.gas ? 14 : now.brake ? -9 : 0) - go * (now.hand ? 1.6 : 0.8)) * dt
      side = near(side, 0, now.hand ? 0.9 : 2.3, dt)
      this.vx = wx + fx * go - fz * side
      this.vz = wz + fz * go + fx * side
    }
    let x = p.x + this.vx * dt, z = p.z + this.vz * dt
    ;[x, z] = this.collide(x, z, host)
    d.pose = { x, z, yaw }
    d.speed = this.vx * fx + this.vz * fz
    d.steer = this.turn * 0.25
    if (this.phase === 'sunk') { this.place(d); return }

    // Up and down
    const drop = air.update(dt, d.pose, fast), at = toRiver(x, z), sx = Math.cos(yaw) * 1.3, sz = -Math.sin(yaw) * 1.3, h = (e: number) => { const o = toRiver(x + sx * e, z + sz * e); return surface(o.s, o.u, this.time, this.front.value) }
    this.y = near(this.y, air.y, 16, dt)
    if (Math.abs(this.y - air.y) > 0.5) this.y = air.y + Math.sign(this.y - air.y) * 0.5
    this.pitch = near(this.pitch, air.pitch * 0.8 + 0.07 * Math.min(1, Math.max(0, go) / 14), 7, dt)
    this.roll = near(this.roll, (flying ? this.roll : Math.atan2(h(1) - h(-1), 2.6) * 0.7) + this.turn * Math.min(0.3, fast * 0.014), 6, dt)
    if (drop > 2.2) { host.bang(Math.min(5, drop * 0.6)); host.shake(Math.min(0.8, drop * 0.09)); this.burst(d, Math.min(70, 14 + drop * 7), 0.8 + drop * 0.05) }
    if (!flying && fast > 5) { this.hop += dt * Math.min(46, fast * 1.7) * (0.6 + 0.6 * Math.min(1, A)); while (this.hop > 1) { this.hop--; this.burst(d, 1, 0.35 + fast * 0.012) } }
    this.place(d)
    this.meet(at, dt, host)

    if (this.phase === 'ride') {
      POINTS.forEach((s, i) => { if (at.s > s) this.point = i })
      // Over the edge of the second weir time stands still for a moment
      const edge = WEIRS[1].s + 3
      if (this.jumps < 1 && at.s > edge && at.s < edge + 14 && air.time > 0.1) { this.jumps = 1; this.slow = 0.75; for (const e of [-1, 1, 0]) this.leap(d, e || 1, 0.5 + (e + 1) * 0.12, 3.4 + e * 1.2) }
      this.slow = Math.max(0, this.slow - dt)
      this.pace = near(this.pace, this.slow > 0 ? 0.4 : 1, 14, dt)
      const line = at.s < 255 ? 'Ride the river to the last tunnel. Steer clear of the bridges' : at.s > WEIRS[0].s - 90 && at.s < WEIRS[0].s ? 'A weir. Keep the bow straight' : at.s > 548 && at.s < 640 ? 'Left or right of the railway bridge' : at.s > WEIRS[1].s - 80 && at.s < WEIRS[1].s ? 'A bigger weir. Full throttle' : at.s > 815 && at.s < 905 ? 'Three pillars ahead' : `${Math.max(0, Math.round((HEAD - at.s) * 1.0936 / 10) * 10)} yards to the last tunnel`
      host.hint(line)
      host.fight({ me: this.hull, names: ['Hull', ''] })
      if (at.s > ARENA) {
        this.pace = 1
        this.go('rise')
        this.ps = NEST
        this.pu = 0
        host.hint(null)
        host.fight(null)
        host.film(true)
        host.bang(4)
      }
    } else if (this.phase === 'boss') this.fight(dt, host)
    else if (this.phase === 'won' && at.s > HEAD + 16) {
      host.fade(() => {
        host.hint(null)
        host.fight(null)
        this.boat.set(1)
        tide.uBoat.value.x = 0
        host.travel(null, { x: MOUTH.x + 4, z: MOUTH.z - 3.6, yaw: Math.PI / 2 })
        this.front.value = -999
        this.go('out')
        this.own = this.holds = true
        host.film(true)
        this.y = 0.5
        this.pitch = this.roll = 0
      })
    }
  }

  /** Banks, bridges, whatever floats, and the prawn. */
  private collide(x: number, z: number, host: Host): [number, number] {
    const r = toRiver(x, z), way = down(r.s), ax = -Math.sin(way), az = -Math.cos(way), lx = -az, lz = ax
    let along = this.vx * ax + this.vz * az, across = this.vx * lx + this.vz * lz
    const inTunnel = r.s > HEAD - 4, wide = inTunnel ? GATE.half - 1.6 : REACH - 1.2
    if (inTunnel && this.phase !== 'won' && r.s > HEAD - 5) { r.s = HEAD - 5; along = -Math.abs(along) * 0.4 }
    if (Math.abs(r.u) > wide) {
      const e = Math.sign(r.u), into = across * e
      if (inTunnel && Math.abs(r.u) > wide + 1.5 && r.s < HEAD + 3) { r.s = HEAD - 5; if (along > 5) this.hurt(host, 0.12); along = -Math.abs(along) * 0.4 }
      else r.u = e * wide
      if (into > 0) { if (into > 6) this.hurt(host, Math.min(0.16, into * 0.013)); else if (into > 2.5) { host.bang(1.6); host.shake(0.15) } across = -e * into * 0.45 }
    }
    for (const o of PIERS) {
      const ds = r.s - o.s, du = r.u - o.u, W = o.half + 1.45, L = o.long + 3.1
      if (Math.abs(ds) > L || Math.abs(du) > W * Math.min(1, (L - Math.abs(ds)) / 2.4 + 0.2)) continue
      const e = Math.sign(du) || 1
      if (Math.abs(ds) > o.long - 0.5 && Math.abs(du) < o.half + 0.5) { if (along > 7) this.hurt(host, 0.26); r.s = o.s + Math.sign(ds) * L; along = -along * 0.25; across = e * 7 }
      else { if (across * -e > 4 || Math.abs(ds) > o.long) { this.hurt(host, 0.08) } r.u = o.u + e * W; across = e * Math.max(2.5, Math.abs(across) * 0.5) }
    }
    for (const j of this.things) {
      if (j.free || Math.abs(j.s - r.s) > 3.6 + j.r || Math.abs(j.u - r.u) > 1.35 + j.r || this.y > bed(j.s) + DEEP + 1.4) continue
      j.free = true
      j.v.set(this.vx * 1.15 + (j.u - r.u) * 2.4, 4.5 + this.rand() * 3, this.vz * 1.15)
      j.spin.set(this.rand() * 8 - 4, this.rand() * 6 - 3, this.rand() * 8 - 4)
      this.splash(j.body.position.x, j.body.position.y + 0.3, j.body.position.z, 18, 1.5)
      this.hurt(host, 0.09)
      along *= 0.8
    }
    if (this.phase === 'boss' && this.prawn) {
      const ds = this.ps + 2 - r.s, du = r.u - this.pu, far = Math.hypot(ds, du)
      if (far < 11.5) {
        const nx = -ds / far, nu = du / far, into = -(along * nx + across * nu)
        r.s = this.ps + 2 + nx * 11.5
        r.u = this.pu + nu * 11.5
        if (into > 0) {
          if (into > 6 && this.mood === 'stuck') this.strike(host, into)
          else if (into > 5) { this.hurt(host, 0.07); host.hint('Its shell is too hard. Wait until a claw is stuck') }
          along += nx * into * 1.9
          across += nu * into * 1.9
        }
      }
    }
    this.vx = ax * along + lx * across
    this.vz = az * along + lz * across
    const at = toWorld(r.s, r.u)
    return [at.x, at.z]
  }

  /* ----------------------------------------------------------- the prawn */

  private rise(dt: number, host: Host) {
    const { t } = this, d = host.drive, p = d.pose, r = toRiver(p.x, p.z)
    // The boat drifts on, and stops well before it
    const slow = Math.exp(-dt * 1.1)
    this.vx *= slow
    this.vz *= slow
    d.pose = { x: p.x + this.vx * dt, z: p.z + this.vz * dt, yaw: p.yaw + turnTo(p.yaw, 0) * Math.min(1, dt * 2) }
    d.speed = Math.hypot(this.vx, this.vz)
    this.y = near(this.y, surface(r.s, r.u, this.time, this.front.value) - 0.24, 6, dt)
    this.pitch = near(this.pitch, 0, 4, dt)
    this.roll = near(this.roll, 0, 4, dt)
    this.place(d)
    this.low = 13 * (1 - ease((t - 0.7) / 2.4))
    if (t > 0.4 && t < 3.2) { host.shake(0.18); for (let i = 0; i < 5; i++) { const at = toWorld(this.ps + 6 - this.rand() * 26, (this.rand() - 0.5) * 16); this.splash(at.x, bed(this.ps) + DEEP, at.z, 2, 2.2) } }
    if (t > 2.9 && this.told < 2) { this.told = 2; host.bang(8); host.shake(0.8) }
    const raise = ease((t - 2.3) / 0.7) * (1 - ease((t - 4.3) / 0.7))
    this.prawn?.aim.forEach((a, i) => { a.k = raise; a.at.set(O.x + bend(this.ps) + (i ? 13 : -13), 34, -this.ps + 14) })
    if (t < RISE) return
    this.go('boss')
    this.mood = 'wait'
    this.moodT = 0
    host.film(false)
    host.tell('Macrobrachium rosenbergii', 'The giant river prawn. A foot long, says the book. The book was printed before the flood.', 8)
    host.hint('Stay out of the red strip, then ram it while its claw is stuck')
  }
  private set(m: Mood) { this.mood = m; this.moodT = 0 }
  private strike(host: Host, into: number) {
    this.foe--
    this.set('hurt')
    host.bang(9)
    host.shake(1)
    const f = this.prawn!.face
    this.splash(f.x, bed(this.ps) + DEEP, f.z, 60, 2.6)
    for (let i = 0; i < 8; i++) this.mist.puff(f.x, f.y - 2, f.z + 3, [(this.rand() - 0.5) * 9, 3 + this.rand() * 4, 4 + this.rand() * 4], 2.4, 0.9, 0)
    if (this.foe > 0) { host.hint(this.foe === 2 ? 'That hurt. Twice more' : 'Once more'); return }
    this.go('won')
    host.hint('Full throttle, into the tunnel')
    host.fight(null)
    host.tell('Shellfish behavior', `It knows when it is beaten. ${into > 15 ? 'And at that speed it is lucky not to be a cocktail.' : 'Prawns flee backwards, and fast.'}`, 7)
  }
  private fight(dt: number, host: Host) {
    const prawn = this.prawn!, d = host.drive, r = toRiver(d.pose.x, d.pose.z), quick = 1 + (3 - this.foe) * 0.22, level = bed(this.ps) + DEEP
    this.moodT += dt * (this.mood === 'stuck' || this.mood === 'hurt' ? 1 : quick)
    const { moodT: m, mood } = this, mark = this.mark.material as ShaderMaterial, a = prawn.aim[this.arm], other = prawn.aim[1 - this.arm]
    host.fight({ me: this.hull, foe: this.foe / 3, names: ['Hull', 'Prawn'] })
    // It keeps the boat where its claws are
    if (mood === 'wait' || mood === 'free') { this.ps = near(this.ps, clamp(r.s + 31, NEST - 44, NEST), 0.9, dt); this.pu = near(this.pu, clamp(r.u * 0.7, -8, 8), 0.8, dt) }
    other.k = near(other.k, 0.9, 5, dt)
    other.at.set(O.x + bend(this.ps) + this.pu + (this.arm ? -15 : 15) + 1.5 * Math.sin(this.time * 1.3), level + 30, -this.ps + 4 + 2 * Math.sin(this.time))
    const shoulder = prawn.shoulders[this.arm], raised = w.set(shoulder.x + (this.arm ? 5 : -5), shoulder.y + 20, shoulder.z + 7)
    mark.uniforms.uPower.value = 0
    if (mood === 'wait') { a.at.copy(raised); a.k = near(a.k, 0.8, 4, dt); if (m > 0.9) { this.arm = r.u - this.pu > 0 ? 1 : 0; this.set('aim') } }
    else if (mood === 'aim') {
      const along = Math.min(1, m / 1.05)
      if (along < 0.72) {
        // It aims where the boat is going to be
        const lead = 0.45, tx = d.pose.x + this.vx * lead - shoulder.x, tz = d.pose.z + this.vz * lead - shoulder.z, l = Math.hypot(tx, tz) || 1, reach = 27
        this.target.set(shoulder.x + (tx / l) * reach, level - 0.6, shoulder.z + Math.max(0.25, tz / l) * reach)
      }
      a.at.copy(raised)
      a.k = near(a.k, 1, 7, dt)
      mark.uniforms.uPower.value = along < 0.72 ? 0.55 : 1.3
      if (m > 1.35) this.set('down')
    } else if (mood === 'down') {
      a.at.lerpVectors(raised, this.target, ease(m / 0.2))
      a.k = 1
      mark.uniforms.uPower.value = 1.3
      if (m > 0.2) {
        this.set('stuck')
        host.bang(7)
        host.shake(0.8)
        const bx = this.target.x - shoulder.x, bz = this.target.z - shoulder.z, L = Math.hypot(bx, bz), k = clamp(((d.pose.x - shoulder.x) * bx + (d.pose.z - shoulder.z) * bz) / (L * L), 0.1, 1.06), off = Math.hypot(shoulder.x + bx * k - d.pose.x, shoulder.z + bz * k - d.pose.z)
        for (let i = 0; i < 9; i++) this.splash(shoulder.x + bx * (0.3 + i * 0.08), level + 0.2, shoulder.z + bz * (0.3 + i * 0.08), 7, 2)
        if (off < 2.9) { this.hurt(host, 0.27); const e = Math.sign((d.pose.x - shoulder.x) * bz - (d.pose.z - shoulder.z) * bx) || 1; this.vx += (e * bz * 9) / L; this.vz -= (e * bx * 9) / L }
        else host.hint('The claw is stuck. Ram it now')
      }
    } else if (mood === 'stuck') {
      a.at.copy(this.target); a.at.x += Math.sin(m * 23) * 0.25
      a.k = 1
      if (m > 3.4) { this.set('free'); host.hint('Stay out of the red strip') }
    } else if (mood === 'free') { a.k = near(a.k, 0.8, 3, dt); a.at.copy(raised); if (m > 0.9) this.set('wait') }
    else { a.k = near(a.k, 0.9, 6, dt); a.at.copy(raised); this.ps = near(this.ps, Math.min(NEST, this.ps + 9), 1.6, dt); if (m > 1.5) this.set('wait') }
    this.mark.visible = mark.uniforms.uPower.value > 0
    if (this.mark.visible) { const bx = this.target.x - shoulder.x, bz = this.target.z - shoulder.z; this.mark.position.set(shoulder.x, level + 0.35, shoulder.z); this.mark.rotation.y = Math.atan2(-bx, -bz); this.mark.scale.set(1, 1, Math.hypot(bx, bz) + 2) }
  }

  /* --------------------------------------------------------- the animals */

  /** One trout over the bow, from the left or from the right. */
  private leap(d: Drive, side: number, wait = 0.72, ahead = 2.6) {
    const f = this.fish.find((o) => !o.on && o !== this.guest)
    if (!f) return
    const p = d.pose, T = wait, yaw = p.yaw, mx = p.x + this.vx * T - Math.sin(yaw) * ahead, mz = p.z + this.vz * T - Math.cos(yaw) * ahead, cx = Math.cos(yaw), cz = -Math.sin(yaw), pass = 5.5 + this.rand() * 2.5
    f.vx = this.vx * 0.86 + cx * side * pass
    f.vz = this.vz * 0.86 + cz * side * pass
    f.x = mx - f.vx * T
    f.z = mz - f.vz * T
    const r = toRiver(f.x, f.z)
    f.y = surface(r.s, r.u, this.time, this.front.value) - 0.2
    f.vy = (this.y + 2.5 + this.rand() * 0.7 - f.y) / T + 4.9 * T
    f.on = true
    f.t = 0
    f.roll = (this.rand() - 0.5) * 2
    f.wet = false
    this.splash(f.x, f.y + 0.2, f.z, 14, 1.1)
  }
  /** What there is to meet on the way. */
  private meet(at: { s: number; u: number }, dt: number, host: Host) {
    if (this.phase !== 'ride' && this.phase !== 'won') return
    const d = host.drive
    this.guestAt -= dt
    if (at.s > 262 && at.s < ARENA - 30 && this.guestAt <= 0) {
      const many = at.s > 445 && at.s < 540 || at.s > 790 && at.s < 890
      this.guestAt = many ? 0.45 + this.rand() * 0.4 : 1.3 + this.rand() * 1.5
      this.leap(d, this.rand() < 0.5 ? -1 : 1, 0.72, 1.4 + this.rand() * 3)
    }
    if (!this.guest && this.told < 1.5 && at.s > 655 && at.s < 740) {
      const f = this.fish.find((o) => !o.on)
      if (f) { this.told = 1.5; this.guest = f; f.on = true; f.t = 0; host.bang(1.5); host.tell('A trout has come aboard', 'It does not have a license either.', 5) }
    }
  }
  private animals(dt: number, p: Pose | null) {
    const wet = this.front.value
    for (const f of this.fish) {
      const o = f.c.object
      o.visible = f.on
      if (!f.on) continue
      f.t += dt
      f.c.mixer.update(dt * 3.4)
      if (f === this.guest && p) {
        // Slapping about on the foredeck
        const out = Math.max(0, f.t - 4.2), land = Math.min(1, f.t / 0.35), ahead = 3.35 - 0.25 * Math.sin(f.t * 1.7), side = 0.12 * Math.sin(f.t * 2.3) + out * 5, hop = Math.abs(Math.sin(f.t * 9)) * 0.22 + (1 - land) * 1.6 + out * 5 - 4.9 * out * out * 1.6
        o.position.set(p.x - Math.sin(p.yaw) * ahead + Math.cos(p.yaw) * side, this.y + 0.86 + this.pitch * 3 + hop, p.z - Math.cos(p.yaw) * ahead - Math.sin(p.yaw) * side)
        o.rotation.set(0.2 * Math.sin(f.t * 21), p.yaw + 1.2 + 0.5 * Math.sin(f.t * 8), 1.35 * land + 0.2 * Math.sin(f.t * 17), 'YXZ')
        if (out > 1) { f.on = false; this.guest = null; this.splash(o.position.x, o.position.y, o.position.z, 14, 1.1) }
      } else {
        f.x += f.vx * dt; f.z += f.vz * dt; f.y += f.vy * dt; f.vy -= 9.8 * dt
        o.position.set(f.x, f.y, f.z)
        o.rotation.set(Math.atan2(f.vy, Math.hypot(f.vx, f.vz)) * 0.85, Math.atan2(-f.vx, -f.vz), f.roll * Math.min(1, f.t), 'YXZ')
        const r = toRiver(f.x, f.z)
        if (f.vy < 0 && f.y < surface(r.s, r.u, this.time, wet)) { f.on = false; this.splash(f.x, f.y + 0.3, f.z, 16, 1.2) }
      }
      f.c.settle()
    }
    // Carp keep to both sides of the boat, with their backs out of the water
    const along = p && this.phase === 'ride' && -p.z < ARENA - 25 && -p.z > 235
    this.carp.forEach((c, i) => {
      const o = c.object
      o.visible = !!along
      if (!along) return
      const side = i % 2 ? 1 : -1, off = 3.1 + (i >> 1) * 1.7 + Math.sin(this.time * 0.7 + i * 2) * 0.5, ahead = 1.5 - (i >> 1) * 2.4 + Math.sin(this.time * 0.9 + i) * 1.4, x = p.x + Math.cos(p.yaw) * side * off - Math.sin(p.yaw) * ahead, z = p.z - Math.sin(p.yaw) * side * off - Math.cos(p.yaw) * ahead, r = toRiver(x, z)
      o.position.set(x, surface(r.s, r.u, this.time, wet) - 0.12 + 0.2 * Math.sin(this.time * 2.1 + i * 1.7), z)
      o.rotation.set(0.12 * Math.cos(this.time * 2.1 + i * 1.7), Math.atan2(-this.vx, -this.vz) + 0.1 * Math.sin(this.time * 3 + i), 0, 'YXZ')
      c.mixer.update(dt * 2.6)
      c.settle()
    })
    for (const j of this.things) {
      const o = j.body, there = wet > j.s + 6
      if (j.free) { j.v.y -= 9.8 * dt; o.position.addScaledVector(j.v, dt); o.rotation.x += j.spin.x * dt; o.rotation.y += j.spin.y * dt; o.rotation.z += j.spin.z * dt; o.visible = o.position.y > bed(j.s) - 3; continue }
      o.visible = there
      if (!there) continue
      const at = toWorld(j.s, j.u), y = surface(j.s, j.u, this.time, wet)
      o.position.set(at.x, y - 0.22, at.z)
      o.rotation.set(0.25 * Math.sin(this.time * 1.7 + j.s), j.s + 0.3 * Math.sin(this.time * 0.6 + j.s), 0.3 * Math.sin(this.time * 1.3 + j.u) + 0.3, 'YXZ')
    }
    const { prawn } = this
    if (!prawn) return
    const o = prawn.c.object, show = this.phase === 'rise' || this.phase === 'boss' || (this.phase === 'won' && this.t < 4)
    o.visible = show
    if (!show) { this.mark.visible = false; return }
    let s = this.ps, tip = 0
    if (this.phase === 'won') { const k = Math.max(0, this.t - 0.5); s += 5 * k + 13 * k * k; tip = 0.25 * ease(this.t); this.low = 4.5 * ease(this.t / 1.6); prawn.aim.forEach((a) => { a.k = Math.max(0, a.k - dt * 2) }); if (this.t < 3) { const at = toWorld(s - 8, 0); this.splash(at.x, bed(s) + DEEP, at.z, 5, 2.4) } }
    const at = toWorld(s, this.phase === 'won' ? this.pu * Math.max(0, 1 - this.t) : this.pu), hurt = this.mood === 'hurt' && this.phase === 'boss' ? Math.sin(Math.min(1, this.moodT / 1.2) * Math.PI) : 0
    o.position.set(at.x, bed(s) - this.low + hurt * 1.6 - 1.4, at.z)
    // It faces whoever comes down the river
    o.rotation.set(0.1 + hurt * 0.3 - tip, Math.PI + (p && this.phase === 'boss' ? clamp(Math.atan2(p.x - at.x, p.z - at.z), -0.35, 0.35) + 0.42 * Math.sin(this.time * 0.6) : 0.5 * Math.cos(this.t * 0.9)), hurt * 0.12 * Math.sin(this.moodT * 20), 'YXZ')
    prawn.c.mixer.update(dt * (this.phase === 'won' ? 5 : 1.6))
    prawn.settle()
  }

  /* ------------------------------------------------------- home again */

  private out(dt: number, host: Host) {
    const { t } = this, d = host.drive, k = clamp((t - 0.5) / 1.9, 0, 1), speed = 9.5 * (1 - ease((t - 1.5) / 2.2))
    d.pose = { x: d.pose.x - speed * dt, z: near(d.pose.z, MOUTH.z - 5.35, 1.4, dt), yaw: Math.PI / 2 }
    d.speed = speed
    this.vx = -speed
    this.vz = 0
    this.y = 0.5 * (1 - ease((t - 1.3) / 0.9))
    this.fold = 1 - ease((t - 1.1) / 0.8)
    this.boat.set(1 - k)
    this.place(d)
    tide.uBoat.value.x = 0
    this.due += dt * (t < 1.6 ? 170 : 0)
    while (this.due > 1) { this.due--; this.spray.add(MOUTH.x - this.rand() * 6, 0.3 + this.rand() * 1.8, MOUTH.z - 3.6 + (this.rand() - 0.5) * 7, -4 - this.rand() * 9, 1 + this.rand() * 4, (this.rand() - 0.5) * 6, 0.2 + this.rand() * 0.4, 0.8) }
    if (t < 4.3) return
    d.place(d.pose)
    host.over()
    host.tell(this.sank ? 'Licensed for land and water' : 'Captain', this.sank ? `You went down ${this.sank === 1 ? 'once' : `${this.sank} times`}, and came back up. Check under the seats for trout.` : 'Not a drop inside. The river has gone back to being a road. Check under the seats for trout.', 9)
  }

  /** How low the camera may go. */
  override floor = (x: number, z: number) => {
    if (!this.phase || this.phase === 'in' || this.phase === 'out') return 0
    const r = toRiver(x, z), a = Math.abs(r.u), y0 = bed(r.s), bank = a > 16 ? y0 + ((rim(r.s) - y0) * Math.min(1, (a - 16) / 18)) : y0
    return Math.max(bank, this.front.value > r.s ? surface(r.s, r.u, this.time, this.front.value) + 0.3 : y0)
  }

  shot(p: Pose, tall: boolean): Shot | null {
    const { t } = this, wide = tall ? 1.35 : 1, r = toRiver(p.x, p.z), from = (s: number, u: number, y: number): [number, number, number] => { const at = toWorld(s, u); return [at.x, y, at.z] }
    switch (this.phase) {
      case 'in': return { eye: [MOUTH.x - 13, 1.7, MOUTH.z + 4.6], look: [Math.min(p.x + 1, MOUTH.x), 1.4, p.z], fov: 46 * wide }
      case 'arrive': { const k = ease(t / ARRIVE); return { eye: from(26 - k * 27, 7 - k * 2, bed(8) + 1.1 + k * 2.4), look: [p.x + 2 * k, bed(8) + 1.2 + k * 1.3, p.z - k * 9], fov: (50 + k * 6) * wide } }
      case 'rush': {
        const y = this.y, k = ease((t - 1.9) / 2.4)
        if (t < 1.9) return { eye: [p.x + 1.7 - t * 0.2, y + 0.75 + t * 0.1, p.z - 7.2], look: [p.x * 0.35 + (O.x + 1) * 0.65, y + 2.6, p.z + 60], fov: 46 * wide }
        return { eye: [p.x + 6.5 - k, y + 1.3 + k * 2.4, p.z - 11.5 - k * 2], look: [p.x - 1, y + 1.6 + k * 1.4, p.z + 14 - k * 7], fov: (54 + k * 4) * wide }
      }
      case 'change': { const k = ease(t / CHANGE), a = Math.PI - 0.75 - k * 2.05, R = 9.4 - Math.sin(k * Math.PI) * 1.7; return { eye: [p.x + Math.sin(p.yaw * (k) + a) * R, this.y + 2.5 - Math.sin(k * Math.PI) * 0.7, p.z + Math.cos(p.yaw * k + a) * R], look: [p.x, this.y + 0.75, p.z], fov: 47 * wide } }
      case 'rise': {
        const k = ease(t / RISE), y = bed(this.ps) + DEEP
        if (t < 0.5) return null
        return { eye: from(this.ps - 34 + k * 5, 11 - k * 8, y + 1.6 + k * 1.2), look: from(this.ps - 3, this.pu, y + 2 + ease((t - 1.2) / 2) * 7), fov: (56 + k * 8) * wide }
      }
      case 'boss': {
        // From behind the boat, with the prawn always in the picture
        const at = toWorld(this.ps, this.pu), dx = at.x - p.x, dz = at.z - p.z, l = Math.hypot(dx, dz) || 1, back = 12.5, y = bed(this.ps) + DEEP
        return { eye: [p.x - (dx / l) * back, Math.max(this.y, y) + 5.4, p.z - (dz / l) * back], look: [p.x + dx * 0.55, y + 2.6, p.z + dz * 0.55], fov: (tall ? 78 : 60) }
      }
      case 'ride': if (this.slow > 0 || this.pace < 0.7) return { eye: from(WEIRS[1].s + 17, r.u > 0 ? r.u - 9.5 : r.u + 9.5, bed(WEIRS[1].s + 14) + DEEP + 1.3), look: [p.x, this.y + 0.9, p.z - 1.5], fov: 52 * wide }; return null
      case 'sunk': return { eye: [p.x + 7, this.y * 0 + bed(r.s) + DEEP + 4, p.z + 8], look: [p.x, bed(r.s) + DEEP, p.z], fov: 50 * wide }
      case 'out': { const k = ease(t / 4.3); return { eye: [MOUTH.x - 21 - k * 3, 1.3 + k * 0.5, MOUTH.z + 1.6 - k], look: [p.x, 1 + 0.5 * (1 - k), p.z], fov: 48 * wide } }
    }
    return null
  }

  override reset() {
    super.reset()
    this.phase = null
    this.front.value = -999
    tide.uBoat.value.x = 0
    this.boat.set(0)
    this.fold = this.roar = this.slow = this.turn = this.vx = this.vz = this.safe = 0
    this.back = 0
    this.guest = null
    this.mark.visible = false
    this.spray.clear()
    this.mist.clear()
    for (const f of this.fish) f.on = false
    for (const j of this.things) { j.free = false; [j.s, j.u] = j.home }
  }
}
