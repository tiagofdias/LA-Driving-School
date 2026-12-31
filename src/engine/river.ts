import { AdditiveBlending, DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial, Vector3, type Mesh as Shape, type MeshStandardMaterial, type Object3D } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { Adventure, Air, ease, type Host, type Now } from './adventure'
import { Arms, type Waters } from './arms'
import { gltf, type Assets } from './assets'
import { Blast } from './blast'
import { Boat } from './boat'
import { breathe, Builder, canvas, fitText, printed, seeded } from './build'
import { bed, createRiver, DEEP, down, FROM, GATE, HEAD, O, PIERS, REACH, rim, rough, START, surface, tide, toRiver, toWorld, WEIRS } from './channel'
import type { Era } from './era'
import { Gator } from './gator'
import { cloth } from './materials'
import type { Drive, Pose } from './physics'
import type { Shot } from './quake'
import { Creature } from './sea'
import { COMMON, END, shared } from './shared'
import { touch } from './sunken'
import { Drops } from './water'

/** The tunnel at the east end of 6th Street. */
const MOUTH = { x: 174.55, z: -400 }
/** Seconds: out of the tunnel, until the water is there, the change into a boat, how the alligator turns up, and how it gives up. */
const ARRIVE = 4.2, RUSH = 4.6, CHANGE = 3.6, RISE = 5.6, LAST = 5
/** Metres per second. */
const TIDE = 34
/** The river gets wide and calm before the last wall. The alligator lives there. */
const ARENA = 1158, NEST = 1282
/** What one hit takes from it: a torpedo anywhere, on the head, or down its throat, and the laser in a second. */
const BITE = { back: 0.02, head: 0.03, mouth: 0.13 }, BURN = 0.02
/** Where a boat starts again once it has sunk. */
const POINTS = [150, 600, 1120]

type Phase = 'in' | 'arrive' | 'dry' | 'rush' | 'change' | 'ride' | 'rise' | 'boss' | 'last' | 'won' | 'sunk' | 'out'
/** It swims about, dives, takes aim, leaps, lies there with its mouth open, throws things with its tail, or has just been hurt. */
type Mood = 'prowl' | 'dive' | 'aim' | 'leap' | 'gape' | 'fling' | 'hurt'
interface Fish { c: Creature; on: boolean; x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number; roll: number; wet: boolean }
interface Junk { body: Object3D; s: number; u: number; home: [number, number]; r: number; free: boolean; at: Vector3; v: Vector3; spin: Vector3 }
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const near = (a: number, b: number, k: number, dt: number) => b + (a - b) * Math.exp(-k * dt)
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const v = new Vector3(), w = new Vector3(), hot = new Vector3()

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

/** A red strip on the water, where it is about to leap. */
const warning = () => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 0 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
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
  private gator?: Gator
  private readonly arms = new Arms(this.spray, this.mist)
  /** What the alligator throws. */
  private readonly flung: { body: Object3D; on: boolean; t: number; due: number; v: Vector3; spin: Vector3; hot: number }[] = []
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
  private foe = 1
  private mood: Mood = 'prowl'
  private moodT = 0
  private round = 0
  /** Where its neck is and how it moves, where it leaps from and to, and on which side of the boat it stays. */
  private readonly spot = new Vector3()
  private readonly pull = new Vector3()
  private readonly from = new Vector3()
  private readonly target = new Vector3()
  private side = 1
  private weave = 0
  private bitten = false
  private burnt = 0
  /** Where the camera looks during the fight. */
  private gazing = 0
  /** Handed to the rest of the game: the wheels lie flat, and how loud the water is. */
  override fold = 0
  override roar = 0

  constructor(private readonly assets: Assets, private readonly show: (thing: Object3D) => Promise<void>, private readonly paint: () => string) {
    super()
    this.mark.renderOrder = 9
    this.boat.group.add(this.arms.mount)
    this.fleet.add(this.boat.group, this.arms.loose, this.mark, this.spray.points, this.mist.mesh)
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
      const [{ scene, animations }, beast] = await Promise.all(['river', 'gator'].map((f) => gltf.loadAsync(`${import.meta.env.BASE_URL}models/${f}.glb`))), world = new Group()
      for (const part of [scene, beast.scene]) part.traverse((o) => { const m = o as Shape; if (!m.isMesh) return; const from = m.material as MeshStandardMaterial; m.material = cloth(from.map, from.normalMap, 0.32); m.castShadow = m.receiveShadow = true })
      const make = (kind: string, reach: number, i: number) => new Creature(clone(scene.getObjectByName(kind)!), animations.find((a) => a.name === kind), reach, (i * 0.37) % 1)
      for (let i = 0; i < 8; i++) { await breathe(); const c = make(i % 2 ? 'cutthroat' : 'rainbow', 0.9, i); this.fish.push({ c, on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0, roll: 0, wet: false }); world.add(c.object) }
      for (let i = 0; i < 6; i++) { await breathe(); const c = make('carp', 1, i); this.carp.push(c); world.add(c.object) }
      await breathe()
      this.gator = new Gator(beast.scene.getObjectByName('gator')!)
      world.add(this.gator.object)
      const kinds = junk(), places: [number, number, number][] = [[268, -5, 0], [300, 6, 1], [322, -1, 2], [385, 3, 0], [402, -8, 3], [470, 7, 1], [492, -4, 0], [530, 2, 2], [566, -9, 0], [598, 8, 3], [676, -6, 1], [704, 4, 0], [735, -2, 2], [812, 6, 0], [836, -7, 1], [862, 1, 3], [948, -5, 2], [982, 7, 0], [1020, -1, 1], [1052, 6, 0], [1080, -7, 2], [1116, 2, 3]]
      for (const [s, u, k] of places) { await breathe(); const body = clone(kinds[k]); world.add(body); this.things.push({ body, s, u, home: [s, u], r: [0.75, 1.2, 1.1, 0.7][k], free: false, at: new Vector3(), v: new Vector3(), spin: new Vector3() }) }
      for (const k of [0, 1, 3, 1, 0, 3]) { await breathe(); const body = clone(kinds[k]); body.scale.setScalar(1.5); body.visible = false; world.add(body); this.flung.push({ body, on: false, t: 0, due: 0, v: new Vector3(), spin: new Vector3(), hot: 0 }) }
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
    this.foe = 1
    this.honked = false
    this.own = this.holds = true
    this.boat.color(this.paint())
    host.evacuate()
    host.film(true)
  }
  override heard() { if (this.phase === 'dry') this.honked = true }

  private go(phase: Phase) { this.phase = phase; this.t = 0 }
  private get up() { return this.phase === 'ride' || this.phase === 'rise' || this.phase === 'boss' || this.phase === 'last' || this.phase === 'won' || this.phase === 'sunk' || this.phase === 'change' }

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
      case 'last': return this.last(dt, host)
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
          this.foe = 1
          this.arms.clear()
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
    this.arms.show(clamp((t - 2.7) / 0.9, 0, 1))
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
    this.armed = true
    this.go('ride')
    this.holds = false
    this.hop = 2.5
    this.back = 4.2
    this.air.start(d.pose)
    this.air.y = this.y
    this.air.pitch = this.pitch
    host.film(false)
    host.tell('Autobahn? No. Aquabahn.', 'Your car is a boat now. That was in the owner’s manual, on page 812. So were the torpedoes.', 7)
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
    host.tell('Glug', this.point === 2 ? 'The alligator says you were delicious.' : 'Boats do not like concrete either.', 4)
    this.arms.clear()
  }

  /** The ride and the fight: throttle, rudder, and a river that has plans of its own. */
  private sail(dt: number, now: Now, host: Host) {
    const d = host.drive, { air } = this, p = d.pose, r = toRiver(p.x, p.z), arena = r.s > ARENA || this.phase === 'boss', way = down(r.s), flying = air.time > 0.12
    this.safe = Math.max(0, this.safe - dt)
    const A = rough(r.s), current = this.phase === 'won' ? 5 : arena ? 1.2 : 7.5 + 4.5 * Math.min(1, A) + (WEIRS.some((o) => Math.abs(r.s - o.s) < 16) ? 4 : 0)
    // Rudder
    const steer = (now.left ? 1 : 0) - (now.right ? 1 : 0), fast = Math.hypot(this.vx, this.vz)
    this.turn = near(this.turn, flying ? this.turn * 0.4 : steer * (now.brake ? 2.1 : arena ? 1.6 : 1.35), steer ? 3.4 : 5, dt)
    let yaw = p.yaw + this.turn * dt
    if (!arena) { const off = turnTo(way, yaw); yaw += (steer ? 0 : -off * Math.min(1, dt * 0.9)) - (Math.abs(off) > 1 ? (off - Math.sign(off)) * Math.min(1, dt * 6) : 0) }
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw), wx = -Math.sin(way) * current, wz = -Math.cos(way) * current
    let go = (this.vx - wx) * fx + (this.vz - wz) * fz, side = (this.vx - wx) * -fz + (this.vz - wz) * fx
    if (!flying) {
      go += ((now.gas ? 14 : now.brake ? -9 : 0) - go * 0.8) * dt
      side = near(side, 0, now.brake ? 1.2 : 2.3, dt)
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
    this.shoot(dt, now, host, at)

    if (this.phase === 'ride') {
      POINTS.forEach((s, i) => { if (at.s > s) this.point = i })
      // Over the edge of the second weir time stands still for a moment
      const edge = WEIRS[1].s + 3
      if (this.jumps < 1 && at.s > edge && at.s < edge + 14 && air.time > 0.1) { this.jumps = 1; this.slow = 0.75; for (const e of [-1, 1, 0]) this.leap(d, e || 1, 0.5 + (e + 1) * 0.12, 3.4 + e * 1.2) }
      this.slow = Math.max(0, this.slow - dt)
      this.pace = near(this.pace, this.slow > 0 ? 0.4 : 1, 14, dt)
      const line = at.s < 345 ? (touch() ? 'Clear the way with torpedoes and the laser' : 'Clear the way: Space for torpedoes, hold F for the laser') : at.s > WEIRS[0].s - 90 && at.s < WEIRS[0].s ? 'A weir. Keep the bow straight' : at.s > 548 && at.s < 640 ? 'Left or right of the railway bridge' : at.s > WEIRS[1].s - 80 && at.s < WEIRS[1].s ? 'A bigger weir. Full throttle' : at.s > 815 && at.s < 905 ? 'Three pillars ahead' : `${Math.max(0, Math.round((HEAD - at.s) * 1.0936 / 10) * 10)} yards to the last tunnel`
      host.hint(line)
      host.fight({ me: this.hull, names: ['Hull', ''], arms: this.rack })
      if (at.s > ARENA) {
        this.pace = 1
        this.go('rise')
        this.gator?.place(this.at(NEST + 6, 7, -0.5, this.spot), down(NEST) + Math.PI)
        this.arms.clear()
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
        this.arms.clear()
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

  /** Banks, bridges, whatever floats, and the alligator. */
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
    this.vx = ax * along + lx * across
    this.vz = az * along + lz * across
    const at = toWorld(r.s, r.u)
    if (this.phase === 'boss' && this.gator) for (const [i, o] of [this.gator.mouth, ...this.gator.back].entries()) {
      const dx = at.x - o.x, dz = at.z - o.z, l = Math.hypot(dx, dz) || 1, room = i > 6 ? 2 : 3
      if (l > room || Math.abs(o.y - this.y) > 2.6) continue
      const into = -(this.vx * dx + this.vz * dz) / l
      at.x += (dx / l) * (room - l); at.z += (dz / l) * (room - l)
      if (into > 0) { this.vx += (dx / l) * into * 1.5; this.vz += (dz / l) * into * 1.5 }
      if (into > 6) this.hurt(host, 0.05)
    }
    return [at.x, at.z]
  }

  /* ------------------------------------------------------- the alligator */

  private at(s: number, u: number, over: number, out = new Vector3()) { const o = toWorld(s, u); return out.set(o.x, this.top(o.x, o.z) + over, o.z) }
  private top(x: number, z: number) { const r = toRiver(x, z); return surface(r.s, r.u, this.time, this.front.value) }
  private get rack() { return { ready: this.arms.ready, heat: Math.round(this.arms.heat * 40) / 40, jammed: this.arms.jammed } }
  private churn(v: Vector3, n: number, big: number) { for (let i = 0; i < n; i++) this.splash(v.x + (this.rand() - 0.5) * 5, this.top(v.x, v.z), v.z + (this.rand() - 0.5) * 5, 6, big) }

  /** Torpedoes and laser, and what they find on the way. */
  private shoot(dt: number, now: Now, host: Host, at: { s: number; u: number }) {
    const { arms, gator } = this, d = host.drive, p = d.pose, boss = this.phase === 'boss' && !!gator
    this.boat.group.updateMatrixWorld(true)
    // Whatever flies towards the boat comes first, then the head of the beast. On the way there, whatever floats ahead
    let lock: Vector3 | null = null, goal: Vector3 | null = null, prey: Junk | null = null
    const thrown = boss ? this.flung.filter((f) => f.on && f.t > 0.12).sort((a, b) => b.t - a.t)[0] : undefined
    if (boss) {
      if (gator.brow.y > this.top(gator.brow.x, gator.brow.z) - 0.6) { lock = hot.copy(gator.brow); goal = gator.gape > 0.5 ? gator.mouth : gator.back[1] }
      if (thrown) lock = hot.copy(thrown.body.position)
    } else {
      let best = 62
      for (const j of this.things) { const ahead = j.s - at.s; if (!j.free && ahead > 3 && ahead < best && Math.abs(j.u - at.u) < 5 + ahead * 0.5 && Math.abs(turnTo(p.yaw, Math.atan2(-(j.body.position.x - p.x), -(j.body.position.z - p.z)))) < 0.75) { best = ahead; prey = j } }
      if (prey) { goal = prey.body.position; lock = hot.copy(goal); lock.y += 0.5 }
    }
    const waters: Waters = {
      lock, goal, level: (x, z) => this.top(x, z),
      hit: (o) => {
        const r = toRiver(o.x, o.z)
        if (boss) { const where = gator.touch(o); if (where) { this.wound(host, BITE[where], where); return true } }
        const j = this.things.find((k) => !k.free && Math.hypot(k.s - r.s, k.u - r.u) < k.r + 0.9)
        if (j) { this.wreck(j); host.shake(0.25); host.bang(5); return true }
        if (Math.abs(r.u) > REACH + 1.5 || r.s > HEAD - 1 || PIERS.some((q) => Math.abs(r.s - q.s) < q.long && Math.abs(r.u - q.u) < q.half + 0.2)) { host.bang(4); return true }
        return false
      },
    }
    arms.update(dt, { ...d.pose, vx: this.vx, vz: this.vz }, now.hand, now.fire, waters)
    if (arms.fired) this.cry = 'whoosh'
    this.hum = near(this.hum, now.fire && !arms.jammed ? 0.72 : 0, 18, dt)
    this.burnt = arms.burning ? this.burnt + dt : 0
    if (!arms.burning) return
    if (thrown) { thrown.hot += dt; if (thrown.hot > 0.16) { thrown.on = thrown.body.visible = false; const o = thrown.body.position; this.mist.boom(o.x, o.z, 4, o.y - 1); this.spray.add(o.x, o.y, o.z, 0, 3, 0, 0.4, 0.8); host.bang(4); this.burnt = 0 } }
    else if (boss) this.wound(host, BURN * dt, 'burn')
    else if (prey && this.burnt > 0.35) { this.wreck(prey); host.bang(4); this.burnt = 0 }
  }
  private wreck(j: Junk) {
    j.free = true
    j.v.set((this.rand() - 0.5) * 9, 11 + this.rand() * 4, -6 - this.rand() * 5)
    j.spin.set(this.rand() * 12 - 6, this.rand() * 9 - 4, this.rand() * 12 - 6)
    const o = j.body.position
    this.mist.boom(o.x, o.z, 4.5, o.y)
    this.splash(o.x, o.y + 0.3, o.z, 24, 1.8)
  }
  private wound(host: Host, much: number, where: 'back' | 'head' | 'mouth' | 'burn') {
    if (this.phase !== 'boss') return
    this.foe = Math.max(0, this.foe - much)
    if (where !== 'burn') { host.bang(where === 'mouth' ? 9 : 6); host.shake(where === 'mouth' ? 0.9 : 0.35) }
    if (where === 'mouth') { this.set('hurt'); this.cry = 'growl'; host.hint(this.foe > 0.5 ? 'Right down its throat' : 'It has had almost enough') }
    if (this.foe > 0) return
    this.go('last')
    this.told = 2
    host.hint(null)
    host.fight(null)
    host.film(true)
    this.arms.clear()
    this.arms.show(1)
    // Face to face, in the middle of the river
    const r = toRiver(host.drive.pose.x, host.drive.pose.z), s = clamp(r.s + this.side * 24, ARENA + 10, HEAD - 16)
    this.gator!.place(this.at(s, 0, 0, this.spot), Math.atan2(-(host.drive.pose.x - this.spot.x), -(host.drive.pose.z - this.spot.z)))
    for (const f of this.flung) f.on = f.body.visible = false
  }

  /** The boat only floats while the film is on. */
  private drift(dt: number, d: Drive, yaw: number) {
    const slow = Math.exp(-dt * 1.1), p = d.pose, r = toRiver(p.x, p.z)
    this.vx *= slow
    this.vz *= slow
    d.pose = { x: p.x + this.vx * dt, z: p.z + this.vz * dt, yaw: p.yaw + turnTo(p.yaw, yaw) * Math.min(1, dt * 2) }
    d.speed = Math.hypot(this.vx, this.vz)
    this.y = near(this.y, surface(r.s, r.u, this.time, this.front.value) - 0.24, 6, dt)
    this.pitch = near(this.pitch, 0, 4, dt)
    this.roll = near(this.roll, 0, 4, dt)
    this.place(d)
    return r
  }
  /** Two eyes come up the river. The rest takes a moment. */
  private rise(dt: number, host: Host) {
    const { t, spot } = this, g = this.gator, d = host.drive, r = this.drift(dt, d, 0)
    if (!g) return
    const near0 = r.s + 17, k = ease(t / 3.1), up = ease((t - 2.55) / 0.75) * (1 - ease((t - 4.35) / 0.35)), under = ease((t - 1.9) / 0.35) * (1 - ease((t - 2.5) / 0.3))
    this.at(NEST + 6 + (near0 - NEST - 6) * k, 7 * (1 - k) + r.u * k, -0.45 * (1 - up) - 2.6 * under + 4.6 * up, spot)
    g.gape = ease((t - 2.75) / 0.4) * (1 - ease((t - 4.4) / 0.25))
    g.nod = 0.35 * up
    g.look = 0.16 * Math.sin(t * 9) * up
    g.roll = 0.1 * Math.sin(t * 7) * up
    g.wave = 1 - up * 0.6
    g.go(spot, this.top(spot.x, spot.z) - 0.35, dt)
    g.update(dt, 8 + up * 14)
    if (t < 2.4) this.splash(g.snout.x, this.top(g.snout.x, g.snout.z), g.snout.z, 1, 0.5)
    if (t > 2.6 && t < 3.3) { this.churn(g.back[1], 3, 2.4); host.shake(0.4) }
    if (t > 2.65 && this.told < 2) { this.told = 2; host.bang(9); host.shake(1); this.cry = 'growl' }
    if (t > 4.6 && this.told < 2.5) { this.told = 2.5; host.bang(8); host.shake(0.9); this.churn(g.mouth, 9, 2.6); this.vz += 7 }
    if (t < RISE) return
    this.go('boss')
    this.set('prowl')
    this.side = 1
    this.weave = 0
    this.round = 0
    this.pull.set(0, 0, 0)
    this.gazing = d.pose.yaw
    host.film(false)
    host.tell('Alligator mississippiensis', 'Reggie the alligator hid in an LA lake for almost two years. This is the relative nobody talks about.', 8)
  }
  private set(m: Mood) { this.mood = m; this.moodT = 0 }

  private fight(dt: number, host: Host) {
    const g = this.gator!, d = host.drive, p = d.pose, r = toRiver(p.x, p.z), rage = this.foe < 0.5 ? 1.22 : 1, { spot, pull } = this, mark = this.mark.material as ShaderMaterial
    this.moodT += dt * rage
    const { moodT: m, mood } = this, keys = !touch()
    host.fight({ me: this.hull, foe: this.foe, names: ['Hull', 'Alligator'], arms: this.rack })
    if (r.s > NEST - 22) this.side = -1; else if (r.s < ARENA + 34) this.side = 1
    let gape = 0, look = 0, nod = 0, roll = 0, wave = 1, swipe = 0, level = -0.35, speed = Math.hypot(pull.x, pull.z)
    mark.uniforms.uPower.value = 0
    const swim = (s: number, u: number, over: number, quick: number) => {
      const goal = this.at(clamp(s, ARENA - 8, HEAD - 9), clamp(u, -14, 14), 0, w), x = goal.x - spot.x, z = goal.z - spot.z, l = Math.hypot(x, z) || 1, want = Math.min(quick, l * 1.3)
      pull.x = near(pull.x, (x / l) * want, 2.4, dt); pull.z = near(pull.z, (z / l) * want, 2.4, dt)
      spot.x += pull.x * dt; spot.z += pull.z * dt
      spot.y = near(spot.y, this.top(spot.x, spot.z) + over, 3.4, dt)
      speed = Math.hypot(pull.x, pull.z)
    }
    if (mood === 'prowl' || mood === 'fling') {
      this.weave += dt * 0.62 * rage
      swim(r.s + this.side * (24 + 6 * Math.sin(this.weave * 2)), 12.5 * Math.sin(this.weave), 0.1, 17)
      look = clamp(g.toward(p.x, p.z) * 0.3, -0.3, 0.3)
      if (mood === 'prowl') {
        gape = 0.18 * Math.max(0, Math.sin(m * 2.1))
        if (m > 0.6) host.hint(keys ? 'Space for torpedoes, hold F for the laser' : 'Fire torpedoes and the laser')
        if (m > 4.4) { this.set(this.round++ % 2 ? 'fling' : 'dive'); if (this.mood === 'fling') this.flung.forEach((f, i) => { f.due = i < (rage > 1 ? 5 : 3) ? 0.85 + i * 0.42 : 99; f.on = false }) }
      } else {
        // The tail winds up, and off it goes
        swipe = m < 0.75 ? -ease(m / 0.7) : -1 + 2 * ease((m - 0.75) / 0.22) - ease((m - 1.3) / 0.8)
        wave = 0.3
        host.hint(keys ? 'Incoming. Hold F, the laser takes them out of the air' : 'Incoming. Hold the laser')
        this.flung.forEach((f) => { if (m > f.due && f.due < 99) { f.due = 99; this.hurl(f, d); host.bang(3) } })
        if (m > 4.3) this.set('prowl')
      }
    } else if (mood === 'dive') {
      level = -5
      swim(r.s + this.side * 27, r.u * 0.4, -5.2, 13)
      nod = -0.3 * (1 - ease(m / 1.2))
      if (m > 1.5) {
        this.set('aim')
        this.bitten = false
        this.at(clamp(r.s + this.side * 27, ARENA - 8, HEAD - 9), clamp(r.u * 0.4, -11, 11), -5.2, this.from)
        g.place(spot.copy(this.from), Math.atan2(-(p.x - spot.x), -(p.z - spot.z)))
        host.hint('Get out of the red strip')
      }
    } else if (mood === 'aim') {
      level = -5
      if (m < 0.75) { const lead = 0.75, x = p.x + this.vx * lead - spot.x, z = p.z + this.vz * lead - spot.z, l = Math.hypot(x, z) || 1, long = clamp(l + 5, 24, 36); this.target.set(spot.x + (x / l) * long, 0, spot.z + (z / l) * long) }
      mark.uniforms.uPower.value = m < 0.75 ? 0.4 : 0.9
      // The water boils where it waits
      this.splash(spot.x + (this.rand() - 0.5) * 4, this.top(spot.x, spot.z), spot.z + (this.rand() - 0.5) * 4, 2, 1.1)
      if (m > 1.2) { this.set('leap'); g.place(spot, Math.atan2(-(this.target.x - spot.x), -(this.target.z - spot.z))); this.cry = 'growl'; host.bang(7) }
    } else if (mood === 'leap') {
      const k = clamp(m / 1.15, 0, 1), was = v.copy(spot)
      spot.set(this.from.x + (this.target.x - this.from.x) * k, 0, this.from.z + (this.target.z - this.from.z) * k)
      spot.y = this.top(spot.x, spot.z) - 5.2 * (1 - ease(k / 0.26)) + 3.6 * Math.sin(clamp((k - 0.08) / 0.86, 0, 1) * Math.PI)
      pull.set((spot.x - was.x) / Math.max(dt, 1e-3), 0, (spot.z - was.z) / Math.max(dt, 1e-3))
      gape = ease(k / 0.2) * (1 - 0.5 * ease((k - 0.8) / 0.2))
      nod = 0.2 * (1 - k)
      wave = 0.5
      level = -0.5
      speed = 22
      mark.uniforms.uPower.value = 0.9 * (1 - k)
      if (k < 0.45) this.churn(g.back[1], 2, 2.2)
      host.shake(0.25)
      if (!this.bitten && Math.min(Math.hypot(g.mouth.x - p.x, g.mouth.z - p.z), Math.hypot(spot.x - p.x, spot.z - p.z)) < 3.4) {
        this.bitten = true
        this.hurt(host, 0.24)
        const x = this.target.x - this.from.x, z = this.target.z - this.from.z, l = Math.hypot(x, z) || 1, e = Math.sign((p.x - this.from.x) * z - (p.z - this.from.z) * x) || 1
        this.vx += (e * z * 11) / l; this.vz -= (e * x * 11) / l
        if (this.phase !== 'boss') return
      }
      if (k >= 1) { this.set('gape'); pull.multiplyScalar(0.25); host.bang(8); host.shake(0.8); this.churn(g.mouth, 8, 2.4); host.hint(this.bitten ? 'Now its mouth is open. Torpedo' : 'It missed, and its mouth is open. Torpedo') }
    } else if (mood === 'gape') {
      pull.multiplyScalar(Math.exp(-dt * 1.6))
      const off = g.toward(p.x, p.z)
      spot.x += (pull.x - Math.sin(g.yaw + clamp(off, -1.2, 1.2)) * 2.4) * dt; spot.z += (pull.z - Math.cos(g.yaw + clamp(off, -1.2, 1.2)) * 2.4) * dt
      spot.y = near(spot.y, this.top(spot.x, spot.z) + 0.75, 5, dt)
      look = clamp(off, -1, 1)
      gape = Math.min(1, m * 2.4 + 0.5) * (0.94 + 0.06 * Math.sin(m * 17))
      nod = 0.12
      wave = 0.5
      if (m > 3.6) this.set('prowl')
    } else {
      // Thrashing about
      const k = Math.sin(clamp(m / 1.5, 0, 1) * Math.PI)
      pull.multiplyScalar(Math.exp(-dt * 2))
      spot.x += pull.x * dt; spot.z += pull.z * dt
      spot.y = near(spot.y, this.top(spot.x, spot.z) + 1.4 * k, 6, dt)
      roll = 0.9 * k * Math.sin(m * 11)
      look = 0.5 * k * Math.sin(m * 14)
      nod = 0.5 * k
      gape = 0.35 * k
      swipe = 0.5 * k * Math.sin(m * 9)
      if (this.rand() < dt * 30) this.churn(g.back[Math.floor(this.rand() * 8)], 1, 1.9)
      if (m < 0.8) { const o = g.mouth; this.mist.puff(o.x, o.y + 0.4, o.z, [(this.rand() - 0.5) * 3, 3 + this.rand() * 3, (this.rand() - 0.5) * 3], 1.6, 0.9, 0.25) }
      if (m > 1.6) this.set('prowl')
    }
    g.gape = near(g.gape, gape, mood === 'leap' ? 20 : 9, dt)
    g.look = near(g.look, look, 5, dt)
    g.nod = near(g.nod, nod, 6, dt)
    g.roll = near(g.roll, roll, 12, dt)
    g.wave = near(g.wave, wave, 4, dt)
    g.swipe = near(g.swipe, swipe, 20, dt)
    g.go(spot, this.top(spot.x, spot.z) + level, dt)
    g.update(dt, speed)
    if (level > -1 && speed > 4 && this.rand() < 0.5) for (const o of [g.snout, g.back[2], g.back[8]]) this.splash(o.x, this.top(o.x, o.z), o.z, 1, 0.55 + speed * 0.03)
    // The strip on the water
    this.mark.visible = mark.uniforms.uPower.value > 0
    if (this.mark.visible) { const x = this.target.x - this.from.x, z = this.target.z - this.from.z; this.mark.position.set(this.from.x, bed(r.s) + DEEP + 0.4, this.from.z); this.mark.rotation.y = Math.atan2(-x, -z); this.mark.scale.set(1.35, 1, Math.hypot(x, z) + 4) }
    // What it has thrown
    for (const f of this.flung) {
      if (!f.on) continue
      const o = f.body
      f.t += dt
      f.v.y -= 9.8 * dt
      o.position.addScaledVector(f.v, dt)
      o.rotation.x += f.spin.x * dt; o.rotation.y += f.spin.y * dt; o.rotation.z += f.spin.z * dt
      if (o.position.distanceTo(v.set(p.x, this.y + 0.8, p.z)) < 2.9) { f.on = o.visible = false; this.hurt(host, 0.1); this.mist.boom(o.position.x, o.position.z, 3, o.position.y - 1); if (this.phase !== 'boss') return }
      else if (f.v.y < 0 && o.position.y < this.top(o.position.x, o.position.z)) { f.on = o.visible = false; this.splash(o.position.x, o.position.y + 0.3, o.position.z, 26, 2) }
    }
    const to = Math.atan2(-(g.back[1].x - p.x), -(g.back[1].z - p.z))
    this.gazing += turnTo(this.gazing, to) * Math.min(1, dt * 2)
  }
  /** One thing out of the river, from its tail to where the boat will be. */
  private hurl(f: (typeof this.flung)[number], d: Drive) {
    const tail = this.gator!.back[8], T = 1.9 + this.rand() * 0.4, x = d.pose.x + this.vx * T * 0.9 + (this.rand() - 0.5) * 3, z = d.pose.z + this.vz * T * 0.9 + (this.rand() - 0.5) * 3
    f.on = f.body.visible = true
    f.t = f.hot = 0
    f.body.position.set(tail.x, this.top(tail.x, tail.z) + 0.5, tail.z)
    f.v.set((x - tail.x) / T, 4.9 * T, (z - tail.z) / T)
    f.spin.set(this.rand() * 7 - 3.5, this.rand() * 5, this.rand() * 7 - 3.5)
    this.splash(tail.x, f.body.position.y, tail.z, 26, 2.4)
  }

  /** The last one went down whole. */
  private last(dt: number, host: Host) {
    const { t, spot } = this, g = this.gator!, d = host.drive, burp = ease((t - 1.75) / 0.25) * (1 - ease((t - 2.7) / 0.4)), gulp = Math.sin(clamp((t - 0.9) / 0.5, 0, 1) * Math.PI), away = ease((t - 3.5) / 1.4)
    this.drift(dt, d, Math.atan2(-(spot.x - d.pose.x), -(spot.z - d.pose.z)))
    spot.y = this.top(spot.x, spot.z) + 0.3 + 0.5 * gulp - 5.8 * away
    g.gape = Math.max(0.8 * (1 - ease((t - 0.35) / 0.2)), 0.85 * burp)
    g.nod = 0.3 * burp + 0.25 * gulp - 0.25 * away
    g.look = 0.35 * Math.sin(t * 2.2) * (t > 2.9 ? 1 : 0.2)
    g.roll = 0.12 * gulp * Math.sin(t * 30)
    g.wave = 0.4
    g.swipe = 0
    g.go(spot, this.top(spot.x, spot.z) - 0.35 - 5 * away, dt)
    g.update(dt, 3)
    if (t > 0.95 && this.told < 3) { this.told = 3; host.bang(5); host.shake(0.7); this.churn(g.back[2], 7, 1.7) }
    if (t > 1.8 && this.told < 4) { this.told = 4; this.cry = 'growl' }
    if (burp > 0.3) for (let i = 0; i < 2; i++) { const o = g.mouth, a = g.yaw + g.look; this.mist.puff(o.x, o.y + 0.7, o.z, [-Math.sin(a) * (5 + this.rand() * 4) + (this.rand() - 0.5) * 2, 0.8 + this.rand() * 2, -Math.cos(a) * (5 + this.rand() * 4) + (this.rand() - 0.5) * 2], 1.3, 1.1, this.rand() < 0.25 ? 0.6 : 0.2) }
    if (t < LAST) return
    this.go('won')
    this.vx = this.vz = 0
    this.air.start(d.pose)
    host.film(false)
    host.hint('Full throttle, into the tunnel')
    host.tell('See you later', 'It ate a torpedo, burped, and went home. Its little cousin Reggie has a pool at the LA Zoo.', 8)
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
    const { gator } = this
    if (!gator) return
    const here = this.phase === 'rise' || this.phase === 'boss' || this.phase === 'last'
    gator.object.visible = here
    if (this.phase !== 'boss') this.mark.visible = false
    if (!here) for (const f of this.flung) f.on = f.body.visible = false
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
    this.arms.show(clamp(1 - k * 2.5, 0, 1))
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
        const y = bed(NEST) + DEEP, g = this.spot
        // Two eyes in the water, then what belongs to them
        if (t < 2.5) return { eye: from(r.s + 5, r.u - 5.5, y + 1.5), look: [g.x, y + 0.2, g.z], fov: (30 - t * 2) * wide }
        const k = ease((t - 2.5) / 3)
        return { eye: from(r.s + 2 - k * 2, r.u + 8 - k * 3, y + 1.1 + k * 0.8), look: [g.x, y + 3.2, g.z], fov: (62 + k * 6) * wide }
      }
      case 'boss': {
        // From behind the boat, with the alligator in the picture wherever it swims
        const a = this.gazing, back = 13, y = bed(r.s) + DEEP
        return { eye: [p.x + Math.sin(a) * back, Math.max(this.y, y) + 5.6, p.z + Math.cos(a) * back], look: [p.x - Math.sin(a) * 13, y + 1.6, p.z - Math.cos(a) * 13], fov: tall ? 80 : 62 }
      }
      case 'last': { const g = this.gator!, y = bed(r.s) + DEEP, a = g.yaw, k = ease(t / LAST); return { eye: [g.at.x - Math.sin(a) * (13 - k * 2) + Math.cos(a) * (6 - k * 3), y + 1.9 + k, g.at.z - Math.cos(a) * (13 - k * 2) - Math.sin(a) * (6 - k * 3)], look: [g.mouth.x, y + 1.7, g.mouth.z], fov: 46 * wide } }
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
    this.arms.show(0)
    this.arms.clear()
    this.fold = this.roar = this.slow = this.turn = this.vx = this.vz = this.safe = 0
    this.back = 0
    this.guest = null
    this.mark.visible = false
    this.spray.clear()
    this.mist.clear()
    for (const f of this.fish) f.on = false
    for (const f of this.flung) f.on = f.body.visible = false
    for (const j of this.things) { j.free = false; [j.s, j.u] = j.home }
  }
}
