import {
  AdditiveBlending, BufferAttribute, CircleGeometry, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, InstancedBufferAttribute, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, Shape,
  SphereGeometry, TorusGeometry, TubeGeometry, CatmullRomCurve3, Vector2, Vector3, Vector4, type BufferGeometry, type DataArrayTexture, type Material, type Object3D, type Texture,
} from 'three'
import { PLANS } from '../content'
import type { Era } from './era'
import { breathe, canvas, fitText, place, printed, seeded, wrapText, FONT } from './build'
import type { P2 } from './map'
import { coordinates, world } from './materials'
import { corners } from './physics'
import { deskWall, lessonsBoard, priceBoard, questionsBoard } from './places'
import { dress } from './props'
import { COMMON, END, shared } from './shared'
import { BUMP, Timber } from './timber'

/** Where this world lies, how much larger everything is than it should be, and how large the room is. */
export const X = 9000, K = 40, HALF = { x: 160, z: 132, y: 108 }
/** The front desk, its height, and the seat of the sofa next to it. */
export const DESK = { x0: -150, x1: -14, z0: 50, z1: 100, y: 30 }
export const SOFA = { x0: -7, x1: 76, z0: 60, z1: 97, seat: 16.6 }
/** The blanket that hangs down from the sofa: a way to the floor. */
export const THROW = { x0: 27, x1: 57, z0: 29, z1: 64 }
/** The wedge at the end of the desk. */
export const RAMP = { x0: -31, x1: -15, z0: 65, z1: 83, y: 4.4 }
/** The play set that the car comes out of, the robot's dock, and where the steam comes down. */
export const TOY = { x: -139, z: 74 }, DOCK = { x: -146, z: -112 }, STEAM = { x: 112, z: -70 }

/** Tiles of room.webp, in the order of scripts/build-room.py. */
const T = { floor: 0, desk: 1, rug: 2, cord: 3, none: 4 }, SIZES = [52, 42, 20, 9], UPRIGHT = new Set<number>()
const timber = () => new Timber(SIZES, UPRIGHT)

/** Dark spots on the ground below the car and the cat, where no light gets to: x, z, yaw, height. */
export const under = { uToy: { value: new Vector4(0, 0, 0, -99) }, uPaws: { value: new Vector4(0, 0, 0, -99) } }
/** `sheet` also hangs on the material itself, so that whoever uploads textures ahead of time finds it. */
const roomy = (sheet: { value: DataArrayTexture }) => Object.assign(world(new MeshStandardMaterial({ roughness: 0.85 }), 'room', {
  uniforms: { tRoom: sheet, ...under },
  both: 'varying vec3 vC; varying vec4 vFx; varying vec2 vBoard;',
  vertexHead: 'attribute vec3 aColor; attribute vec4 aFx;',
  vertex: 'vC = aColor; vFx = aFx; vBoard = uv;',
  head: `precision highp sampler2DArray; uniform sampler2DArray tRoom; uniform vec4 uToy, uPaws; float high; vec2 slope; ${BUMP}
    float shade(vec4 who, vec2 half_, float soft) { vec2 q = vW.xz - who.xy; float c = cos(who.z), s = sin(who.z); q = abs(vec2(c * q.x - s * q.y, s * q.x + c * q.y)) - half_; return smoothstep(soft, -soft, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0)) * smoothstep(soft * 1.2, 0.0, abs(vW.y - who.w)); }`,
  albedo: /* glsl */ `
    float worn = texture2D(tNoise, vW.xz * 0.021 + vW.y * vec2(0.013, 0.023)).r, fine = texture2D(tNoise, vW.xz * 0.43 + vW.y * 0.31).g, far = length(vViewPosition), gloss = 0.0;
    if (vFx.y < 3.5) {
      float leaf = floor(vFx.y + 0.5);
      vec4 board = texture(tRoom, vec3(vBoard, leaf));
      high = board.a;
      const float E = 0.003;
      slope = (vec2(texture(tRoom, vec3(vBoard + vec2(E, 0.0), leaf)).a, texture(tRoom, vec3(vBoard + vec2(0.0, E), leaf)).a) - high) / E;
      diffuseColor.rgb = board.rgb * vC * (0.86 + 0.28 * worn);
      // Up close wood has pores and cloth has threads, finer than any picture of it
      float close = smoothstep(26.0, 4.0, far);
      if (leaf < 1.5) { float pore = texture2D(tNoise, vBoard * vec2(1.7, 31.0)).g; diffuseColor.rgb *= 1.0 + close * 0.8 * (pore - 0.5); gloss = 0.24 * (pore - 0.5) + 0.2 * (fine - 0.5); }
      else { float thread = texture2D(tNoise, vBoard * 7.0).g; diffuseColor.rgb *= 1.0 + close * 0.7 * (thread - 0.5); }
    } else { high = 0.0; diffuseColor.rgb = vC * (0.93 + 0.14 * worn) * (0.97 + 0.06 * fine); gloss = 0.1 * (fine - 0.5); }`,
  surface: 'roughnessFactor = clamp(vFx.z + gloss, 0.05, 1.0); metalnessFactor = vFx.w;',
  normal: 'if (vFx.y < 3.5) { normal = bumped(normal, -vViewPosition, slope * (vFx.y > 2.5 ? 0.5 : vFx.y > 1.5 ? 0.25 : 0.1) * smoothstep(170.0, 20.0, far), vBoard); N = inverseTransformDirection(normal, viewMatrix); }',
  light: /* glsl */ `
    float dark = 1.0 - 0.8 * shade(uToy, vec2(0.75, 1.9), 0.75) * step(0.3, N.y);
    dark *= 1.0 - 0.55 * shade(uPaws, vec2(2.6, 8.5), 5.0) * step(0.3, N.y);
    reflectedLight.indirectDiffuse *= dark * (vFx.y > 1.5 && vFx.y < 3.5 ? 0.6 + 0.6 * high : 1.0);
    reflectedLight.indirectSpecular *= dark;
    // Light from the windows gets weaker towards the back of the room
    reflectedLight.indirectDiffuse *= 0.72 + 0.5 * smoothstep(120.0, -120.0, vW.z);
    totalEmissiveRadiance += vC * vFx.x;`,
}), { sheet: sheet.value })

/** Something a car can stand on, or bump into. `top` gives its height where it is not level. */
export interface Block { box: P2[]; y0: number; y1: number; top?: (x: number, z: number) => number; soft?: boolean }
/** Small things that fly when they are hit. */
export interface Bit { body: Object3D; r: number; home: Matrix4; on: boolean; v: Vector3; spin: Vector3; rest: number }

const smooth = (a: number, b: number, v: number) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k) }
/** How high the blanket lies: over the edge of the seat, and then down in one long slope. */
export const throwAt = (z: number) => { const k = (z - THROW.z0) / (SOFA.z0 - THROW.z0); return k >= 1 ? SOFA.seat + 0.25 : Math.max(0, 0.05 + (SOFA.seat + 0.2) * (k * 0.75 + smooth(0, 1, k) * 0.25)) }

const soft = () => {
  const m = new ShaderMaterial({ uniforms: shared, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 vUv; void main() { vec2 q = abs(vUv - 0.5) * 2.0; float k = smoothstep(1.0, 0.35, q.x) * smoothstep(1.0, 0.35, q.y); gl_FragColor = vec4(0.02, 0.012, 0.008, 0.6 * k); }' })
  m.polygonOffset = true
  m.polygonOffsetFactor = -2
  return m
}
/** Dusty light that falls in through a window. */
const beams = () => new ShaderMaterial({
  uniforms: shared, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
  vertexShader: 'varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
  fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vW; void main() { float n = texture2D(tNoise, vW.xy * 0.006 + vec2(uTime * 0.004, 0.0)).r, k = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x) * vUv.y * smoothstep(8.0, 60.0, length(cameraPosition - vW)); gl_FragColor = vec4(uSun * 0.04 * k * (0.45 + 1.1 * n), 1.0); ${END} }`,
})

/* ------------------------------------------------------------ small things */

const lathe = (points: [number, number][], sides = 40) => new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), sides)
const tube = (points: [number, number, number][], r: number, n = 40, closed = false) => new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p)), closed), n, r, 10, closed)
const page = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => canvas(w, h, (c) => { c.fillStyle = '#f7f4ec'; c.fillRect(0, 0, w, h); c.fillStyle = '#20242c'; draw(c) })

function mug(t: Timber, x: number, y: number, z: number, yaw: number, tint: string) {
  t.at(x, y, z, yaw)
  t.add(lathe([[0, 0.05], [1.35, 0.05], [1.5, 0.2], [1.62, 0.7], [1.66, 3.6], [1.6, 3.78], [1.5, 3.7], [1.48, 0.6], [0, 0.45]]), T.none, { tint, rough: 0.16 })
  t.add(new TorusGeometry(1.05, 0.24, 12, 30, Math.PI * 1.15).rotateZ(-Math.PI * 0.575).translate(1.45, 1.95, 0), T.none, { tint, rough: 0.16 })
  t.add(new CircleGeometry(1.5, 32).rotateX(-Math.PI / 2).translate(0, 3.05, 0), T.none, { tint: '#2a1509', rough: 0.08 })
}
/** Lies along z, tip ahead. */
function pencil(t: Timber, tint: string, long = 7) {
  const r = 0.15, c = (r0: number, r1: number, a: number, b: number, color: string, look = {}) => t.add(new CylinderGeometry(r1, r0, b - a, 6).rotateX(-Math.PI / 2).translate(0, r, -(a + b) / 2), T.none, { tint: color, rough: 0.4, ...look })
  c(r, r, 0, long - 0.7, tint); c(r, 0.045, long - 0.7, long - 0.12, '#d9b27c', { rough: 0.8 }); c(0.045, 0.008, long - 0.12, long, '#26262a')
  c(r * 1.05, r * 1.05, -0.35, 0, '#b9bcc0', { metal: 0.9, rough: 0.3 }); c(r * 0.95, r * 0.95, -0.75, -0.35, '#d97a80', { rough: 0.9 })
}
function book(t: Timber, x: number, y: number, z: number, yaw: number, w: number, h: number, d: number, tint: string) {
  t.at(x, y, z, yaw)
  t.box(-w / 2 + 0.12, w / 2 - 0.2, 0.16, h - 0.16, -d / 2 + 0.2, d / 2 - 0.2, T.none, { tint: '#efe8d8', rough: 0.95 })
  for (const [a, b] of [[0, 0.16], [h - 0.16, h]]) t.box(-w / 2, w / 2, a, b, -d / 2, d / 2, T.none, { tint, rough: 0.55 })
  t.box(-w / 2, -w / 2 + 0.16, 0, h, -d / 2, d / 2, T.none, { tint, rough: 0.55 })
}
/** Folded back, the way staplers lie about. */
function stapler(t: Timber, x: number, y: number, z: number, yaw: number) {
  t.at(x, y, z, yaw)
  t.box(-0.8, 0.8, 0, 0.35, -3.2, 3, T.none, { tint: '#17181b', rough: 0.5 })
  t.box(-0.5, 0.5, 0.35, 0.6, -2.8, 2.6, T.none, { tint: '#c4c8cc', metal: 0.9, rough: 0.25 })
  const s = new Shape(); s.moveTo(-3.3, 1.05); s.lineTo(-3.3, 1.7); s.quadraticCurveTo(-1, 2.5, 2.4, 2.1); s.quadraticCurveTo(3.1, 1.9, 3, 0.6); s.lineTo(2.2, 0.6)
  t.add(new ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 3 }).translate(0, 0, -0.75).rotateY(-Math.PI / 2), T.none, { tint: '#b3221f', rough: 0.22 })
}
const clip = () => tube([[0, 0, 0], [0, 0, 1.5], [0.35, 0, 1.75], [0.7, 0, 1.5], [0.7, 0, -0.35], [0.38, 0, -0.65], [0.08, 0, -0.35], [0.1, 0, 1.15], [0.35, 0, 1.35], [0.55, 0, 1.15], [0.52, 0, 0]], 0.05, 70)

/** The car wash of the play set. It looks exactly like the one in the city, which should make people think. */
export function washShell(t: Timber, tints = ['#0f8f8a', '#f4efe4', '#ffc72c']) {
  const [body, trim, stripe] = tints, L = 8
  for (const s of [-1, 1]) {
    t.box(s * 3.7 - 0.35, s * 3.7 + 0.35, 0, 4.6, -L, L, T.none, { tint: body, rough: 0.35 })
    t.box(s * 3.7 - 0.4, s * 3.7 + 0.4, 1.1, 1.5, -L - 0.05, L + 0.05, T.none, { tint: stripe, rough: 0.35 })
    for (const e of [-1, 1]) t.box(s * 3.7 - 0.55, s * 3.7 + 0.55, 0, 5, e * L - 0.4, e * L + 0.4, T.none, { tint: trim, rough: 0.35 })
  }
  t.box(-4.2, 4.2, 4.6, 5.3, -L, L, T.none, { tint: body, rough: 0.35 })
  for (const e of [-1, 1]) t.box(-4.5, 4.5, 4.4, 5.8, e * L - 0.45, e * L + 0.45, T.none, { tint: trim, rough: 0.35 })
  for (let i = 0; i < 6; i++) t.box(-3.2, 3.2, 4.48, 4.6, -L + 1.6 + i * 2.6 - 0.18, -L + 1.6 + i * 2.6 + 0.18, T.none, { tint: '#eafcff', glow: 1.4 })
}
export const washBoard = (toy: boolean) => canvas(1024, 256, (c) => {
  c.fillStyle = toy ? '#f4efe4' : '#0c3f4c'; c.fillRect(0, 0, 1024, 256)
  c.fillStyle = toy ? '#0f8f8a' : '#ffffff'; c.textAlign = 'center'; fitText(c, 'Tiny Bubbles', 512, 128, 940, 128, 850)
  c.fillStyle = toy ? '#c4462c' : '#ffc72c'; fitText(c, toy ? 'Play set. Ages 3 and up' : 'Hand wash $9. Some shrinkage may occur', 512, 212, 960, 60, 650)
})

/** The robot that cleans the floor at night. Its nose points along -z. */
export function robot() {
  const g = new Group(), t = timber()
  t.add(lathe([[0, 0.25], [6.2, 0.25], [6.8, 0.6], [6.95, 1.6], [6.8, 2.9], [6.3, 3.3], [0, 3.35]], 56), T.none, { tint: '#1b1d21', rough: 0.28 })
  t.add(new TorusGeometry(6.96, 0.16, 8, 60).rotateX(Math.PI / 2).translate(0, 1.75, 0), T.none, { tint: '#3b3e44', rough: 0.5 })
  t.add(new TorusGeometry(4.6, 0.07, 8, 60).rotateX(Math.PI / 2).translate(0, 3.35, 0), T.none, { tint: '#3a3e44', rough: 0.2, metal: 0.8 })
  t.add(new CylinderGeometry(1.7, 1.9, 0.95, 40).translate(0, 3.8, 1.6), T.none, { tint: '#2a2d32', rough: 0.25 })
  t.add(new CylinderGeometry(1.05, 1.15, 0.3, 36).translate(0, 3.45, -3.2), T.none, { tint: '#d7dade', rough: 0.2, metal: 0.7 })
  for (const s of [-1, 1]) t.add(new CylinderGeometry(1.4, 1.4, 0.9, 24).rotateZ(Math.PI / 2).translate(s * 4.6, 1.35, 0.6), T.none, { tint: '#101113', rough: 0.95 })
  // The big soft bumper with a ring of light, right where a car would drive into it
  const ring = new Mesh(new TorusGeometry(6.98, 0.2, 8, 48, Math.PI * 0.7).rotateX(Math.PI / 2).rotateY(Math.PI * 1.35 + Math.PI), new ShaderMaterial({ uniforms: { ...shared, uOn: { value: 0 } }, vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `${COMMON} uniform float uOn; void main() { float k = uOn > 0.5 ? 1.0 : 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * 3.2), 2.0); gl_FragColor = vec4(mix(vec3(1.0, 0.45, 0.08), vec3(0.1, 1.0, 0.45), uOn) * k * 2.2, 1.0); ${END} }` }))
  ring.position.y = 1.15
  return { group: g, parts: t, ring }
}

/* ---------------------------------------------------------------- the room */

export interface Room { era: Era; blocks: Block[]; cover: { x0: number; x1: number; z0: number; z1: number }[]; bits: Bit[]; vacuum: Group; light: { value: number }; asleep: { x: number; z: number; yaw: number } }

/** The inside of the school after closing time, forty times as large as it feels. */
export async function createRoom(sheet: { value: DataArrayTexture }, models: Group, street: Texture): Promise<Room> {
  const group = new Group(), still = new Group(), loose = new Group(), wood = roomy(sheet), t = timber(), rand = seeded(1938), blocks: Block[] = [], bits: Bit[] = [], cover: Room['cover'] = []
  group.position.x = X
  const flat = (x0: number, x1: number, z0: number, z1: number): P2[] => [[X + x0, z0], [X + x1, z0], [X + x1, z1], [X + x0, z1]]
  const block = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => { blocks.push({ box: flat(x0, x1, z0, z1), y0, y1 }) }
  const solid = (x: number, z: number, w: number, d: number, y0: number, y1: number, yaw = 0) => { blocks.push({ box: corners({ x: X + x, z, yaw }, w / 2, d / 2, d / 2), y0, y1 }) }
  const print = (map: Texture, w: number, h: number, x: number, y: number, z: number, yaw: number, flatly = false, lit = 0) => {
    const m = new Mesh(flatly ? new PlaneGeometry(w, h).rotateX(-Math.PI / 2) : new PlaneGeometry(w, h), printed(map, lit))
    m.position.set(x, y, z); m.rotation.y = yaw; m.receiveShadow = true
    if (flatly) { m.material.polygonOffset = true; m.material.polygonOffsetFactor = -1 }
    still.add(m)
    return m
  }
  const { x: RX, z: RZ, y: RY } = HALF

  await breathe()
  /* Floor, walls and the big windows to the street */
  t.box(-RX, RX, -1, 0, -RZ, RZ, T.floor, { rough: 0.36 })
  const wall = '#e4d8c4', trim = '#f3efe6', dark = '#1a1c20'
  t.box(-RX - 2, -RX, 0, RY, -RZ, RZ, T.none, { tint: wall }); t.box(RX, RX + 2, 0, RY, -RZ, RZ, T.none, { tint: wall }); t.box(-RX, RX, 0, RY, RZ, RZ + 2, T.none, { tint: '#d9c9ae' })
  t.box(-RX, RX, RY, RY + 2, -RZ - 2, RZ, T.none, { tint: '#efe8dc' })
  await breathe()
  for (const [x0, x1, z0, z1] of [[-RX, -RX + 0.6, -RZ, RZ], [RX - 0.6, RX, -RZ, RZ], [-RX, RX, RZ - 0.6, RZ]]) { t.box(x0, x1, 0, 4.6, z0, z1, T.none, { tint: '#006b54', rough: 0.4 }); t.box(x0, x1, 4.6, 5, z0, z1, T.none, { tint: trim, rough: 0.4 }) }
  const N0 = -RZ - 2, panes: [number, number][] = [[-152, -84], [-76, -8], [52, 104], [110, 156]]
  t.box(-RX, RX, 92, RY, N0, -RZ, T.none, { tint: '#006b54' })
  t.box(-RX, 0, 0, 5, N0, -RZ, T.none, { tint: dark, rough: 0.4 }); t.box(44, RX, 0, 5, N0, -RZ, T.none, { tint: dark, rough: 0.4 })
  let at = -RX
  await breathe()
  for (const [a, b] of [...panes, [RX, RX]] as [number, number][]) {
    // Posts, and the door between the second and the third window
    if (at === -8) { t.box(-8, 0, 0, 92, N0, -RZ, T.none, { tint: dark, rough: 0.4 }); t.box(44, 52, 0, 92, N0, -RZ, T.none, { tint: dark, rough: 0.4 }); t.box(0, 44, 82, 92, N0, -RZ, T.none, { tint: dark, rough: 0.4 }) } else t.box(at, a, 0, 92, N0, -RZ, T.none, { tint: dark, rough: 0.4 })
    at = b
  }
  await breathe()
  for (const [x0, x1] of [[0, 21.6], [22.4, 44]]) for (const [a, b, c, d] of [[x0, x1, 0, 7], [x0, x1, 78, 82], [x0, x0 + 2.4, 0, 82], [x1 - 2.4, x1, 0, 82]]) t.box(a, b, c, d, N0 + 0.4, -RZ - 0.4, T.none, { tint: '#2a2d33', rough: 0.3, metal: 0.6 })
  await breathe()
  for (const s of [-1, 1]) t.add(new CylinderGeometry(0.55, 0.55, 22, 14).translate(22 + s * 3.4, 42, -RZ + 1.4), T.none, { tint: '#c9cdd1', metal: 0.95, rough: 0.2 })
  await breathe()
  // Whatever is outside is far away, bright and out of focus
  const out = new Mesh(new PlaneGeometry(760, 300), new ShaderMaterial({ uniforms: { ...shared, uMap: { value: street } }, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `${COMMON} uniform sampler2D uMap; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(uMap, vUv).rgb * 2.1, 1.0); ${END} }` }))
  out.position.set(0, 112, -RZ - 170)
  group.add(out)
  t.box(-RX - 200, RX + 200, -2, -1, -RZ - 190, N0, T.none, { tint: '#8c867b' })
  await breathe()
  // The light falls the way the sun stands in the look of this room
  const el = (14 * Math.PI) / 180, hd = (22 * Math.PI) / 180, ray = new Vector3(-Math.sin(hd) * Math.cos(el), -Math.sin(el), Math.cos(hd) * Math.cos(el)), glow = beams()
  await breathe()
  for (const [a, b] of [...panes, [2, 42]] as [number, number][]) for (const h of [30, 58, 84]) {
    const l = Math.min(235, (h - 2) / Math.sin(el)), g = new PlaneGeometry(1, 1), p = [[a, h, -RZ], [b, h, -RZ], [a + ray.x * l, h + ray.y * l, -RZ + ray.z * l], [b + ray.x * l, h + ray.y * l, -RZ + ray.z * l]].flat()
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
    const m = new Mesh(g, glow); m.renderOrder = 7; m.frustumCulled = false
    group.add(m)
  }

  await breathe()
  /* On the walls: what it costs, and how it is done */
  await breathe()
  for (let i = 0; i < Math.min(3, PLANS.length); i++) print(priceBoard(i), 62, 40, -RX + 0.4, 56, -88 + i * 74, Math.PI / 2)
  await breathe()
  print(lessonsBoard(), 104, 43, RX - 0.4, 58, 62, -Math.PI / 2)
  await breathe()
  print(questionsBoard(), 84, 40, RX - 0.4, 62, -32, -Math.PI / 2)
  await breathe()
  print(deskWall(), 300, 40.4, 0, 72, RZ - 0.4, Math.PI)

  await breathe()
  /* The front desk */
  const D = DESK
  t.box(D.x0 - 2, D.x1 + 2, D.y - 2, D.y - 0.35, D.z0 - 2, D.z1 + 1, T.desk, { rough: 0.34 }); t.box(D.x0 - 1.7, D.x1 + 1.7, D.y - 0.35, D.y, D.z0 - 1.7, D.z1 + 0.7, T.desk, { rough: 0.34 })
  t.box(D.x0 + 2, D.x1 - 2, 0, D.y - 2, D.z0 + 2, D.z1 - 2, T.none, { tint: '#006b54', rough: 0.45 })
  await breathe()
  for (let x = D.x0 + 3; x < D.x1 - 3; x += 3.4) t.box(x, x + 2, 4, D.y - 3, D.z0 + 1.2, D.z0 + 2, T.desk, { tint: '#c99a68', rough: 0.5, turn: true })
  t.box(D.x0 + 2, D.x1 - 2, 2.2, 2.7, D.z0 + 1.5, D.z0 + 2, T.none, { tint: '#ffc72c', glow: 1.2 })
  block(D.x0 - 1.7, D.x1 + 1.7, 0, D.y, D.z0 - 1.7, D.z1 + 0.7)

  await breathe()
  /* What stands and lies on it */
  const put = (name: string, x: number, y: number, z: number, yaw = 0, size = 1, tilt = 0) => { const m = place(x, y, z, yaw, K * size); if (tilt) m.multiply(new Matrix4().makeRotationX(tilt)); (spots[name] ??= []).push(m) }, spots: Record<string, Matrix4[]> = {}
  const Y = D.y, on = (x: number, z: number, w: number, d: number, h: number, yaw = 0) => solid(x, z, w, d, Y, Y + h, yaw)
  t.at(TOY.x, Y, TOY.z, -Math.PI / 2); washShell(t); t.at(0, 0, 0)
  await breathe()
  print(washBoard(true), 8.6, 1.25, TOY.x + 8.5, Y + 5.12, TOY.z, Math.PI / 2)
  await breathe()
  for (const s of [-1, 1]) on(TOY.x, TOY.z + s * 3.8, 17, 1, 5)
  put('laptop', -106, Y, 92, Math.PI + 0.25); on(-106, 92, 12.8, 9.6, 10.8, 0.25)
  put('lamp', -84, Y, 95, Math.PI * 0.9); on(-84, 95, 6, 6, 24)
  put('till', -23, Y, 92.5, Math.PI); on(-23, 92.5, 17, 14, 17)
  put('clock', -72, Y, 57, 0.5); on(-72, 57, 5.6, 3, 7.6, 0.5)
  put('succulent', -118, Y, 57, 1); on(-118, 57, 6, 6, 9)
  put('camera', -52, Y, 57.5, -0.5); on(-52, 57.5, 6.8, 4, 3.6, -0.5)
  put('recorder', -96, Y, 58, 0.7, 1, -Math.PI / 2 + 0.02); on(-96, 57, 4.4, 7.6, 1.6, 0.7)
  put('tape', -30, Y, 58, 1.1); on(-30, 58, 1.8, 6.8, 3, 1.1)
  put('glass', -121, Y + 0.45, 95, 2.4, 1, -Math.PI / 2)
  put('driver', -62, Y + 0.6, 60, 1.1, 1, Math.PI / 2)
  mug(t, -86, Y, 60, 0.8, '#f3efe6'); on(-86, 60, 2.9, 2.9, 3.8)
  mug(t, -109, Y, 84, 2.4, '#1f5fa8'); on(-109, 84, 2.9, 2.9, 3.8)
  await breathe()
  for (const [x, z, r] of [[-91, 65, 1.5], [-104, 86, 1.45]]) t.at(x, Y + 0.012, z).add(new TorusGeometry(r, 0.05, 4, 48).scale(1, 1, 0.05).rotateX(-Math.PI / 2), T.none, { tint: '#6b4a2c', rough: 0.3 })
  await breathe()
  // Pencils in their cup stand up like a small wood
  t.at(-97, Y, 64).add(lathe([[0, 0.1], [1.9, 0.1], [2, 0.3], [2, 4], [1.8, 4], [1.8, 0.4], [0, 0.4]]), T.none, { tint: '#2c3036', rough: 0.35, metal: 0.5 }); on(-97, 64, 3.6, 3.6, 4)
  ;['#f2b21c', '#c4302b', '#1f7a4d', '#f2b21c', '#2a62b8', '#e8e3d6', '#f2b21c'].forEach((c, i) => {
    const a = i * 0.9, one = timber(); pencil(one, c, 6.4 + (i % 3) * 0.6)
    const g = one.mesh(wood); g.position.set(-97 + Math.cos(a) * 1.1, Y + 0.9, 64 + Math.sin(a) * 1.1); g.rotation.set(Math.PI / 2 - 0.16 * Math.sin(a), 0, -0.2 * Math.cos(a), 'ZXY'); still.add(g)
  })
  await breathe()
  stapler(t, -45, Y, 60.5, 0.7); on(-45, 60.5, 1.9, 6.4, 2.2, 0.7)
  book(t, -79, Y, 86, 0.25, 7, 1.5, 9.8, '#a3281f'); book(t, -79.3, Y + 1.5, 86.2, 0.5, 6.4, 1.2, 9, '#23437c'); on(-79, 86, 7.6, 10, 2.7, 0.35)
  await breathe()
  // The wedge: a binder, which is higher where its rings are. The best ramp in any office
  const R = RAMP, wedge = new Shape(); wedge.moveTo(0, 0); wedge.lineTo(R.x1 - R.x0, 0); wedge.lineTo(R.x1 - R.x0, R.y); wedge.lineTo(0, 0.12)
  t.at(0, 0, 0)
  t.add(new ExtrudeGeometry(wedge, { depth: R.z1 - R.z0, bevelEnabled: false }).translate(R.x0, Y, R.z0), T.none, { tint: '#1c3f8f', rough: 0.42 })
  const slant = Math.atan2(R.y - 0.12, R.x1 - R.x0), label = print(page(512, 640, (c) => { c.textAlign = 'center'; fitText(c, 'Lesson plans', 256, 130, 460, 84, 850); fitText(c, 'Handle with care', 256, 220, 440, 48, 600); c.fillStyle = '#c4302b'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(256, 300 + i * 90); c.lineTo(390, 380 + i * 90); c.lineTo(390, 340 + i * 90 + 80); c.lineTo(256, 350 + i * 90); c.lineTo(122, 340 + i * 90 + 80); c.lineTo(122, 380 + i * 90); c.fill() } }), 9, 11, (R.x0 + R.x1) / 2, Y + R.y / 2 + 0.13, (R.z0 + R.z1) / 2, 0)
  label.geometry.rotateX(-Math.PI / 2).rotateY(-Math.PI / 2); label.rotation.z = slant
  blocks.push({ box: flat(R.x0, R.x1 + 0.2, R.z0, R.z1), y0: Y, y1: Y + R.y, top: (x) => Y + 0.1 + Math.max(0, Math.min(1, (x - X - R.x0) / (R.x1 - R.x0))) * R.y })
  await breathe()
  // Paper: a test, a bill from the coffee shop, notes
  const test = page(840, 1188, (c) => {
    fitText(c, 'Written test', 60, 110, 560, 78, 850); fitText(c, 'Name: ____________________', 60, 180, 700, 38, 600)
    ;['You are five inches long and a cat is watching you. Do you:', 'Who has the right of way at a four-way stop with a cat?', 'How far should you park from a cup of coffee?', 'A pencil lies across the road. What is its name?'].forEach((q, i) => {
      const y = 260 + i * 220; c.font = `700 34px ${FONT}`; wrapText(c, `${i + 1}. ${q}`, 700).forEach((l, k) => c.fillText(l, 60, y + k * 42))
      ;[['Honk politely', 'Hold very still', 'Drive'], ['You', 'The cat', 'Always the cat'], ['15 feet', 'It depends on the spoon', 'Yes'], ['Number two', 'A speed bump', 'Both']][i].forEach((a, k) => { c.font = `500 30px ${FONT}`; c.strokeStyle = '#20242c'; c.lineWidth = 3; c.strokeRect(80 + k * 236, y + 78, 26, 26); c.fillText(a, 116 + k * 236, y + 102, 196) })
    })
    c.strokeStyle = '#c4302b'; c.lineWidth = 8; for (const [x, y] of [[552, 338], [552, 558], [552, 778], [552, 998]]) { c.beginPath(); c.moveTo(x - 4, y + 12); c.lineTo(x + 12, y + 28); c.lineTo(x + 42, y - 14); c.stroke() }
    c.fillStyle = '#c4302b'; fitText(c, 'Pass!', 610, 130, 200, 96, 850)
  })
  await breathe()
  print(test, 8.4, 11.9, -121, Y + 0.02, 75, -Math.PI / 2 + 0.12, true)
  await breathe()
  print(page(400, 900, (c) => { c.textAlign = 'center'; fitText(c, 'Sunset Donuts', 200, 80, 360, 52, 850); c.font = `500 30px ${FONT}`; ['12 glazed', '1 coffee, large', '1 coffee, larger', 'Milk for the cat', 'Subtotal 21.50', 'Tax 2.04', 'Total 23.54', 'Thank you!'].forEach((l, i) => c.fillText(l, 200, 170 + i * 78)) }), 3.2, 7.2, -67, Y + 0.02, 81, 0.5, true)
  ;[['Feed the cat', '#ffe36b', -90, 81.5, 0.2], ['Cat fed? Ask the cat', '#ff9ecb', -47, 66, -0.3], ['Do NOT feed the cat again', '#8fe3ff', -100, 64.5, 0.5]].forEach(([text, tint, x, z, a]) => print(canvas(300, 300, (c) => { c.fillStyle = tint as string; c.fillRect(0, 0, 300, 300); c.fillStyle = '#26262a'; c.font = `650 48px ${FONT}`; wrapText(c, text as string, 260).forEach((l, i) => c.fillText(l, 22, 80 + i * 62)) }), 3, 3, x as number, Y + 0.025, z as number, a as number, true))

  await breathe()
  /* Things that go flying */
  const bit = (make: (t: Timber) => void, x: number, y: number, z: number, yaw: number, r: number) => { const one = timber(); make(one); const body = one.mesh(wood); const home = place(x, y, z, yaw); body.applyMatrix4(home); loose.add(body); bits.push({ body, r, home, on: false, v: new Vector3(), spin: new Vector3(), rest: y }) }
  await breathe()
  // The set of small cones and signs that the instructor explains crossings with
  const cone = (o: Timber) => { o.add(new ConeGeometry(0.42, 1.5, 20).translate(0, 0.85, 0), T.none, { tint: '#ff5a1f', rough: 0.45 }); o.add(new CylinderGeometry(0.155, 0.25, 0.32, 20).translate(0, 0.95, 0), T.none, { tint: '#f6f6f2', rough: 0.45 }); o.box(-0.55, 0.55, 0, 0.14, -0.55, 0.55, T.none, { tint: '#ff5a1f', rough: 0.45 }) }
  await breathe()
  for (const [x, z] of [[-129, 69], [-124, 68.5], [-119, 68], [-114, 68], [-129, 80], [-92, 77], [-88, 74], [-66, 66], [-62, 69], [-42, 72], [-36, 67], [-36, 81]]) bit(cone, x, Y, z, rand() * 3, 0.6)
  const COLORS = ['#f2b21c', '#c4302b', '#2a62b8', '#1f7a4d']
  ;[[-104, 74, 0.5], [-74, 70, 1.8], [-70, 74, 0.9], [-49, 75, 1.4], [-46, 79.5, 2.3]].forEach(([x, z, a], i) => bit((o) => pencil(o, COLORS[i % 4]), x, Y, z, a, 1.2))
  await breathe()
  for (let i = 0; i < 14; i++) bit((o) => o.add(clip(), T.none, { tint: i % 3 ? '#c9cdd2' : COLORS[i % 4], metal: 0.9, rough: 0.25 }), -128 + i * 7.3 + rand() * 4, Y + 0.05, 60 + rand() * 26, rand() * 6, 0.5)
  await breathe()
  for (let i = 0; i < 9; i++) { const s = 0.42 + rand() * 0.1; bit((o) => o.box(-s, s, 0, s * 1.6, -s, s, T.none, { tint: '#fbf8f0', rough: 0.9 }), -84 + rand() * 6, Y, 57 + rand() * 6, rand() * 3, 0.6) }

  await breathe()
  /* The sofa and the blanket */
  put('sofa', (SOFA.x0 + SOFA.x1) / 2, 0, (SOFA.z0 + SOFA.z1) / 2, Math.PI)
  const S = SOFA
  blocks.push({ box: flat(S.x0, S.x1, S.z0, S.z1), y0: 2, y1: S.seat, soft: true })
  block(S.x0, S.x1, S.seat, 32, S.z1 - 8, S.z1); block(S.x1 - 7, S.x1, S.seat, 25, S.z0, S.z1)
  const cloth = new PlaneGeometry(1, 1, 60, 60), P = cloth.getAttribute('position') as BufferAttribute
  await breathe()
  for (let i = 0; i < P.count; i++) {
    const u = P.getX(i) + 0.5, w = 0.5 - P.getY(i), x = THROW.x0 - 1 + u * (THROW.x1 - THROW.x0 + 2), z = THROW.z0 + w * (S.z1 - 9 - THROW.z0), edge = smooth(0, 0.05, u) * smooth(1, 0.95, u), hang = smooth(S.z0 + 4, THROW.z0 + 6, z)
    P.setXYZ(i, x + Math.sin(z * 0.5) * 0.3, throwAt(z) + 0.06 + (0.1 + 0.14 * Math.sin(x * 0.9 + z * 0.13) * hang + 0.1 * Math.sin(x * 0.37 + z * 0.4)) * edge - (1 - edge) * hang * Math.min(throwAt(z), 2.4), z)
  }
  cloth.computeVertexNormals()
  t.add(cloth, T.cord, { tint: '#e9d3cf', rough: 1 })
  await breathe()
  // Under it the sofa keeps the blanket up, so nobody drives in from the side
  blocks.push({ box: flat(THROW.x0, THROW.x1, THROW.z0, S.z0 + 0.5), y0: 0, y1: S.seat, top: (_x, z) => throwAt(z) })
  await breathe()
  for (let i = 1; i < 5; i++) { const z = THROW.z0 + 8 + i * 5; block(THROW.x0 + 1, THROW.x1 - 1, 0, throwAt(z) - 1.6, z, S.z0 + 1) }

  await breathe()
  /* On the floor */
  const rug = { x0: -34, x1: 74, z0: -72, z1: 16 }
  t.at(0, 0, 0)
  t.box(rug.x0, rug.x1, 0, 0.35, rug.z0, rug.z1, T.rug, { rough: 1, tint: '#d8e2f2' }); t.box(rug.x0 - 1.2, rug.x1 + 1.2, 0, 0.38, rug.z0 - 1.2, rug.z0, T.none, { tint: '#d8c9a8', rough: 1 }); t.box(rug.x0 - 1.2, rug.x1 + 1.2, 0, 0.38, rug.z1, rug.z1 + 1.2, T.none, { tint: '#d8c9a8', rough: 1 })
  await breathe()
  for (let z = rug.z0; z < rug.z1; z += 0.9) for (const [x, e] of [[rug.x0, -1], [rug.x1, 1]]) t.beam([x, 0.15, z + 0.4], [x + e * (3.2 + rand()), 0.1, z + 0.4 + rand() - 0.5], 0.22, T.none, { tint: '#d8c9a8', rough: 1 })
  blocks.push({ box: flat(rug.x0 - 1, rug.x1 + 1, rug.z0 - 1, rug.z1 + 1), y0: -1, y1: 0.37 })
  const spot = soft(), blob = (x: number, z: number, w: number, d: number, y = 0.03) => { const m = new Mesh(new PlaneGeometry(w, d).rotateX(-Math.PI / 2), spot); m.position.set(x, y, z); m.renderOrder = 1; still.add(m) }
  const legs = (x: number, z: number, w: number, d: number, r: number, h: number, yaw = 0) => { for (const a of [-1, 1]) for (const b of [-1, 1]) { const c = Math.cos(yaw), s = Math.sin(yaw), u = (a * w) / 2, v = (b * d) / 2; solid(x + u * c + v * s, z - u * s + v * c, r, r, 0, h, yaw) } }
  await breathe()
  // Three rows of desks and chairs, which is a forest of legs down here
  await breathe()
  for (const x of [-128, -92, -56]) for (const z of [-96, -56, -16]) {
    const a = (rand() - 0.5) * 0.12
    put('desk', x, 0, z, Math.PI + a); put('chair', x + 1, 0, z + 21, Math.PI + a * 3)
    legs(x, z, 21, 15, 1.4, 28, a); legs(x + 1, z + 21, 14, 15, 1.2, 17, a * 3)
    blob(x, z + 4, 42, 48)
    cover.push({ x0: X + x - 13, x1: X + x + 13, z0: z - 10, z1: z + 32 })
  }
  put('table', 24, 0.35, -30, Math.PI / 2); legs(24, -30, 42, 19, 3, 15); blob(24, -30, 66, 42, 0.4); cover.push({ x0: X + 0, x1: X + 48, z0: -42, z1: -18 })
  put('lounge', 112, 0, 38, -2.2); solid(112, 38, 8, 8, 0, 14, 0.3); blob(112, 38, 52, 52); cover.push({ x0: X + 97, x1: X + 127, z0: 23, z1: 53 })
  put('cabinet', 104, 0, 120, Math.PI); block(60, 148, 0, 25, 110, 130); blob(104, 114, 110, 36)
  put('monstera', 78, 24.8, 120, 0.6, 0.9); put('box', 128, 24.8, 119, 0.3, 0.9)
  await breathe()
  put('shelves', -140, 0, 26, Math.PI / 2, 0.95); block(-150, -130, 0, 76, 8, 44)
  put('plant', 148, 0, -118, 0.5, 1.25); solid(148, -118, 14, 14, 0, 40); blob(148, -118, 34, 34)
  put('plant', -14, 0, -122, 2, 1.1); solid(-14, -122, 12, 12, 0, 40); blob(-14, -122, 30, 30)
  put('coffee', 141, 0, -70, -Math.PI / 2); block(126, 158, 0, 58, -98, -44); blob(141, -71, 46, 74)
  put('basket', 88, 0, 82, 0.3, 1.25); solid(88, 82, 24, 18, 0, 8, 0.3); blob(88, 82, 38, 32)
  put('trash', -6, 0, 38, 0.4); solid(-6, 38, 14, 10, 0, 17, 0.4); blob(-6, 38, 24, 20)
  put('cleaner', 150, 0, 90, 0.4, 1.1); solid(150, 90, 4.4, 4.4, 0, 11)
  put('broom', 148, 0, -8, -Math.PI / 2); solid(146, -8, 8, 18, 0, 20)
  put('dustpan', 122, 0, -10, 1.2); put('wetfloor', 58, 0, -112, 0.4); solid(58, -112, 11, 13, 0, 23, 0.4); blob(58, -112, 20, 22)
  await breathe()
  for (const [x, z, a] of TRAPS) { put('trap', x, 0.05, z, a); blob(x, z, 9, 11) }
  await breathe()
  for (const x of [-100, 0, 100]) for (const z of [-62, 62]) { put('light', x, RY - 30, z, 0, 1.5) }
  await breathe()
  for (const [x, z, s] of [[60, -96, 1.6], [84, -28, 1.9], [-24, -98, 1.5], [96, -4, 1.7], [-108, 24, 1.8]]) bit((o) => { const g = new SphereGeometry(s, 9, 7), q = g.getAttribute('position'); for (let i = 0; i < q.count; i++) { const k = 1 - 0.2 * (0.5 + 0.5 * Math.sin(q.getX(i) * 7 + q.getY(i) * 9 + q.getZ(i) * 5)); q.setXYZ(i, q.getX(i) * k, q.getY(i) * k, q.getZ(i) * k) } const f = g.toNonIndexed(); f.computeVertexNormals(); o.add(f, T.none, { tint: '#f4f1ea', rough: 0.95 }) }, x, s * 0.85, z, rand() * 6, s)
  await breathe()
  for (const [x, z, c] of [[70, 30, '#c2355b'], [100, 66, '#2f8f6a']] as const) bit((o) => { o.add(new SphereGeometry(3, 24, 16), T.none, { tint: c, rough: 0.95 }); for (let i = 0; i < 14; i++) o.add(new TorusGeometry(3.02, 0.13, 6, 40).rotateX(rand() * 6).rotateY(rand() * 6), T.none, { tint: c, rough: 1 }) }, x, 3, z, 0, 3)
  await breathe()
  for (let i = 0; i < 6; i++) bit((o) => o.add(new CylinderGeometry(0.48, 0.48, 0.09, 28).translate(0, 0.05, 0), T.none, { tint: i % 2 ? '#b87446' : '#c3c7cb', metal: 1, rough: 0.3 }), 20 + rand() * 90, i < 3 ? 0.4 : 0.02, -60 + rand() * 60, 0, 0.6)
  await breathe()
  // The socket, the dock of the robot, and the hose that lets the steam out
  t.at(0, 0, 0)
  t.box(-RX + 0.1, -RX + 0.7, 12, 20, -106, -100, T.none, { tint: trim, rough: 0.3 }); for (const y of [14.2, 17.6]) for (const s of [-1, 1]) t.box(-RX + 0.6, -RX + 0.75, y, y + 1.4, -103 + s * 0.8 - 0.14, -103 + s * 0.8 + 0.14, T.none, { tint: '#111' })
  t.box(DOCK.x - 9, DOCK.x - 6.6, 0, 6.5, DOCK.z - 5, DOCK.z + 5, T.none, { tint: '#1b1d21', rough: 0.3 }); t.add(tube([[DOCK.x - 8, 0.4, DOCK.z + 4], [-157, 0.4, DOCK.z + 10], [-158.4, 6, -103], [-159.4, 14.6, -103]], 0.25), T.none, { tint: '#141518' })
  block(DOCK.x - 9.4, DOCK.x - 6.4, 0, 6.5, DOCK.z - 5, DOCK.z + 5)
  t.add(tube([[132, 39, -70], [122, 40, -70], [114, 34, -70], [STEAM.x, 22, -70], [STEAM.x, 14, -70]], 0.75, 60), T.none, { tint: '#d9d4c8', rough: 0.4 })
  t.add(new CylinderGeometry(1.1, 0.8, 3, 20).translate(STEAM.x, 13, STEAM.z), T.none, { tint: '#c9cdd1', metal: 0.95, rough: 0.22 })
  await breathe()
  print(canvas(512, 512, (c) => { c.clearRect(0, 0, 512, 512); c.fillStyle = '#c9a87c'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#fff'; c.lineWidth = 26; c.beginPath(); c.arc(256, 256, 218, 0, 7); c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; fitText(c, 'Steam', 256, 250, 360, 110, 850); fitText(c, 'Makes milk larger', 256, 320, 340, 46, 650) }), 14, 14, STEAM.x, 0.05, STEAM.z, -Math.PI / 2, true)

  await breathe()
  still.add(t.mesh(wood))
  const v = robot(), vacuum = v.group
  vacuum.add(v.parts.mesh(wood), v.ring)
  vacuum.position.set(DOCK.x, 0, DOCK.z)

  await breathe()
  /* Furniture, in the dress that all furniture wears */
  const dressed = new Map<Material, Material>()
  models.updateMatrixWorld(true)
  await breathe()
  for (const [name, list] of Object.entries(spots)) models.getObjectByName(name)!.traverse((o) => {
    const m = o as Mesh
    if (!m.isMesh) return
    const src = m.material as MeshStandardMaterial
    if (!dressed.has(src)) dressed.set(src, dress(src))
    const g = m.geometry as BufferGeometry
    coordinates(g, 0, 0)
    g.setAttribute('aRoom', new InstancedBufferAttribute(new Float32Array(list.length), 1))
    const many = new InstancedMesh(g, dressed.get(src)!, list.length)
    list.forEach((at, i) => many.setMatrixAt(i, new Matrix4().multiplyMatrices(at, m.matrixWorld)))
    many.computeBoundingSphere()
    many.castShadow = many.receiveShadow = true
    still.add(many)
  })
  await breathe()
  // Nothing outside may keep the sun away
  await breathe()
  for (const w of [-RX, RX]) blocks.push({ box: flat(w < 0 ? w - 9 : w, w < 0 ? w : w + 9, -RZ, RZ), y0: 0, y1: RY })
  group.add(still, loose, vacuum)
  return {
    blocks, cover, bits, vacuum, light: (v.ring.material as ShaderMaterial).uniforms.uOn as { value: number }, asleep: { x: -49, z: 88, yaw: Math.PI / 2 },
    era: {
      id: 'small', year: new Date().getFullYear(), look: 9, group, still, away: 330,
      ground: [{ x0: X - RX + 1.2, x1: X + RX - 1.2, z0: -RZ + 1.2, z1: RZ - 1.2 }], box: { x0: X - RX - 4, x1: X + RX + 4, z0: -RZ - 4, z1: RZ + 4, top: RY + 4 },
      start: { x: X + TOY.x - 3, z: TOY.z, yaw: -Math.PI / 2 }, stop: { x: X + TOY.x, z: TOY.z, yaw: -Math.PI / 2 }, solids: [], close: [], update() {},
    },
  }
}
/** Mousetraps: x, z, and which way they look. */
export const TRAPS: [number, number, number][] = [[-20, -84, 0.5], [86, -62, 1.4], [-34, 26, -0.4]]
