import { AnimationMixer, Bone, Euler, Group, LoopRepeat, Matrix4, MeshStandardMaterial, Object3D, Quaternion, SkinnedMesh, Sphere, Vector3, type AnimationAction } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import type { Assets, Role } from './assets'
import type { Cabin } from '../fleet'
import { pick, seeded } from './build'
import { BLOCK_X, BLOCK_Z, broken, COLS, floorAt, MID_AVENUE, MID_STREET, onRoad, ROWS, SCHOOL, walkSign, type P2 } from './map'
import { cloth } from './materials'
import type { Nausea } from './sick'
import type { Obstacle } from './traffic'

const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
/** How high the hips are in the clip of someone on a chair. */
const HIP = 0.59
/** The model is taller than most people. In a car that shows, so there everyone is a little smaller. */
const SEATED = 0.92
const FEMALE = /^(w\d+|medic|instructor|desk)$/

const A = new Vector3(), B = new Vector3(), C = new Vector3(), D = new Vector3(), Q = new Quaternion(), R = new Quaternion()
/** Turns a bone in world space. */
export function turn(bone: Object3D, by: Quaternion) {
  bone.quaternion.premultiply(bone.parent!.getWorldQuaternion(R).invert().multiply(by).multiply(bone.parent!.getWorldQuaternion(new Quaternion())))
  bone.updateMatrixWorld(true)
}
/** Turns a bone until its child points at a spot. */
export function aim(bone: Object3D, child: Object3D, to: Vector3) {
  bone.getWorldPosition(A)
  turn(bone, Q.setFromUnitVectors(child.getWorldPosition(B).sub(A).normalize(), C.copy(to).sub(A).normalize()))
}
/** Bends an arm or a leg so that its end reaches `to`, with the elbow or knee towards `pole`. */
function reach(upper: Object3D, lower: Object3D, end: Object3D, to: Vector3, pole: Vector3) {
  const from = upper.getWorldPosition(new Vector3()), mid = lower.getWorldPosition(B), a = from.distanceTo(mid), b = mid.distanceTo(end.getWorldPosition(C))
  const line = D.copy(to).sub(from), d = Math.min(line.length(), (a + b) * 0.995)
  line.normalize()
  const along = (a * a - b * b + d * d) / (2 * d), off = Math.sqrt(Math.max(0, a * a - along * along))
  const side = pole.clone().addScaledVector(line, -pole.dot(line)).normalize()
  const goal = from.clone().addScaledVector(line, d)
  aim(upper, lower, from.addScaledVector(line, along).addScaledVector(side, off))
  aim(lower, end, goal)
}

/** Someone in the city: a body, its clothes and what it is doing. Yaw 0 looks north, like the cars. */
export class Person {
  readonly object = new Group()
  readonly sex: 'm' | 'f'
  x = 0
  z = 0
  yaw = 0
  /** Set for people who sit; everyone else stands on the ground. */
  y: number | null = null
  standIn = false
  /** Set for people in a car. */
  ride: { cabin: Cabin; driving: boolean; steer: number; look: number; sick?: Nausea; doze?: number; call?: number } | null = null
  /** How far their car leans, in the air. */
  tilt: [pitch: number, roll: number] | null = null
  /** Set for people on a horse: how high the saddle is, and how much they lean into it. */
  mount: { saddle: number; lean: number } | null = null
  /** Where the mouth of someone leaning out of a window is, and which way it points. */
  readonly mouth = new Vector3()
  readonly facing = new Vector3()
  /** How far the body has moved out of its seat. */
  readonly shift = new Vector3()
  /** Where the phone is while they are on it. */
  readonly palm = new Vector3()
  private readonly bones: Record<string, Bone> = {}
  private readonly still: [Bone, Quaternion][] = []
  private readonly mixer: AnimationMixer
  private readonly actions = new Map<string, AnimationAction>()
  private now?: AnimationAction
  private doing = ''

  constructor(readonly role: Role, model: Object3D, private readonly clips: Assets['clips']) {
    this.sex = FEMALE.test(role) ? 'f' : 'm'
    const body = clone(model)
    body.rotation.y = Math.PI
    body.traverse((o) => {
      if ((o as Bone).isBone) this.bones[o.name.replace('Bip01_', '')] = o as Bone
      if (!(o as SkinnedMesh).isSkinnedMesh) return
      const m = o as SkinnedMesh
      m.castShadow = m.receiveShadow = true
      m.boundingSphere = new Sphere(new Vector3(0, 0.9, 0), 2)
    })
    this.object.add(body)
    this.mixer = new AnimationMixer(body)
    this.play('idle')
    this.mixer.update(Math.random() * 4)
  }

  /** Clips come in a version for men and one for women where the difference shows. */
  play(name: string, pace = 0) {
    const key = this.clips.has(name) ? name : this.clips.has(`${name}_${this.sex}`) ? `${name}_${this.sex}` : this.clips.has(`${name}_m`) ? `${name}_m` : `${name}_f`, found = this.clips.get(key)
    if (!found) return
    let action = this.actions.get(key)
    if (!action) { action = this.mixer.clipAction(found.clip); action.setLoop(LoopRepeat, Infinity); this.actions.set(key, action) }
    action.timeScale = pace && found.speed ? pace / found.speed : 1
    if (this.doing === key) return
    this.doing = key
    action.reset().play()
    if (this.now) this.now.crossFadeTo(action, 0.28, false)
    this.now = action
  }

  /** Stands still at one moment of a clip, for films that decide the time themselves. */
  hold(name: string, time: number) {
    this.play(name)
    if (!this.now) return
    this.now.timeScale = 0
    this.now.time = Math.min(Math.max(time, 0), this.now.getClip().duration - 0.001)
  }

  place(x: number, z: number, yaw: number) { this.x = x; this.z = z; this.yaw = yaw; this.sync(1) }

  /** Takes a step towards a point. Returns the distance that is left. */
  step(dt: number, tx: number, tz: number, pace: number) {
    const dx = tx - this.x, dz = tz - this.z, l = Math.hypot(dx, dz)
    if (l > 0.02) {
      this.yaw += turnTo(this.yaw, Math.atan2(-dx, -dz)) * Math.min(1, dt * 7)
      const s = Math.min(l, pace * dt)
      this.x += (dx / l) * s
      this.z += (dz / l) * s
    }
    this.play(pace > 2.1 ? 'run' : 'walk', pace)
    return Math.max(0, l - pace * dt)
  }
  face(dt: number, yaw: number) { this.yaw += turnTo(this.yaw, yaw) * Math.min(1, dt * 5) }

  update(dt: number) {
    // The mixer leaves bones alone that did not move, so what was bent for the car goes back first
    for (const [b, q] of this.still) b.quaternion.copy(q)
    this.still.length = 0
    this.mixer.update(dt)
    this.sync(this.ride || this.mount ? 1 : Math.min(1, dt * 12))
    this.object.scale.setScalar(this.ride ? SEATED : 1)
    if (!this.ride?.sick) this.shift.set(0, 0, 0)
    if (this.ride) this.sitIn(this.ride)
    else if (this.mount) this.straddle(this.mount)
    else if (this.camera) this.aimCamera()
    else this.after?.()
  }
  /** Bends the body a little more once the clip has moved it. */
  after: (() => void) | null = null
  /** The bones that `after` is about to turn. They go back before the next step. */
  bend(...names: string[]) {
    for (const n of names) if (this.bones[n]) this.still.push([this.bones[n], this.bones[n].quaternion.clone()])
    return this.bones
  }

  private camera: Object3D | null = null
  /** Holds a camera up to the eyes. */
  carry(thing: Object3D) { this.camera = thing; thing.position.set(0, 1.63, -0.3); this.object.add(thing) }
  private aimCamera() {
    const b = this.bones, { object } = this
    for (const n of ['L_UpperArm', 'L_Forearm', 'L_Hand', 'R_UpperArm', 'R_Forearm', 'R_Hand']) this.still.push([b[n], b[n].quaternion.clone()])
    object.updateMatrixWorld(true)
    this.camera!.position.y = object.worldToLocal(b.Head.getWorldPosition(new Vector3())).y + 0.07
    for (const [n, s] of [['L', -1], ['R', 1]] as const) reach(b[`${n}_UpperArm`], b[`${n}_Forearm`], b[`${n}_Hand`], object.localToWorld(new Vector3(s * 0.1, this.camera!.position.y - 0.05, -0.24)), new Vector3(s * 0.7, -1, 0).applyQuaternion(object.quaternion))
  }

  /** Something to wear or carry, on one of the bones. It is placed in metres from the bone, seen from the front. */
  wear(bone: string, thing: Object3D, up: number, ahead: number) {
    const b = this.bones[bone], { object } = this, was = object.position.clone(), yaw = object.rotation.y
    object.position.set(0, 0, 0)
    object.rotation.y = 0
    object.updateMatrixWorld(true)
    thing.position.copy(b.getWorldPosition(A)).add(B.set(0, up, -ahead))
    thing.updateMatrixWorld(true)
    b.attach(thing)
    object.position.copy(was)
    object.rotation.y = yaw
  }

  /** Legs on both sides of a horse, hands at the reins. */
  private straddle({ saddle, lean }: NonNullable<Person['mount']>) {
    const b = this.bones, { object } = this
    for (const n of ['Spine', 'Neck', 'L_UpperArm', 'L_Forearm', 'L_Hand', 'R_UpperArm', 'R_Forearm', 'R_Hand', 'L_Thigh', 'L_Calf', 'L_Foot', 'R_Thigh', 'R_Calf', 'R_Foot']) if (b[n]) this.still.push([b[n], b[n].quaternion.clone()])
    object.position.y = saddle - HIP
    object.updateMatrixWorld(true)
    const at = (x: number, y: number, z: number) => object.localToWorld(new Vector3(x, HIP + y, z)), dir = (x: number, y: number, z: number) => new Vector3(x, y, z).applyQuaternion(object.quaternion), right = dir(1, 0, 0)
    turn(b.Spine, new Quaternion().setFromAxisAngle(right, -lean))
    turn(b.Neck, new Quaternion().setFromAxisAngle(right, lean * 0.7))
    for (const [n, s] of [['L', -1], ['R', 1]] as const) {
      const foot = b[`${n}_Foot`].getWorldQuaternion(new Quaternion())
      reach(b[`${n}_Thigh`], b[`${n}_Calf`], b[`${n}_Foot`], at(s * 0.37, -0.68, -0.06), dir(s * 0.7, 0.1, -1))
      // Toes forward and a little up, in the stirrup
      turn(b[`${n}_Foot`], foot.multiply(b[`${n}_Foot`].getWorldQuaternion(new Quaternion()).invert()))
      reach(b[`${n}_UpperArm`], b[`${n}_Forearm`], b[`${n}_Hand`], at(s * 0.07, 0.24, -0.36 - lean * 0.3), dir(s * 0.6, -1, 0.5))
    }
  }

  /** Fits the pose of a chair to a car: leaning back, legs in the footwell, hands on the wheel. */
  private sitIn({ cabin, driving, steer, look, sick, doze = 0, call = 0 }: NonNullable<Person['ride']>) {
    const b = this.bones, { object } = this, 
      // Heights and distances as the model sees them
      high = (y: number) => HIP + (y - cabin.hip[0]) / SEATED, ankle = high(cabin.floor + 0.1)
    for (const n of ['Spine', 'Spine1', 'Neck', 'Head', 'L_UpperArm', 'L_Forearm', 'L_Hand', 'R_UpperArm', 'R_Forearm', 'R_Hand', 'L_Thigh', 'L_Calf', 'R_Thigh', 'R_Calf']) if (b[n]) this.still.push([b[n], b[n].quaternion.clone()])
    if (sick) object.position.sub(this.shift)
    object.updateMatrixWorld(true)
    const right = new Vector3(1, 0, 0).applyQuaternion(object.quaternion), up = new Vector3(0, 1, 0), at = (x: number, y: number, z: number) => object.localToWorld(new Vector3(x, y, z)), dir = (x: number, y: number, z: number) => new Vector3(x, y, z).applyQuaternion(object.quaternion), upright = 1 - (sick?.out ?? 0)
    turn(b.Spine, new Quaternion().setFromAxisAngle(right, (cabin.lean - 0.12) * upright))
    turn(b.Neck, new Quaternion().setFromAxisAngle(right, -(cabin.lean - 0.12) * 0.8 * upright))
    turn(b.Head, new Quaternion().setFromAxisAngle(up, look * upright))
    if (doze) {
      // The chin sinks, the head rolls to the window, and now and then it jerks up again
      const t = performance.now() / 1000, breath = Math.sin(t * 1.9), jerk = Math.max(0, Math.sin(t * 0.83) - 0.93) * 9, side = Math.sign(cabin.x), ahead = new Vector3(0, 0, -1).applyQuaternion(object.quaternion)
      turn(b.Spine, new Quaternion().setFromAxisAngle(ahead, -side * 0.1 * doze))
      turn(b.Neck, new Quaternion().setFromAxisAngle(right, -(0.42 + breath * 0.05) * doze * (1 - jerk * 0.5)))
      turn(b.Head, new Quaternion().setFromAxisAngle(ahead, -side * 0.42 * doze))
      turn(b.Head, new Quaternion().setFromAxisAngle(right, -(0.3 + breath * 0.04) * doze * (1 - jerk)))
    }
    if (sick) this.leanOut(cabin, sick, right, up, at, high)
    if (call > 0.01) {
      // The phone between the two of them, on speaker
      const s = -Math.sign(cabin.x), n = s > 0 ? 'L' : 'R', hand = b[`${n}_Hand`], to = at(-s * 0.13, high(cabin.hip[0] + 0.5), -0.36)
      reach(b[`${n}_UpperArm`], b[`${n}_Forearm`], hand, hand.getWorldPosition(new Vector3()).lerp(to, call), dir(-s * 0.5, -1, 0.2))
      hand.getWorldPosition(this.palm).addScaledVector(dir(0, 0.07, -0.05), 1)
      turn(b.Head, new Quaternion().setFromAxisAngle(right, -0.25 * call))
    }
    // Knees slightly bent, however high the seat is
    const drop = HIP - ankle, ahead = Math.sqrt(Math.max(0.1, 0.73 ** 2 - drop * drop))
    for (const [n, s] of [['L', -1], ['R', 1]] as const) {
      reach(b[`${n}_Thigh`], b[`${n}_Calf`], b[`${n}_Foot`], at(s * 0.11, ankle, -ahead - (driving && s > 0 ? 0.03 : 0)), dir(s * 0.15, 1, -0.2))
      if (!driving) continue
      const a = steer, x = s * 0.165, y = 0.05
      reach(b[`${n}_UpperArm`], b[`${n}_Forearm`], b[`${n}_Hand`], at(x * Math.cos(a) - y * Math.sin(a), high(cabin.wheel[0]) + x * Math.sin(a) + y * Math.cos(a), (cabin.wheel[1] - cabin.hip[1]) / SEATED + 0.08), dir(s * 0.5, -1, 0.1))
      // Fingers over the rim
      turn(b[`${n}_Hand`], new Quaternion().setFromAxisAngle(right, -0.8))
    }
  }
  /** Turns to the window, puts both hands on the edge of the door and hangs the head out. */
  private leanOut(cabin: Cabin, { out, gag, heave }: Nausea, right: Vector3, up: Vector3, at: (x: number, y: number, z: number) => Vector3, high: (y: number) => number) {
    const b = this.bones, { object } = this, s = -Math.sign(cabin.x), side = (x: number) => (s * (x - Math.abs(cabin.x))) / SEATED, [sill, door] = cabin.sill
    // Places on the car, before the body moves away from its seat
    const goal = at(side(door + 0.1), high(sill + 0.13 - heave * 0.03), -0.1), grip = ([['L', -1], ['R', 1]] as const).map(([n, k]): [string, Vector3] => [n, at(side(door - 0.05), high(sill + 0.05), -0.16 + k * s * 0.17)])
    const twist = (k: number) => new Quaternion().setFromAxisAngle(up, -s * 1.3 * out * k), all = twist(1), over = right.clone().applyQuaternion(all)
    turn(b.Spine, twist(0.5))
    turn(b.Spine1, twist(0.5))
    const bend = new Quaternion().setFromAxisAngle(over, -out * (0.85 + heave * 0.1) - gag * 0.22), nod = new Quaternion().setFromAxisAngle(over, -out * (0.1 + heave * 0.16) - gag * 0.15)
    turn(b.Spine, bend)
    turn(b.Neck, nod)
    this.shift.copy(goal).sub(b.Head.getWorldPosition(new Vector3())).multiplyScalar(out)
    object.position.add(this.shift)
    object.updateMatrixWorld(true)
    all.premultiply(bend).premultiply(nod)
    this.facing.set(0, -0.12, -1).applyQuaternion(object.quaternion).applyQuaternion(all).normalize()
    b.Head.getWorldPosition(this.mouth).addScaledVector(this.facing, 0.115).add(new Vector3(0, 0.035, 0).applyQuaternion(all))
    const bring = (n: string, to: Vector3, k: number, pole: Vector3) => { if (k > 0.01) reach(b[`${n}_UpperArm`], b[`${n}_Forearm`], b[`${n}_Hand`], b[`${n}_Hand`].getWorldPosition(new Vector3()).lerp(to, k), pole) }
    // The hands get there first and leave last
    const hold = Math.min(1, out * 1.4), fingers = right.clone().multiplyScalar(s * 0.75).setY(-0.66).normalize(), palm = right.clone().multiplyScalar(-s * 0.66).setY(-0.75).normalize()
    const edge = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(fingers, palm, new Vector3().crossVectors(fingers, palm)))
    for (const [n, to] of grip) {
      bring(n, to, hold, right.clone().multiplyScalar(-s * 0.8).setY(-0.6))
      const hand = b[`${n}_Hand`]
      turn(hand, new Quaternion().slerp(edge.clone().multiply(hand.getWorldQuaternion(new Quaternion()).invert()), hold))
    }
    bring(s > 0 ? 'L' : 'R', this.mouth.clone().addScaledVector(this.facing, 0.03).setY(this.mouth.y - 0.07), gag, new Vector3(0, -1, 0))
  }
  private sync(k: number) {
    const o = this.object, floor = this.y ?? floorAt(this.x, this.z)
    o.position.set(this.x, o.position.y + (floor - o.position.y) * k, this.z).add(this.shift)
    if (this.tilt) o.rotation.set(this.tilt[0], this.yaw, this.tilt[1], 'YXZ')
    else o.rotation.set(0, this.yaw, 0)
  }
}

/* -------------------------------------------------------------- the crowd */

/** Pavement corners at every crossing, joined by pavements and crosswalks. */
interface Corner { x: number; z: number; ways: { to: number; kind: 'pavement' | 'avenue' | 'street' | 'open'; row: number; col: number }[] }
const RING = 12.6
/** Walkers farther away than this turn up again somewhere else, at most this far from the visitor. */
const LEAVE = 145, ARRIVE = 135

function footpaths() {
  const list: Corner[] = [], index = new Map<string, number>()
  const add = (key: string, x: number, z: number) => { index.set(key, list.length); list.push({ x, z, ways: [] }) }
  const join = (a: string, b: string, kind: Corner['ways'][0]['kind'], row = 0, col = 0) => {
    const i = index.get(a), j = index.get(b)
    if (i === undefined || j === undefined) return
    list[i].ways.push({ to: j, kind, row, col })
    list[j].ways.push({ to: i, kind, row, col })
  }
  for (const c of COLS) for (const r of ROWS) for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(`${c}|${r}|${sx}|${sz}`, c * BLOCK_X + sx * RING, r * BLOCK_Z + sz * RING)
  // Halfway points, where there is a crossing as well
  for (const c of COLS) for (const sx of [-1, 1]) MID_AVENUE.forEach((z, k) => {
    add(`a${c}|${k}|${sx}`, c * BLOCK_X + sx * RING, z)
    join(`${c}|${-k}|${sx}|-1`, `a${c}|${k}|${sx}`, 'pavement')
    join(`a${c}|${k}|${sx}`, `${c}|${-k - 1}|${sx}|1`, 'pavement')
  })
  for (const r of ROWS) for (const sz of [-1, 1]) MID_STREET.forEach((x, k) => {
    add(`s${r}|${k}|${sz}`, x, r * BLOCK_Z + sz * RING)
    join(`${k - 1}|${r}|1|${sz}`, `s${r}|${k}|${sz}`, 'pavement')
    join(`s${r}|${k}|${sz}`, `${k}|${r}|-1|${sz}`, 'pavement')
  })
  for (const c of COLS) for (const r of ROWS) for (const s of [-1, 1]) {
    join(`${c}|${r}|-1|${s}`, `${c}|${r}|1|${s}`, 'avenue', r, c)
    join(`${c}|${r}|${s}|-1`, `${c}|${r}|${s}|1`, 'street', r, c)
  }
  for (const c of COLS) MID_AVENUE.forEach((_, k) => join(`a${c}|${k}|-1`, `a${c}|${k}|1`, 'open'))
  for (const r of ROWS) MID_STREET.forEach((_, k) => join(`s${r}|${k}|-1`, `s${r}|${k}|1`, 'open'))
  return list
}

interface Walker { role: Role; who: Person; from: number; to: number; kind: Corner['ways'][0]['kind']; row: number; col: number; side: number; pace: number; waiting: boolean; rest: number; mate?: Person }

export class People {
  readonly group = new Group()
  private readonly paths = footpaths()
  private readonly rand = seeded(4242)
  private readonly walkers: Walker[] = []
  private readonly staff: Person[] = []
  private readonly actors: Person[] = []
  /** The two people who can sit next to the driver. */
  readonly examiner: Person
  instructor: Person
  readonly driver: Person
  /** Everybody runs. */
  panic = false
  /** How busy the pavements are. */
  private active: number
  /** The street belongs to a story now. */
  away = false

  constructor(private readonly assets: Assets, walkers: number) {
    for (const [role, scene] of assets.people) this.dress(role, scene)
    this.examiner = this.hire('examiner')
    this.instructor = this.hire('instructor')
    this.driver = this.hire('m2')
    for (const p of [this.examiner, this.instructor, this.driver]) p.object.visible = false

    this.active = walkers
    const roles: Role[] = ['w1', 'm1', 'w2', 'm2', 'm3', 'w4', 'm4', 'w3', 'm5', 'm6', 'm7', 'w5', 'm8', 'w6', 'm9', 'w7', 'm10', 'w8', 'm11', 'w9', 'm12', 'w10', 'm13', 'medic', 'guard']
    for (let i = 0; i < walkers; i++) {
      const role = roles[i % roles.length]
      this.walkers.push({ role, who: this.hire(role), from: 0, to: 0, kind: 'pavement', row: 0, col: 0, side: 0, pace: 1.3, waiting: false, rest: 0 })
    }
  }

  private dress(role: Role, scene: Object3D) {
    scene.traverse((o) => {
      const m = o as SkinnedMesh
      if (!m.isMesh) return
      const source = m.material as MeshStandardMaterial
      m.material = cloth(source.map, source.normalMap, 0.8)
      m.name = role
    })
  }

  /** Knows this movement. */
  can(clip: string) { return this.assets.clips.has(`${clip}_m`) }
  learn(moves: Assets['clips']) { for (const [k, v] of moves) this.assets.clips.set(k, v) }
  has(role: Role) { return this.assets.people.has(role) }
  /** Someone whose model took longer to load. Walkers change into them once they are out of sight. */
  arrive(role: Role, scene: Group) {
    this.dress(role, scene)
    this.assets.people.set(role, scene)
    if (role !== 'instructor') return
    this.group.remove(this.instructor.object)
    this.instructor = this.hire(role)
    this.instructor.object.visible = false
  }

  /** The people who work in the two buildings. They start when everyone is there. */
  open() {
    const post = (role: Role, x: number, z: number, yaw: number, doing: string) => { const p = this.hire(role); p.place(x, z, yaw); p.play(doing); this.staff.push(p); return p }
    post('desk', 62.5, SCHOOL.door.z + 0.2, Math.PI / 2, 'idle')
    post('instructor', 53.6, -97.6, Math.PI * 0.8, 'talk')
    post('w3', 54.9, -99.4, -Math.PI * 0.25, 'idle')
    post('m6', 52.6, -100.2, Math.PI * 0.02, 'look')
    for (const [role, x] of [['w6', 53.3], ['m9', 55.3]] as const) { const p = post(role, x, -103.7, 0, 'sit'); p.y = 0.02; p.place(x, -103.7, 0) }
    // Theory class
    for (const [role, z] of [['m10', -122.3], ['w8', -119.3]] as const) { const p = post(role, 61.78, z, -Math.PI / 2, 'sit'); p.y = 0.02; p.place(61.78, z, -Math.PI / 2) }
    post('mechanic', 39.6, -287.4, Math.PI * 0.85, 'look')
    post('m4', 50.6, -300.6, -Math.PI * 0.3, 'phone')
  }

  private readonly riders: Person[] = []
  /** People who only sit in the visitor's car. */
  join(...who: Person[]) { for (const p of who) { this.riders.push(p); this.group.add(p.object) } }
  /** Moves only those in the car, while the rest of the city is far away. */
  ride(dt: number) { for (const p of [this.examiner, this.instructor, this.driver, ...this.riders]) if (p.object.visible) p.update(dt) }
  /** Hides or shows everyone else. */
  setCity(on: boolean) { for (const o of this.group.children) if (!this.riders.some((p) => p.object === o)) o.visible = on && o.visible }
  /** Someone for another time. They do not belong to the city's crowd. */
  guest(role: Role, scene: Object3D) {
    if (!this.assets.people.has(role)) { this.dress(role, scene); this.assets.people.set(role, scene as Group) }
    return new Person(role, this.assets.people.get(role)!, this.assets.clips)
  }

  private hire(role: Role) {
    // Until their own model is there, others stand in
    const { people } = this.assets, model = people.get(role), p = new Person(role, model ?? people.get(FEMALE.test(role) ? 'w1' : 'm1')!, this.assets.clips)
    p.standIn = !model
    this.group.add(p.object)
    return p
  }

  /** Someone who does what an event tells them. */
  actor(role: Role) {
    const p = this.hire(role)
    this.actors.push(p)
    return p
  }
  dismiss(p: Person) {
    const i = this.actors.indexOf(p)
    if (i >= 0) this.actors.splice(i, 1)
    this.group.remove(p.object)
  }

  /** Spreads the crowd around a point again. */
  gather(x: number, z: number) { for (const w of this.walkers) this.settle(w, x, z, 12) }

  /** Puts a walker on a pavement near the visitor, but not in plain sight. */
  private settle(w: Walker, x: number, z: number, nearest = 45, seen?: (x: number, z: number) => boolean) {
    for (let k = 0; k < 60; k++) {
      const from = Math.floor(this.rand() * this.paths.length), a = this.paths[from], way = pick(a.ways.filter((v) => v.kind === 'pavement'), this.rand)
      if (!way) continue
      const b = this.paths[way.to], t = this.rand(), px = a.x + (b.x - a.x) * t, pz = a.z + (b.z - a.z) * t, d = Math.hypot(px - x, pz - z)
      if (d < nearest || d > ARRIVE || (d < 105 && seen?.(px, pz))) continue
      Object.assign(w, { from, to: way.to, kind: 'pavement', side: this.rand() * 1.5, pace: 1.15 + this.rand() * 0.45, waiting: false, rest: this.rand() < 0.28 ? 12 + this.rand() * 40 : 0 })
      if (w.who.standIn && this.assets.people.has(w.role)) { this.group.remove(w.who.object); w.who = this.hire(w.role) }
      const [sx, sz] = this.aside(w)
      w.who.place(px + sx, pz + sz, Math.atan2(-(b.x - a.x), -(b.z - a.z)))
      if (w.rest) { w.who.yaw += Math.PI * 0.5; w.who.play(pick(['phone', 'idle', 'look'], this.rand)) }
      return
    }
  }

  /** Everyone keeps their own distance to the curb. */
  private aside(w: Walker): P2 {
    const a = this.paths[w.from], out = (v: number, size: number, lo: number, hi: number) => { const o = v - Math.min(hi, Math.max(lo, Math.round(v / size))) * size; return Math.sign(o) }
    return Math.abs(this.paths[w.to].x - a.x) < 1 ? [out(a.x, BLOCK_X, -1, 1) * w.side, 0] : [0, out(a.z, BLOCK_Z, -3, 0) * w.side]
  }

  /** `cars` is where moving cars are, `obstacles` collects everyone who stands on a road. */
  update(dt: number, time: number, x: number, z: number, cars: { x: number; z: number; v: number }[], obstacles: Obstacle[], seen: (x: number, z: number) => boolean) {
    for (let i = 0; i < this.walkers.length; i++) {
      const w = this.walkers[i]
      if (i >= this.active || this.away) { w.who.object.visible = false; continue }
      if (Math.hypot(w.who.x - x, w.who.z - z) > LEAVE || w.from === w.to) this.settle(w, x, z, 45, seen)
      this.walk(w, dt, time, cars)
      w.who.object.visible = true
      w.who.update(dt)
      if (onRoad(w.who.x, w.who.z, -0.3)) obstacles.push({ x: w.who.x, z: w.who.z, r: 0.5 })
    }
    for (const p of this.actors) p.update(dt)
    for (const p of this.staff) {
      const near = Math.hypot(p.x - x, p.z - z) < 110
      p.object.visible = near
      if (near) p.update(dt)
    }
    this.ride(dt)
  }

  private walk(w: Walker, dt: number, time: number, cars: { x: number; z: number; v: number }[]) {
    const { who } = w, a = this.paths[w.from], b = this.paths[w.to]
    if (this.panic) w.rest = 0
    if (w.rest > 0) { w.rest -= dt; return }
    const crossing = w.kind !== 'pavement'
    if (w.waiting) {
      const lights = w.col === 0 && broken.row !== w.row
      const free = !cars.some((c) => c.v > 0.6 && Math.hypot(c.x - (a.x + b.x) / 2, c.z - (a.z + b.z) / 2) < 26)
      const go = w.kind === 'open' ? free : lights ? walkSign(w.row, w.kind === 'avenue', time) : free
      who.play('idle')
      who.face(dt, Math.atan2(-(b.x - who.x), -(b.z - who.z)))
      if (!go) return
      w.waiting = false
    }
    const [sx, sz] = crossing ? [0, 0] : this.aside(w)
    // People hurry a little on a crosswalk. Everyone stops for a car that comes too close, also at a driveway
    const pace = this.panic ? 3.4 + w.pace * 0.5 : crossing ? 1.65 : w.pace
    if (cars.some((c) => { const dx = c.x - who.x, dz = c.z - who.z, d = Math.hypot(dx, dz); return d < 5.5 && (c.v > 3 || (c.v > 0.4 && dx * -Math.sin(who.yaw) + dz * -Math.cos(who.yaw) > 0)) })) { who.play('idle'); return }
    if (who.step(dt, b.x + sx, b.z + sz, pace) > 0.3) return
    const ways = b.ways.filter((v) => v.to !== w.from && !(crossing && v.kind !== 'pavement') && !(v.kind === 'open' && this.rand() < 0.6))
    const next = pick(ways.length ? ways : b.ways, this.rand)
    Object.assign(w, { from: w.to, to: next.to, kind: next.kind, row: next.row, col: next.col, waiting: next.kind !== 'pavement' })
  }

  /** People close to a point, for the car and for whoever is on foot. */
  near(x: number, z: number, r = 6): Person[] {
    const out: Person[] = []
    for (const p of [...this.walkers.slice(0, this.away ? 0 : this.active).map((w) => w.who), ...this.actors, ...this.staff]) if (Math.abs(p.x - x) < r && Math.abs(p.z - z) < r) out.push(p)
    return out
  }

  /** Puts someone in a seat of the visitor's car: behind the wheel, or on the other side. */
  seat(p: Person, car: { x: number; z: number; yaw: number; y?: number; pitch?: number; roll?: number }, cabin: Cabin, driving: boolean, steer: number, look: number, sick?: Nausea, doze = 0, call = 0) {
    const c = Math.cos(car.yaw), s = Math.sin(car.yaw), right = driving ? cabin.x : -cabin.x, back = cabin.hip[1]
    p.y = cabin.hip[0] - HIP * SEATED + (car.y ?? 0)
    p.tilt = car.pitch || car.roll ? [car.pitch ?? 0, car.roll ?? 0] : null
    p.ride = { cabin, driving, steer, look, sick, doze, call }
    if (!sick) p.shift.set(0, 0, 0)
    p.object.visible = true
    p.play('sit')
    if (p.tilt) {
      const at = new Vector3(right, cabin.hip[0] - HIP * SEATED, back).applyEuler(new Euler(p.tilt[0], car.yaw, p.tilt[1], 'YXZ'))
      p.y = at.y + (car.y ?? 0)
      p.place(car.x + at.x, car.z + at.z, car.yaw)
    } else p.place(car.x + right * c + back * s, car.z - right * s + back * c, car.yaw)
  }
}

