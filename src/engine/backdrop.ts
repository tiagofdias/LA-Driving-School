import { BufferAttribute, BufferGeometry, Group, Mesh, MeshStandardMaterial } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { seeded } from './build'
import { T, Walls, type Facades, facadeMaterial } from './buildings'
import { dress, roofOf, type Tower } from './downtown'
import { crown, skyline } from './landmarks'
import { buildSign } from './letters'
import { world } from './materials'

/** Hills all around, higher in the north. The sign stands on the slope at the end of the main avenue. */
const SIGN = { x: 40, z: -1500 }
const hill = (x: number, z: number) => {
  const r = Math.hypot(x, z), a = Math.atan2(x, -z)
  const wave = (f: number, p: number) => Math.sin(x * f + p) * Math.cos(z * f * 1.13 + p * 1.7)
  const fold = 1 - Math.abs(wave(0.0031, 1.2)), fine = 1 - Math.abs(wave(0.0092, 4.1)), small = wave(0.027, 2.2)
  const north = 0.35 + 0.65 * Math.exp(-(a * a) / 1.1), rise = Math.min(1, Math.max(0, (r - 1050) / 1100)), up = rise * rise * (3 - 2 * rise)
  // A gap to the left of the avenue, where downtown and the evening sky are
  const gap = 1 - 0.62 * Math.exp(-((a + 0.5) ** 2) / 0.09)
  // A shelf for the letters
  const shelf = Math.exp(-(((x - SIGN.x) / 230) ** 2) - ((z - SIGN.z) / 120) ** 2), h = up * north * gap * (190 + 210 * fold + 80 * fine + 16 * small) - 8
  return h + (172 + (x - SIGN.x) * 0.05 - h) * Math.min(1, shelf * 1.4)
}

function hills() {
  const A = 300, R = 34, p: number[] = [], idx: number[] = []
  for (let i = 0; i <= A; i++) for (let k = 0; k <= R; k++) {
    const a = (i / A) * Math.PI * 2, r = 1000 + (k / R) ** 1.3 * 2600, x = Math.sin(a) * r, z = -Math.cos(a) * r
    p.push(x, hill(x, z), z)
    if (i < A && k < R) { const v = i * (R + 1) + k; idx.push(v, v + R + 1, v + 1, v + 1, v + R + 1, v + R + 2) }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return new Mesh(g, world(new MeshStandardMaterial({ roughness: 1 }), 'hills', {
    air: 0.3, dry: true, both: 'varying vec3 vL;', vertex: 'vL = position;',
    albedo: /* glsl */ `
      vec3 n1 = texture2D(tNoise, vL.xz * 0.0011 + vL.y * 0.0007).rgb, n2 = texture2D(tNoise, vL.xz * 0.0067 + vL.y * 0.003).rgb;
      float scrub = smoothstep(0.38, 0.62, n1.r * 0.5 + n2.g * 0.5);
      diffuseColor.rgb = mix(vec3(0.3, 0.23, 0.13), vec3(0.085, 0.1, 0.05), scrub) * (0.7 + 0.6 * n2.r);`,
    normal: /* glsl */ `
      vec2 b = texture2D(tNoise, vL.xz * 0.004).rg - 0.5;
      N = normalize(N + vec3(b.x, 0.0, b.y) * 1.1);
      normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);`,
    light: /* glsl */ `
      // House lights scattered over the slopes
      vec2 cell = floor(vL.xz * 0.045), q = fract(vL.xz * 0.045) - 0.5;
      totalEmissiveRadiance += step(0.8, hash(cell)) * smoothstep(0.12, 0.03, length(q)) * smoothstep(260.0, 40.0, vL.y) * vec3(1.0, 0.7, 0.38) * uNight * 1.6;`,
  }))
}

/** The real downtown of Los Angeles. Where the ground rises, the towers stand on it. */
function towers(facades: Facades, list: Tower[]) {
  const rand = seeded(77), walls = new Walls(), layers = [T.glass, T.ribbon, T.office, T.glass, T.fins, T.slab], roofs: BufferGeometry[] = [], extra: Mesh[] = []
  list.forEach((tower, i) => {
    const x = tower.walls[0] * 0.05, z = tower.walls[1] * 0.05, sink = 4 - Math.max(0, hill(x, z)) * 0.8
    // The tallest is white granite, the others are glass, bronze and concrete
    const best = tower.height > 300, tone = 1.2 + rand() * 1.7
    dress(tower, walls, 0, 0, best ? T.slab : layers[i % layers.length], best ? [2.5, 2.4, 2.2] : [tone, tone * (0.94 + rand() * 0.06), tone * (0.86 + rand() * 0.16)], i, sink)
    if (best) {
      // The middle of its highest walls
      const w = tower.walls, top: number[][] = []
      for (let k = 0; k < w.length; k += 6) if (w[k + 5] * 0.05 > tower.height - 1) top.push([w[k], w[k + 1]], [w[k + 2], w[k + 3]])
      const middle = (axis: number) => (Math.min(...top.map((p) => p[axis])) + Math.max(...top.map((p) => p[axis]))) * 0.025
      extra.push(crown(middle(0), tower.height - sink, middle(1), 15))
    }
    if (tower.roof.length) roofs.push(roofOf(tower, 0, 0, sink))
  })
  const roof = mergeGeometries(roofs)
  roof.computeVertexNormals()
  return [...extra, walls.mesh(facadeMaterial(facades, 0.42)), new Mesh(roof, world(new MeshStandardMaterial({ color: '#6a6762', roughness: 1 }), 'tower-roof', { air: 0.42, dry: true }))]
}

const NAMES = ['LOS ANGELES', 'HOLLYWOOD']
const letters = (text: string) => buildSign(text, 40, (x) => Math.max(hill(x + SIGN.x, SIGN.z), hill(x + SIGN.x, SIGN.z + 45)) + 3).translate(SIGN.x, 0, SIGN.z + 20)

/** Hills, the sign and downtown. They follow the car most of the way, so they never come close. */
export class Backdrop {
  readonly group = new Group()
  private readonly sign: Mesh
  private name = 0
  constructor(facades: Facades, downtown: Tower[]) {
    const sign = this.sign = new Mesh(letters(NAMES[0]),
      world(new MeshStandardMaterial({ color: '#f4f2ea', roughness: 0.8 }), 'letters', { air: 0.24, dry: true, light: 'totalEmissiveRadiance += vec3(1.0, 0.95, 0.86) * max(N.z, 0.0) * uNight * 0.75;' }),
    )
    this.group.add(hills(), sign, skyline(facades, hill), ...towers(facades, downtown))
    this.group.traverse((m) => { m.frustumCulled = false; m.castShadow = m.receiveShadow = false })
  }
  rename() {
    this.sign.geometry.dispose()
    this.sign.geometry = letters(NAMES[this.name = 1 - this.name])
  }
  update(x: number, z: number) { this.group.position.set(x * 0.8, 0, z * 0.8) }
}
