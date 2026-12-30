import { AnimationMixer, Group, Matrix4, type Mesh, type MeshStandardMaterial, type Object3D, type SkinnedMesh, Sphere, Vector3, type AnimationClip } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { ease } from './adventure'
import { gltf } from './assets'
import { cloth } from './materials'

export type Kind = 'whale' | 'orca' | 'dolphin' | 'shark' | 'sailfish' | 'turtle' | 'squid' | 'balloonfish' | 'seahorse' | 'crab' | 'diver'
/** Where the visitor is, for those who like company. */
export interface Hero { x: number; y: number; z: number; yaw: number }
type Way = (t: number, hero: Hero) => [x: number, y: number, z: number, yaw?: number]
interface Plan { kind: Kind; way: Way; size?: number; quick?: number; /** Turns this quickly towards where it swims. */ turn?: number }

const loop = (v: number, n: number) => ((v % n) + n) % n
/** Lamp posts stand 11 m from the middle of the street. */
const LAMP = 10.6
/** Who swims where. Broadway runs along x = 0, and z falls towards the north. The plug lies at z = -400. */
const PLANS: Plan[] = [
  { kind: 'whale', way: (t) => [-1.5 + Math.sin(t * 0.09) * 1.5, 10.5 + Math.sin(t * 0.22) * 1.2, -640 + loop(420 + t * 3.4, 780)] },
  ...[0, 1].map((i): Plan => ({ kind: 'orca', way: (t) => [220 - loop(148 + t * 8 - i * 9, 440), 7.5 + i * 2.2 + Math.sin(t * 0.5 + i) * 1.2, -196 - i * 5] })),
  // Dolphins stay with whoever is out there
  ...[0, 1, 2].map((i): Plan => ({
    kind: 'dolphin', quick: 1.25, turn: 3,
    way: (t, h) => { const a = t * (0.5 + i * 0.07) + i * 2.1, r = 5 + i * 1.3 + Math.sin(t * 0.3 + i) * 1.5; return [h.x + Math.cos(a) * r, Math.max(1.4, h.y + 1.2 + Math.sin(t * 0.8 + i * 1.9) * 2.4), h.z + Math.sin(a) * r * 1.5 - 2] },
  })),
  ...[0, 1].map((i): Plan => ({ kind: 'shark', way: (t) => { const a = (i ? -1 : 1) * t * 0.36 + i * 2, r = 8.5 + i * 3; return [Math.cos(a) * r, 3.6 + i * 3 + Math.sin(t * 0.4 + i), -400 + Math.sin(a) * r] } })),
  { kind: 'shark', way: (t) => [-9 + Math.sin(t * 0.13), 9, -20 - loop(t * 4.5 + 180, 560)] },
  ...[0, 1, 2, 3, 4, 5].map((i): Plan => ({ kind: 'sailfish', quick: 1.7, way: (t) => [-5.5 + (i % 3) * 1.9 + Math.sin(t + i) * 0.5, 5.5 + (i >> 1) * 1.5 + Math.sin(t * 1.3 + i * 2) * 0.4, 40 - loop(t * 15 + i * 2.6, 700)] })),
  { kind: 'turtle', way: (t) => { const a = t * 0.13; return [Math.cos(a) * 7, 5 + Math.sin(t * 0.3), -318 + Math.sin(a) * 14] } },
  { kind: 'turtle', way: (t) => { const a = 2 - t * 0.12; return [Math.cos(a) * 6 - 3, 9 + Math.sin(t * 0.25), -145 + Math.sin(a) * 16] } },
  { kind: 'turtle', size: 0.6, way: (t) => { const a = t * 0.17 + 1; return [4 + Math.cos(a) * 5, 3.4 + Math.sin(t * 0.4) * 0.8, -366 + Math.sin(a) * 9] } },
  { kind: 'squid', way: (t) => { const a = t * 0.2; return [-6 + Math.cos(a) * 3, 3.2 + Math.sin(t * 0.7) * 0.7, -338 + Math.sin(a) * 6] } },
  { kind: 'squid', size: 1.3, way: (t) => { const a = 3 - t * 0.18; return [6 + Math.cos(a) * 3, 4.6 + Math.sin(t * 0.6) * 0.8, -276 + Math.sin(a) * 6] } },
  ...([[-7, 2.3, -309], [7.5, 2.9, -330], [-4, 1.8, -372], [5, 3.6, -384], [8, 2.2, -100]] as const).map(([x, y, z], i): Plan => ({ kind: 'balloonfish', size: 0.9 + (i % 3) * 0.25, way: (t) => [x + Math.sin(t * 0.21 + i) * 1.3, y + Math.sin(t * 0.7 + i * 2) * 0.25, z + Math.cos(t * 0.17 + i) * 1.3, t * 0.2 + i * 1.7] })),
  // They hold on to the lamp posts
  ...([[-1, 1.6, -320], [1, 2.4, -320], [-1, 2.2, -360], [1, 1.7, -360], [1, 2.6, -280], [-1, 1.8, -120]] as const).map(([side, y, z], i): Plan => ({ kind: 'seahorse', way: (t) => [side * LAMP + Math.sin(t * 0.8 + i) * 0.03, y + Math.sin(t * 0.9 + i * 1.4) * 0.07, z + 0.2, side * (Math.PI / 2 + Math.sin(t * 0.5 + i) * 0.35)] })),
  ...([[2.4, -393, 1], [-4.8, -397, 2.4], [3.8, -404.5, 5], [-2, -311, 0.4], [4.6, -345, 3.4]] as const).map(([x, z, a], i): Plan => ({ kind: 'crab', size: 1.25, way: (t) => { const w = Math.sin(t * 0.11 + i * 1.3) * 1.2; return [x + Math.sin(a) * -w, 0.02, z - Math.cos(a) * w, a] } })),
]

export const loadSea = async (base: string) => gltf.loadAsync(`${base}models/sea.glb`)

/** One animal, with a movement of its own. Yaw 0 looks north, like the cars. */
export class Creature {
  readonly object = new Group()
  readonly mixer: AnimationMixer
  constructor(body: Object3D, clip: AnimationClip | undefined, reach: number, from: number) {
    this.object.add(body)
    this.mixer = new AnimationMixer(body)
    if (clip) { this.mixer.clipAction(clip).play(); this.mixer.setTime(from * clip.duration) }
    const middle = new Vector3()
    body.traverse((o) => {
      const m = o as SkinnedMesh
      if (!m.isSkinnedMesh) return
      // The bones know where the body really is, the shape in the file does not
      m.boundingSphere = new Sphere(middle, 1)
      m.computeBoundingSphere = () => {
        m.boundingSphere!.center.set(0, 0, 0).applyMatrix4(this.object.matrixWorld).applyMatrix4(this.back.copy(m.matrixWorld).invert())
        m.boundingSphere!.radius = (reach * this.object.scale.x) / m.matrixWorld.getMaxScaleOnAxis()
      }
    })
  }
  private readonly back = new Matrix4()
  private readonly bones = new Map<string, Object3D>()
  /** A bone by its name, without the number that every name in the file ends with. */
  bone(name: string) {
    if (!this.bones.size) this.object.traverse((o) => { const n = o.name.replace(/_0?\d+(_\d+)?$/, ''); if (!this.bones.has(n)) this.bones.set(n, o) })
    return this.bones.get(name)!
  }
  /** After the animal has moved. */
  settle() { this.object.updateMatrixWorld(true); this.object.traverse((o) => { if ((o as SkinnedMesh).isSkinnedMesh) (o as SkinnedMesh).computeBoundingSphere() }) }
}

const REACH: Record<Kind, number> = { whale: 15, orca: 4.6, dolphin: 1.8, shark: 3, sailfish: 1.9, turtle: 1.2, squid: 0.9, balloonfish: 0.4, seahorse: 0.5, crab: 0.5, diver: 1.5 }
/** Farther away than this the water hides them. */
const SIGHT = 105

/** Everybody who lives in sunken Los Angeles. */
export class Sea {
  readonly group = new Group()
  readonly diver: Creature
  /** A hermit crab that found a better shell. */
  readonly rider: Creature
  readonly sharks: Creature[] = []
  private readonly all: { c: Creature; plan: Plan; yaw: number; size: number }[] = []
  private readonly at = new Vector3()
  private readonly next = new Vector3()

  constructor({ scene, animations }: { scene: Group; animations: AnimationClip[] }) {
    scene.traverse((o) => {
      const m = o as Mesh
      if (!m.isMesh) return
      const from = m.material as MeshStandardMaterial
      m.material = cloth(from.map, from.normalMap, 0.55)
      m.castShadow = m.receiveShadow = true
    })
    const make = (kind: Kind, i: number) => {
      const body = scene.getObjectByName(kind)!
      return new Creature(clone(body), animations.find((a) => a.name === kind), REACH[kind], (i * 0.37) % 1)
    }
    PLANS.forEach((plan, i) => {
      const c = make(plan.kind, i)
      if (plan.kind === 'shark') this.sharks.push(c)
      this.all.push({ c, plan, yaw: 0, size: plan.size ?? 1 })
      this.group.add(c.object)
    })
    this.diver = make('diver', 0)
    this.rider = make('crab', 2)
    this.group.add(this.diver.object, this.rider.object)
    this.diver.object.visible = this.rider.object.visible = false
  }

  /** `drain` runs from 0 to 1 while the water takes everybody along, down the hole at z. */
  update(dt: number, t: number, hero: Hero, eye: Vector3, drain: number, hole: number) {
    this.all.forEach((one, i) => {
      const { c, plan } = one, o = c.object, [x, y, z, yaw] = plan.way(t, hero), at = this.at.set(x, y, z)
      let size = one.size
      if (drain > 0) {
        // Round and round, faster and closer, and gone
        const k = ease(drain * 1.25 - (i % 7) * 0.035), a = Math.atan2(z - hole, x) + k * k * 11, r = Math.min(26, Math.hypot(x, z - hole)) * (1 - k) + 0.6 * (1 - k)
        at.lerp(this.next.set(Math.cos(a) * r, y * (1 - k) ** 0.6, hole + Math.sin(a) * r), Math.min(1, k * 5))
        size *= 1 - 0.85 * ease((k - 0.6) / 0.4)
        if (k >= 1) { o.visible = false; return }
      }
      const seen = at.distanceTo(eye) < SIGHT + REACH[plan.kind]
      o.visible = seen
      if (!seen) { o.position.copy(at); return }
      if (yaw !== undefined && !drain) o.rotation.set(0, yaw, 0, 'YXZ')
      else {
        const d = this.next.copy(at).sub(o.position), flat = Math.hypot(d.x, d.z)
        if (flat > 1e-4 && flat < 6) {
          const want = Math.atan2(-d.x, -d.z), off = Math.atan2(Math.sin(want - one.yaw), Math.cos(want - one.yaw)), turn = off * Math.min(1, dt * (plan.turn ?? 5))
          one.yaw += turn
          const lift = Math.max(-0.7, Math.min(0.7, Math.atan2(d.y, flat)))
          o.rotation.set(o.rotation.x + (lift - o.rotation.x) * Math.min(1, dt * 3), one.yaw, o.rotation.z + (Math.max(-0.5, Math.min(0.5, (turn / Math.max(dt, 1e-3)) * 0.35)) - o.rotation.z) * Math.min(1, dt * 3), 'YXZ')
        } else if (flat >= 6) { one.yaw = this.heading(plan, t, hero); o.rotation.set(0, one.yaw, 0, 'YXZ') }
      }
      o.position.copy(at)
      o.scale.setScalar(size)
      c.mixer.update(dt * (plan.quick ?? 1))
      c.settle()
    })
  }
  private heading(plan: Plan, t: number, hero: Hero) { const a = plan.way(t, hero), b = plan.way(t + 0.1, hero); return Math.atan2(a[0] - b[0], a[2] - b[2]) }
}
