import { BackSide, BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, Group, LatheGeometry, Mesh, MeshStandardMaterial, TorusGeometry, Vector2, Vector3, type Texture } from 'three'
import { gltf } from './assets'
import { Builder } from './build'
import { cloth, MUTED, world } from './materials'

/* ------------------------------------------------------------------- the statue */

/** How strong the lamp above the statue is. Its light comes from the front left. */
export const lamp = { value: 0 }
const LIT = `vec3 toLamp = normalize(vec3(-0.62, 1.0, 0.34)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.88, 0.7) * uLamp * (0.02 + 0.46 * pow(max(dot(N, toLamp), 0.0), 1.3));`
/** The dancer, 45 centimetres high, with her feet at the origin. She looks along +z. */
export async function loadStatue() {
  const { scene } = await gltf.loadAsync(`${import.meta.env.BASE_URL}models/statue.glb`)
  scene.traverse((o) => {
    const m = o as Mesh
    if (!m.isMesh) return
    const from = m.material as MeshStandardMaterial
    // Biscuit porcelain: matt, and light goes a little way into it
    m.material = world(from, 'porcelain', {
      uniforms: { uLamp: lamp }, head: 'uniform float uLamp;',
      albedo: '#ifdef USE_AOMAP\n diffuseColor.rgb *= 0.35 + 0.65 * texture2D(aoMap, vAoMapUv).r;\n#endif',
      light: `${LIT} float edge = pow(1.0 - max(dot(N, normalize(cameraPosition - vW)), 0.0), 2.5); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.8, 0.62) * edge * (0.02 + 0.03 * uLamp);`,
    })
    m.castShadow = m.receiveShadow = true
  })
  return scene
}

const marble = () => world(new MeshStandardMaterial({ roughness: 0.32 }), 'marble', {
  uniforms: { uLamp: lamp }, both: 'varying vec3 vO;', vertex: 'vO = position;', head: 'uniform float uLamp;',
  albedo: /* glsl */ `
    vec2 q = vec2(atan(vO.x, vO.z) * 0.16 + vO.y * 0.3, vO.y * 0.55 - vO.x * 0.2);
    vec4 a = texture2D(tNoise, q * 0.35), b = texture2D(tNoise, q * 0.8 + a.rg * 0.22), c = texture2D(tNoise, q * 2.1 + b.rg * 0.12);
    float vein = pow(max(1.0 - abs(b.r + (a.g - 0.5) * 0.7 - 0.5) * 2.0, 0.0), 22.0), fine = pow(max(1.0 - abs(c.g + (b.r - 0.5) * 0.5 - 0.5) * 2.0, 0.0), 26.0);
    diffuseColor.rgb = mix(vec3(0.012, 0.02, 0.015), vec3(0.034, 0.055, 0.04), a.r) + vec3(0.34, 0.34, 0.29) * (0.42 * vein + 0.1 * fine);`,
  light: LIT,
})
/** A column of green marble with a plate on top that notices when somebody takes something away. `h` metres high. */
export function pedestal(h: number) {
  const g = new Group(), p = (x: number, y: number) => new Vector2(x, y), top = h - 0.014
  const turned = new LatheGeometry([p(0.165, 0.09), p(0.172, 0.1), p(0.175, 0.115), p(0.172, 0.13), p(0.16, 0.14), p(0.148, 0.146), p(0.143, 0.158), p(0.148, 0.17), p(0.155, 0.182), p(0.15, 0.196), p(0.134, 0.204), p(0.13, 0.22), p(0.127, 0.4), p(0.12, top - 0.24), p(0.115, top - 0.135), p(0.125, top - 0.128), p(0.129, top - 0.118), p(0.125, top - 0.108), p(0.117, top - 0.1), p(0.122, top - 0.08), p(0.142, top - 0.062), p(0.156, top - 0.05)], 72)
  const stone = marble(), square = (w: number, y0: number, y1: number) => new Mesh(new BoxGeometry(w, y1 - y0, w).translate(0, (y0 + y1) / 2, 0), stone)
  g.add(new Mesh(turned, stone), square(0.38, 0, 0.09), square(0.33, top - 0.05, top))
  const b = new Builder(), led = new Mesh(new TorusGeometry(0.117, 0.0022, 8, 72).rotateX(Math.PI / 2).translate(0, h - 0.005, 0), new MeshStandardMaterial({ color: '#000', emissive: '#2dff62', emissiveIntensity: 1.6 }))
  b.add(new CylinderGeometry(0.112, 0.116, 0.014, 64).translate(0, h - 0.007, 0), '#1a1b1d', { rough: 0.3, metal: 0.7 })
  b.box(-0.05, 0.05, top - 0.0425, top - 0.0105, 0.164, 0.168, '#b08a45', { rough: 0.3, metal: 0.9 })
  g.add(b.mesh(), led)
  /** Green while she stands there, red once she is gone. */
  const alarm = (on: boolean) => { const m = led.material; m.emissive = new Color(on ? '#ff1a0c' : '#2dff62'); m.emissiveIntensity = on ? 4 : 1.6 }
  return { g, alarm }
}

/* ---------------------------------------------------------------------- the bag */

const LONG = 0.6, U = 56, V = 40, EMPTY = { w: 0.21, h: 0.135 }, FULL = { w: 0.25, h: 0.235 }
/** Where the zipper starts and ends, as a share of the length. */
const ZIP = [0.1, 0.9]
const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const pow = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e

/** Heavy canvas: worn on what sticks out, darker where it folds and at the ends. */
const sailcloth = (weave: Texture | null) => {
  const m = cloth(null, weave, 0.94)
  return world(m, 'sailcloth', {
    both: 'varying vec2 vC;', vertex: 'vC = uv;',
    albedo: /* glsl */ `
      vec2 q = vC * vec2(0.13, 0.11); vec3 a = texture2D(tNoise, q).rgb, b = texture2D(tNoise, q * 4.3 + 0.31).rgb;
      diffuseColor.rgb *= 0.62 + 0.5 * a.r + 0.22 * b.g; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.4))) * vec3(1.5, 1.4, 1.2), smoothstep(0.62, 0.85, b.r) * 0.35);`,
    light: MUTED,
  })
}
/** A duffel bag of heavy canvas, lying along x with its bottom at 0. It can be open or closed, and flat or full. */
export class Bag {
  readonly group = new Group()
  /** What lies in it. */
  readonly inside = new Group()
  private readonly skin = new BufferGeometry()
  private readonly bands: { g: BufferGeometry; at: (i: number, side: number) => Vector3; n: number }[] = []
  private readonly slider = new Group()
  private state = ''
  /** 0 to 1: how far the lips are apart, how far the zipper has closed them, and how full it is. */
  open = 0
  zip = 1
  full = 0

  constructor(weave: Texture | null) {
    const uv = new Float32Array((U + 1) * (V + 1) * 2), index: number[] = []
    for (let i = 0; i <= U; i++) for (let j = 0; j <= V; j++) uv.set([(i / U) * 7, (j / V) * 9], (i * (V + 1) + j) * 2)
    for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const a = i * (V + 1) + j, b = a + V + 1; index.push(a, a + 1, b, b, a + 1, b + 1) }
    this.skin.setAttribute('position', new BufferAttribute(new Float32Array((U + 1) * (V + 1) * 3), 3))
    this.skin.setAttribute('uv', new BufferAttribute(uv, 2))
    this.skin.setIndex(index)
    const canvas = sailcloth(weave), lining = cloth(null, null, 1), web = cloth(null, weave, 0.75), metal = cloth(null, null, 0.3)
    canvas.color.set('#4d4a3a'); lining.color.set('#0b0b0a'); web.color.set('#15161a'); metal.color.set('#84888d'); metal.metalness = 0.9
    lining.side = BackSide
    for (const m of [canvas, lining]) { const s = new Mesh(this.skin, m); s.frustumCulled = false; s.castShadow = s.receiveShadow = true; this.group.add(s) }
    const band = (n: number, material: MeshStandardMaterial, at: (i: number, side: number) => Vector3, repeat = 1) => {
      const g = new BufferGeometry(), t = new Float32Array((n + 1) * 4), k: number[] = []
      for (let i = 0; i <= n; i++) { t.set([0, (i / n) * repeat, 0.5, (i / n) * repeat], i * 4); if (i < n) k.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3) }
      g.setAttribute('position', new BufferAttribute(new Float32Array((n + 1) * 6), 3)); g.setAttribute('uv', new BufferAttribute(t, 2)); g.setIndex(k)
      material.side = 2
      const m = new Mesh(g, material)
      m.frustumCulled = false
      m.castShadow = true
      this.bands.push({ g, at, n })
      this.group.add(m)
    }
    // Webbing around the body, handles on both sides, piping at the ends, and the tape of the zipper
    for (const u of [0.27, 0.73]) band(40, web, (i, s) => this.surface(u + s * 0.031, 0.045 + (i / 40) * 0.91, 0.0035), 9)
    for (const side of [-1, 1]) band(30, web, (i, s) => {
      const k = i / 30, v = side > 0 ? 0.15 : 0.85, a = this.surface(0.27, v, 0.006), b = this.surface(0.73, v, 0.006), hang = Math.sin(k * Math.PI) ** 0.7
      return a.lerp(b, k).add(new Vector3(0, -hang * 0.055 + s * 0.013 * (0.35 + 0.65 * hang), side * (hang * 0.022 + s * 0.004)))
    }, 7)
    for (const u of [0.055, 0.945]) band(48, web, (i, s) => this.surface(u + s * 0.006, i / 48, 0.0045), 9)
    for (const side of [0, 1]) {
      band(64, web, (i, s) => this.surface(ZIP[0] + (i / 64) * (ZIP[1] - ZIP[0]), side ? 1 - 0.011 - s * 0.011 : 0.011 + s * 0.011, 0.0025), 10)
      band(64, metal, (i, s) => this.surface(ZIP[0] + (i / 64) * (ZIP[1] - ZIP[0]), side ? 1 - 0.0015 - s * 0.0015 : 0.0015 + s * 0.0015, 0.0042), 1)
    }
    const b = new Builder(), steel = { rough: 0.25, metal: 0.9 }
    b.box(-0.011, 0.011, 0, 0.008, -0.007, 0.007, '#c9ccd0', steel)
    b.add(new TorusGeometry(0.006, 0.0014, 8, 20).rotateX(Math.PI / 2).translate(0.013, 0.008, 0), '#c9ccd0', steel)
    b.box(0.015, 0.05, 0.005, 0.0085, -0.0045, 0.0045, '#15161a', { rough: 0.8 })
    this.slider.add(b.mesh())
    this.group.add(this.slider, this.inside)
    this.update()
  }
  /** Where the zipper is now, in the coordinates of the bag. */
  handle(out = new Vector3()) { return out.copy(this.slider.position) }
  /** How wide the slit is at a place, from its middle to the lip. */
  private gap(u: number) {
    const at = ZIP[1] - (ZIP[1] - ZIP[0]) * this.zip, k = Math.min(1, Math.max(0, (u - ZIP[0]) / (ZIP[1] - ZIP[0])))
    return 0.0015 + this.open * 0.078 * Math.sqrt(Math.max(0, Math.sin(k * Math.PI))) * smooth(at + 0.02, at - 0.16, u)
  }
  /** A place on the canvas: `u` along the bag, `v` once around it from lip to lip, and how far above the cloth. */
  private surface(u: number, v: number, lift = 0) {
    const f = this.full, w = EMPTY.w + (FULL.w - EMPTY.w) * f, h = EMPTY.h + (FULL.h - EMPTY.h) * f + this.open * 0.02, t = Math.abs(2 * u - 1), cap = Math.max(0.0001, 1 - t ** 9) ** 0.42
    // Half empty canvas sags between the seams
    const sag = 1 - (1 - f) * 0.16 * Math.sin(Math.min(1, Math.max(0, u)) * Math.PI) ** 2, gap = this.gap(u), from = Math.asin(Math.min(0.95, (2 * gap) / w) ** 1.25), a = from + v * (Math.PI * 2 - 2 * from), c = Math.cos(a), s = Math.sin(a)
    const loose = 0.0058 + 0.0065 * (1 - f), fold = Math.sin(u * 23 + Math.sin(a * 2 + 1) * 1.7) * 0.6 + Math.sin(u * 41 + a * 3.1) * 0.35 + Math.sin(u * 11 - a * 5.3) * 0.45, side = Math.min(1, Math.abs(s) * 1.6) * (1 - t ** 12)
    const out = lift + loose * fold * side
    return new Vector3((u - 0.5) * LONG * (1 - 0.03 * (1 - cap)), h * sag * (0.5 + 0.5 * pow(c, 0.72) * cap) + (c > 0 ? out * c : lift * c * 0.3) + (1 - cap) * h * 0.02, (w / 2) * pow(s, 0.72) * cap + out * s)
  }
  /** Moves the cloth, if anything has changed. */
  update() {
    const key = [this.open, this.zip, this.full].map((v) => v.toFixed(3)).join()
    if (key === this.state) return
    this.state = key
    const p = this.skin.attributes.position as BufferAttribute
    for (let i = 0; i <= U; i++) for (let j = 0; j <= V; j++) { const q = this.surface(i / U, j / V); p.setXYZ(i * (V + 1) + j, q.x, q.y, q.z) }
    p.needsUpdate = true
    this.skin.computeVertexNormals()
    for (const { g, at, n } of this.bands) {
      const q = g.attributes.position as BufferAttribute
      for (let i = 0; i <= n; i++) for (const s of [0, 1]) { const v = at(i, s * 2 - 1); q.setXYZ(i * 2 + s, v.x, v.y, v.z) }
      q.needsUpdate = true
      g.computeVertexNormals()
    }
    const u = ZIP[1] - (ZIP[1] - ZIP[0]) * this.zip, a = this.surface(u, 0, 0.004), b = this.surface(u, 1, 0.004)
    this.slider.position.copy(a.add(b).multiplyScalar(0.5))
  }
}
