import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CircleGeometry, Color, CylinderGeometry, DoubleSide, Group, InstancedBufferAttribute, InstancedMesh,
  Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, SphereGeometry, type Texture,
  Vector3,
} from 'three'
import type { Review } from '../content'
import { Builder, canvas, fitText, FONT, instanced, pick, place, printed, seeded, wrapText, type Rand } from './build'
import { KERB } from './ground'
import { BLOCK_X, BLOCK_Z, BOARDS, broken, COLS, HYDRANTS, isClear, LAMP_GAP, MID_AVENUE, MID_STREET, NORTH, PARK_Z, ROWS, signal, YARD, type Lamp, type Rect } from './map'
import { built, world } from './materials'
import type { Props } from './props'
import { COMMON, END, shared } from './shared'

export interface TreeModel { bark: BufferGeometry; leaf: BufferGeometry; barkMap: Texture | null; leafMap: Texture | null }
export interface StreetAssets { frond: Texture; trees: TreeModel[] }

/** Walks along both sides of every street. `yaw` turns things to face the street. */
function alongStreets(gap: number, start: number, off: number, visit: (x: number, z: number, yaw: number, avenue: boolean, line: number, side: number) => void) {
  const near = (v: number, size: number) => Math.abs(v - Math.round(v / size) * size)
  for (const c of COLS) for (const side of [-1, 1]) for (let z = NORTH + start; z < 0; z += gap) {
    if (near(z, BLOCK_Z) > 19 && !MID_AVENUE.some((m) => Math.abs(z - m) < 6)) visit(c * BLOCK_X + side * off, z, side > 0 ? -Math.PI / 2 : Math.PI / 2, true, c, side)
  }
  for (const r of ROWS) for (const side of [-1, 1]) for (let x = -BLOCK_X + start; x < BLOCK_X; x += gap) {
    if (near(x, BLOCK_X) > 19 && !MID_STREET.some((m) => Math.abs(x - m) < 6)) visit(x, r * BLOCK_Z + side * off, side > 0 ? Math.PI : 0, false, r, side)
  }
}

/** Everything small is merged per stretch of street, so what lies behind the camera costs nothing. */
class Chunks {
  private readonly cells = new Map<string, Builder>()
  at(x: number, z: number, yaw = 0, y = KERB) {
    const key = `${Math.floor((x + 40) / 80)}|${Math.floor(z / 100)}`
    let b = this.cells.get(key)
    if (!b) this.cells.set(key, b = new Builder())
    return b.at(x, y, z, yaw)
  }
  group() { const g = new Group(); for (const b of this.cells.values()) if (!b.empty) g.add(b.mesh()); return g }
}
/** The same idea for things drawn many times. */
function scattered(list: Matrix4[], make: (cell: Matrix4[]) => (Mesh | InstancedMesh)[]) {
  const cells = new Map<string, Matrix4[]>(), group = new Group()
  for (const m of list) {
    const key = `${Math.floor((m.elements[12] + 80) / 160)}|${Math.floor(m.elements[14] / 100)}`
    cells.set(key, [...(cells.get(key) ?? []), m])
  }
  for (const cell of cells.values()) for (const m of make(cell)) { m.castShadow = m.receiveShadow = true; group.add(m) }
  return group
}

/* --------------------------------------------------------------- furniture */

const POLE = '#3b4046', DARK: [string, object] = ['#24272b', { rough: 0.5, metal: 0.5 }]

function furniture(rand: Rand, solids: Rect[], props: Props) {
  const all = new Chunks()
  const post = (x: number, z: number, r = 0.15) => solids.push({ x0: x - r, x1: x + r, z0: z - r, z1: z + r })

  // Lamps
  const lamps: Matrix4[] = []
  const lamp = (x: number, z: number, yaw: number) => {
    if (!isClear(x, z)) return
    const b = all.at(x, z, yaw)
    b.rod(0, 0, 0, 0.17, 0.5, POLE, undefined, 10, 0.13)
    b.rod(0, 0.5, 0, 0.1, 7.3, POLE, undefined, 8, 0.065)
    b.beam([0, 7.7, 0], [0, 8.1, 1.2], 0.045, POLE)
    b.beam([0, 8.1, 1.2], [0, 8.2, 2.7], 0.04, POLE)
    b.box(-0.17, 0.17, 8.12, 8.24, 2.55, 3.3, '#4c5157', { rough: 0.5, metal: 0.6 })
    lamps.push(place(x, KERB, z, yaw))
    post(x, z)
  }
  for (const c of COLS) for (const side of [-1, 1]) for (let z = NORTH; z <= 0; z += LAMP_GAP) if (z % BLOCK_Z) lamp(c * BLOCK_X + side * 11, z, side > 0 ? -Math.PI / 2 : Math.PI / 2)
  for (const r of ROWS) for (const side of [-1, 1]) for (let x = -BLOCK_X; x <= BLOCK_X; x += LAMP_GAP) if (x % BLOCK_X) lamp(x, r * BLOCK_Z + side * 11, side > 0 ? Math.PI : 0)

  // Parking meters, one for each marked space
  alongStreets(7, 3.4, 10.25, (x, z, yaw) => {
    if (!isClear(x, z) || rand() < 0.25) return
    const b = all.at(x, z, yaw)
    b.rod(0, 0, 0, 0.032, 1.15, '#7d8388', undefined, 6)
    b.box(-0.085, 0.085, 1.12, 1.36, -0.06, 0.06, '#555b61', { rough: 0.4, metal: 0.7 })
    b.box(-0.055, 0.055, 1.22, 1.33, 0.06, 0.066, '#9fb0a8', { rough: 0.2 })
  })
  HYDRANTS.length = 0
  // The rest of what stands about on a pavement
  alongStreets(17, 9, 10.7, (x, z, yaw, avenue, line) => {
    if (!isClear(x, z)) return
    const b = all.at(x, z, yaw), kind = rand()
    if (kind < 0.16) {
      // Not next to the spaces where people practice parking
      if (line === 0 && avenue && x > 0 && Math.abs(z - PARK_Z) < 18) return
      HYDRANTS.push([x, z])
      b.rod(0, 0, 0, 0.13, 0.56, '#c9a227', { rough: 0.45 }, 12); b.rod(0, 0.56, 0, 0.14, 0.16, '#c9a227', { rough: 0.45 }, 12, 0.05)
      b.beam([-0.24, 0.4, 0], [0.24, 0.4, 0], 0.06, '#c9a227', { rough: 0.45 }, 8); b.rod(0, 0, 0, 0.18, 0.05, '#c9a227', { rough: 0.5 }, 12)
      post(x, z)
    } else if (kind < 0.42) {
      b.rod(0, 0.06, 0, 0.27, 0.86, '#23382f', { rough: 0.5, metal: 0.3 }, 14, 0.3); b.rod(0, 0.92, 0, 0.32, 0.07, '#1b2c25', { rough: 0.5, metal: 0.3 }, 14)
      b.rod(0, 0.99, 0, 0.2, 0.04, '#0d0f0e', 0, 14)
      post(x, z, 0.25)
    } else if (kind < 0.62) {
      // A bench that looks at the shops
      for (const k of [0, 1, 2]) b.box(-0.9, 0.9, 0.42, 0.46, -0.2 + k * 0.15, -0.08 + k * 0.15, '#7a5232', { rough: 0.7 })
      for (const k of [0, 1]) b.box(-0.9, 0.9, 0.6 + k * 0.17, 0.73 + k * 0.17, 0.27, 0.31, '#7a5232', { rough: 0.7 })
      for (const s of [-0.7, 0.7]) { b.box(s - 0.03, s + 0.03, 0, 0.42, -0.18, 0.24, ...DARK); b.box(s - 0.03, s + 0.03, 0.42, 0.9, 0.24, 0.28, ...DARK) }
      solids.push({ x0: x - 0.6, x1: x + 0.6, z0: z - 0.6, z1: z + 0.6 })
    } else if (kind < 0.76) {
      // News boxes
      ;['#b3261e', '#1f4a8a', '#d9a520', '#e6e4dc'].slice(0, 2 + Math.floor(rand() * 3)).forEach((c, i) => {
        const o = i * 0.5 - 0.6
        b.box(o - 0.22, o + 0.22, 0.32, 1.08, -0.2, 0.2, c, { rough: 0.45 }); b.box(o - 0.17, o + 0.17, 0.72, 1.02, -0.21, -0.2, '#d8dad5', { rough: 0.2 }); b.box(o - 0.05, o + 0.05, 0, 0.32, -0.05, 0.05, ...DARK)
      })
      solids.push({ x0: x - 0.8, x1: x + 0.8, z0: z - 0.5, z1: z + 0.5 })
    } else if (kind < 0.84 && avenue && line === 0) {
      // A bus shelter
      for (const s of [-1.7, 1.7]) for (const d of [0, 1.15]) b.box(s - 0.04, s + 0.04, 0, 2.45, d - 0.04 - 0.4, d + 0.04 - 0.4, ...DARK)
      b.box(-1.95, 1.95, 2.45, 2.55, -0.6, 0.95, '#2c3136', { rough: 0.4, metal: 0.6 })
      b.box(-1.95, 1.95, 2.4, 2.45, -0.5, 0.85, '#fff3d8', 0.25)
      b.box(-1.2, 1.2, 0.42, 0.48, 0.3, 0.66, '#8d949a', { rough: 0.4, metal: 0.7 })
      b.box(-1.7, 1.7, 0.3, 0.34, 0.74, 0.78, ...DARK); b.box(-1.7, 1.7, 2.1, 2.14, 0.74, 0.78, ...DARK)
      b.box(1.62, 1.7, 0.5, 2.2, -0.3, 0.65, '#d35a3a', 0.35)
      solids.push({ x0: x - 1, x1: x + 1, z0: z - 1.9, z1: z + 1.9 })
    } else if (kind < 0.97) {
      const what = kind < 0.88 ? 'cabinet' : kind < 0.93 ? 'utility' : 'trash'
      props.want(what, x, KERB, z, yaw, 0, [0.5, 0.5])
    }
  })

  // Wooden poles and their wires, over the outer avenues
  for (const c of [-1, 1]) {
    const x = c * BLOCK_X + 11.35, tops = [-0.95, -0.35, 0.35, 0.95]
    for (let z = NORTH + 25; z < 0; z += 50) {
      const b = all.at(x, z)
      b.rod(0, 0, 0, 0.17, 10.6, '#5c4633', { rough: 0.95 }, 8, 0.12)
      for (const y of [9.4, 10.1]) b.box(-1.1, 1.1, y, y + 0.12, -0.06, 0.06, '#4f3c2c', { rough: 0.95 })
      for (const t of tops) b.rod(t, 10.22, 0, 0.04, 0.14, '#9db0a4', { rough: 0.3 }, 6)
      if (rand() < 0.5) b.rod(0.36, 8.1, 0, 0.24, 0.85, '#8d9296', { rough: 0.5, metal: 0.4 }, 12)
      post(x, z)
      if (z + 50 >= 0) continue
      for (const t of [...tops, 0]) {
        const y = t ? 10.36 : 7.6, sag = t ? 0.9 : 1.1
        const wire = (k: number): [number, number, number] => [t, y - sag * 4 * k * (1 - k), k * 50]
        for (let i = 0; i < 6; i++) b.beam(wire(i / 6), wire((i + 1) / 6), t ? 0.012 : 0.028, '#15161a', { rough: 0.8 }, 3)
      }
    }
  }

  // The practice yard: a wall around it, a low hedge towards the avenue
  const { lot, gate } = YARD
  const wall = (x0: number, x1: number, z0: number, z1: number) => {
    const b = all.at(0, 0, 0, 0)
    b.box(x0, x1, 0, 2.3, z0, z1, '#d9c3a5'); b.box(x0 - 0.06, x1 + 0.06, 2.3, 2.42, z0 - 0.06, z1 + 0.06, '#b9a084')
    solids.push({ x0, x1, z0, z1 })
  }
  wall(lot.x0 - 0.6, lot.x0 - 0.35, lot.z0 - 0.6, lot.z1 + 0.6)
  wall(lot.x0 - 0.6, lot.x1, lot.z0 - 0.6, lot.z0 - 0.35)
  wall(lot.x0 - 0.6, lot.x1, lot.z1 + 0.35, lot.z1 + 0.6)
  for (const [a, b] of [[lot.z0, gate.z0 - 0.5], [gate.z1 + 0.5, lot.z1]]) hedge(all, lot.x1 + 0.3, lot.x1 + 1.3, a, b, rand, solids)
  for (const z of [gate.z0 - 0.4, gate.z1 + 0.4]) { all.at(lot.x1 + 0.8, z).box(-0.35, 0.35, 0, 2.9, -0.35, 0.35, '#d9c3a5'); solids.push({ x0: lot.x1 + 0.4, x1: lot.x1 + 1.2, z0: z - 0.4, z1: z + 0.4 }) }
  // And greenery around the school
  for (const [a, b] of [[-93, -83], [-137, -127]]) hedge(all, 46, 66, a, b, rand, solids, 1.1)
  hedge(all, 9.9, 12.6, -82.4, -78.6, rand, solids, 0.5)

  return { group: all.group(), lamps }
}

/** A clipped hedge: overlapping balls of leaves over a dark core. */
function hedge(all: Chunks, x0: number, x1: number, z0: number, z1: number, rand: Rand, solids: Rect[], high = 0.95) {
  const b = all.at((x0 + x1) / 2, (z0 + z1) / 2), w = (x1 - x0) / 2, d = (z1 - z0) / 2
  b.box(-w + 0.1, w - 0.1, 0, high * 0.8, -d + 0.1, d - 0.1, '#1c3018')
  const step = 0.75
  for (let x = -w + 0.3; x <= w - 0.2; x += step) for (let z = -d + 0.3; z <= d - 0.2; z += step) {
    if (Math.min(w - Math.abs(x), d - Math.abs(z)) > 1.2 && rand() < 0.5) continue
    const g = new SphereGeometry(0.52 + rand() * 0.14, 7, 5).rotateY(rand() * 6).scale(1, 0.62, 1).translate(x + rand() * 0.2, high * 0.72 + rand() * 0.1, z + rand() * 0.2)
    b.add(g, pick(['#35561f', '#2c4b20', '#466a2a', '#3c5c26'], rand), { rough: 0.95 })
  }
  solids.push({ x0, x1, z0, z1 })
}

function lampGlow(list: Matrix4[]) {
  const glow = instanced(new PlaneGeometry(1, 1), new ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      ${COMMON} varying vec2 vUv; varying float vFade;
      void main() {
        vUv = uv - 0.5;
        vec4 v = viewMatrix * vec4((instanceMatrix * vec4(0.0, 8.05, 2.95, 1.0)).xyz, 1.0);
        vFade = exp(v.z * 0.006) * (1.0 + uWet * 0.6);
        v.xy += position.xy * (3.2 + uWet * 2.0);
        gl_Position = uNight < 0.05 ? vec4(2.0) : projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON} varying vec2 vUv; varying float vFade;
      void main() {
        float d = length(vUv) * 2.0;
        gl_FragColor = vec4(vec3(1.0, 0.72, 0.42) * (exp(-d * 7.0) * 0.8 + smoothstep(0.12, 0.02, d) * 2.4) * uNight * vFade * smoothstep(1.0, 0.7, d), 1.0);
        ${END}
      }`,
  }), list)
  glow.frustumCulled = false
  glow.renderOrder = 5
  return glow
}

/* ------------------------------------------------------------------- trees */

/** Lets the evening sun shine through leaves. */
const THROUGH = /* glsl */ `
  float behind = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.0), 4.0);
  reflectedLight.directDiffuse += diffuseColor.rgb * uSun * uSunPower * (0.03 + 0.1 * behind);`
const SWAY = 'float far = max(transformed.y - 3.0, 0.0); transformed.xz += sin(uTime * vec2(0.9, 0.7) + instanceMatrix[3].z + transformed.y * 0.15) * far * far * 0.0009;'

function palms(rand: Rand, frond: Texture, solids: Rect[]) {
  const H = 12
  const trunk = new CylinderGeometry(0.13, 0.21, H, 9, 9)
  {
    const p = trunk.getAttribute('position') as BufferAttribute
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i) / H + 0.5, r = (t < 0.06 ? 1.5 : 1) * (Math.round(t * 9) % 2 ? 1.05 : 0.97)
      p.setXYZ(i, p.getX(i) * r + t * t * 0.7, t * H, p.getZ(i) * r)
    }
    trunk.computeVertexNormals()
  }
  // Fronds: folded strips that arch out and hang. The lowest ones have died and lie against the trunk.
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], dry: number[] = [], index: number[] = []
  const FRONDS = 46, SEG = 6
  for (let f = 0; f < FRONDS; f++) {
    const dead = f > 35, yaw = f * 2.399 + rand() * 0.3, lift = dead ? -1.05 - rand() * 0.35 : 1.25 - (f / 35) * 1.75, len = (dead ? 1.6 : 2.7) + rand() * 0.7, droop = dead ? 0.2 : 1.35
    const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
    for (let k = 0; k <= SEG; k++) {
      const t = k / SEG, out = t * len * Math.cos(lift) * (1 - 0.14 * t) + 0.1, y = H + 0.05 + Math.sin(lift) * t * len - droop * t * t * len * 0.38
      const w = 0.5 * (dead ? 0.8 : 1), fold = 0.24 * w
      for (const e of [-1, 0, 1]) {
        pos.push(0.7 + c * out - s * e * w, y - Math.abs(e) * fold * (1 + t), s * out + c * e * w)
        nor.push(c * 0.45 - s * e * 0.3, 0.8, s * 0.45 + c * e * 0.3)
        uv.push(0.5 + e * 0.5, t)
        dry.push(dead ? 1 : 0)
      }
      if (k) for (const e of [0, 1]) { const a = f * (SEG + 1) * 3 + (k - 1) * 3 + e; index.push(a, a + 1, a + 3, a + 1, a + 4, a + 3) }
    }
  }
  const crown = new BufferGeometry()
  crown.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3))
  crown.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3))
  crown.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  crown.setAttribute('aDry', new BufferAttribute(new Float32Array(dry), 1))
  crown.setIndex(index)
  const bark = world(new MeshStandardMaterial({ roughness: 0.95 }), 'palm-bark', {
    vertex: SWAY,
    albedo: 'float ring = texture2D(tNoise, vec2(vW.x + vW.z, vW.y * 3.0) * 0.21).r; diffuseColor.rgb = vec3(0.27, 0.21, 0.16) * (0.55 + 0.7 * ring) * (0.8 + 0.2 * step(0.5, fract(vW.y * 4.0)));',
  })
  const leaves = world(new MeshStandardMaterial({ map: frond, alphaTest: 0.42, roughness: 0.6, side: DoubleSide }), 'frond', {
    both: 'varying float vDry;', vertexHead: 'attribute float aDry;',
    vertex: `vDry = aDry; ${SWAY} transformed.y += sin(uTime * 2.0 + position.x * 2.0 + instanceMatrix[3].z) * 0.05 * length(position.xz) * (1.0 - aDry);`,
    albedo: 'diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.85, 0.95, 0.75), vec3(0.3, 0.2, 0.11) * (0.5 + diffuseColor.g), vDry);',
    light: THROUGH,
  })
  const list: Matrix4[] = []
  alongStreets(13.333, 6.7, 11.1, (x, z, _, avenue, line) => {
    if (!isClear(x, z) || !(avenue && line === 0) && rand() < 0.62) return
    const h = 0.72 + rand() * 0.5
    list.push(place(x, KERB, z, rand() * 6.28, 1, h, 1))
    solids.push({ x0: x - 0.22, x1: x + 0.22, z0: z - 0.22, z1: z + 0.22 })
  })
  for (const [x, z] of [[14, -80.4], [47.5, -89], [47.5, -131.5], [-76.5, -60.5], [-13, -115], [-13, -95]]) list.push(place(x, KERB, z, rand() * 6, 1, 0.8 + rand() * 0.3, 1))
  return scattered(list, (cell) => [instanced(trunk, bark, cell), instanced(crown, leaves, cell)])
}

/** Puts the largest triangles first, then lets the shadow draw only that share of them. */
function lightShadow(geometry: BufferGeometry, share: number, bySize: boolean) {
  const index = geometry.index!.array, p = geometry.attributes.position, step = bySize ? 3 : 6, n = Math.floor(index.length / step)
  const a = new Vector3(), b = new Vector3(), c = new Vector3(), v = (i: number, out: Vector3) => out.fromBufferAttribute(p, index[i])
  const size = (k: number) => v(k * step, a).sub(v(k * step + 1, b)).cross(v(k * step + 2, c).sub(b)).lengthSq()
  const order = Array.from({ length: n }, (_, k) => ({ k, rank: bySize ? -size(k) : (k * 0.618034) % 1 })).sort((x, y) => x.rank - y.rank)
  geometry.setIndex(order.flatMap(({ k }) => Array.from(index.slice(k * step, k * step + step))))
  const few = Math.round(n * share) * step
  return (mesh: Mesh) => {
    mesh.onBeforeShadow = () => geometry.setDrawRange(0, few)
    mesh.onAfterShadow = () => geometry.setDrawRange(0, Infinity)
    return mesh
  }
}

function trees(rand: Rand, models: TreeModel[], solids: Rect[]) {
  const group = new Group(), lists: Matrix4[][] = models.map(() => [])
  alongStreets(16, 13, 11.6, (x, z, _, avenue, line) => {
    if (!isClear(x, z, true) || (avenue && line === 0) || rand() < 0.3) return
    lists[rand() < 0.5 ? 0 : 1].push(place(x, KERB, z, rand() * 6.28, 0.8 + rand() * 0.35))
    solids.push({ x0: x - 0.2, x1: x + 0.2, z0: z - 0.2, z1: z + 0.2 })
  })
  for (const [i, x, z] of [[1, 56, -88], [0, 56, -132.5], [0, 63.5, -88], [1, -78, -150], [1, -78, -100], [0, -40, -151]]) lists[i].push(place(x, KERB, z, rand() * 6, 1))
  models.forEach((t, i) => {
    const bark = world(new MeshStandardMaterial({ map: t.barkMap, roughness: 0.95 }), 'bark', { vertex: SWAY })
    const leaf = world(new MeshStandardMaterial({ map: t.leafMap, alphaTest: 0.4, roughness: 0.85, side: DoubleSide }), 'leaf', {
      both: 'varying float vKind;', vertex: `vKind = fract(instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23); ${SWAY}`,
      // Jacarandas between the green ones. The inside of a crown is darker than its edge.
      albedo: `float lum = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        diffuseColor.rgb = vKind < 0.3 ? vec3(0.40, 0.27, 0.66) * (0.16 + lum * 1.5) : diffuseColor.rgb * vec3(0.56, 0.57, 0.4) * (0.7 + vKind * 0.4);`,
      normal: 'normal = normalize((viewMatrix * vec4(normalize(vec3(N.x, abs(N.y) + 0.5, N.z)), 0.0)).xyz); N = inverseTransformDirection(normal, viewMatrix);',
      light: THROUGH,
    })
    const thin = lightShadow(t.bark, 0.25, true), sparse = lightShadow(t.leaf, 0.6, false)
    group.add(scattered(lists[i], (cell) => [thin(instanced(t.bark, bark, cell)), sparse(instanced(t.leaf, leaf, cell))]))
  })
  return group
}

/* ------------------------------------------------------------ painted signs */

/** An overhead freeway sign over the northbound lanes. */
function gantry(title: string, detail: string) {
  const map = canvas(1024, 384, (c) => {
    c.fillStyle = '#0b5a41'
    c.fillRect(0, 0, 1024, 384)
    c.strokeStyle = '#f4f7f2'
    c.lineWidth = 10
    c.beginPath(); c.roundRect(16, 16, 992, 352, 34); c.stroke()
    c.fillStyle = '#f4f7f2'
    fitText(c, title, 64, 176, 896, 134)
    fitText(c, detail, 64, 300, 896, 80, 650)
  })
  const g = new Group(), b = new Builder(), grey = '#8b9196', finish = { rough: 0.45, metal: 0.7 }
  for (const x of [-10.6, 10.6]) { b.rod(x, 0, 0, 0.2, 8.4, grey, finish, 12); b.box(x - 0.4, x + 0.4, 0.1, 0.4, -0.4, 0.4, '#9b978f') }
  for (const y of [7, 8.1]) for (const z of [-0.35, 0.35]) b.beam([-10.6, y, z], [10.6, y, z], 0.06, grey, finish)
  for (let x = -10; x < 10; x += 1.6) for (const z of [-0.35, 0.35]) { b.beam([x, 7, z], [x + 0.8, 8.1, z], 0.03, grey, finish, 4); b.beam([x + 0.8, 8.1, z], [x + 1.6, 7, z], 0.03, grey, finish, 4) }
  b.box(0.2, 8.6, 5.55, 8.7, 0.4, 0.48, '#6d7276', finish)
  b.box(0.4, 8.4, 5.2, 5.3, 0.9, 1.15, '#54595e', finish)
  g.add(new Mesh(new PlaneGeometry(8.4, 3.15).translate(4.4, 7.125, 0.5), printed(map, 0.75)), b.mesh())
  return g
}

const POSTERS = [
  { sky: ['#ffb35c', '#e8505f'], ink: '#2b1038' },
  { sky: ['#f7c948', '#f08a24'], ink: '#231436' },
  { sky: ['#0f8f7c', '#0a4f5e'], ink: '#f3fff9' },
  { sky: ['#f4f1ea', '#f9b8a0'], ink: '#3a1639' },
]

function billboard(review: Review, index: number) {
  const [w, h] = [1600, 800], look = POSTERS[index % POSTERS.length]
  const map = canvas(w, h, (c) => {
    const g = c.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, look.sky[0])
    g.addColorStop(1, look.sky[1])
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    c.fillStyle = 'rgba(20,10,40,.16)'
    c.beginPath(); c.moveTo(w * 0.72, h * 0.62); c.lineTo(w * 0.76, h * 0.62); c.lineTo(w * 1.25, h); c.lineTo(w * 0.5, h); c.fill()
    c.fillStyle = look.ink
    let size = 118
    let lines: string[]
    do {
      c.font = `800 ${size}px ${FONT}`
      lines = wrapText(c, review.quote, w - 140)
      size -= 4
    } while (lines.length * size * 1.04 > h - 260)
    lines.forEach((l, i) => c.fillText(l, 70, 70 + size + i * size * 1.06))
    fitText(c, review.author, 70, h - 70, w * 0.4, 50, 600)
  })
  const [W, H, Y] = [11, 5.5, 6.2], g = new Group(), b = new Builder(), steel = '#575c61', finish = { rough: 0.55, metal: 0.6 }
  b.box(-W / 2 - 0.15, W / 2 + 0.15, Y - 0.15, Y + H + 0.15, -0.12, 0.12, '#33373b', finish)
  for (const x of [-W / 3, 0, W / 3]) { b.rod(x, 0, -0.5, 0.16, Y + H * 0.7, steel, finish, 8); b.beam([x, 4.2, -2.6], [x, Y + H * 0.6, -0.5], 0.08, steel, finish) }
  b.box(-W / 2, W / 2, Y - 0.4, Y - 0.34, 0.2, 1.1, steel, finish)
  for (const x of [-4, -1.3, 1.3, 4]) { b.beam([x, Y - 0.35, 0.3], [x, Y - 0.5, 1.5], 0.03, steel, finish, 5); b.box(x - 0.25, x + 0.25, Y - 0.55, Y - 0.4, 1.4, 1.65, '#22262a', finish) }
  g.add(new Mesh(new PlaneGeometry(W, H).translate(0, Y + H / 2, 0.14), printed(map, 0.9)), b.mesh())
  return g
}

/* ------------------------------------------------------- signals, stop signs */

const LAMPS: Record<Lamp, [on: Color, index: number]> = { stop: [new Color('#ff2a1a'), 0], slow: [new Color('#ffb21e'), 1], go: [new Color('#22ffa0'), 2] }

const fromCrossing = (x: number, z: number, q: number) => new Matrix4().makeTranslation(x, 0, z).multiply(new Matrix4().makeRotationY((q * Math.PI) / 2))
const arrives = (col: number, r: number, q: number) => !((q === 0 && r === 0) || (q === 2 && r === -3) || (q === 1 && col === 1) || (q === 3 && col === -1))

/** Traffic lights along the main avenue. Each arriving street gets a mast on the far side. */
class Signals {
  readonly group = new Group()
  private readonly heads: { row: number; ns: boolean; at: number }[] = []
  private readonly lamps: InstancedMesh
  private readonly shown: string[] = []
  private readonly off = new Color('#120d0b')

  constructor(solids: Rect[]) {
    const masts: Matrix4[] = [], discs: Matrix4[] = []
    for (const r of ROWS) for (let q = 0; q < 4; q++) {
      if (!arrives(0, r, q)) continue
      const base = fromCrossing(0, r * BLOCK_Z, q)
      masts.push(base)
      const p = base.clone().multiply(new Matrix4().makeTranslation(11.6, 0, -11.6)).elements
      solids.push({ x0: p[12] - 0.2, x1: p[12] + 0.2, z0: p[14] - 0.2, z1: p[14] + 0.2 })
      this.heads.push({ row: r, ns: q % 2 === 0, at: discs.length })
      for (const x of [3.6, 11.2]) for (let i = 0; i < 3; i++) discs.push(base.clone().multiply(new Matrix4().makeTranslation(x, (x > 5 ? 3.6 : 6.3) - i * 0.4, -11.6 + 0.24)))
    }
    const b = new Builder(), grey = '#7b8186', finish = { rough: 0.45, metal: 0.6 }
    b.rod(11.6, KERB, -11.6, 0.16, 6.9, grey, finish, 10, 0.11)
    b.rod(11.6, KERB, -11.6, 0.26, 0.3, grey, finish, 10)
    b.beam([11.6, 6.75, -11.75], [3.4, 7, -11.75], 0.075, grey, finish, 8)
    for (const [x, y] of [[3.6, 6.3], [11.2, 3.6]]) {
      b.box(x - 0.23, x + 0.23, y - 1.04, y + 0.24, -11.76, -11.4, '#1d1f21', { rough: 0.6 })
      b.box(x - 0.36, x + 0.36, y - 1.16, y + 0.36, -11.74, -11.7, '#141516', { rough: 0.7 })
      // Visors
      for (let i = 0; i < 3; i++) { b.box(x - 0.17, x + 0.17, y - i * 0.4 + 0.15, y - i * 0.4 + 0.17, -11.4, -11.16, '#141516'); for (const s of [-1, 1]) b.box(x + s * 0.16 - 0.01, x + s * 0.16 + 0.01, y - i * 0.4 - 0.05, y - i * 0.4 + 0.16, -11.4, -11.2, '#141516') }
    }
    // The hand for people on foot, and its button
    b.box(11.4, 11.8, 2.3, 2.7, -11.45, -11.2, '#1d1f21'); b.box(11.55, 11.65, 1.05, 1.25, -11.42, -11.36, '#c9a227')
    const posts = instanced(b.mesh().geometry, built, masts)
    posts.castShadow = true
    this.group.add(posts)
    this.lamps = instanced(new CircleGeometry(0.15, 18), new ShaderMaterial({
      vertexShader: 'varying vec3 vC; varying vec2 vUv; void main() { vC = instanceColor; vUv = uv - 0.5; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vC; varying vec2 vUv; void main() { gl_FragColor = vec4(vC * (2.2 - length(vUv) * 2.0), 1.0); ${END} }`,
    }), discs)
    discs.forEach((_, i) => this.lamps.setColorAt(i, this.off))
    this.group.add(this.lamps)
  }

  update(time: number) {
    this.heads.forEach((h, k) => {
      const dead = broken.row === h.row, now = dead ? 'stop' : signal(h.row, h.ns, time), dark = dead && time % 1.2 > 0.6, key = `${now}${dark}`
      if (this.shown[k] === key) return
      this.shown[k] = key
      const [color, lit] = LAMPS[now]
      for (let i = 0; i < 6; i++) this.lamps.setColorAt(h.at + i, i % 3 === lit && !dark ? color : this.off)
      this.lamps.instanceColor!.needsUpdate = true
    })
  }
}

function roadsideSigns() {
  const stop = canvas(256, 256, (c) => {
    const eight = (r: number) => { c.beginPath(); for (let i = 0; i < 8; i++) c.lineTo(128 + r * Math.cos((i + 0.5) * Math.PI / 4), 128 + r * Math.sin((i + 0.5) * Math.PI / 4)); c.closePath(); c.fill() }
    c.fillStyle = '#c1121f'; c.fillRect(0, 0, 256, 256)
    c.fillStyle = '#f7f7f2'; eight(130)
    c.fillStyle = '#b5101c'; eight(119)
    c.fillStyle = '#f7f7f2'; c.textAlign = 'center'
    fitText(c, 'STOP', 128, 158, 176, 90)
  })
  const speed = canvas(256, 320, (c) => {
    c.fillStyle = '#f7f7f2'; c.fillRect(0, 0, 256, 320)
    c.strokeStyle = c.fillStyle = '#151515'; c.lineWidth = 9
    c.beginPath(); c.roundRect(12, 12, 232, 296, 20); c.stroke()
    c.textAlign = 'center'
    fitText(c, 'SPEED', 128, 76, 190, 56); fitText(c, 'LIMIT', 128, 130, 190, 56); fitText(c, '35', 128, 272, 190, 150)
  })
  const walk = canvas(256, 256, (c) => {
    c.fillStyle = '#d7e021'; c.fillRect(0, 0, 256, 256)
    c.strokeStyle = c.fillStyle = '#151515'; c.lineWidth = 8; c.strokeRect(10, 10, 236, 236)
    c.translate(128, 128); c.rotate(-Math.PI / 4)
    c.beginPath(); c.arc(4, -62, 15, 0, 7); c.fill()
    c.lineWidth = 17; c.lineCap = c.lineJoin = 'round'
    c.stroke(new Path2D('M2 -36 L-2 12 L18 42 L22 74 M-2 12 L-16 44 L-34 70 M2 -30 L28 -6 L40 4 M2 -30 L-22 -14 L-26 10'))
  })
  const stops: Matrix4[] = [], limits: Matrix4[] = [], walks: Matrix4[] = []
  for (const col of [-1, 1]) for (const r of ROWS) for (let q = 0; q < 4; q++) if (arrives(col, r, q)) stops.push(fromCrossing(col * BLOCK_X, r * BLOCK_Z, q).multiply(new Matrix4().makeTranslation(10.4, 0, 14.6)))
  for (const c of COLS) for (const k of [0, 1, 2]) { const z = -BLOCK_Z * k; limits.push(place(c * BLOCK_X + 10.4, 0, z - 33), place(c * BLOCK_X - 10.4, 0, z - BLOCK_Z + 33, Math.PI)) }
  // A diamond at each crossing halfway, seen from both ways
  for (const c of COLS) for (const z of MID_AVENUE) walks.push(place(c * BLOCK_X + 10.4, 0, z + 3.4), place(c * BLOCK_X - 10.4, 0, z - 3.4, Math.PI))
  for (const r of ROWS) for (const x of MID_STREET) walks.push(place(x - 3.4, 0, r * BLOCK_Z + 10.4, -Math.PI / 2), place(x + 3.4, 0, r * BLOCK_Z - 10.4, Math.PI / 2))
  const g = new Group(), b = new Builder()
  b.rod(0, KERB, 0, 0.035, 3, '#8a9095', undefined, 6)
  const post = b.mesh().geometry, posts = instanced(post, built, [...stops, ...limits, ...walks])
  posts.castShadow = true
  g.add(posts)
  const face = (geometry: BufferGeometry, map: ReturnType<typeof canvas>, list: Matrix4[]) => {
    const m = printed(map, 0.3)
    m.side = DoubleSide
    // The back of a sign is bare metal
    const front = instanced(geometry, m, list)
    front.castShadow = true
    g.add(front)
  }
  face(new CircleGeometry(0.52, 8, Math.PI / 8).translate(0, 2.8, 0.05), stop, stops)
  face(new PlaneGeometry(0.62, 0.78).translate(0, 2.7, 0.05), speed, limits)
  face(new PlaneGeometry(0.66, 0.66).rotateZ(Math.PI / 4).translate(0, 2.75, 0.05), walk, walks)
  const back = new Builder()
  back.add(new BoxGeometry(0.5, 0.62, 0.02).translate(0, 2.74, 0.035), '#8f9498', { rough: 0.5, metal: 0.6 })
  g.add(instanced(back.mesh().geometry, built, [...stops, ...limits, ...walks]))
  return g
}

/** Fine rain around the camera. Only drawn when it rains. */
function rain() {
  const n = 1800, seeds = new Float32Array(n * 4), rand = seeded(5)
  for (let i = 0; i < seeds.length; i++) seeds[i] = rand()
  const g = new PlaneGeometry(1, 1)
  g.setAttribute('aSeed', new InstancedBufferAttribute(seeds, 4))
  const m = new InstancedMesh(g, new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: shared,
    vertexShader: /* glsl */ `
      ${COMMON} attribute vec4 aSeed; varying float vA;
      void main() {
        vec3 b = vec3(30.0, 16.0, 30.0), p = vec3(aSeed.xy, aSeed.z) * b;
        p.y -= uTime * (13.0 + aSeed.w * 4.0); p.x += uTime * 1.2;
        p = mod(p - cameraPosition + b * 0.5, b) - b * 0.5 + cameraPosition;
        vec4 v = viewMatrix * vec4(p, 1.0);
        vec3 fall = normalize((viewMatrix * vec4(0.09, -1.0, 0.0, 0.0)).xyz);
        v.xyz += fall * position.y * 0.55; v.x += position.x * 0.008;
        vA = smoothstep(0.6, 2.0, -v.z) * (0.10 + 0.12 * aSeed.w);
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: `${COMMON} varying float vA; void main() { gl_FragColor = vec4(uHorizon * 0.9 + vec3(1.0, 0.8, 0.5) * uNight * 0.15, vA); ${END} }`,
  }), n)
  m.frustumCulled = false
  m.renderOrder = 9
  m.visible = false
  return m
}

export class Street {
  readonly group = new Group()
  private readonly signals: Signals
  private readonly rain = rain()
  readonly greenery: Group[] = []

  constructor(reviews: Review[], assets: StreetAssets, solids: Rect[], props: Props) {
    const rand = seeded(7331), { group, lamps } = furniture(rand, solids, props)
    this.signals = new Signals(solids)
    this.greenery = [trees(rand, assets.trees, solids)]
    this.group.add(group, lampGlow(lamps), palms(rand, assets.frond, solids), ...this.greenery, this.signals.group, roadsideSigns(), this.rain)
    const stand = (o: Group, x: number, z: number, yaw = 0) => { o.position.set(x, 0, z); o.rotation.y = yaw; o.traverse((m) => { m.receiveShadow = true }); this.group.add(o) }
    stand(gantry('LA Customs', 'Next right, drive in'), 0, -236)
    stand(gantry('Parking practice', 'Right curb ahead'), 0, -440)
    reviews.slice(0, BOARDS.length).forEach((r, i) => stand(billboard(r, i), BOARDS[i].x, BOARDS[i].z, BOARDS[i].yaw))
  }

  update(time: number) {
    this.signals.update(time)
    this.rain.visible = shared.uWet.value > 0.9
  }
}
