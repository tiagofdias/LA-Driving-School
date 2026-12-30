import { AdditiveBlending, DataTexture, DoubleSide, FloatType, Group, Mesh, NearestFilter, RedFormat, ShaderMaterial, SRGBColorSpace, Vector2, Vector3, Vector4, type BufferGeometry, type MeshStandardMaterial, type Texture } from 'three'
import { gltf } from './assets'
import { photo } from './build'
import type { P2 } from './map'
import type { Pose } from './physics'
import { COMMON, END, LAMPS, shared } from './shared'

/** The mansion stands far away from the city. Only one of its rooms is there at a time, always around this point. */
export const X = 8000
export type RoomId = 'stables' | 'armoury' | 'smoking_room' | 'billiards_room' | 'great_drawing_room' | 'picture_gallery' | 'dining_room' | 'morning_room'
type V3 = [number, number, number]
/** A red beam from one point to another. `swing` moves it: along which axis, how far, how fast, and where it starts. */
export interface Beam { a: V3; b: V3; swing?: [axis: 0 | 1 | 2, far: number, speed: number, start: number] }
/** Somebody with a flashlight: where they walk, how long they stop there (or how late they come, once the alarm is on), or where they sit and sleep. */
export interface Post { way: P2[]; wait?: number; doze?: number }
export interface Plan {
  id: RoomId
  /** Where the thief comes in, and what has to be reached. */
  enter: Pose
  exit: { x: number; z: number; r: number }
  guards: Post[]
  beams: Beam[]
  hint: string
}
const across = (z: number, x0: number, x1: number, y: number, swing?: Beam['swing']): Beam => ({ a: [x0, y, z], b: [x1, y, z], swing })
const post = (x: number, z: number, swing?: Beam['swing']): Beam => ({ a: [x, 0.02, z], b: [x, 3.4, z], swing })
/** All places in metres from the middle of the room, with north up, like the city. */
export const PLANS: Plan[] = [
  { id: 'stables', enter: { x: 0.35, z: -1.55, yaw: Math.PI }, exit: { x: 3.62, z: -0.15, r: 0.55 }, guards: [{ way: [[1.6, 0.2], [-3.4, 1.6]], wait: 2.2 }], beams: [], hint: 'Stay out of the flashlight. The way on is the door with light under it' },
  { id: 'armoury', enter: { x: -1.7, z: 3, yaw: 0 }, exit: { x: 2.65, z: -0.35, r: 0.6 }, guards: [{ way: [[1.7, 1.5], [1.9, -1.9], [-1.9, -1.9], [-1.9, 1.5]], wait: 0.9 }], beams: [], hint: 'Follow behind the guard. Those who crouch are harder to see' },
  { id: 'smoking_room', enter: { x: -1.7, z: 1.5, yaw: -Math.PI / 2 }, exit: { x: -0.25, z: -2.45, r: 0.5 }, guards: [{ way: [[0.68, -2.3]], doze: 2.6 }], beams: [], hint: 'He sleeps next to the door. Crouch, or he hears your steps' },
  { id: 'billiards_room', enter: { x: 0, z: 3.3, yaw: 0 }, exit: { x: -0.75, z: -3.45, r: 0.55 }, guards: [{ way: [[-1.2, 1.2], [-1.2, -2.4], [1.25, -2.4], [1.25, 1.2]], wait: 1 }, { way: [[1.25, -2.4], [1.25, 1.2], [-1.2, 1.2], [-1.2, -2.4]], wait: 1 }], beams: [], hint: 'Two of them now. Stay low, with the billiard table between you' },
  {
    id: 'great_drawing_room', enter: { x: -1.4, z: 4.75, yaw: 0 }, exit: { x: -1.45, z: -4.65, r: 0.6 }, guards: [],
    beams: [across(2.7, -2.7, 3, 1.28), post(-1.5, 1.3, [0, 1.1, 0.95, 0]), post(0.9, 1.3, [0, 1.1, 0.95, 0.5]), across(-0.5, -2.7, 3, 1.18, [2, 0.75, 0.8, 1]), post(-1.9, -2.4, [0, 0.75, 1.15, 0]), post(-0.3, -2.4, [0, 0.75, 1.15, 0]), across(-3.5, -2.6, 0.3, 1.25)],
    hint: 'Do not touch the beams. Crouch under the flat ones, and time the others',
  },
  {
    id: 'picture_gallery', enter: { x: 0.5, z: 8.1, yaw: 0 }, exit: { x: 2.55, z: -1.4, r: 0.6 }, guards: [{ way: [[-2, 4.6], [-2, -5.2], [1.9, -5.2], [1.9, 5]], wait: 1.2 }],
    beams: [across(1.4, 0.75, 3.7, 1.22), post(1.9, 0.35, [0, 1, 0.95, 0]), post(1.9, -3.2, [0, 1, 0.95, 0.5]), across(-4.1, 0.75, 3.5, 1.22)],
    hint: 'There she is: the lady with the book, on the right',
  },
  { id: 'dining_room', enter: { x: -1.75, z: 3.9, yaw: 0 }, exit: { x: -1.8, z: -3.55, r: 0.6 }, guards: [{ way: [[1.9, -3.2]], wait: 0.5 }, { way: [[-1.7, 4]], wait: 1.7 }], beams: [], hint: 'Run! Around the table, to the door on the other side' },
  { id: 'morning_room', enter: { x: -2.45, z: -0.1, yaw: -Math.PI / 2 }, exit: { x: 1.45, z: 0.25, r: 0.45 }, guards: [{ way: [[-2.5, -0.1]], wait: 1.3 }, { way: [[0.1, -2.7]], wait: 0.2 }], beams: [], hint: 'All doors are taken. There is still the window' },
]
/** The painting: on the east wall of the gallery, 1.7 metres wide. And the way out of the gallery once it is gone. */
export const PRIZE = { x: 3.36, y: 1.885, z: -1.408, w: 1.68, h: 1.66 }
export const STAIRS = { x: -3.05, z: -6.9, r: 0.7 }

/** The floor of one room: 0 is free, 1 is as high as a table, 2 is higher than the eyes. */
export class Floor {
  private readonly cells: Uint8Array
  /** The same, but cells closer to something than a pair of shoulders count as taken. */
  private readonly wide: Uint8Array
  constructor(private readonly x: number, private readonly z: number, readonly w: number, readonly h: number, private readonly cell: number, map: string) {
    const bits = Uint8Array.from(atob(map), (c) => c.charCodeAt(0)), R = 2
    this.cells = Uint8Array.from({ length: w * h }, (_, i) => (bits[i >> 2] >> ((i & 3) * 2)) & 3)
    // Single dots are dust in the scan
    const { cells } = this, raw = cells.slice()
    for (let i = 0; i < raw.length; i++) if (raw[i] && ![i - 1, i + 1, i - w, i + w].some((k) => raw[k])) cells[i] = 0
    this.wide = Uint8Array.from({ length: w * h }, (_, i) => {
      const cx = i % w, cz = Math.floor(i / w)
      for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) if (a * a + b * b <= R * R + 1 && this.cellAt(cx + a, cz + b)) return 1
      return 0
    })
  }
  private cellAt(cx: number, cz: number) { return cx < 0 || cz < 0 || cx >= this.w || cz >= this.h ? 2 : this.cells[cz * this.w + cx] }
  private index(x: number, z: number) { return [Math.floor((x - this.x) / this.cell), Math.floor((z - this.z) / this.cell)] as const }
  at(x: number, z: number) { return this.cellAt(...this.index(x, z)) }
  /** Somebody can stand here. */
  free(x: number, z: number) { const [a, b] = this.index(x, z); return a >= 0 && b >= 0 && a < this.w && b < this.h && !this.wide[b * this.w + a] }
  /** The closest place where somebody can stand. */
  clear(x: number, z: number): P2 {
    if (this.free(x, z)) return [x, z]
    for (let r = 0.08; r < 2.4; r += 0.08) for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (this.free(px, pz)) return [px, pz] }
    return [x, z]
  }
  /** Goes from one place towards another, and along whatever is in the way. */
  slide(x: number, z: number, dx: number, dz: number): P2 {
    const n = Math.ceil(Math.hypot(dx, dz) / 0.05)
    for (let i = 0; i < n; i++) {
      const a = dx / n, b = dz / n
      if (this.free(x + a, z + b)) { x += a; z += b } else if (this.free(x + a, z)) x += a; else if (this.free(x, z + b)) z += b
      // Round corners: a little to the side is often enough
      else { const l = Math.hypot(a, b) || 1, s = 0.06, px = (-b / l) * s, pz = (a / l) * s; if (this.free(x + a + px, z + b + pz)) { x += a + px; z += b + pz } else if (this.free(x + a - px, z + b - pz)) { x += a - px; z += b - pz } else break }
    }
    return [x, z]
  }
  /** Can somebody see from one place to the other? Who is `low` can hide behind a table. */
  sees(ax: number, az: number, bx: number, bz: number, low: boolean) {
    const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.07)
    for (let i = 3; i < n - 2; i++) { const v = this.at(ax + ((bx - ax) * i) / n, az + ((bz - az) * i) / n); if (v === 2 || (low && v === 1)) return false }
    return true
  }
  /** How far light gets in one direction before a wall. */
  reach(x: number, z: number, dx: number, dz: number, far: number) {
    for (let d = 0.35; d < far; d += 0.09) if (this.at(x + dx * d, z + dz * d) === 2) return d + 0.12
    return far
  }
  private line(ax: number, az: number, bx: number, bz: number) {
    const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.06)
    for (let i = 1; i < n; i++) if (!this.free(ax + ((bx - ax) * i) / n, az + ((bz - az) * i) / n)) return false
    return true
  }
  /** The next place to walk to on the shortest way around all furniture. */
  step(x: number, z: number, tx: number, tz: number): P2 {
    [x, z] = this.clear(x, z); [tx, tz] = this.clear(tx, tz)
    if (this.line(x, z, tx, tz)) return [tx, tz]
    // Steps from the goal, so that the way can be read from here
    const { w, h, wide } = this, [gx, gz] = this.index(tx, tz), [sx, sz] = this.index(x, z), from = new Int32Array(w * h).fill(-1), queue = [gz * w + gx], start = sz * w + sx
    from[queue[0]] = queue[0]
    for (let k = 0; k < queue.length && from[start] < 0; k++) {
      const c = queue[k], cx = c % w
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        const n = c + a + b * w
        if (cx + a < 0 || cx + a >= w || n < 0 || n >= w * h || from[n] >= 0 || wide[n]) continue
        from[n] = c
        queue.push(n)
      }
    }
    if (from[start] < 0) return [x, z]
    let best: P2 = [x, z]
    for (let c = start, i = 0; i < 260 && from[c] !== c; i++) {
      c = from[c]
      const px = this.x + ((c % w) + 0.5) * this.cell, pz = this.z + (Math.floor(c / w) + 0.5) * this.cell
      if (i > 1 && i % 3 === 0 && !this.line(x, z, px, pz)) break
      best = [px, pz]
    }
    return best
  }
}

const SPAN = 64
/** How far each flashlight gets in every direction. The light and the eyes of the guards agree. */
const reaches = new DataTexture(new Float32Array(SPAN * 4).fill(99), SPAN, 4, RedFormat, FloatType)
reaches.minFilter = reaches.magFilter = NearestFilter
/** Half the angle of a flashlight, a little wider than what the guard notices. */
export const CONE = 0.5
export const own = {
  tShade: { value: reaches as Texture },
  /** The thief, whom nothing may hide from the camera. */
  uHero: { value: new Vector3() },
  /** Light under the door that leads on: x, z, strength. */
  uExit: { value: new Vector3() },
  /** The painting has left its place. */
  uGone: { value: 0 },
  /** The window of the morning room is broken. */
  uSmash: { value: 0 },
  /** Everyone who stands on the floor throws a soft shadow. */
  uFeet: { value: Array.from({ length: 5 }, () => new Vector2(1e5, 0)) },
}
/** Where a flashlight shines from and to. `floor` stops it at walls. */
export function shine(i: number, at: Vector3, yaw: number, down: number, power: number, floor: Floor) {
  const c = Math.cos(down)
  shared.uTorch.value[i].set(at.x, at.y, at.z, power)
  shared.uBeam.value[i].set(-Math.sin(yaw) * c, -Math.sin(down), -Math.cos(yaw) * c, yaw)
  const data = reaches.image.data as Float32Array
  if (power > 0) for (let k = 0; k < SPAN; k++) { const a = yaw + ((k + 0.5) / SPAN - 0.5) * 2 * (CONE + 0.1); data[i * SPAN + k] = floor.reach(at.x - X, at.z, -Math.sin(a), -Math.cos(a), 12) }
  reaches.needsUpdate = true
}

const surface = (map: Texture) => new ShaderMaterial({
  uniforms: { ...shared, ...own, tMap: { value: map } },
  vertexShader: 'varying vec2 vUv; varying vec3 vW, vN; void main() { vUv = uv; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: /* glsl */ `
    ${COMMON} ${LAMPS}
    uniform sampler2D tMap, tShade; uniform vec3 uHero, uExit; uniform float uGone, uSmash; uniform vec2 uFeet[5];
    varying vec2 vUv; varying vec3 vW, vN;
    void main() {
      vec3 p0 = vW;
      // Whatever stands between the camera and the thief turns into a fine screen
      vec3 ray = uHero - cameraPosition; float len = length(ray); ray /= len;
      vec3 rel = vW - cameraPosition; float t = dot(rel, ray), off = length(rel - ray * t);
      float thin = max(smoothstep(0.62, 0.34, off) * smoothstep(len - 0.35, len - 0.6, t), smoothstep(1.0, 0.45, length(rel)));
      if (thin > 0.0 && thin * 1.02 > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;
      // The hole in the window, with splinters around it
      if (uSmash > 0.0 && p0.x > ${(X + 2.45).toFixed(2)}) { vec2 g = (p0.zy - vec2(0.05, 1.42)) / vec2(0.44, 1.12); float at = atan(g.y, g.x); if (max(abs(g.x), abs(g.y)) < 0.8 + 0.2 * abs(fract(at * 3.7 + 0.3) * 2.0 - 1.0) * (0.5 + 0.5 * sin(at * 7.0))) discard; }
      vec3 c = texture2D(tMap, vUv).rgb, n = normalize(vN), p = vW;
      // An empty place on the wall, a little less faded than the rest
      vec2 q = abs(vec2(p.z - ${PRIZE.z.toFixed(3)}, p.y - ${PRIZE.y.toFixed(3)})) / vec2(${(PRIZE.w / 2 + 0.03).toFixed(3)}, ${(PRIZE.h / 2 + 0.03).toFixed(3)});
      if (uGone > 0.0 && max(q.x, q.y) < 1.0 && p.x > ${(X + 3).toFixed(1)}) { c = vec3(0.5, 0.29, 0.075) * (0.9 + 0.2 * texture2D(tNoise, vec2(p.z * 0.9, p.y * 0.06)).r) * mix(1.0, 0.8, smoothstep(0.93, 0.98, max(q.x, q.y))); n = vec3(-1.0, 0.0, 0.0); }
      float lum = dot(c, vec3(0.3, 0.59, 0.11));
      // Night: a little blue from outside, and the lamps of the house turned down low
      vec3 light = vec3(0.135, 0.165, 0.245) * (0.75 + 0.35 * n.y + 0.12 * n.x);
      vec3 color = c * light + c * smoothstep(0.42, 0.95, lum) * mix(vec3(0.55, 0.3, 0.12), vec3(0.2, 0.3, 0.5), smoothstep(-0.02, 0.12, c.b - c.r)) * 0.95;
      vec3 lit = vec3(0.0);
      for (int i = 0; i < 4; i++) {
        if (uTorch[i].w <= 0.0) continue;
        vec3 to = p - uTorch[i].xyz; float a = atan(-to.x, -to.z) - uBeam[i].w; a = mod(a + 3.14159265, 6.2831853) - 3.14159265;
        float k = a / ${(2 * (CONE + 0.1)).toFixed(3)} + 0.5; if (k < 0.0 || k > 1.0) { if (length(to.xz) > 0.5) continue; k = 0.5; }
        float s = k * ${SPAN.toFixed(1)} - 0.5, f = fract(s), d = length(to.xz);
        float near = texelFetch(tShade, ivec2(clamp(floor(s), 0.0, ${(SPAN - 1).toFixed(1)}), i), 0).r, next = texelFetch(tShade, ivec2(clamp(floor(s) + 1.0, 0.0, ${(SPAN - 1).toFixed(1)}), i), 0).r;
        lit += torch(i, p, n) * mix(smoothstep(near + 0.12, near - 0.05, d), smoothstep(next + 0.12, next - 0.05, d), f);
      }
      // Light under the door
      vec2 e = p.xz - uExit.xy; lit += vec3(1.0, 0.62, 0.26) * uExit.z * exp(-dot(e, e) * 1.6 - max(p.y, 0.0) * 3.2) * (0.8 + 0.2 * sin(uTime * 2.2));
      lit += alarmed(p, n) + fill(p, n);
      float shade = 1.0;
      if (p.y < 0.16) for (int i = 0; i < 5; i++) { vec2 v = p.xz - uFeet[i]; shade *= 1.0 - 0.62 * exp(-dot(v, v) * 9.0); }
      gl_FragColor = vec4((color + c * lit) * shade, 1.0);
      ${END}
    }`,
})

export interface Room { group: Group; floor: Floor; free(): void }
/** Brings in one room. Weaker devices get a smaller photo. */
export async function loadRoom(id: RoomId): Promise<Room> {
  const { scene } = await gltf.loadAsync(`${import.meta.env.BASE_URL}models/palace/${id}.glb`), group = new Group(), meshes: Mesh[] = []
  scene.updateMatrixWorld(true)
  let floor: Floor | null = null
  scene.traverse((o) => {
    if (o.userData.map) { const { x, z, w, h, cell, map } = o.userData as { x: number; z: number; w: number; h: number; cell: number; map: string }; floor = new Floor(x, z, w, h, cell, map) }
    if ((o as Mesh).isMesh) meshes.push(o as Mesh)
  })
  const freed: (() => void)[] = []
  for (const m of meshes) {
    const map = (m.material as MeshStandardMaterial).map!
    if (matchMedia('(pointer: coarse)').matches) { const big = map.image as ImageBitmap; map.image = await createImageBitmap(big, { resizeWidth: 2048, resizeHeight: 2048, resizeQuality: 'medium' }); big.close(); map.needsUpdate = true }
    map.anisotropy = 8
    const mesh = new Mesh(m.geometry as BufferGeometry, surface(map))
    mesh.applyMatrix4(m.matrixWorld)
    mesh.frustumCulled = false
    group.add(mesh)
    freed.push(() => { mesh.geometry.dispose(); (mesh.material as ShaderMaterial).dispose(); map.dispose(); (map.image as ImageBitmap).close?.() })
  }
  group.position.x = X
  group.visible = false
  return { group, floor: floor!, free: () => { group.removeFromParent(); for (const f of freed) f() } }
}
export const loadPainting = async () => { const t = await photo('painting'); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t }

/** Things that only add light: the beam of a flashlight in the dust, a laser, and how much a guard has noticed. */
const air = (vertex: string, fragment: string, extra: Record<string, { value: unknown }> = {}) => new ShaderMaterial({
  uniforms: { ...shared, ...extra }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
  vertexShader: `${COMMON} varying vec2 vUv; varying vec3 vW, vN; uniform vec4 uAt; void main() { vUv = uv; vN = mat3(modelMatrix) * normal; ${vertex} }`,
  fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vW, vN; uniform vec4 uAt; void main() { ${fragment} ${END} }`,
})
const stand = 'vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;'
export const dust = () => air(stand, /* glsl */ `
  float far = 1.0 - vUv.y, edge = pow(abs(dot(normalize(vN), normalize(cameraPosition - vW))), 1.6);
  float motes = texture2D(tNoise, vW.xz * 0.35 + vec2(uTime * 0.02, vW.y * 0.4)).r;
  gl_FragColor = vec4(vec3(1.0, 0.95, 0.84) * edge * pow(1.0 - far, 1.5) * (0.35 + 0.9 * motes) * 0.13 * uAt.w * smoothstep(0.3, 1.2, length(cameraPosition - vW)), 1.0);`, { uAt: { value: new Vector4(0, 0, 0, 1) } })
export const laser = () => air(stand, /* glsl */ `
  float edge = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
  gl_FragColor = vec4((vec3(1.0, 0.03, 0.02) * pow(edge, 2.5) * 1.1 + vec3(1.0, 0.55, 0.45) * pow(edge, 26.0) * 3.0) * uAt.w * (0.88 + 0.12 * sin(uTime * 9.0 + vUv.y * 40.0)), 1.0);`, { uAt: { value: new Vector4(0, 0, 0, 1) } })
/** A ring over the head of a guard that fills up: white first, then red. */
export const notice = () => {
  const m = air('vec4 v = viewMatrix * vec4(uAt.xyz, 1.0); v.xy += position.xy; vW = uAt.xyz; gl_Position = projectionMatrix * v;', /* glsl */ `
    vec2 q = vUv * 2.0 - 1.0; float r = length(q), a = atan(q.x, q.y) / 6.2831853 + 0.5, k = uAt.w;
    float ring = smoothstep(0.09, 0.05, abs(r - 0.82)), full = step(fract(a + 0.5), k);
    float mark = k > 0.62 ? smoothstep(0.1, 0.06, abs(q.x) + max(0.0, -q.y - 0.05) * 0.12) * step(-0.18, q.y) * step(q.y, 0.52) + smoothstep(0.12, 0.08, length(q - vec2(0.0, -0.42)))
      : smoothstep(0.07, 0.03, abs(length(q - vec2(0.0, 0.22)) - 0.24)) * step(-0.05, q.x + max(q.y - 0.22, 0.0) * 9.0) + smoothstep(0.07, 0.04, abs(q.x)) * step(-0.24, q.y) * step(q.y, 0.0) + smoothstep(0.1, 0.06, length(q - vec2(0.0, -0.42)));
    vec3 tint = mix(vec3(1.0, 0.95, 0.85), vec3(1.0, 0.08, 0.04), smoothstep(0.45, 0.75, k));
    gl_FragColor = vec4(tint * (ring * (0.18 + 0.82 * full) + min(mark, 1.0)) * 1.3 * smoothstep(0.01, 0.06, k), 1.0);`, { uAt: { value: new Vector4() } })
  m.depthTest = false
  return m
}
