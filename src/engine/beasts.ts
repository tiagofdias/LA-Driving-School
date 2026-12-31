import { Group, MathUtils, MeshStandardMaterial, Quaternion, Sphere, Vector3, Euler, type Bone, type IUniform, type Object3D, type SkinnedMesh } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { gltf } from './assets'
import { world } from './materials'
import { BUMP } from './timber'

/**
 * The dinosaurs. None of them has a recorded movement: every step, bite and wing beat is worked out here. In their resting
 * pose no bone is turned, everything looks north (-z), and a positive turn around x lifts the nose.
 */
export type Kind = 'rex' | 'trike' | 'stego' | 'longneck' | 'ptera' | 'mosa'
export type Zoo = Map<Kind, Object3D>
/** Middle and size of each animal in any pose, so that it is not dropped too early. */
const SIZE: Record<Kind, [y: number, r: number]> = { rex: [3, 8], trike: [1.6, 5.4], stego: [2, 5], longneck: [6, 16], ptera: [0, 4.6], mosa: [0, 8.5] }
const { clamp, lerp } = MathUtils
const TAU = Math.PI * 2

export async function loadBeasts(base: string, sheet: IUniform): Promise<Zoo> {
  const file = await gltf.loadAsync(`${base}models/dinos.glb`), zoo: Zoo = new Map()
  for (const kind of Object.keys(SIZE) as Kind[]) {
    const body = file.scene.getObjectByName(kind)!
    body.traverse((o) => {
      const m = o as SkinnedMesh
      if (!m.isMesh) return
      const { map, normalMap, roughness } = m.material as MeshStandardMaterial
      if (map) m.material = world(new MeshStandardMaterial({ map, normalMap, roughness }), 'beast', { light: 'reflectedLight.indirectDiffuse *= 0.6 + 0.4 * smoothstep(-0.9, 0.5, N.y); reflectedLight.indirectSpecular *= 0.6;' })
      else m.material = world(new MeshStandardMaterial({ roughness }), 'hide', {
        uniforms: { tJungle: sheet }, both: 'varying vec3 vRest, vRestN; varying vec2 vKind;',
        vertex: 'vRest = position; vRestN = normal; vKind = uv;',
        head: `precision highp sampler2DArray; uniform sampler2DArray tJungle; vec2 slopeA, slopeB; float top; ${BUMP}
          vec4 scales(vec2 p) { return texture(tJungle, vec3(p, 8.0)); }`,
        albedo: /* glsl */ `
          vec3 w = pow(abs(normalize(vRestN)), vec3(4.0)); w /= w.x + w.y + w.z;
          bool swims = vRest.y < 1.3 && roughness < 0.5; float fine = swims ? 1.5 : 0.95;
          vec2 a = vRest.zy * fine, b = vRest.xz * fine, c = vRest.xy * fine;
          vec4 skin = scales(a) * w.x + scales(b) * w.y + scales(c) * w.z; const float E = 0.006;
          vec2 da = vec2(scales(a + vec2(E, 0.0)).a - scales(a).a, scales(a + vec2(0.0, E)).a - scales(a).a), db = vec2(scales(b + vec2(E, 0.0)).a - scales(b).a, scales(b + vec2(0.0, E)).a - scales(b).a);
          top = smoothstep(0.4, 0.6, w.y); slopeA = da / E * 0.012; slopeB = db / E * 0.012;
          float cloud = texture2D(tNoise, vRest.zy * 0.11 + vRest.x * 0.05).r, spots = texture2D(tNoise, vRest.zx * 0.31 + vRest.y * 0.2).g, wrinkle = texture2D(tNoise, vec2(vRest.z * 0.9, vRest.y * 0.12)).r;
          if (swims) {
            // Dark above, pale below, with bands down the sides
            float up = smoothstep(-0.35, 0.25, vRestN.y + (cloud - 0.5) * 1.1 + 0.18 * sin(vRest.z * 3.1 + cloud * 5.0));
            diffuseColor.rgb = mix(vec3(0.62, 0.63, 0.56), mix(vec3(0.035, 0.07, 0.085), vec3(0.1, 0.17, 0.17), spots), up) * (0.55 + 0.75 * skin.r);
          } else {
            vec3 hide = mix(vec3(0.21, 0.175, 0.13), vec3(0.34, 0.27, 0.185), cloud); hide = mix(hide, vec3(0.14, 0.12, 0.1), smoothstep(0.52, 0.66, spots) * 0.7);
            hide *= mix(1.25, 0.72, smoothstep(-0.6, 0.8, vRestN.y));
            // Mud on the feet, and folds in the skin
            hide = mix(vec3(0.13, 0.1, 0.07), hide, smoothstep(0.3, 1.9, vRest.y + cloud));
            diffuseColor.rgb = hide * (0.5 + 0.8 * skin.r) * (0.72 + 0.5 * smoothstep(0.3, 0.6, wrinkle));
          }
          if (vKind.x > 0.75) { diffuseColor.rgb = vec3(0.86, 0.8, 0.66); slopeA = slopeB = vec2(0.0); }
          else if (vKind.x > 0.45) { diffuseColor.rgb = vec3(0.46, 0.12, 0.11) * (0.6 + 0.8 * cloud); slopeA = slopeB = vec2(0.0); }
          else if (vKind.x > 0.15) { diffuseColor.rgb = vec3(0.03, 0.02, 0.012); slopeA = slopeB = vec2(0.0); }`,
        surface: 'if (vKind.x > 0.15) roughnessFactor = 0.12;',
        normal: 'float near_ = smoothstep(60.0, 8.0, length(vViewPosition)); normal = normalize(mix(bumped(normal, -vViewPosition, slopeA * near_, vRest.zy), bumped(normal, -vViewPosition, slopeB * near_, vRest.xz), top)); N = inverseTransformDirection(normal, viewMatrix);',
        light: 'reflectedLight.indirectDiffuse *= 0.6 + 0.4 * smoothstep(-0.9, 0.5, N.y);',
      })
    })
    zoo.set(kind, body)
  }
  return zoo
}

/** The angle of a direction in the plane of a leg: 0 is ahead, a quarter turn is up. */
const pitch = (y: number, z: number) => Math.atan2(y, -z)
const near = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))

interface Leg {
  upper: Bone; lower: Bone; foot: Bone; toes?: Bone
  front: boolean; side: number; phase: number
  /** Where the joints rest: hip, ankle, and what stands on the ground. */
  hip: Vector3; knee: Vector3; ankle: Vector3; sole: Vector3
}
const HIPS = new Vector3(), CHEST = new Vector3(), q = new Quaternion(), e = new Euler(), v = new Vector3(), t = new Vector3()

/** One animal. Yaw 0 looks north, like the cars. */
export class Beast {
  readonly object = new Group()
  readonly bones: Record<string, Bone> = {}
  private readonly rest: Record<string, Vector3> = {}
  private readonly legs: Leg[] = []
  x = 0
  y = 0
  z = 0
  yaw = 0
  speed = 0
  /** 0 to 1: head down to eat or drink. */
  low = 0
  /** How far the mouth is open, 0 to 1. */
  mouth = 0
  /** Turns the head to a side, in radians. Positive is left. */
  look = 0
  /** Bends the whole body into a curve. Positive is left. */
  bend = 0
  /** Lifts the front of the body, for a roar. */
  rear = 0
  private stride: number
  /** All of it, and the simple one for further away. */
  private readonly skins: SkinnedMesh[] = []
  private readonly odd = Math.random()

  constructor(readonly kind: Kind, zoo: Zoo, readonly size = 1) {
    const body = clone(zoo.get(kind)!), [mid, r] = SIZE[kind]
    body.traverse((o) => {
      const m = o as SkinnedMesh
      if ((o as Bone).isBone) { const id = o.name.slice(kind.length + 1); this.bones[id] = o as Bone; const p = o.position.clone(); let up = o.parent; while (up && (up as Bone).isBone) { p.add(up.position); up = up.parent } this.rest[id] = p }
      if (!m.isSkinnedMesh) return
      this.skins.push(m)
      m.receiveShadow = true
      m.castShadow = kind !== 'ptera'
      m.boundingSphere = new Sphere(new Vector3(0, mid, 0), r)
    })
    this.far(0)
    this.object.add(body)
    this.object.scale.setScalar(size)
    this.stride = this.odd
    const { bones: b, rest } = this
    if (b.thighL) for (const s of ['L', 'R']) {
      const add = (front: boolean, up: string, low: string, foot: string, phase: number, toes?: string) => {
        const ankle = rest[foot].clone(), sole = toes ? rest[toes].clone() : ankle.clone()
        this.legs.push({ upper: b[up + s], lower: b[low + s], foot: b[foot + s] ?? b[foot], toes: toes ? b[toes] : undefined, front, side: Math.sign(rest[up + s].x), phase, hip: rest[up + s], knee: rest[low + s], ankle, sole })
      }
      add(false, 'thigh', 'shin', `foot${s}`, s === 'L' ? 0 : 0.5, b.toesL ? `toes${s}` : undefined)
      if (kind !== 'rex') add(true, 'arm', 'fore', `hand${s}`, s === 'L' ? 0.25 : 0.75)
    }
    // The stegosaurus was made in the middle of a step, so its feet get a common place to stand
    for (const front of [false, true]) { const pair = this.legs.filter((l) => l.front === front); if (pair.length === 2) { const z = (pair[0].hip.z + pair[1].hip.z) / 2 + (kind === 'stego' ? (front ? -0.35 : 0.1) : 0); if (kind === 'stego') for (const l of pair) l.sole.z = z } }
  }

  /** How far away the camera is. */
  far(d: number) { const near = d < 26 + 14 * this.size; this.skins.forEach((m, i) => { m.visible = (i === 0) === near }) }
  place(x: number, z: number, yaw: number, y = 0) { this.x = x; this.y = y; this.z = z; this.yaw = yaw; this.set() }
  private set() { this.object.position.set(this.x, this.y, this.z); this.object.rotation.y = this.yaw }
  private turn(id: string, x: number, y = 0, z = 0) { this.bones[id]?.rotation.set(x, y, z) }

  /** Moves on at its own speed and works out the next pose. */
  update(dt: number, time: number) {
    const { kind, speed: speed0, size } = this
    this.x -= Math.sin(this.yaw) * speed0 * dt
    this.z -= Math.cos(this.yaw) * speed0 * dt
    this.set()
    if (kind === 'ptera') this.fly(time)
    else if (kind === 'mosa') this.swim(time)
    else this.walk(dt, time, speed0 / size)
  }

  private walk(dt: number, time: number, speed: number) {
    const { kind, legs, rest, bones: b, low, look, bend } = this, rex = kind === 'rex', neck = kind === 'longneck', lazy = time * (neck ? 0.35 : 0.7) + this.odd * 40
    const long = legs[0].hip.y, brisk = clamp(speed / (long * 2.2), 0, 1), go = clamp(speed / (long * 0.18), 0, 1)
    // How long a foot stays down, how far it swings, and how often. Above a trot there is a moment with no foot on the ground.
    const down = lerp(rex ? 0.62 : 0.68, rex ? 0.36 : 0.42, brisk), half = long * lerp(rex ? 0.26 : 0.2, rex ? 0.6 : 0.42, brisk), every = Math.max(rex ? 0.44 : long * 0.17, speed > 0.05 ? (2 * half) / (down * speed) : 1e9)
    this.stride = (this.stride + dt / every) % 1
    const p = this.stride, beat = Math.sin(p * TAU), twice = Math.cos(p * TAU * 2 + 0.6), breath = Math.sin(lazy * 1.7)
    const bob = go * (rex ? lerp(0.05, 0.2, brisk) : long * lerp(0.008, 0.03, brisk)) * twice - (rex ? 0.12 + 0.28 * brisk : 0.02), lean = (rex ? -0.05 * brisk : 0) + this.rear * 0.24 + breath * 0.006, sway = beat * go * (rex ? 0.1 : 0.05), roll = beat * go * (rex ? 0.07 : 0.035)
    b.hips.position.set(rest.hips.x, rest.hips.y + bob, rest.hips.z)
    b.hips.rotation.set(lean, sway, roll)
    if (rex) {
      this.turn('belly', 0.02 * breath, -sway * 0.6 + bend * 0.25, -roll * 0.5)
      this.turn('chest', 0.03 * breath + this.rear * 0.1, -sway * 0.7 + bend * 0.3, -roll * 0.5)
      this.turn('neck', -lean * 0.5 - low * 0.5, bend * 0.2 + look * 0.25); this.turn('neck1', -low * 0.35 + this.rear * 0.1, look * 0.25); this.turn('neck2', -low * 0.3 + twice * 0.03 * go, look * 0.25)
      this.turn('head', -lean * 0.5 + 0.02 - twice * 0.05 * go - low * 0.1, look * 0.25, -sway * 0.4)
      // The jaw rests open in the model
      this.turn('jaw', 0.5 - 0.62 * this.mouth)
      for (const s of ['L', 'R']) { this.turn(`arm${s}`, -0.25 + 0.12 * Math.sin(lazy * 3 + (s === 'L' ? 0 : 2)) + brisk * 0.12 * twice); this.turn(`hand${s}`, 0.45 + 0.1 * Math.sin(lazy * 4)) }
    } else {
      this.turn('chest', -lean * 0.4, -sway * 1.4 + bend * 0.4, -roll * 1.4)
      if (neck) {
        // From the leaves of the trees down to the water
        const ids = ['neck', 'neck1', 'neck2', 'neck3', 'neck4'], wave = Math.sin(lazy) * 0.05
        ids.forEach((id, i) => this.turn(id, -low * [0.34, 0.42, 0.34, 0.2, 0.05][i] + Math.sin(lazy * 0.8 - i * 0.5) * 0.02 + twice * go * 0.012, look * 0.2 + wave * (0.5 + i * 0.25) + bend * 0.12))
        this.turn('head', low * 0.2 + Math.sin(lazy * 3) * 0.04, look * 0.1)
      } else {
        this.turn('neck', -low * 0.42 + twice * 0.03 * go, look * 0.45 + bend * 0.15)
        this.turn('head', -low * 0.4 - twice * 0.05 * go + breath * 0.02 + (low > 0.6 ? Math.sin(time * 5 + this.odd * 9) * 0.05 : 0), look * 0.55, sway * 0.5)
      }
    }
    // The tail follows late, joint after joint, and leans against the curve
    for (let i = 1; b[`tail${i}`]; i++) this.turn(`tail${i}`, (rex ? -lean * 0.4 : 0) + Math.sin(lazy * 0.9 - i * 0.7) * 0.02 - twice * go * 0.02, -sway * 0.35 * Math.cos(i * 0.5) + Math.sin(lazy - i * 0.6) * (neck ? 0.06 : 0.09) * (1 - 0.5 * brisk) + Math.sin(p * TAU - i * 0.7) * go * 0.07 - bend * 0.14)

    HIPS.copy(b.hips.position)
    const chest = b.chest, yawOf = b.hips.rotation.y
    for (const l of legs) {
      const u = (p + l.phase) % 1, planted = u < down, k = planted ? u / down : (u - down) / (1 - down), ease = k * k * (3 - 2 * k)
      const along = planted ? lerp(-half, half, k) : lerp(half, -half, ease), lift = planted ? 0 : Math.sin(k * Math.PI) * long * (rex ? lerp(0.12, 0.3, brisk) : lerp(0.07, 0.16, brisk))
      // The sole, and from there back up to the ankle
      const tilt = go * (planted ? -(rex ? 0.5 : 0.3) * brisk * Math.max(0, k - 0.6) * 2.5 : -Math.sin(Math.min(1, k * 1.25) * Math.PI) * (rex ? 0.75 : 0.5))
      t.set(l.sole.x * (rex ? 1 - 0.35 * brisk : 1), l.sole.y + lift * go, l.sole.z + along * go)
      if (l.toes) { v.copy(l.ankle).sub(rest[l.toes.name.slice(4)]); const c = Math.cos(tilt), s = Math.sin(tilt); t.y += v.y * c + v.z * s * -1; t.z += v.z * c + v.y * s; t.x += v.x }
      // Into the space of what the leg hangs on
      e.set(b.hips.rotation.x, b.hips.rotation.y, b.hips.rotation.z)
      t.sub(HIPS).applyQuaternion(q.setFromEuler(e).invert())
      let nod = b.hips.rotation.x
      if (l.front) {
        t.sub(CHEST.copy(rest.chest).sub(rest.hips)); t.applyQuaternion(q.setFromEuler(e.set(chest.rotation.x, chest.rotation.y, chest.rotation.z)).invert()).add(rest.chest); nod += chest.rotation.x
      } else t.add(rest.hips)
      const dy = t.y - l.hip.y, dz = t.z - l.hip.z, uy = l.knee.y - l.hip.y, uz = l.knee.z - l.hip.z, ly = l.ankle.y - l.knee.y, lz = l.ankle.z - l.knee.z, A = Math.hypot(uy, uz), B = Math.hypot(ly, lz)
      const D = clamp(Math.hypot(dy, dz), Math.abs(A - B) + 0.05, (A + B) * 0.998), line = pitch(dy, dz), was = pitch(l.ankle.y - l.hip.y, l.ankle.z - l.hip.z), knee = Math.sign(near(pitch(uy, uz) - was)) || 1
      const up = line + knee * Math.acos(clamp((A * A + D * D - B * B) / (2 * A * D), -1, 1)), ky = Math.sin(up) * A, kz = -Math.cos(up) * A, below = pitch(Math.sin(line) * D - ky, -Math.cos(line) * D - kz)
      const hipTurn = near(up - pitch(uy, uz)), kneeTurn = near(below - pitch(ly, lz) - hipTurn)
      l.upper.rotation.set(hipTurn, 0, clamp(Math.atan2(t.x - l.ankle.x, long), -0.3, 0.3))
      l.lower.rotation.set(kneeTurn, 0, 0)
      const level = -(nod + hipTurn + kneeTurn)
      l.foot.rotation.set(level + tilt, -yawOf * 0.7, 0)
      if (l.toes) l.toes.rotation.set(-tilt * (planted ? 1 : 0.35), 0, 0)
    }
  }

  /** Wing beats: 0 glides, 1 beats hard. */
  beat = 0.5
  private fly(time: number) {
    const a = time * 5.2 + this.odd * 40, k = this.beat, up = Math.sin(a) * 0.5 * k, late = Math.sin(a - 0.9) * 0.36 * k, last = Math.sin(a - 1.6) * 0.3 * k
    for (const s of ['L', 'R']) {
      const side = Math.sign(this.rest[`arm${s}`].x)
      this.turn(`arm${s}`, 0, 0, side * (up + 0.1)); this.turn(`fore${s}`, 0, 0, side * (late * 0.6 - 0.05)); this.turn(`wrist${s}`, 0, 0, side * late * 0.5); this.turn(`tip${s}`, 0, 0, side * last); this.turn(`tipp${s}`, 0, 0, side * last)
      this.turn(`leg${s}`, -0.08 * Math.cos(a) * k)
    }
    this.bones.chest.position.y = this.rest.chest.y - Math.cos(a - 0.5) * 0.16 * k
    this.turn('neck', 0.05 * Math.cos(a) * k, this.look * 0.4); this.turn('head', -0.06 * Math.cos(a) * k, this.look * 0.6)
    this.turn('jaw', -this.mouth * 0.4)
  }

  /** How steeply the way goes up, for each distance ahead of the middle of the body. A jumping body bends along its way through the air. */
  way: (ahead: number) => number = () => 0
  private swim(time: number) {
    const a = time * 5, mid = this.way(0), pitch = (id: string) => this.way(-this.rest[id].z * 1.12 * this.size), neck = pitch('neck'), tail = [mid, 1, 2, 3, 4, 5].map((v, i) => i ? pitch(`tail${v}`) : v)
    this.turn('neck', neck - mid, Math.sin(a + 0.8) * 0.05 + this.look * 0.5); this.turn('head', pitch('head') - neck + this.mouth * 0.22, Math.sin(a + 1.2) * 0.06 + this.look * 0.5)
    this.turn('jaw', -this.mouth * 0.62)
    for (let i = 1; i <= 5; i++) this.turn(`tail${i}`, tail[i] - tail[i - 1], Math.sin(a - i * 0.75) * (0.07 + i * 0.035))
    for (const s of ['L', 'R']) { const side = Math.sign(this.rest[`fin${s}`].x); this.turn(`fin${s}`, 0.15 * Math.sin(a), 0, side * (0.15 + 0.3 * Math.sin(a * 0.8))); this.turn(`tip${s}`, 0, 0, side * 0.3 * Math.sin(a * 0.8 - 0.8)); this.turn(`back${s}`, 0, 0, side * 0.25 * Math.sin(a * 0.8 + 1)) }
  }
}
