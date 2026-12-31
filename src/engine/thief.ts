import { CylinderGeometry, DoubleSide, InstancedMesh, Matrix4, Object3D, Quaternion, Vector3, type Bone, type Group, type MeshStandardMaterial, type SkinnedMesh, type Texture } from 'three'
import { gltf } from './assets'
import { Builder } from './build'
import { reach, twist } from './limbs'
import { builtMany, cloth, noir } from './materials'
import { Person } from './people'

const SPLIT = { masked: ['body', 'eyes', 'mask', 'gloves', 'strap'], plain: ['casual', 'head', 'hair'] }
export type Side = 'L' | 'R'
const Yup = new Vector3(0, 1, 0)

/** Somebody whose fingers move, in black with a ski mask, or in their own clothes. */
export class Thief extends Person {
  private readonly parts = new Map<string, Object3D>()
  /** Where the phone goes, next to the right ear. */
  readonly ear = new Object3D()
  constructor(model: Group, clips: ConstructorParameters<typeof Person>[2]) {
    super('m2', model, clips)
    this.object.traverse((o) => { if ((o as SkinnedMesh).isSkinnedMesh) this.parts.set(o.name, o) })
    // Its top at the ear, and its other end in front of the mouth
    const head = new Object3D()
    this.ear.position.x = 0.098
    this.ear.quaternion.setFromAxisAngle(new Vector3(1, 0, 0), 0.5).multiply(new Quaternion().setFromAxisAngle(Yup, -Math.PI / 2))
    head.add(this.ear)
    this.wear('Head', head, 0.034, 0.058)
    this.wearing('masked')
  }
  wearing(as: keyof typeof SPLIT, bag = true) { for (const [name, o] of this.parts) o.visible = SPLIT[as].includes(name) && (bag || name !== 'strap') }
  strap(on: boolean) { this.parts.get('strap')!.visible = on }

  /** The bones of both arms with all fingers, ready to be bent. */
  arms(): Record<string, Bone> {
    const names: string[] = []
    for (const s of ['L', 'R']) { names.push(`${s}_UpperArm`, `${s}_Forearm`, `${s}_Hand`); for (const f of [0, 1, 2, 3, 4]) names.push(`${s}_Finger${f}`, `${s}_Finger${f}1`, `${s}_Finger${f}2`) }
    return this.bend(...names)
  }
  /**
   * Puts a hand somewhere: the middle of its palm at `at`, its fingers along `tips`, its palm towards `palm`. `curl` closes the fingers,
   * and `k` is how much of all this is done.
   */
  hand(b: Record<string, Bone>, s: Side, at: Vector3, tips: Vector3, palm: Vector3, curl: number, elbow: Vector3, k = 1) {
    if (k <= 0) return
    const hand = b[`${s}_Hand`], x = tips.clone().normalize(), y = palm.clone().addScaledVector(x, -palm.dot(x)).normalize(), z = new Vector3().crossVectors(x, y)
    const wrist = at.clone().addScaledVector(x, -0.085).addScaledVector(y, -0.028)
    reach(b[`${s}_UpperArm`], b[`${s}_Forearm`], hand, wrist, elbow, k)
    const want = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, y, z)), now = hand.getWorldQuaternion(new Quaternion())
    twist(hand, new Quaternion().slerp(want.multiply(now.invert()), k))
    this.curl(b, s, curl, k)
  }
  /** Closes the fingers of a hand: 0 is flat, 1 is a fist. */
  curl(b: Record<string, Bone>, s: Side, to: number, k = 1) {
    const q = new Quaternion(), axis = new Vector3(0, 0, 1)
    for (const f of [1, 2, 3, 4]) ['', '1', '2'].forEach((j, i) => b[`${s}_Finger${f}${j}`].quaternion.slerp(q.setFromAxisAngle(axis, to * [1.15, 1.45, 0.9][i] + 0.04 * f * to), k))
  }
}

/** The model, its movements, and the weave of the strap, which the bag is made of as well. */
export async function loadThief() {
  const { scene, animations } = await gltf.loadAsync(`${import.meta.env.BASE_URL}models/people/thief.glb`)
  let weave: Texture | null = null
  scene.traverse((o) => {
    const m = o as SkinnedMesh
    if (!m.isSkinnedMesh) return
    const from = m.material as MeshStandardMaterial, to = (/night|knit|leather|web/.test(from.name) ? noir : cloth)(from.map, from.normalMap, from.roughness)
    to.color.copy(from.color)
    if (from.name === 'web') weave = from.normalMap
    if (from.name === 'hair') to.alphaTest = 0.4
    if (from.name === 'web') {
      // A bent back pushes through a tight strap here and there: it is drawn a little nearer than it is
      const build = to.onBeforeCompile
      to.onBeforeCompile = (shader, renderer) => {
        build.call(to, shader, renderer)
        shader.vertexShader = shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = projectionMatrix * vec4(mvPosition.xyz * (1.0 - 0.035 / length(mvPosition.xyz)), 1.0);')
      }
      to.customProgramCacheKey = () => 'strap'
    }
    if (/hair|knit|web/.test(from.name)) to.side = DoubleSide
    m.material = to
  })
  return { scene, weave, clips: new Map(animations.map((clip) => [clip.name, { clip, speed: Number((clip.userData as { speed?: number }).speed ?? 0) }])) }
}

/** The armoured cord of a phone, hanging between two points. */
export class Cord {
  readonly mesh: InstancedMesh
  constructor(private readonly count: number, r: number) {
    const b = new Builder()
    b.add(new CylinderGeometry(r, r, 1, 10, 1), '#8b9197', { rough: 0.35, metal: 0.8 })
    this.mesh = new InstancedMesh(b.mesh().geometry, builtMany, count)
    this.mesh.frustumCulled = false
  }
  hang(a: Vector3, b: Vector3, slack: number) {
    const p = (i: number) => { const k = i / this.count; return a.clone().lerp(b, k).setY(a.y + (b.y - a.y) * k - Math.sin(k * Math.PI) * slack) }, m = new Matrix4(), d = new Vector3()
    for (let i = 0; i < this.count; i++) { const u = p(i), l = d.subVectors(p(i + 1), u).length(); this.mesh.setMatrixAt(i, m.compose(u.addScaledVector(d, 0.5), new Quaternion().setFromUnitVectors(Yup, d.divideScalar(l || 1)), new Vector3(1, l * 1.05, 1))) }
    this.mesh.instanceMatrix.needsUpdate = true
  }
}
