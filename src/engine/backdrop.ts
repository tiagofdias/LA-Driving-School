import { BufferAttribute, BufferGeometry, Group, Mesh, MeshStandardMaterial } from 'three'
import type { Facades } from './buildings'
import { skyline } from './landmarks'
import { buildSign } from './letters'
import { world } from './materials'

/**
 * Hills all around, higher in the north. The sign stands on the slope at the end of every avenue, small and high enough
 * to fit into the piece of sky between the houses.
 */
const SIGN = { x: 0, z: -1500, y: 274, tall: 20 }
const hill = (x: number, z: number) => {
  const r = Math.hypot(x, z), a = Math.atan2(x, -z)
  const wave = (f: number, p: number) => Math.sin(x * f + p) * Math.cos(z * f * 1.13 + p * 1.7)
  const fold = 1 - Math.abs(wave(0.0031, 1.2)), fine = 1 - Math.abs(wave(0.0092, 4.1)), small = wave(0.027, 2.2)
  const north = 0.35 + 0.65 * Math.exp(-(a * a) / 1.1), rise = Math.min(1, Math.max(0, (r - 1050) / 1100)), up = rise * rise * (3 - 2 * rise)
  // A gap to the left of the avenue, where downtown and the evening sky are
  const gap = 1 - 0.62 * Math.exp(-((a + 0.5) ** 2) / 0.09)
  // A shelf for the letters, on the slope of a mountain that stands behind them
  const shelf = Math.exp(-(((x - SIGN.x) / 230) ** 2) - ((z - SIGN.z) / (z > SIGN.z ? 230 : 70)) ** 2)
  const peak = (380 + 90 * fold + 50 * fine) * Math.exp(-(((x - SIGN.x) / 560) ** 2) - ((z - SIGN.z + 330) / 270) ** 2)
  const h = Math.max(up * north * gap * (190 + 210 * fold + 80 * fine + 16 * small), peak * rise ** 0.25) - 8
  return h + (SIGN.y + (x - SIGN.x) * 0.04 - h) * Math.min(1, shelf * 1.4)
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

const NAMES = ['LOS ANGELES', 'HOLLYWOOD']
const letters = (text: string) => buildSign(text, SIGN.tall, (x) => Math.max(...[-10, 20, 50, 80, 110].map((z) => hill(x + SIGN.x, SIGN.z + z))) + 21).translate(SIGN.x, 0, SIGN.z + 20)

/**
 * Hills, the sign, City Hall and the observatory. They follow the car, so they never come close.
 * The gap between the houses is left of the road at the south end, and straight ahead at the north end.
 */
export class Backdrop {
  readonly group = new Group()
  private readonly sign: Mesh
  private name = 0
  constructor(facades: Facades) {
    const sign = this.sign = new Mesh(letters(NAMES[0]),
      world(new MeshStandardMaterial({ color: '#f4f2ea', roughness: 0.8 }), 'letters', { air: 0.06, dry: true, light: 'totalEmissiveRadiance += vec3(1.0, 0.95, 0.86) * max(N.z, 0.0) * uNight * 0.75;' }),
    )
    this.group.add(hills(), sign, skyline(facades, hill))
    this.group.traverse((m) => { m.frustumCulled = false; m.castShadow = m.receiveShadow = false })
  }
  rename() {
    this.sign.geometry.dispose()
    this.sign.geometry = letters(NAMES[this.name = 1 - this.name])
  }
  update(x: number, z: number) { this.group.position.set(x * 0.94 - 40 + 40 * Math.min(1, Math.max(0, z / -500)), 0, z * 0.8) }
}
