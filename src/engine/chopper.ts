import {
  AdditiveBlending, BoxGeometry, BufferGeometry, CanvasTexture, CircleGeometry, ConeGeometry, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, MathUtils, Mesh, PlaneGeometry, ShaderMaterial,
  SphereGeometry, TorusGeometry, Vector3,
} from 'three'
import { Builder, canvas, fitText, printed } from './build'
import { COMMON, END, FOLD, shared } from './shared'

/** One rib of the hull: z, half its width, its lowest and highest point, and how square it is. */
type Rib = [z: number, half: number, low: number, high: number, square: number]
const CABIN: Rib[] = [
  [-2.42, 0.02, 1.0, 1.04, 2], [-2.36, 0.3, 0.84, 1.24, 2], [-2.1, 0.62, 0.68, 1.54, 2.2], [-1.6, 0.88, 0.58, 1.92, 2.5], [-0.9, 1.0, 0.54, 2.2, 2.9], [0, 1.04, 0.54, 2.3, 3.2], [0.9, 1.02, 0.58, 2.28, 3.2],
  [1.6, 0.86, 0.7, 2.22, 2.8], [2.3, 0.58, 0.98, 2.14, 2.4], [3.0, 0.34, 1.3, 2.04, 2.1], [3.8, 0.23, 1.46, 1.96, 2], [5.6, 0.17, 1.58, 1.94, 2], [7.4, 0.12, 1.68, 1.92, 2], [7.7, 0.02, 1.78, 1.82, 2],
]
const COWL: Rib[] = [[-0.95, 0.05, 2.1, 2.2, 2], [-0.6, 0.4, 2.05, 2.5, 2.4], [0, 0.56, 2.05, 2.72, 2.8], [0.9, 0.55, 2.05, 2.74, 2.8], [1.7, 0.4, 2.0, 2.58, 2.4], [2.3, 0.2, 2.0, 2.34, 2], [2.6, 0.03, 2.1, 2.16, 2]]

/** A smooth skin over the ribs. `from` and `to` are angles, with 0 on the right side and a quarter turn at the top. */
function skin(ribs: Rib[], z0 = -99, z1 = 99, from = 0, to = Math.PI * 2, out = 0, long = 72, round = 40) {
  const lo = Math.max(z0, ribs[0][0]), hi = Math.min(z1, ribs[ribs.length - 1][0]), at: number[] = [], index: number[] = []
  const rib = (z: number) => {
    let i = 0
    while (i < ribs.length - 2 && ribs[i + 1][0] < z) i++
    const a = ribs[i], b = ribs[i + 1], k = (z - a[0]) / (b[0] - a[0]), h = b[0] - a[0]
    const slope = (n: number, v: number) => { const p = ribs[Math.max(0, n - 1)], q = ribs[Math.min(ribs.length - 1, n + 1)]; return (q[v] - p[v]) / (q[0] - p[0]) }
    return [1, 2, 3, 4].map((v) => a[v] * (1 + 2 * k) * (1 - k) ** 2 + slope(i, v) * h * k * (1 - k) ** 2 + b[v] * k * k * (3 - 2 * k) + slope(i + 1, v) * h * k * k * (k - 1))
  }
  for (let i = 0; i <= long; i++) {
    const z = lo + ((hi - lo) * i) / long, [half, low, high, square] = rib(z)
    for (let j = 0; j <= round; j++) {
      const a = from + ((to - from) * j) / round, c = Math.cos(a), s = Math.sin(a), p = 2 / square
      at.push((Math.max(0.01, half) + out) * Math.sign(c) * Math.abs(c) ** p, (low + high) / 2 + (Math.max(0.01, (high - low) / 2) + out) * Math.sign(s) * Math.abs(s) ** p, z)
      if (i && j) { const q = i * (round + 1) + j, o = q - round - 1; index.push(o - 1, o, q, o - 1, q, q - 1) }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(at, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

/** Light in the air: 1 is the ray of the lamp, 5 the pool where it meets the ground, 9 the blades that turn too fast to see. */
const light = () => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 0 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
  vertexShader: `${COMMON} ${FOLD} varying vec2 vUv; varying vec3 vN, vV; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * seen(w.xyz); }`,
  fragmentShader: /* glsl */ `
    ${COMMON} varying vec2 vUv; varying vec3 vN, vV; uniform float uPower;
    void main() {
      vec3 c = vec3(0.86, 0.93, 1.0) * uPower;
      if (vUv.y > 8.0) { float r = vUv.x; c = (uMid + uHorizon) * 0.5 * uPower * smoothstep(1.0, 0.97, r) * smoothstep(0.05, 0.3, r) * (0.7 + 0.3 * smoothstep(0.9, 0.95, r)); }
      else if (vUv.y > 4.0) c *= 0.75 * smoothstep(1.0, 0.72, vUv.x);
      else c *= 0.2 * pow(abs(dot(normalize(vN), vV)), 2.6) * vUv.y * (0.35 + 0.65 * vUv.y);
      gl_FragColor = vec4(c, 1.0);
      ${END}
    }`,
})
const marked = (g: BufferGeometry, r: number, mark: number) => {
  const p = g.getAttribute('position'), uv = g.getAttribute('uv')
  for (let i = 0; i < p.count; i++) uv.setXY(i, Math.hypot(p.getX(i), p.getZ(i)) / r, mark)
  return g
}
const DOWN = new Vector3(0, -1, 0), LAMP = new Vector3(0, 0.42, -1.75), BLADE = 5.5

/** The helicopter of the police: it hangs in the air, leans into its turns and keeps its lamp on somebody. */
export class Chopper {
  readonly group = new Group()
  readonly at = new Vector3()
  private readonly body = new Group()
  private readonly rotor = new Group()
  private readonly tail = new Group()
  private readonly ray = new Mesh(new ConeGeometry(1, 1, 36, 1, true).translate(0, -0.5, 0), light())
  private readonly pool = new Mesh(marked(new CircleGeometry(1, 40).rotateX(-Math.PI / 2), 1, 5), light())
  private readonly v = new Vector3()
  private readonly to = new Vector3()
  private readonly from = new Vector3()
  private yaw = 0

  constructor() {
    const b = new Builder(), navy = '#0d1a30', white = '#e6e9ec', coat = { rough: 0.22, metal: 0.1 }, glass = { rough: 0.05, metal: 0.65 }, steel = { rough: 0.35, metal: 0.8 }, half = Math.PI
    // White above, navy below, with a line of gold between them
    b.add(skin(CABIN, -99, 99, -half * 0.03, half * 1.03), white, coat)
    b.add(skin(CABIN, -99, 99, half * 1.03, half * 1.97), navy, coat)
    for (const s of [0, 1]) b.add(skin(CABIN, -2.2, 7.4, s ? half * 1.03 : -half * 0.055, s ? half * 1.055 : -half * 0.03, 0.006, 60, 2), '#d9a520', coat)
    b.add(skin(COWL), navy, coat)
    // Windscreen, doors with windows, and the windows in the floor
    b.add(skin(CABIN, -2.05, -0.95, half * 0.06, half * 0.485, 0.012, 24, 18), '#0a0f14', glass)
    b.add(skin(CABIN, -2.05, -0.95, half * 0.515, half * 0.94, 0.012, 24, 18), '#0a0f14', glass)
    for (const s of [0, 1]) {
      const side = (z0: number, z1: number, a: number, c: number, color: string, out: number, finish = glass) => b.add(skin(CABIN, z0, z1, s ? half * (1 - c) : half * a, s ? half * (1 - a) : half * c, out, 14, 12), color, finish)
      side(-0.8, 0.12, 0.045, 0.27, '#0a0f14', 0.012); side(0.26, 1.2, 0.045, 0.27, '#0a0f14', 0.012)
      side(-1.95, -1.25, -0.24, -0.08, '#0a0f14', 0.012)
      for (const z of [-0.88, 0.19, 1.28]) side(z - 0.008, z + 0.008, -0.2, 0.34, '#3a4048', 0.004, coat)
      const x = s ? -1 : 1
      b.beam([x * 1.05, 1.22, 0.02], [x * 1.05, 1.22, -0.16], 0.02, '#23272d', steel); b.beam([x * 1.04, 1.22, 1.1], [x * 1.04, 1.22, 0.94], 0.02, '#23272d', steel)
      // Skids on bent legs
      b.beam([x * 1.12, 0.05, -2.0], [x * 1.12, 0.05, 1.7], 0.05, '#23272d', steel, 10); b.beam([x * 1.12, 0.05, -2.0], [x * 1.12, 0.26, -2.35], 0.05, '#23272d', steel, 10)
      for (const z of [-1.0, 0.95]) b.beam([x * 1.12, 0.05, z], [x * 0.55, 0.66, z], 0.045, '#23272d', steel, 8)
      b.beam([x * 1.12, 0.3, -0.7], [x * 1.12, 0.3, 0.7], 0.035, '#23272d', steel, 8)
      // The tail plane, with a plate at each end
      b.add(new BoxGeometry(1.05, 0.05, 0.46).translate(x * 0.62, 1.8, 6.1), white, coat); b.add(new BoxGeometry(0.04, 0.62, 0.56).translate(x * 1.15, 1.84, 6.14), navy, coat)
      b.add(new SphereGeometry(0.05, 10, 8).translate(x * 1.17, 1.84, 5.84), s ? '#ff2010' : '#10ff50', 5)
      // Exhausts, and vents below the mast
      b.add(new CylinderGeometry(0.13, 0.15, 0.5, 16).rotateX(Math.PI / 2 - 0.35).translate(x * 0.2, 2.42, 2.3), '#4a4643', steel)
      b.box(x * 0.555 - 0.012, x * 0.555 + 0.012, 2.25, 2.5, 0.15, 0.75, '#0a0c0f', { rough: 0.9 })
    }
    for (const [y0, y1, z0, z1] of [[1.8, 3.05, 7.05, 7.55], [1.05, 1.75, 7.1, 7.5]]) {
      const lean = y1 > 2 ? 0.42 : -0.3, fin = new BoxGeometry(0.07, y1 - y0, z1 - z0).translate(0, (y0 + y1) / 2, (z0 + z1) / 2), p = fin.getAttribute('position')
      for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + (p.getY(i) > (y0 + y1) / 2 === y1 > 2 ? lean * Math.sign(lean) : 0))
      fin.computeVertexNormals()
      b.add(fin, navy, coat)
    }
    b.add(new SphereGeometry(0.07, 10, 8).translate(0, 3.08, 7.72), '#ff2a18', 5)
    // The mast, a camera ball under the nose and the lamp
    b.rod(0, 2.6, 0.3, 0.09, 0.55, '#3a4048', steel, 14); b.add(new CylinderGeometry(0.2, 0.26, 0.16, 18).translate(0, 2.84, 0.3), '#23272d', steel)
    b.add(new SphereGeometry(0.2, 18, 14).translate(0.42, 0.48, -1.55), '#15181c', { rough: 0.2, metal: 0.4 })
    b.add(new CylinderGeometry(0.2, 0.16, 0.34, 18).rotateX(0.9).translate(LAMP.x, LAMP.y, LAMP.z), '#1b1e23', steel); b.add(new CylinderGeometry(0.17, 0.17, 0.02, 18).rotateX(0.9).translate(LAMP.x, LAMP.y - 0.11, LAMP.z - 0.14), '#eef4ff', 6)
    this.body.add(b.mesh())
    const name: CanvasTexture = canvas(512, 96, (c) => { c.fillStyle = '#0d1a30'; c.fillRect(0, 0, 512, 96); c.fillStyle = '#f2f4f6'; c.textAlign = 'center'; fitText(c, 'POLICE', 256, 80, 480, 92, 900) })
    const paint = printed(name, 0.35)
    for (const s of [-1, 1]) { const m = new Mesh(new PlaneGeometry(1.5, 0.28), paint); m.position.set(s * 1.05, 1.08, 0.3); m.rotation.y = (s * Math.PI) / 2; this.body.add(m) }

    const blades = new Builder(), dark = { rough: 0.5, metal: 0.3 }
    for (let i = 0; i < 4; i++) { blades.at(0, 0, 0, (i * Math.PI) / 2); blades.box(0.2, BLADE, -0.012, 0.012, -0.12, 0.13, '#1a1c20', dark); blades.box(BLADE - 0.35, BLADE, -0.014, 0.014, -0.121, 0.131, '#e2b81c', dark) }
    blades.home(); blades.add(new TorusGeometry(0.2, 0.05, 8, 18).rotateX(Math.PI / 2), '#3a4048', steel)
    this.rotor.add(blades.mesh())
    const disc = new Mesh(marked(new CircleGeometry(BLADE, 64).rotateX(-Math.PI / 2), BLADE, 9), light())
    ;(disc.material as ShaderMaterial).uniforms.uPower.value = 0.045
    this.rotor.add(disc)
    this.rotor.position.set(0, 3.1, 0.3)
    const small = new Builder()
    for (let i = 0; i < 2; i++) small.box(-0.012, 0.012, i ? -0.92 : 0.05, i ? -0.05 : 0.92, -0.07, 0.07, '#1a1c20', dark)
    this.tail.add(small.mesh())
    this.tail.position.set(0.2, 1.85, 7.35)
    this.body.add(this.rotor, this.tail)
    this.ray.renderOrder = this.pool.renderOrder = disc.renderOrder = 7
    this.group.add(this.body, this.ray, this.pool)
    this.group.visible = false
  }

  /** Straight to a place, without a flight. */
  put(x: number, y: number, z: number, yaw: number) { this.at.set(x, y, z); this.v.set(0, 0, 0); this.yaw = yaw; this.group.visible = true }

  /** Flies towards `goal` and looks at `mark`. `quick` is how hard it tries. */
  update(dt: number, time: number, goal: [number, number, number], mark: [number, number, number], quick = 1.1, flies = false) {
    if (!this.group.visible) return
    const { v, at, to, from, body } = this
    to.set(...goal).sub(at)
    v.addScaledVector(to, dt * quick * quick).multiplyScalar(Math.exp(-dt * quick * 1.7))
    at.addScaledVector(v, dt)
    const want = Math.atan2(at.x - mark[0], at.z - mark[2]), turn = Math.atan2(Math.sin(want - this.yaw), Math.cos(want - this.yaw))
    this.yaw += turn * Math.min(1, dt * 2)
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw), right = v.x * c - v.z * s, ahead = -v.x * s - v.z * c
    body.position.copy(at).y += Math.sin(time * 1.1) * 0.25
    body.rotation.set(MathUtils.clamp(-ahead * 0.012, -0.3, 0.25) + Math.sin(time * 0.9) * 0.012, this.yaw, MathUtils.clamp(-right * 0.016, -0.35, 0.35) + Math.sin(time * 1.3) * 0.015, 'YXZ')
    this.rotor.rotation.y = time * 37
    this.tail.rotation.x = time * 61
    body.updateMatrixWorld()
    from.copy(LAMP).applyMatrix4(body.matrixWorld)
    to.set(...mark)
    const far = to.distanceTo(from), power = 0.011 + 0.3 * shared.uNight.value
    this.ray.position.copy(from)
    this.ray.quaternion.setFromUnitVectors(DOWN, to.sub(from).normalize())
    this.ray.scale.set(3.6, far, 3.6)
    this.pool.position.set(mark[0], mark[1] + 0.05, mark[2])
    this.pool.scale.setScalar(3.9)
    // No pool under a car in the air. By day the lamp hardly shows
    ;(this.ray.material as ShaderMaterial).uniforms.uPower.value = 0.12 + 0.5 * shared.uNight.value
    ;(this.pool.material as ShaderMaterial).uniforms.uPower.value = flies ? 0 : power
  }
  hide() { this.group.visible = false }
}
