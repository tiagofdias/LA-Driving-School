import { Group, MeshStandardMaterial, Quaternion, SkinnedMesh, Sphere, Vector3, type Bone, type Object3D } from 'three'
import { gltf } from './assets'
import { world } from './materials'
import { turn } from './people'

export const loadDog = async (base: string) => (await gltf.loadAsync(`${base}models/dog.glb`)).scene

const RIGHT = new Vector3(), UP = new Vector3(0, 1, 0), q = new Quaternion(), swing = (v: number) => Math.max(0, v)
export type Trick = 'run' | 'stand' | 'sit' | 'lap'
/** A German shepherd called Biscuit. Its bones are moved here, there are no clips. Yaw 0 looks north, like the cars. */
export class Dog {
  readonly object = new Group()
  x = 0
  z = 0
  y = 0
  yaw = 0
  doing: Trick = 'stand'
  /** How fast the wind blows its ears back, 0 to 1. */
  wind = 0
  private stride = 0
  private clock = 0
  /** 0 on its feet, 1 on its haunches. */
  private down = 0
  private readonly bones: Record<string, Bone> = {}
  private readonly rest: [Bone, Quaternion, Vector3][] = []

  constructor(body: Object3D) {
    body.rotation.y = Math.PI
    body.traverse((o) => {
      if ((o as Bone).isBone) { this.bones[o.name.replace('dog_', '')] = o as Bone; this.rest.push([o as Bone, o.quaternion.clone(), o.position.clone()]) }
      const m = o as SkinnedMesh
      if (!m.isSkinnedMesh) return
      m.material = world(new MeshStandardMaterial({ map: (m.material as MeshStandardMaterial).map, roughness: 0.75 }), 'dog', { light: 'reflectedLight.indirectDiffuse *= 0.65 + 0.35 * smoothstep(0.0, 0.7, vW.y);' })
      m.castShadow = m.receiveShadow = true
      m.boundingSphere = new Sphere(new Vector3(0, 0.45, 0), 1.3)
    })
    this.object.add(body)
    this.object.visible = false
  }
  place(x: number, z: number, yaw: number, y = 0) { this.x = x; this.z = z; this.yaw = yaw; this.y = y }
  /** Runs towards a point. Returns the distance that is left. */
  step(dt: number, x: number, z: number, pace: number) {
    const dx = x - this.x, dz = z - this.z, l = Math.hypot(dx, dz), go = Math.min(l, pace * dt), to = Math.atan2(-dx, -dz)
    if (l > 0.05) { this.yaw += Math.atan2(Math.sin(to - this.yaw), Math.cos(to - this.yaw)) * Math.min(1, dt * 9); this.x += (dx / l) * go; this.z += (dz / l) * go }
    this.stride += go * 3.3
    this.doing = 'run'
    return l - go
  }

  update(dt: number) {
    const { object, bones: b, clock: t } = this, { doing } = this, lap = doing === 'lap'
    this.clock += dt
    if (doing === 'run') this.stride += dt * 2
    this.down += ((doing === 'sit' || lap ? 1 : 0) - this.down) * Math.min(1, dt * 7)
    for (const [bone, r, p] of this.rest) { bone.quaternion.copy(r); bone.position.copy(p) }
    object.position.set(this.x, this.y, this.z)
    object.rotation.set(0, this.yaw, 0)
    object.updateMatrixWorld(true)
    RIGHT.set(1, 0, 0).applyQuaternion(object.quaternion)
    /** Positive lifts the nose, and swings a leg forward. */
    const pitch = (name: string, a: number) => turn(b[name], q.setFromAxisAngle(RIGHT, a)), side = (name: string, a: number) => turn(b[name], q.setFromAxisAngle(UP, a))
    const k = this.down, run = doing === 'run' ? 1 : 0, s = this.stride, pant = Math.sin(t * 17)
    if (k > 0.01) {
      // On its haunches: the back goes up, the front legs stay straight
      const lean = lap ? 0.28 : 0.72
      b.Bip01.position.y -= k * (lap ? 0.22 : 0.3)
      b.Bip01.updateMatrixWorld(true)
      pitch('Bip01', lean * k)
      for (const n of ['L', 'R']) {
        pitch(`${n}_Thigh`, (lap ? 0.75 : 0.62) * k); pitch(`${n}_Calf`, (lap ? -1.1 : -1.35) * k); pitch(`${n}_Foot`, (lap ? 0.5 : 1.1) * k); pitch(`${n}_Toe0`, 0.1 * k)
        pitch(`${n}_UpperArm`, (lap ? -0.1 : -0.62) * k); pitch(`${n}_Forearm`, (lap ? -1.0 : -0.05) * k); if (lap) pitch(`${n}_Hand`, 0.6 * k)
      }
      pitch('Neck1', (lap ? -0.35 : -0.25) * k); pitch('Head', (lap ? 0.1 : -0.4) * k)
    }
    if (run) {
      b.Bip01.position.y += 0.045 * Math.sin(s * 2)
      b.Bip01.updateMatrixWorld(true)
      pitch('Bip01', 0.07 * Math.sin(s + 0.6))
      pitch('Spine1', -0.14 * Math.sin(s))
      for (const [n, o] of [['L', 0], ['R', 0.7]] as const) {
        const f = s + o, h = s + o + 2.6
        pitch(`${n}_UpperArm`, 0.62 * Math.sin(f)); pitch(`${n}_Forearm`, -1.05 * swing(Math.cos(f))); pitch(`${n}_Hand`, -0.6 * swing(Math.cos(f)))
        pitch(`${n}_Thigh`, 0.62 * Math.sin(h)); pitch(`${n}_Calf`, -0.7 * swing(Math.cos(h))); pitch(`${n}_Foot`, 0.5 * swing(Math.cos(h)))
      }
      pitch('Neck1', 0.12 + 0.08 * Math.sin(s))
    }
    pitch('Tail', run ? -0.95 : -0.6)
    side('Tail', Math.sin(t * 13) * (run ? 0.2 : 0.55))
    // Panting, and a look around now and then
    pitch('Xtra_Mouth', -0.2 - 0.05 * pant)
    side('Neck2', Math.sin(t * 0.9) * (run ? 0 : lap ? 0.16 : 0.3))
    for (const n of ['Ear_L', 'Ear_R']) pitch(n, this.wind * (0.75 + 0.3 * Math.sin(t * 31 + (n === 'Ear_L' ? 0 : 1.7))))
  }
}
