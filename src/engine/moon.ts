import { AdditiveBlending, BufferAttribute, ConeGeometry, CylinderGeometry, DodecahedronGeometry, DoubleSide, Group, LatheGeometry, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, ShaderMaterial, Vector3, type Texture, SphereGeometry, TorusGeometry, Vector2, type BufferGeometry, type Object3D } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Adventure, Air, ease, glide, type Host, type Now } from './adventure'
import { Blast } from './blast'
import { breathe, Builder, canvas, fitText, instanced, photo, place, printed, seeded } from './build'
import type { Era } from './era'
import { galaxy } from './galaxy'
import { PAD } from './map'
import { world } from './materials'
import type { Pose } from './physics'
import type { Shot } from './quake'
import { COMMON, END, shared } from './shared'

/** The Moon lies far south of the city, in the same scene. Places on it are counted from here. */
const O = { x: 0, z: 6000 }, GRAVITY = 2.1
/** The way: north to the first flag, left over the ramp and the crater, right at the second flag, and up to the lander. */
const FIRST = -150, RAMP = { from: -96, long: 36, high: 8 }, SECOND = -452, END_Z = -262
const HOLE = { x: -196, r: 54, deep: 14 }
const smooth = (a: number, b: number, v: number) => ease((v - a) / (b - a))

interface Crater { x: number; z: number; r: number; deep: number }
const nearWay = (x: number, z: number) => Math.min(
  Math.abs(x) + Math.max(0, z - 40, FIRST - z), Math.abs(z - FIRST) + Math.max(0, x, SECOND - x), Math.abs(x - SECOND) + Math.max(0, z - FIRST, END_Z - 30 - z))
const CRATERS: Crater[] = (() => {
  const rand = seeded(1969), list: Crater[] = [{ ...HOLE, z: FIRST }]
  for (let i = 0; i < 900 && list.length < 120; i++) {
    const r = 3 + 26 * rand() ** 3.2, x = -640 + rand() * 860, z = -470 + rand() * 640
    if (nearWay(x, z) < r * 1.5 + 11 || list.some((c) => Math.hypot(c.x - x, c.z - z) < (c.r + r) * 0.9)) continue
    list.push({ x, z, r, deep: r * (0.16 + rand() * 0.1) })
  }
  return list
})()
/** How high the ground is, from the middle of the course. */
function terrain(x: number, z: number): number {
  const off = nearWay(x, z), wild = smooth(10, 60, off)
  let h = (Math.sin(x * 0.043 + 1) * Math.cos(z * 0.037) * 1.5 + Math.sin(x * 0.017 - z * 0.021) * 2.6) * wild + Math.sin(x * 0.11 + z * 0.07) * 0.1
  // Mountains on the horizon
  const far = Math.max(-x - 640, x - 220, -z - 470, z - 170, 0)
  h += smooth(0, 500, far) * (60 + 70 * Math.sin(x * 0.0061 + 2) * Math.sin(z * 0.0053) + 34 * Math.sin(x * 0.017) * Math.cos(z * 0.014 + 1))
  for (const c of CRATERS) {
    const dx = x - c.x, dz = z - c.z
    if (Math.abs(dx) > c.r * 1.7 || Math.abs(dz) > c.r * 1.7) continue
    const d = Math.hypot(dx, dz) / c.r
    h += d < 1 ? -c.deep * (1 - d ** 2.4) + c.deep * 0.2 * smooth(0.75, 1, d) : c.deep * 0.2 * (1 - smooth(1, 1.65, d))
  }
  // The ramp is packed dust, eleven metres wide
  const k = (RAMP.from - x) / RAMP.long
  if (k > 0 && k <= 1) h = Math.max(h, k * k * RAMP.high * (1 - smooth(6, 9.5, Math.abs(z - FIRST))))
  return h
}
const ground = (x: number, z: number) => terrain(x - O.x, z - O.z)

const board = (w: number, h: number, bg: string, draw: (c: CanvasRenderingContext2D) => void) => canvas(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = '#141414'; c.textAlign = 'center'; draw(c) })

/** The school's own rocket: a traffic cone on top, and turn signals on the fins. */
function rocket() {
  const g = new Group(), b = new Builder(), white = { rough: 0.32 }, lathe = (p: [number, number][]) => new LatheGeometry(p.map(([x, y]) => new Vector2(x, y)), 48)
  b.add(lathe([[0, 3], [2.1, 3], [2.7, 4.4], [3.1, 8], [3.2, 16], [3.1, 26], [2.75, 32], [2.3, 35.4], [2.2, 35.6]]), '#f2f0ea', white)
  for (const [y0, y1, color] of [[7.4, 8.6, '#ffb400'], [25.2, 27.2, '#ffb400'], [30.2, 30.7, '#1a1c22']] as const) b.add(new CylinderGeometry(y1 > 30 ? 2.96 : 3.18, 3.2, y1 - y0, 48, 1, true).translate(0, (y0 + y1) / 2, 0), color, white)
  // The cone on the nose
  b.add(new CylinderGeometry(0.28, 2.15, 9, 40).translate(0, 40, 0), '#ff5a14', { rough: 0.42 })
  b.add(new CylinderGeometry(1.1, 1.52, 2, 40, 1, true).translate(0, 40.4, 0), '#f6f4ec', { rough: 0.3, glow: 0.2 }); b.add(new CylinderGeometry(2.7, 2.7, 0.5, 40).translate(0, 35.6, 0), '#ff5a14', { rough: 0.42 })
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4, fin = new RoundedBoxGeometry(3.4, 8, 0.34, 3, 0.12), p = fin.getAttribute('position')
    for (let k = 0; k < p.count; k++) p.setY(k, p.getY(k) - (p.getX(k) + 1.7) * 1.35)
    b.add(fin.translate(4.3, 6.4, 0).rotateY(a), '#ffb400', white)
    b.add(new SphereGeometry(0.34, 14, 10).translate(6.05, 1.4, 0).rotateY(a), i % 2 ? '#ff8a1c' : '#ff2a1a', 2.5)
  }
  b.add(new CylinderGeometry(1.1, 1.9, 2.4, 32, 1, true).translate(0, 1.9, 0), '#33363c', { rough: 0.4, metal: 0.8 })
  for (const y of [21.6, 17.4]) { b.add(new TorusGeometry(0.95, 0.16, 10, 32).translate(0, y, 3.12), '#c9ccd1', { rough: 0.25, metal: 0.9 }); b.add(new SphereGeometry(0.88, 24, 12).scale(1, 1, 0.24).translate(0, y, 3.1), '#1c3040', { rough: 0.05, metal: 0.5, glow: 0.5 }) }
  g.add(b.mesh())
  const text = new Mesh(new CylinderGeometry(3.23, 3.23, 6, 32, 1, true, -0.62, 1.24), printed(board(512, 512, '#f2f0ea', (c) => { fitText(c, 'LA', 256, 210, 460, 210, 900); fitText(c, 'DRIVING', 256, 330, 440, 100); fitText(c, 'SCHOOL', 256, 430, 440, 100) }), 0.4))
  text.position.y = 12.2
  g.add(text)
  return g
}
/** Tells people on Broadway what that thing on the roofs is about. */
function sign() {
  const g = new Group(), b = new Builder()
  for (const s of [-0.75, 0.75]) b.rod(s, 0, 0, 0.045, 3.3, '#8c9094')
  b.box(-1.15, 1.15, 1.75, 3.35, -0.05, 0.0, '#26292e')
  g.add(b.mesh())
  const face = new Mesh(new PlaneGeometry(2.3, 1.6).translate(0, 2.55, 0.012), printed(board(920, 640, '#141a33', (c) => {
    c.fillStyle = '#ffd21f'; fitText(c, 'Moon exams', 460, 190, 820, 150, 850)
    c.fillStyle = '#fff'; fitText(c, 'Stop in this lane', 460, 320, 760, 82, 700); fitText(c, 'Same rules, a sixth of the weight', 460, 420, 800, 52, 600)
    c.fillStyle = '#ff5a14'; c.beginPath(); c.moveTo(430, 590); c.lineTo(450, 480); c.lineTo(470, 480); c.lineTo(490, 590); c.fill(); c.fillRect(400, 590, 120, 14)
  }), 0.9))
  g.add(face)
  return g
}
function lander() {
  const b = new Builder(), foil = { rough: 0.3, metal: 0.75 }
  b.add(new CylinderGeometry(2.5, 2.5, 1.7, 8).translate(0, 2.5, 0), '#d8a03a', foil)
  b.add(new RoundedBoxGeometry(3, 2.3, 2.7, 3, 0.35).translate(0, 4.5, 0), '#cfd2d6', { rough: 0.45, metal: 0.3 }); b.add(new CylinderGeometry(0.9, 1.1, 1, 20).translate(0, 6, 0), '#b9bdc2', { rough: 0.4, metal: 0.4 })
  b.add(new ConeGeometry(1, 1.2, 24, 1, true).translate(0, 1.2, 0), '#2c2e33', foil)
  for (const s of [-1, 1]) b.add(new RoundedBoxGeometry(0.8, 0.7, 0.1, 2, 0.05).translate(s * 0.75, 4.9, 1.36), '#122029', { rough: 0.05, metal: 0.6, glow: 0.6 })
  for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.283 + 0.785, c = Math.cos(a), s = Math.sin(a); b.beam([c * 2.2, 3, s * 2.2], [c * 4.2, 0.2, s * 4.2], 0.09, '#d8a03a', foil); b.beam([c * 1.9, 1.7, s * 1.9], [c * 4, 0.5, s * 4], 0.06, '#d8a03a', foil); b.add(new CylinderGeometry(0.55, 0.6, 0.14, 20).translate(c * 4.25, 0.1, s * 4.25), '#c9ccd1', foil) }
  return b.mesh()
}
/** The examiner up here never takes the helmet off. */
function examiner() {
  const b = new Builder(), suit = { rough: 0.7 }, white = '#eceae3'
  b.add(new RoundedBoxGeometry(0.62, 0.8, 0.42, 4, 0.16).translate(0, 1.22, 0), white, suit); b.add(new RoundedBoxGeometry(0.56, 0.74, 0.3, 3, 0.08).translate(0, 1.32, 0.32), '#d4d2ca', suit)
  for (const s of [-1, 1]) {
    b.beam([s * 0.17, 0.9, 0], [s * 0.2, 0.14, 0.02], 0.14, white, suit, 14); b.add(new RoundedBoxGeometry(0.24, 0.2, 0.42, 3, 0.08).translate(s * 0.2, 0.1, -0.05), '#8b8d92', suit)
    b.add(new SphereGeometry(0.16, 14, 10).translate(s * 0.36, 1.48, 0), white, suit); b.beam([s * 0.36, 1.48, 0], [s * 0.42, 1.15, -0.2], 0.1, white, suit, 12); b.beam([s * 0.42, 1.15, -0.2], [s * 0.2, 1.2, -0.48], 0.09, white, suit, 12)
  }
  b.add(new SphereGeometry(0.29, 26, 20).translate(0, 1.86, 0), white, { rough: 0.25 }); b.add(new SphereGeometry(0.25, 26, 18).scale(1, 0.86, 0.8).translate(0, 1.87, -0.12), '#c98a1e', { rough: 0.05, metal: 1 })
  b.box(-0.2, 0.2, 1.05, 1.55, -0.56, -0.53, '#8a6234', suit); b.box(-0.17, 0.17, 1.08, 1.5, -0.57, -0.56, '#f6f4ea', suit)
  return b.mesh()
}
const lit = (color: string, a: string) => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 1 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `${COMMON} varying vec2 vUv; uniform float uPower; void main() { gl_FragColor = vec4(${color} * (${a}) * uPower, 1.0); ${END} }`,
})
/** Our own planet, North America first. The maps come from scripts/build-earth.mjs. */
const EARTH = new Vector3(450, 330, -1600)
function earth() {
  const uniforms = { ...shared, tLand: { value: null as Texture | null }, tAir: { value: null as Texture | null }, uDawn: { value: new Vector3(0.72, 0.2, 0.62).normalize() } }
  const m = new Mesh(new SphereGeometry(1, 96, 64).rotateY((95 / 180) * Math.PI - Math.PI / 2).rotateX((24 / 180) * Math.PI), new ShaderMaterial({
    uniforms,
    vertexShader: 'varying vec3 vN, vV; varying vec2 vUv; void main() { vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
      ${COMMON} varying vec3 vN, vV; varying vec2 vUv; uniform sampler2D tLand, tAir; uniform vec3 uDawn; // Not the sun of the Moon, which would leave most of the Earth in the dark
      void main() {
        vec3 N = normalize(vN), V = normalize(vV), rest = texture2D(tAir, vUv).rgb;
        float cloud = pow(texture2D(tAir, vUv + vec2(uTime * 0.00004, 0.0)).r, 1.25), sun = dot(N, uDawn), day = smoothstep(-0.08, 0.4, sun), facing = max(dot(N, V), 0.0);
        vec3 c = texture2D(tLand, vUv).rgb * 2.6 * day;
        c += vec3(1.0, 0.86, 0.62) * pow(max(dot(reflect(-uDawn, N), V), 0.0), 40.0) * rest.b * 0.5 * day;
        c = mix(c, vec3(1.0, 0.98, 0.95) * 1.7 * day, cloud * 0.92);
        c += vec3(1.0, 0.62, 0.25) * rest.g * rest.g * 3.0 * smoothstep(0.06, -0.1, sun) * (1.0 - cloud * 0.7);
        // Dusk is a red line, and the air is a blue one that thickens towards the edge
        c *= mix(vec3(1.0), vec3(1.25, 0.72, 0.5), smoothstep(0.3, 0.02, abs(sun - 0.04)) * 0.7);
        c = mix(c, vec3(0.16, 0.42, 1.0) * 1.7 * smoothstep(-0.2, 0.35, sun), pow(1.0 - facing, 3.2) * 0.85);
        gl_FragColor = vec4(c, 1.0);
        ${END}
      }`,
  }))
  m.scale.setScalar(210)
  m.lookAt(EARTH.clone().negate())
  const ready = Promise.all([photo('earth'), photo('earth-air')]).then(([land, air]) => {
    land.colorSpace = SRGBColorSpace
    for (const t of [land, air]) t.anisotropy = 4
    uniforms.tLand.value = land
    uniforms.tAir.value = air
  }).catch(() => { m.visible = false })
  return { globe: m, ready }
}

/** The Moon itself, for as long as the exam takes. */
async function createMoon() {
  const group = new Group(), still = new Group(), rand = seeded(77)
  const dust = world(new MeshStandardMaterial({ roughness: 1 }), 'moon', {
    dry: true,
    albedo: /* glsl */ `
      vec3 n = texture2D(tNoise, vW.xz * 0.011).rgb, m = texture2D(tNoise, vW.zx * 0.13).rgb, f = texture2D(tNoise, vW.xz * 0.9).rgb;
      diffuseColor.rgb = vec3(0.27, 0.265, 0.255) * (0.62 + 0.5 * n.b + 0.22 * m.r + 0.2 * (f.r - 0.5));`,
    normal: 'N = normalize(N + vec3(texture2D(tNoise, vW.xz * 0.23).r - 0.5, 0.0, texture2D(tNoise, vW.xz * 0.23 + 0.5).g - 0.5) * 0.5 * exp(-length(cameraPosition - vW) * 0.02)); normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);',
  })
  const sheet = async (w: number, d: number, nx: number, nz: number, cx: number, cz: number, drop: (x: number, z: number) => number) => {
    const g: BufferGeometry = new PlaneGeometry(w, d, nx, nz).rotateX(-Math.PI / 2).translate(cx, 0, cz), p = g.getAttribute('position') as BufferAttribute
    for (let i = 0; i < p.count; i++) {
      if (i % 2000 === 0) await breathe()
      p.setY(i, terrain(p.getX(i), p.getZ(i)) - drop(p.getX(i), p.getZ(i)))
    }
    await breathe()
    g.computeVertexNormals()
    const m = new Mesh(g, dust)
    m.position.set(O.x, 0, O.z)
    m.receiveShadow = m.castShadow = true
    still.add(m)
  }
  await sheet(860, 640, 286, 213, -210, -150, () => 0)
  await sheet(4400, 4400, 110, 110, -210, -150, (x, z) => (Math.abs(x + 210) < 440 && Math.abs(z + 150) < 330 ? 25 : 0))
  await breathe()
  // Stones
  const stones: Matrix4[] = []
  while (stones.length < 420) {
    if (stones.length % 60 === 0) await breathe()
    const x = -630 + rand() * 840, z = -460 + rand() * 620
    if (nearWay(x, z) < 9) continue
    const s = 0.12 + rand() ** 6 * 2.4
    stones.push(place(O.x + x, terrain(x, z) + s * 0.2, O.z + z, rand() * 6, s * (0.8 + rand() * 0.6), s * 0.7, s))
  }
  const rocks = instanced(new DodecahedronGeometry(1, 1), dust, stones)
  rocks.castShadow = rocks.receiveShadow = true
  still.add(rocks)
  await breathe()
  const ship = rocket()
  ship.position.set(O.x + 13, terrain(13, 14), O.z + 14)
  still.add(ship)
  await breathe()
  const lem = lander(), man = examiner(), at = (o: Object3D, x: number, z: number) => o.position.set(O.x + x, terrain(x, z), O.z + z)
  at(lem, SECOND + 11, END_Z - 9); at(man, SECOND + 3.6, END_Z - 3)
  man.rotation.y = 0.9
  still.add(lem, man)
  await breathe()
  // Flags at the turns, and the signs in front of them
  const b = new Builder(), face = (text: string[], x: number, z: number, yaw: number) => {
    const h = terrain(x, z), m = new Mesh(new PlaneGeometry(4, 2), printed(board(800, 400, '#0f5b38', (c) => { c.fillStyle = '#fff'; text.forEach((t, i) => fitText(c, t, 400, text.length > 1 ? 175 + i * 130 : 240, 720, i ? 84 : 120)) }), 1))
    m.position.set(O.x + x, h + 3.4, O.z + z)
    m.rotation.y = yaw
    group.add(m)
    b.at(O.x + x, h, O.z + z, yaw); b.rod(-1.5, 0, -0.08, 0.06, 4.4, '#c9ccd1'); b.rod(1.5, 0, -0.08, 0.06, 4.4, '#c9ccd1'); b.box(-2.05, 2.05, 2.35, 4.45, -0.06, -0.01, '#d8dadd'); b.home()
  }
  await breathe()
  face(['Tranquility Blvd', 'Left, and signal'], 7.5, FIRST + 34, 0)
  await breathe()
  face(['Jump ahead', 'Speed limit: escape velocity'], RAMP.from + 26, FIRST - 9.5, Math.PI / 2)
  await breathe()
  face(['Crater Ave', 'Right, and signal'], SECOND + 44, FIRST - 9.5, Math.PI / 2)
  for (const [x, z] of [[0, FIRST - 9], [SECOND - 9, FIRST], [SECOND - 6, END_Z - 7]]) {
    const h = terrain(x, z)
    b.at(O.x + x, h, O.z + z, -0.4); b.rod(0, 0, 0, 0.05, 4.2, '#d9dce0'); b.box(0, 2.1, 2.9, 4.15, -0.02, 0.02, '#ffb400', { rough: 0.8 }); b.home()
  }
  await breathe()
  still.add(b.mesh())
  await breathe()
  const { globe, ready } = earth(), deep = galaxy()
  group.add(still, globe, deep.far)
  const start: Pose = { x: O.x, z: O.z, yaw: 0 }
  const era: Era = {
    id: 'moon', year: 1969, look: 8, group, still,
    ground: [{ x0: O.x - 620, x1: O.x + 200, z0: O.z - 450, z1: O.z + 150 }],
    box: { x0: O.x - 640, x1: O.x + 220, z0: O.z - 470, z1: O.z + 170, top: 40 },
    start, stop: start, solids: [], close: [],
    update(_dt, _time, _car, _speed, eye) { globe.position.copy(EARTH).add(eye); deep.follow(eye) },
  }
  return { era, ready: Promise.all([ready, deep.ready]) }
}

/** A driving exam with a sixth of the weight. The rocket stands behind LA Customs. */
export class Moon extends Adventure {
  private phase: 'launch' | 'arrive' | 'drive' | 'done' | null = null
  private t = 0
  private era?: Era
  private asked = false
  private lastX = 0
  private lastZ = 0
  private readonly ship = rocket()
  private readonly sign = sign()
  private readonly smoke = new Blast(220)
  private readonly air = new Air(GRAVITY, ground)
  private readonly beacon = new Mesh(new CylinderGeometry(2.6, 2.6, 60, 40, 1, true).translate(0, 30, 0), lit('vec3(0.25, 1.0, 0.7)', 'pow(1.0 - vUv.y, 3.0) * 0.55'))
  private readonly bay = new Mesh(new CylinderGeometry(1, 1, 0.9, 4, 1, true).rotateY(Math.PI / 4).scale(Math.SQRT2 * 1.9, 1, Math.SQRT2 * 3.6).translate(0, 0.45, 0), lit('vec3(0.25, 1.0, 0.7)', 'pow(1.0 - vUv.y, 2.0) * 0.9'))
  private leg = 0
  private readonly faults: string[] = []
  private high = 0
  private judged = 0
  private due = 0
  private flew = 0
  private count = 9

  constructor(private readonly show: (thing: Object3D) => Promise<void>) {
    super()
    this.ship.position.set(PAD.x, 0, PAD.z)
    this.ship.rotation.y = -Math.PI / 2
    this.ship.scale.setScalar(1.35)
    this.sign.position.set(PAD.sign.x, 0.14, PAD.sign.z)
    this.sign.rotation.y = 0.35
    this.group.add(this.ship, this.sign, this.smoke.mesh, this.beacon, this.bay)
    this.reset()
  }
  /** Where the car has to stop for it. */
  static here(p: Pose) { return p.x > 5.5 && p.x < 11 && Math.abs(p.z - PAD.sign.z - 5) < 11 }

  present(free: boolean, x: number, z: number) {
    if (this.phase) return
    this.ship.visible = this.sign.visible = free
    // The world is built for those who have stopped at the sign. This is also the way to LA Customs, and building it takes a moment
    const still = Math.hypot(x - this.lastX, z - this.lastZ) < 0.004
    this.lastX = x
    this.lastZ = z
    if (free && !this.asked && still && Math.hypot(x - PAD.sign.x, z - PAD.sign.z) < 20) {
      this.build()
    }
  }
  private build() {
    this.asked = true
    void createMoon().then(async ({ era, ready }) => { await ready.catch(() => {}); await this.show(era.group); this.era = era })
  }
  watch() { return false }
  begin(host: Host) {
    if (!this.asked) this.build()
    this.phase = 'launch'
    this.t = this.leg = this.judged = this.high = this.flew = this.due = 0
    this.count = 4
    this.faults.length = 0
    this.holds = true
    this.sign.visible = false
    host.evacuate()
    host.film(true)
  }
  private fault(host: Host, text: string) { this.faults.push(text); host.tell(`Fault ${this.faults.length}`, text, 5); host.bang(1.5) }

  update(dt: number, now: Now, host: Host) {
    this.t += dt
    this.smoke.update(dt)
    const { t, era } = this, d = host.drive
    if (this.phase === 'launch') {
      const left = 3 - Math.floor(t / 0.8)
      if (left < this.count && left >= 0) { this.count = left; host.hint(left ? `Lift-off in ${left}` : 'Lift-off'); host.bang(1.2) }
      const burn = t - 2.2, up = Math.max(0, burn - 0.7)
      this.ship.position.y = 2.1 * up * up * (1 + up * 0.35)
      this.hum = Math.max(0, Math.min(1, burn))
      if (burn > 0) {
        host.shake(0.55)
        this.due += dt * 46
        while (this.due > 1) {
          this.due--
          const a = Math.random() * 6.283, y = this.ship.position.y
          if (y < 30) this.smoke.puff(PAD.x + Math.cos(a) * 2, 1.4, PAD.z + Math.sin(a) * 2, [Math.cos(a) * 13, 2 + Math.random() * 4, Math.sin(a) * 6], 7, 2.6, 0.25)
          this.smoke.puff(PAD.x, y + 0.4, PAD.z, [Math.cos(a) * 1.4, -15, Math.sin(a) * 1.4], 3.4, 0.75, 1.5)
        }
      }
      if (t > 7.4 && era && !now.veil) host.fade(() => {
        this.phase = 'arrive'
        this.t = this.hum = 0
        this.ship.visible = false
        this.smoke.clear()
        host.hint(null)
        host.travel(era, era.start)
        this.air.start(d.pose)
        this.y = this.air.y
      })
      return
    }
    if (now.veil) return
    if (this.phase === 'arrive') {
      if (t > 4.4) {
        this.phase = 'drive'
        this.t = 0
        this.holds = false
        host.film(false)
        host.tell('Your exam on the Moon', 'Same rules as at home. You weigh a sixth, the car floats, and I still want to see your turn signals.', 7)
        host.hint('Drive to the first flag')
      }
      return
    }
    if (this.phase === 'done') {
      if (t > 4.8) host.fade(() => {
        const n = this.faults.length, high = Math.round(this.high)
        host.travel(null, { x: 5.35, z: PAD.sign.z - 14, yaw: 0 })
        host.over()
        host.tell(n ? 'You passed, more or less' : 'Licensed on two worlds', n ? `${n} ${n === 1 ? 'fault' : 'faults'}, and a jump of ${high} meters. The Moon has no police yet, so that will do.` : `No faults, and a jump of ${high} meters. Please don’t try that on Broadway.`, 9)
      })
      return
    }
    this.drive(dt, now, host)
  }

  private drive(dt: number, now: Now, host: Host) {
    const d = host.drive, { air } = this
    if (this.own) glide(d, dt)
    const p = d.pose, x = p.x - O.x, z = p.z - O.z, landed = air.update(dt, p, d.speed)
    this.y = air.y
    this.pitch = air.pitch
    this.own = air.time > 0.05
    this.roll += ((this.own && air.time > 1 ? Math.sin(air.time * 0.7) * 0.07 : 0) - this.roll) * Math.min(1, dt * 2)
    this.flew = this.own ? this.flew + dt : 0
    const dust = (n: number, wide: number) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283; this.smoke.puff(p.x + Math.sin(p.yaw) * 1.6 + Math.cos(a) * wide * 0.4, this.y + 0.2, p.z + Math.cos(p.yaw) * 1.6 + Math.sin(a) * wide * 0.4, [Math.cos(a) * wide, 0.8 + Math.random() * 1.4, Math.sin(a) * wide], 1.5, 1.8, 0) } }
    if (landed > 1.2) { host.bang(Math.min(6, landed)); host.shake(Math.min(1, landed / 8)); dust(22, 5) }
    this.due += this.own ? 0 : dt * Math.min(16, Math.abs(d.speed) * 1.1)
    while (this.due > 1) { this.due--; dust(1, 0.8) }

    const [tx, tz] = [[0, FIRST], [SECOND, FIRST], [SECOND, END_Z]][this.leg]
    this.beacon.position.set(O.x + tx, terrain(tx, tz) - 1, O.z + tz)
    this.beacon.visible = this.leg < 2
    this.bay.position.set(O.x + SECOND, terrain(SECOND, END_Z), O.z + END_Z)
    this.bay.visible = this.leg === 2
    const near = Math.hypot(x - tx, z - tz), { blink } = now
    if (this.leg === 0) {
      if (near < 55) host.hint('Turn left at the flag. Signal first')
      // Judged where the turn begins, once
      if (!this.judged && near < 19) { this.judged = 1; if (blink !== 1) this.fault(host, 'No signal before the left turn. Nobody around is no excuse.') }
      if (x < -16 && Math.abs(z - FIRST) < 34) { this.leg = 1; host.hint('Foot down, straight over the ramp') }
    } else if (this.leg === 1) {
      if (this.flew > 0.8 && x < RAMP.from - RAMP.long) { this.high = Math.max(this.high, this.y); host.hint(this.flew > 3 ? `${Math.round(this.y)} meters up. The next turn goes right: signal now` : `${Math.round(this.y)} meters up`) }
      else if (x < SECOND + 90) host.hint('Turn right at the flag. Signal first')
      if (this.judged < 2 && near < 19) { this.judged = 2; if (blink !== -1) this.fault(host, 'No signal before the right turn. You had ten seconds in the air.') }
      if (Math.abs(x - SECOND) < 34 && z < FIRST - 16) { this.leg = 2; host.hint('Stop in the green space next to the lander') }
      // Whoever flew past the flag has to turn around
      if (x < SECOND - 40) host.hint('Too far. Turn around and go back to the flag')
    } else if (near < 2.6 && Math.abs(d.speed) < 0.4) {
      if (Math.abs(Math.sin(p.yaw)) > 0.45) { host.hint('Straighten up a little'); return }
      this.phase = 'done'
      this.t = 0
      this.holds = true
      this.bay.visible = false
      host.hint(null)
      host.film(true)
    }
  }
  /** How low the camera may go. */
  floor = (x: number, z: number) => (this.phase && this.phase !== 'launch' ? ground(x, z) : 0)

  shot(p: Pose, tall: boolean): Shot | null {
    const { t } = this
    if (this.phase === 'launch') {
      const y = this.ship.position.y
      if (t < 3.1) return { eye: [PAD.x + 20, 1.8 + t * 0.3, PAD.z + 6.5], look: [PAD.x, 14 + t * 5, PAD.z], fov: tall ? 88 : 74 }
      return { eye: [-52 + t * 2, 84, PAD.z + 104], look: [PAD.x, 34 + y * 0.85, PAD.z], fov: tall ? 66 : 46 }
    }
    if (this.phase === 'arrive') { const k = ease(t / 4.4), a = -0.9 + k * 0.75, r = 11 - k * 2; return { eye: [p.x + Math.sin(a) * r, this.y + 1.2 + k * 1.2, p.z + Math.cos(a) * r], look: [p.x - 1.5 * (1 - k), this.y + 2.6 - k * 1.2, p.z - 4], fov: tall ? 76 : 58 } }
    // The jump, from the edge of the crater
    if (this.phase === 'drive' && this.leg === 1 && this.flew > 0.5 && this.flew < 4.4) return { eye: [O.x + RAMP.from - RAMP.long - 12, 5, O.z + FIRST + 24], look: [p.x, this.y + 0.5, p.z], fov: tall ? 66 : 50 }
    if (this.phase === 'done') { const k = ease(t / 4.8); return { eye: [p.x + 5.6 - k * 1.5, this.y + 1.1, p.z + 7.5 + k * 2], look: [p.x + 0.4, this.y + 2 + k * 1.6, p.z - 3], fov: tall ? 74 : 54 } }
    return null
  }
  override reset() {
    super.reset()
    this.phase = null
    this.ship.position.y = 0
    this.beacon.visible = this.bay.visible = false
    this.smoke.clear()
  }
}
