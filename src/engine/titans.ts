import { Bone, Euler, Group, MeshStandardMaterial, Quaternion, Sphere, Vector3, type Mesh, type Object3D, type SkinnedMesh } from 'three'
import { gltf } from './assets'
import { world } from './materials'

/** Where a foot of the robot stands, away from its usual place. */
export interface Foot { x: number; z: number; up: number }
/** How the robot stands. Angles in radians, lengths in metres. Everything at 0 is the way it was built. */
export interface RobotPose { lean: number; twist: number; roll: number; crouch: number; sway: number; aim: number; inward: number; kick: number; pods: number; feet: [Foot, Foot] }
export const upright = (): RobotPose => ({ lean: 0, twist: 0, roll: 0, crouch: 0, sway: 0, aim: 0, inward: 0, kick: 0, pods: 0, feet: [{ x: 0, z: 0, up: 0 }, { x: 0, z: 0, up: 0 }] })
/** How the monster stands. `rear` lifts its front, `tuck` pulls everything into the shell, `flip` lays it on its back. */
export interface MonsterPose { rear: number; twist: number; roll: number; sink: number; neck: number; look: number; head: number; paw: [number, number]; reach: [number, number]; walk: number; stride: number; tail: number; curl: number; tuck: number; flip: number }
export const calm = (): MonsterPose => ({ rear: 0, twist: 0, roll: 0, sink: 0, neck: 0, look: 0, head: 0, paw: [0, 0], reach: [0, 0], walk: 0, stride: 0, tail: 0, curl: 0, tuck: 0, flip: 0 })

const euler = new Euler(), q = new Quaternion(), v = new Vector3(), w = new Vector3()

class Body {
  readonly object = new Group()
  protected readonly bones = new Map<string, { bone: Object3D; rest: Vector3 }>()
  constructor(root: Object3D, name: string, middle: number, reach: number) {
    this.object.add(root)
    root.traverse((o) => {
      if ((o as Bone).isBone) this.bones.set(o.name.replace(`${name}-`, ''), { bone: o, rest: o.position.clone() })
      const m = o as SkinnedMesh
      if (!m.isSkinnedMesh) return
      // The bones carry it about, so its size is told, not measured
      m.boundingSphere = new Sphere(new Vector3(0, middle, 0), reach)
      m.computeBoundingSphere = () => {}
    })
  }
  protected bone(id: string) { const b = this.bones.get(id)!; return b.bone }
  protected rest(id: string) { return this.bones.get(id)!.rest }
}

/** The car's other shape. It looks north, stands on y = 0 and is 14.7 m high. */
export class Robot extends Body {
  static readonly HIGH = 14.7
  /** Where the car hangs, on its back. */
  readonly back = new Vector3()
  readonly muzzles = [new Vector3(), new Vector3()]
  private readonly hips: Vector3
  private readonly knee: { p: number; q: number; at: number; low: number; way: number }

  constructor(root: Object3D, readonly fold: { value: number }, readonly car: { value: Vector3 }) {
    super(root, 'robot', 7.5, 26)
    this.hips = this.rest('hips')
    // Thigh and heel always stay parallel, so the leg is as easy as one with a single knee
    const S = this.rest('heelL'), T = this.rest('shinL'), M = this.rest('footL'), long = [T.y + M.y, T.z + M.z] as const, whole = Math.atan2(long[1] + S.z, long[0] + S.y), at = Math.atan2(long[1], long[0])
    const turn = Math.atan2(Math.sin(at - whole), Math.cos(at - whole))
    this.knee = { p: Math.hypot(...long), q: Math.hypot(S.y, S.z), at, low: Math.atan2(S.z, S.y), way: Math.sign(turn) }
  }
  take(s: RobotPose, spin: number) {
    const hips = this.bone('hips'), chest = this.bone('chest')
    hips.position.set(this.hips.x + s.sway, this.hips.y - s.crouch, this.hips.z)
    hips.rotation.set(-s.lean * 0.35, s.twist * 0.3, s.roll * 0.4)
    chest.rotation.set(-s.lean * 0.65, s.twist * 0.7, s.roll * 0.6)
    for (const [i, side] of (['L', 'R'] as const).entries()) {
      const arm = this.bone(`arm${side}`), out = i ? 1 : -1
      arm.rotation.set(s.aim + s.lean, out * s.inward, 0)
      arm.position.copy(this.rest(`arm${side}`)).z += s.kick * (0.6 + 0.4 * Math.sin(spin * 7 + i * 2))
      this.bone(`barrel${side}`).rotation.z = out * spin
      this.bone(`pod${side}`).rotation.x = s.pods
      this.leg(side, s.feet[i])
    }
  }
  private leg(side: 'L' | 'R', foot: Foot) {
    const hips = this.bone('hips'), thigh = this.bone(`thigh${side}`), { p, q: r, at, low, way } = this.knee
    // The way from the hip to the ankle, as the hips see it
    const rest = v.copy(this.hips).add(this.rest(`thigh${side}`)).add(this.rest(`shin${side}`)).add(this.rest(`heel${side}`)).add(this.rest(`foot${side}`))
    rest.x += foot.x; rest.z += foot.z; rest.y += foot.up
    rest.sub(hips.position).applyQuaternion(q.copy(hips.quaternion).invert()).sub(this.rest(`thigh${side}`))
    const out = Math.atan2(rest.x, -rest.y), y = -Math.hypot(rest.x, rest.y), z = rest.z, d = Math.min(p + r - 0.02, Math.max(p - r + 0.05, Math.hypot(y, z))), to = Math.atan2(z, y)
    const a = to + way * Math.acos(Math.min(1, Math.max(-1, (p * p + d * d - r * r) / (2 * p * d)))), b = Math.atan2(d * Math.sin(to) - p * Math.sin(a), d * Math.cos(to) - p * Math.cos(a)), up = a - at, down = b - low
    thigh.rotation.set(up, 0, out, 'ZXY')
    this.bone(`shin${side}`).rotation.x = down - up
    this.bone(`heel${side}`).rotation.x = up - down
    this.bone(`foot${side}`).quaternion.copy(hips.quaternion).multiply(thigh.quaternion).invert()
  }
  /** After it has moved. */
  settle() {
    this.object.updateMatrixWorld(true)
    this.bone('chest').localToWorld(this.back.set(0, 1.35, 4.15))
    for (const [i, side] of ['L', 'R'].entries()) this.bone(`barrel${side}`).localToWorld(this.muzzles[i].set(0, 0, -4.9))
  }
}

/** A turtle of 32 m with a bad temper. It looks north and stands on y = 0. */
export class Monster extends Body {
  static readonly HIGH = 20.7
  readonly mouth = new Vector3()
  constructor(root: Object3D, readonly rage: { value: number }) { super(root, 'monster', 9, 40) }
  take(s: MonsterPose) {
    const body = this.bone('body'), rest = this.rest('body'), k = s.tuck
    // On its hind feet, round its own middle when it spins, and over the back when it falls
    const heel = v.set(0, 2.4, 2.1), mid = w.set(0, 0, -2.9 * k)
    euler.set(s.rear, 0, s.roll + s.flip * Math.PI, 'ZXY')
    q.setFromEuler(euler)
    body.quaternion.copy(q)
    body.position.copy(rest).sub(heel).applyQuaternion(body.quaternion).multiplyScalar(1 - s.flip).addScaledVector(rest, s.flip).addScaledVector(heel, 1 - s.flip)
    body.position.y += 0.5 * s.flip + Math.sin(Math.min(1, s.flip) * Math.PI) * 9 - s.sink - k * 2.3
    this.object.children[0].position.copy(mid).applyAxisAngle(w.set(0, 1, 0), s.twist).multiplyScalar(-1).add(v.set(0, 0, -2.9 * k))
    this.object.children[0].rotation.y = s.twist
    const small = 1 - 0.85 * k, swing = Math.sin(s.walk * Math.PI * 2), lift = Math.cos(s.walk * Math.PI * 2)
    for (const [i, side] of (['L', 'R'] as const).entries()) {
      // Like every reptile: one front foot together with the other hind foot
      const way = i ? 1 : -1, fore = this.bone(`fore${side}`), paw = this.bone(`paw${side}`), hind = this.bone(`hind${side}`), sole = this.bone(`sol${side}`)
      fore.position.copy(this.rest(`fore${side}`)).lerp(w.set(0, 0.5, -4), k * 0.8)
      hind.position.copy(this.rest(`hind${side}`)).lerp(w.set(0, 0.5, -1.5), k * 0.8)
      fore.position.y += Math.max(0, -way * lift) * 1.3 * s.stride + s.paw[i] * 1.2
      hind.position.y += Math.max(0, way * lift) * 1.1 * s.stride
      const a = way * swing * 0.42 * s.stride, b = -way * swing * 0.36 * s.stride
      fore.rotation.set(a + s.paw[i] * 1.05, 0, way * s.reach[i])
      paw.rotation.set(-a - s.rear * (1 - s.paw[i]) - s.paw[i] * 0.5, 0, -way * s.reach[i] * 0.7)
      hind.rotation.x = b
      sole.rotation.x = -b - s.rear * (1 - s.flip)
      fore.scale.setScalar(small); hind.scale.setScalar(small)
    }
    const neck = this.bone('neck'), head = this.bone('head')
    neck.position.copy(this.rest('neck')).z += k * 5.5
    neck.rotation.set(s.neck - s.rear * 0.6, s.look, 0)
    neck.scale.setScalar(small)
    head.rotation.set(s.head - s.rear * 0.3, s.look * 0.8, 0)
    this.bone('tail1').scale.setScalar(small)
    this.bone('tail1').position.copy(this.rest('tail1')).z -= k * 5
    for (const [i, id] of ['tail1', 'tail2', 'tail3'].entries()) this.bone(id).rotation.set((i ? s.curl : s.curl * 0.4) - (i ? 0 : s.rear * 0.8), s.tail * (0.5 + i * 0.3), 0)
  }
  settle() { this.object.updateMatrixWorld(true); this.bone('head').localToWorld(this.mouth.set(0, -0.8, -4)) }
}

/** They stand higher than any street lamp. Shop windows light them from below, and the glow of the city from behind. */
const town = (edge: string, much = '1.0') => `{ vec3 see = normalize(cameraPosition - vW); float rim = pow(1.0 - max(dot(N, see), 0.0), 2.6);
  reflectedLight.directDiffuse += diffuseColor.rgb * uNight * ${much} * (vec3(1.0, 0.68, 0.36) * (0.62 * (0.55 - 0.45 * N.y) + 0.35 * abs(N.x) + 0.4 * abs(N.z)) * (1.15 - 0.03 * vW.y) + vec3(0.55, 0.72, 1.0) * (0.3 * max(N.y, 0.0) + ${edge} * rim)); }`
const PARTS = {
  vertexHead: 'attribute vec4 _fold; uniform float uUnfold; uniform vec3 uFrom; mat3 roll(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c) * mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }',
  // Each part leaves the car on its own, in a wide bow, and turns until it fits
  vertex: `if (uUnfold < 1.0) {
    float k = clamp(uUnfold * 1.9 - _fold.w * 0.9, 0.0, 1.0); k = k * k * (3.0 - 2.0 * k); float o = 1.0 - k, bow = sin(k * 3.14159);
    vec3 out_ = normalize(_fold.xyz - vec3(0.0, 7.5, 1.0) + vec3(0.01)); float seed = fract(dot(_fold.xyz, vec3(3.17, 5.71, 7.13)));
    transformed = roll(o * (seed - 0.5) * 9.0) * (transformed - _fold.xyz) * smoothstep(0.0, 0.35, k) + mix(uFrom, _fold.xyz, k) + (out_ * 3.4 + vec3(0.0, 1.5, 0.0) + (seed - 0.5) * 4.0 * out_.yzx) * bow;
  }`,
}

/** Both bodies in one file. */
export async function loadTitans(base: string): Promise<{ robot: Robot; monster: Monster }> {
  const { scene } = await gltf.loadAsync(`${base}models/giants.glb`), fold = { value: 1 }, car = { value: new Vector3() }, rage = { value: 4 }
  scene.traverse((o) => {
    const mesh = o as Mesh
    if (!mesh.isMesh) return
    const m = mesh.material as MeshStandardMaterial, robot = !!mesh.geometry.getAttribute('_fold')
    if (robot) { m.emissiveIntensity = 5; m.emissiveMap ??= m.map; if (m.emissiveMap === m.map) m.emissive.set(0) }
    mesh.castShadow = mesh.receiveShadow = true
    mesh.material = world(m, robot ? 'robot' : 'monster', robot
      ? { uniforms: { uUnfold: fold, uFrom: car }, ...PARTS, light: town('0.14', '0.72') }
      : { uniforms: { uRage: rage }, both: 'varying vec3 vB;', vertex: 'vB = position;', head: 'uniform float uRage;', light: `${town('0.8', '1.35')} { vec2 eye = vec2(abs(vB.x) - 1.07, vB.y - 9.0); totalEmissiveRadiance += vec3(1.0, 0.42, 0.06) * uRage * step(vB.z, -13.0) * smoothstep(0.42, 0.1, length(eye)); }` })
  })
  return { robot: new Robot(scene.getObjectByName('robot')!, fold, car), monster: new Monster(scene.getObjectByName('monster')!, rage) }
}
