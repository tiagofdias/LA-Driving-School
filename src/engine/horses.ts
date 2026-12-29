import { AnimationMixer, Group, LoopRepeat, MeshStandardMaterial, Object3D, SkinnedMesh, Sphere, Vector3, type AnimationAction, type AnimationClip, type Bone } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { gltf } from './assets'
import { world } from './materials'
import type { Person } from './people'

export type Gait = 'idle' | 'graze' | 'walk' | 'trot' | 'gallop'
/** Metres per second at which the hooves do not slide. */
const PACE: Record<Gait, number> = { idle: 0, graze: 0, walk: 1.3, trot: 3.2, gallop: 9.5 }
const SADDLE = 1.56

export interface Stable { bodies: Map<string, Object3D>; clips: Map<string, AnimationClip> }

/** The file holds two horses and one set of movements. The loader numbers the bones of the later ones, which is undone here. */
export async function loadHorses(base: string): Promise<Stable> {
  const file = await gltf.loadAsync(`${base}models/horses.glb`), bodies = new Map<string, Object3D>(), plain = (name: string) => name.replace(/_\d+$/, '')
  for (const id of ['brown', 'light']) {
    const body = file.scene.getObjectByName(id)!
    body.traverse((o) => {
      o.name = plain(o.name)
      const m = o as SkinnedMesh
      if (m.isMesh) m.material = world(new MeshStandardMaterial({ map: (m.material as MeshStandardMaterial).map, roughness: 0.62, side: 2 }), 'horse', { light: 'reflectedLight.indirectDiffuse *= 0.62 + 0.38 * smoothstep(0.0, 1.4, vW.y);' })
    })
    bodies.set(id, body)
  }
  for (const clip of file.animations) for (const t of clip.tracks) t.name = t.name.replace(/_\d+\./, '.')
  return { bodies, clips: new Map(file.animations.map((c) => [c.name, c])) }
}

const spot = new Vector3()
/** A saddled horse, with or without somebody on it. Yaw 0 looks north, like the cars. */
export class Horse {
  readonly object = new Group()
  x = 0
  z = 0
  yaw = 0
  speed = 0
  rider: Person | null = null
  private readonly mixer: AnimationMixer
  private readonly actions = new Map<string, AnimationAction>()
  private readonly back: Bone
  private now?: AnimationAction
  private doing = ''
  private rest = 0

  constructor(coat: 'brown' | 'light', private readonly stable: Stable, private readonly size = 1) {
    const body = clone(stable.bodies.get(coat)!)
    body.rotation.y = Math.PI
    body.traverse((o) => {
      const m = o as SkinnedMesh
      if (!m.isSkinnedMesh) return
      m.castShadow = m.receiveShadow = true
      m.boundingSphere = new Sphere(new Vector3(0, 1.2, 0), 2.4)
    })
    this.object.add(body)
    this.object.scale.setScalar(size)
    this.back = body.getObjectByName('horse_Spine1') as Bone
    this.mixer = new AnimationMixer(body)
    this.play('idle')
    this.mixer.update(Math.random() * 3)
    this.object.updateMatrixWorld(true)
    this.rest = this.back.getWorldPosition(spot).y
  }

  play(gait: Gait) {
    const pace = PACE[gait]
    let a = this.actions.get(gait)
    if (!a) { a = this.mixer.clipAction(this.stable.clips.get(gait)!); a.setLoop(LoopRepeat, Infinity); this.actions.set(gait, a) }
    a.timeScale = pace ? Math.max(0.6, this.speed / pace / this.size) : 1
    if (this.doing === gait) return
    this.doing = gait
    a.reset().play()
    this.now?.crossFadeTo(a, 0.35, false)
    this.now = a
  }
  place(x: number, z: number, yaw: number) { this.x = x; this.z = z; this.yaw = yaw }

  /** Moves on at its own speed and picks the gait for it. `still` is what it does when it stands. */
  update(dt: number, still: Gait = 'idle') {
    const v = this.speed
    this.play(v < 0.2 ? still : v < 2.1 ? 'walk' : v < 5.6 ? 'trot' : 'gallop')
    this.x -= Math.sin(this.yaw) * v * dt
    this.z -= Math.cos(this.yaw) * v * dt
    this.object.position.set(this.x, 0, this.z)
    this.object.rotation.y = this.yaw
    this.mixer.update(dt)
    const { rider } = this
    if (!rider) return
    this.object.updateMatrixWorld(true)
    const bob = this.back.getWorldPosition(spot).y - this.rest
    rider.mount = { saddle: (SADDLE + bob) * this.size, lean: v > 5.6 ? 0.42 : v > 2.1 ? 0.12 : 0 }
    rider.play('sit')
    rider.place(this.x + Math.sin(this.yaw) * 0.12, this.z + Math.cos(this.yaw) * 0.12, this.yaw)
    rider.update(dt)
  }
}
