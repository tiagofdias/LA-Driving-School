import { Euler, Group, Quaternion, Sphere, Vector3, type Object3D, type SkinnedMesh } from 'three'

/** From the neck to the tip of the tail. The head and its jaw hang in front of the neck. */
const SPINE = ['neck', 'chest', 'belly', 'hip', 'tail1', 'tail2', 'tail3', 'tail4', 'tail5', 'tail6']
const LEGS = ['foreL', 'foreR', 'hindL', 'hindR']
/** How finely it remembers where it has been, in metres. */
const STEP = 0.5
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const flat = (a: Vector3, b: Vector3) => Math.hypot(a.x - b.x, a.z - b.z)
const e = new Euler(), q = new Quaternion(), over = new Quaternion(), v = new Vector3()

/**
 * An alligator of 24 m. Its neck goes where the story says, and the rest of it follows on the same way, so that it winds
 * through the water, and leaps over things, like the real one.
 */
export class Gator {
  static readonly LONG = 24
  readonly object = new Group()
  /** The end of its snout, the back of its mouth, and the middle between its eyes. */
  readonly snout = new Vector3()
  readonly mouth = new Vector3()
  readonly brow = new Vector3()
  /** Points along its back, from the neck to the tail. */
  readonly back = SPINE.map(() => new Vector3())
  /** 0 to 1: how wide its mouth is, and how hard it paddles. */
  gape = 0
  paddle = 1
  /** How far its head looks aside and up, away from where the neck points. */
  look = 0
  nod = 0
  /** A roll round its own length, how far the tail swings, and an extra swipe with it. */
  roll = 0
  wave = 1
  swipe = 0
  private readonly bones = new Map<string, Object3D>()
  /** How far behind the neck each joint is, and at what height. */
  private readonly far: number[]
  private readonly high: number[]
  /** Where the neck has been, the latest first. */
  private readonly trail: Vector3[] = []
  private beat = 0
  yaw = 0

  constructor(root: Object3D) {
    this.object.add(root)
    root.traverse((o) => {
      this.bones.set(o.name.replace('gator-', ''), o)
      const m = o as SkinnedMesh
      if (!m.isSkinnedMesh) return
      m.boundingSphere = new Sphere(new Vector3(), 30)
      m.computeBoundingSphere = () => {}
      m.frustumCulled = false
    })
    let z = 0, y = 0
    this.far = []; this.high = []
    for (const [i, name] of SPINE.entries()) { const p = this.bones.get(name)!.position; if (i) { z += p.z; y += p.y } this.far.push(z); this.high.push(y) }
  }
  private bone(name: string) { return this.bones.get(name)! }

  /** Puts all of it on a straight line. */
  place(at: Vector3, yaw: number) {
    this.yaw = yaw
    this.trail.length = 0
    for (let i = 0; i < 80; i++) this.trail.push(new Vector3(at.x + Math.sin(yaw) * i * STEP, at.y, at.z + Math.cos(yaw) * i * STEP))
  }
  get at() { return this.trail[0] }
  /** The neck moves on. `sink` pulls everything that is behind it back to this height. */
  go(at: Vector3, level: number, dt: number) {
    const { trail } = this
    trail[0].copy(at)
    // Only the way over the water counts. How high it was goes along with that
    for (let gap = flat(at, trail[1]); gap >= STEP; gap -= STEP) {
      const p = trail.pop()!
      p.lerpVectors(trail[1], at, STEP / gap)
      trail.splice(1, 0, p)
    }
    // Whatever flew out of the water falls back into it
    for (let i = 1; i < trail.length; i++) trail[i].y += (level - trail[i].y) * Math.min(1, dt * (trail[i].y > level ? 1.15 : 2.6))
  }
  /** Where it was `d` metres ago. */
  private along(d: number, out: Vector3) {
    const { trail } = this
    let left = d
    for (let i = 1; i < trail.length; i++) {
      const l = flat(trail[i], trail[i - 1])
      if (left <= l && l > 0) return out.lerpVectors(trail[i - 1], trail[i], left / l)
      left -= l
    }
    return out.copy(trail[trail.length - 1])
  }

  update(dt: number, speed: number) {
    this.beat += dt * (1.6 + Math.min(16, speed) * 0.34) * this.paddle
    const { back, far, beat } = this
    // The way of the neck, then a wave that grows towards the tail
    far.forEach((d, i) => this.along(d, back[i]))
    const side = back.map((_, i) => { const a = back[Math.max(0, i - 1)], b = back[Math.min(back.length - 1, i + 1)], x = a.x - b.x, z = a.z - b.z, l = Math.hypot(x, z) || 1; return [-z / l, x / l, (d => d * d)(far[i] / far[far.length - 1])] as const }), long = far[far.length - 1]
    back.forEach((p, i) => {
      const [x, z, k] = side[i], sway = this.wave * (0.25 + 2.5 * k) * Math.sin(beat * 2 - (far[i] / long) * 5.2) * (i ? 1 : 0.4) + this.swipe * k * 9
      p.x += x * sway; p.z += z * sway
      p.y += this.high[i]
    })
    // Each bone looks along the way to the next joint
    const { object } = this
    object.position.set(0, 0, 0)
    const root = this.bone('neck')
    root.position.copy(back[0])
    let yaw = 0, pitch = 0
    over.identity()
    SPINE.forEach((name, i) => {
      const a = back[i], b = back[Math.min(i + 1, back.length - 1)]
      if (i < back.length - 1) { const x = a.x - b.x, z = a.z - b.z; yaw = Math.atan2(-x, -z); pitch = clamp(Math.atan2(a.y - b.y - (this.high[i] - this.high[i + 1]), Math.hypot(x, z)), -0.85, 0.85) }
      if (!i) this.yaw = yaw
      q.setFromEuler(e.set(pitch, yaw, this.roll * (1 - 0.5 * (far[i] / long)), 'YXZ'))
      this.bone(name).quaternion.copy(over.invert()).multiply(q)
      over.copy(q)
    })
    const head = this.bone('head'), jaw = this.bone('jaw'), open = clamp(this.gape, 0, 1)
    head.rotation.set(this.nod + open * 0.42, this.look, 0, 'YXZ')
    // It was modeled with its mouth half open
    jaw.rotation.set(0.42 - open * 0.92, 0, 0)
    LEGS.forEach((name, i) => {
      const s = i % 2 ? 1 : -1, stroke = Math.sin(beat * 1.3 + (i === 0 || i === 3 ? 0 : Math.PI))
      this.bone(name).rotation.set(-1.15 + 0.3 * stroke * this.paddle, 0, s * 0.25)
    })
    object.updateMatrixWorld(true)
    this.bone('snout').getWorldPosition(this.snout)
    head.localToWorld(this.brow.copy(this.bone('brow').position))
    this.mouth.lerpVectors(head.getWorldPosition(v), this.snout, 0.45)
  }
  /** Which part of it a thing touches. */
  touch(at: Vector3, near = 1.3): 'mouth' | 'head' | 'back' | null {
    const head = this.bone('head').getWorldPosition(v), x = this.snout.x - head.x, z = this.snout.z - head.z, l = x * x + z * z || 1, k = clamp(((at.x - head.x) * x + (at.z - head.z) * z) / l, 0, 1)
    if (Math.hypot(head.x + x * k - at.x, head.z + z * k - at.z) < near && Math.abs(at.y - head.y) < 5) return this.gape > 0.5 ? 'mouth' : 'head'
    for (let i = 0; i < 7; i++) if (Math.hypot(this.back[i].x - at.x, this.back[i].z - at.z) < near + 0.5 && Math.abs(this.back[i].y - at.y) < 3.4) return 'back'
    return null
  }
  /** The angle from its neck to something. */
  toward(x: number, z: number) { return turnTo(this.yaw, Math.atan2(-(x - this.at.x), -(z - this.at.z))) }
}
