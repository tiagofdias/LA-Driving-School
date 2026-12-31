import { BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, Vector3, type IUniform, type Matrix4 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { breathe, instanced, photo, place, scattered, type Rand } from './build'
import type { Rect } from './map'
import { world } from './materials'
import { lightShadow, THROUGH } from './street'
import { BUMP } from './timber'

/**
 * Los Angeles 66 million years ago, as far as plants, ground and water go. Everything is built around x = 0 and moved to X.
 * The way north leads through a forest, an open valley with a lake, more forest, and ends on a long beach.
 */
export const X = -6000
/** Half the clearing between the trees, and where one place ends and the next begins. */
export const WAY = 12, VALLEY = { z0: -140, z1: 150, x0: -74, x1: 40 }, BEACH = { z: -960, end: -2600, x0: -26, x1: 30 }
export const LAKE = { x: 92, z: 8, rx: 52, rz: 88 }

/** Which column of the sheet of leaves. */
const FERN = 0, CYCAD = 1, NEEDLES = 2, BROAD = 3

/** Strips with a fold along the middle that rise, arch and hang. `aStem` is how far from the stem a corner is, 0 to 1. */
class Leaves {
  private readonly pos: number[] = []
  private readonly nor: number[] = []
  private readonly uv: number[] = []
  private readonly stem: number[] = []
  private readonly index: number[] = []
  add(x: number, y: number, z: number, yaw: number, lift: number, long: number, wide: number, droop: number, column: number, steps: number, fold = 0.22, roll = 0) {
    const c = Math.cos(yaw), s = Math.sin(yaw), first = this.pos.length / 3
    let r = 0, h = 0, a = lift
    for (let k = 0; k <= steps; k++) {
      const t = k / steps
      for (const e of [-1, 0, 1]) {
        const side = e * wide * 0.5, up = -Math.abs(e) * fold * wide + e * roll * wide
        this.pos.push(x + c * (r - Math.sin(a) * up) - s * side, y + h + Math.cos(a) * up, z + s * (r - Math.sin(a) * up) + c * side)
        this.nor.push(-Math.sin(a) * c * 0.6 - s * e * 0.35 + c * 0.2, 0.55 + 0.45 * Math.cos(a), -Math.sin(a) * s * 0.6 + c * e * 0.35 + s * 0.2)
        this.uv.push((column + 0.5 + e * 0.488) / 4, 0.004 + t * 0.992)
        this.stem.push(t)
      }
      if (k) for (const e of [0, 1]) { const i = first + (k - 1) * 3 + e; this.index.push(i, i + 1, i + 3, i + 1, i + 4, i + 3) }
      a -= droop / steps
      r += Math.cos(a) * long / steps
      h += Math.sin(a) * long / steps
    }
    return this
  }
  build() {
    const g = new BufferGeometry()
    for (const [name, list, n] of [['position', this.pos, 3], ['normal', this.nor, 3], ['uv', this.uv, 2], ['aStem', this.stem, 1]] as const) g.setAttribute(name, new BufferAttribute(new Float32Array(list), n))
    g.setIndex(this.index)
    return g
  }
}
const around = (n: number, rand: Rand, put: (i: number, yaw: number) => void) => { for (let i = 0; i < n; i++) put(i, i * 2.39996 + rand() * 0.35) }

/** A trunk with rough sides. `uv` runs once around it and in metres up. */
function trunk(h: number, r0: number, r1: number, sides: number, rings: number, foot = 1.5, lean = 0) {
  const g = new CylinderGeometry(1, 1, 1, sides, rings, true), p = g.getAttribute('position') as BufferAttribute, uv = g.getAttribute('uv') as BufferAttribute
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5, r = (r0 + (r1 - r0) * t) * (1 + (foot - 1) * Math.exp(-t * h * 0.9)) * (1 + 0.07 * Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 5 + t * 9))
    p.setXYZ(i, p.getX(i) * r + lean * t * t, t * h, p.getZ(i) * r)
    uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(r0 * 5)), t * h)
  }
  g.computeVertexNormals()
  return g
}

export type Plant = 'fern' | 'shrub' | 'cycad' | 'treefern' | 'conifer' | 'far'

export async function createPlants(base: string, sheet: IUniform, rand: Rand, wanted: Record<Plant, Matrix4[]>) {
  void base
  const map = await photo('leaves')
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  const wind = /* glsl */ `vStem = aStem; vec3 root = instanceMatrix[3].xyz; vTint = fract(root.x * 0.371 + root.z * 0.237);
    float gust = 0.6 + 0.4 * sin(uTime * 0.5 + root.x * 0.05 + root.z * 0.03);
    transformed.xz += vec2(sin(uTime * 1.1 + root.z * 0.4 + position.y * 0.2), cos(uTime * 0.9 + root.x * 0.4)) * 0.0011 * position.y * position.y * gust * step(9.0, position.y) * 0.4;
    transformed.y += sin(uTime * 2.1 + position.x * 1.7 + position.z * 1.3 + root.z) * 0.055 * aStem * aStem * gust * min(1.0, length(position.xz) * 0.6);`
  const leaf = world(new MeshStandardMaterial({ map, alphaTest: 0.38, alphaToCoverage: true, roughness: 0.62, side: DoubleSide }), 'jungle-leaf', {
    both: 'varying float vStem, vTint;', vertexHead: 'attribute float aStem;', vertex: wind,
    albedo: /* glsl */ `
      // Small pictures of leaves lose their thin parts, so they get them back
      vec2 px = vMapUv * vec2(2048.0); float lod = 0.5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))); diffuseColor.a *= 1.0 + 0.55 * max(0.0, lod);
      diffuseColor.rgb *= mix(vec3(0.62, 0.72, 0.5), vec3(1.02, 0.98, 0.62), vTint) * (0.75 + 0.5 * texture2D(tNoise, vW.xz * 0.013).r);
      // Dark at the heart of the plant, fresh at the tips
      diffuseColor.rgb *= 0.34 + 0.66 * smoothstep(0.0, 0.55, vStem);`,
    surface: 'roughnessFactor = 0.62 + 0.25 * vTint;',
    normal: 'normal = normalize((viewMatrix * vec4(normalize(vec3(N.x, abs(N.y) + 0.45, N.z)), 0.0)).xyz); N = inverseTransformDirection(normal, viewMatrix);',
    light: `${THROUGH} reflectedLight.indirectDiffuse *= 0.45 + 0.55 * smoothstep(0.0, 3.5, vW.y + vStem); reflectedLight.indirectSpecular *= 0.2; reflectedLight.directSpecular *= 0.12;`,
  })
  const bark = world(new MeshStandardMaterial({ roughness: 0.95 }), 'jungle-bark', {
    uniforms: { tJungle: sheet }, both: 'varying vec2 vBark; varying float vPalm;', vertex: 'vBark = uv; vPalm = normal.y > 2.0 ? 1.0 : 0.0;',
    head: `precision highp sampler2DArray; uniform sampler2DArray tJungle; vec2 slope; ${BUMP}`,
    albedo: /* glsl */ `
      vec2 p = vec2(vBark.x * 0.5, vBark.y * 0.28);
      vec4 c = texture(tJungle, vec3(p, 7.0)); const float E = 0.01;
      slope = vec2(texture(tJungle, vec3(p + vec2(E, 0.0), 7.0)).a, texture(tJungle, vec3(p + vec2(0.0, E), 7.0)).a) - c.a; slope *= 3.0;
      float moss = smoothstep(0.45, 0.7, texture2D(tNoise, vW.xy * 0.21 + vW.z * 0.13).r + 0.25 * smoothstep(5.0, 0.0, vW.y)), old = texture2D(tNoise, vW.zy * 0.05).g;
      diffuseColor.rgb = mix(c.rgb * (0.7 + 0.5 * old), vec3(0.1, 0.13, 0.035) * (0.5 + 1.4 * c.g), moss * 0.75);`,
    normal: 'normal = bumped(normal, -vViewPosition, slope * smoothstep(45.0, 8.0, length(vViewPosition)), vBark); N = inverseTransformDirection(normal, viewMatrix);',
    light: 'reflectedLight.indirectDiffuse *= 0.4 + 0.6 * smoothstep(0.0, 9.0, vW.y); reflectedLight.indirectSpecular *= 0.3;',
  })
  const shapes: Record<Plant, { leaves: BufferGeometry; wood?: BufferGeometry; steps: number; shade: number }> = {
    fern: { steps: 4, shade: 0, leaves: (() => { const g = new Leaves(); around(12, rand, (i, a) => { const k = i / 12; g.add(Math.cos(a) * 0.05, 0.02, Math.sin(a) * 0.05, a, 1.25 - k * 0.65, 1.15 + rand() * 0.55, 0.44, 1.5 + rand() * 0.5, FERN, 4) }); return g.build() })() },
    shrub: { steps: 3, shade: 0.6, leaves: (() => { const g = new Leaves(); around(22, rand, (i, a) => { const k = i / 22; g.add(Math.cos(a) * 0.15, 0.1 + (1 - k) * 1.5, Math.sin(a) * 0.15, a, 1.3 - k * 1.1, 1.5 + rand() * 0.8, 1.15, 1.1 + rand() * 0.7, BROAD, 3, 0.12) }); return g.build() })() },
    cycad: { steps: 4, shade: 0.6, wood: trunk(1.1, 0.26, 0.24, 10, 3, 1.15), leaves: (() => { const g = new Leaves(); around(26, rand, (i, a) => { const k = i / 26; g.add(Math.cos(a) * 0.12, 1.05, Math.sin(a) * 0.12, a, 1.35 - k * 1.25, 1.7 + rand() * 0.4, 0.5, 0.75 + rand() * 0.3, CYCAD, 4, 0.18) }); return g.build() })() },
    treefern: { steps: 5, shade: 0.7, wood: trunk(4.6, 0.19, 0.13, 9, 6, 1.7, 0.35), leaves: (() => { const g = new Leaves(); around(20, rand, (i, a) => { const k = i / 20; g.add(0.35 + Math.cos(a) * 0.08, 4.55, Math.sin(a) * 0.08, a, 1.15 - k * 1.05, 2.9 + rand() * 0.7, 0.95, 1.5 + rand() * 0.3, FERN, 5) }); return g.build() })() },
    conifer: { steps: 2, shade: 0.5, wood: trunk(31, 0.62, 0.1, 10, 9, 1.7), leaves: (() => { const g = new Leaves(); around(84, rand, (i, a) => { const k = i / 84, y = 8.5 + 22 * k ** 0.86, l = 6.4 * (1 - k * 0.78) * (0.75 + rand() * 0.4); g.add(Math.cos(a) * 0.1, y, Math.sin(a) * 0.1, a, 0.25 + k * 0.5 - rand() * 0.25, l, l * 0.62 + 0.4, 0.75, NEEDLES, 2, 0.14, (rand() - 0.5) * 0.5) }); return g.build() })() },
    far: { steps: 1, shade: 0, wood: trunk(28, 0.6, 0.1, 5, 1, 1.4), leaves: (() => { const g = new Leaves(); around(30, rand, (i, a) => { const k = i / 30, y = 5 + 24 * k ** 0.9, l = 7.2 * (1 - k * 0.72) * (0.8 + rand() * 0.4); g.add(0, y, 0, a, 0.2 + k * 0.6 - rand() * 0.2, l, l * 0.8 + 0.6, 0.5, NEEDLES, 1, 0.1, (rand() - 0.5) * 0.7) }); return g.build() })() },
  }
  const group = new Group()
  for (const [id, s] of Object.entries(shapes) as [Plant, (typeof shapes)[Plant]][]) {
    await breathe()
    const list = wanted[id]
    if (!list.length) continue
    const sparse = lightShadow(s.leaves, s.shade || 1, false, id === 'fern' ? 40 : id === 'conifer' ? 110 : 60, id === 'fern' ? 0.6 : 0.7, s.steps * 12)
    const cells = scattered(list, (cell) => [sparse(instanced(s.leaves, leaf, cell)), ...(s.wood ? [instanced(s.wood, bark, cell)] : [])])
    if (!s.shade) for (const m of cells.children) m.castShadow = false
    group.add(cells)
  }
  return group
}

/** How far a point is outside the lake: 1 is its edge. The same line is drawn in the ground below. */
export const lake = (x: number, z: number) => { const a = Math.atan2((z - LAKE.z) / LAKE.rz, (x - LAKE.x) / LAKE.rx); return Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) / (1 + 0.09 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7)) }
/** Where the sea begins at a place on the beach, before the waves run up. */
export const coast = (z: number) => 46 + 5 * Math.sin(z * 0.011) + 2 * Math.sin(z * 0.037) - 22 * Math.exp(-(((z - SPIT.z) / 75) ** 2))
/** Here the beach is a narrow strip, with a lagoon on its other side. */
export const SPIT = { z: -1190, x: -70, rx: 50, rz: 95 }

export function createGround(sheet: IUniform) {
  const g = new Mesh(new PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2).translate(0, 0, -900), world(new MeshStandardMaterial({ roughness: 0.95 }), 'jungle-floor', {
    uniforms: { tJungle: sheet },
    head: `precision highp sampler2DArray; uniform sampler2DArray tJungle; vec2 slope; float wetness, sea; bool sheltered; ${BUMP}
      vec4 soil(vec2 p, float layer, float size) { vec4 a = texture(tJungle, vec3(p * size, layer)), b = texture(tJungle, vec3(p.yx * size * 0.29 + 0.3, layer)); return mix(a, b, 0.4); }
      float waves(vec2 p) { vec2 m = vec2(uTime * 0.021, uTime * 0.013); return texture2D(tNoise, p * 0.034 + m).r + 0.55 * texture2D(tNoise, p.yx * 0.081 - m * 1.6).g + 0.25 * texture2D(tNoise, p * 0.21 + m * 3.0).r; }`,
    albedo: /* glsl */ `
      vec2 p = vW.xz - vec2(${X.toFixed(1)}, 0.0);
      float broad = texture2D(tNoise, p * 0.0043).r, mid = texture2D(tNoise, p * 0.023 + 0.4).r, fine = texture2D(tNoise, p * 0.19).r;
      float wobble = (mid - 0.5) * 9.0;
      float beach = smoothstep(${(BEACH.z + 26).toFixed(1)}, ${(BEACH.z - 14).toFixed(1)}, p.y + wobble) * smoothstep(-44.0, -31.0, p.x + wobble);
      float valley = smoothstep(${(VALLEY.z1 + 8).toFixed(1)}, ${(VALLEY.z1 - 12).toFixed(1)}, p.y + wobble) * smoothstep(${(VALLEY.z0 - 8).toFixed(1)}, ${(VALLEY.z0 + 12).toFixed(1)}, p.y + wobble) * smoothstep(-90.0, -70.0, p.x + wobble) * smoothstep(175.0, 150.0, p.x + wobble);
      float track = smoothstep(8.4, 4.6, abs(p.x + (texture2D(tNoise, vec2(0.13, p.y * 0.002)).r - 0.5) * 5.0) + (mid - 0.5) * 5.0) * (1.0 - beach);
      // The lake, and the sea with its waves on the sand
      float round = atan((p.y - ${LAKE.z.toFixed(1)}) / ${LAKE.rz.toFixed(1)}, (p.x - ${LAKE.x.toFixed(1)}) / ${LAKE.rx.toFixed(1)});
      float pond = length(vec2((p.x - ${LAKE.x.toFixed(1)}) / ${LAKE.rx.toFixed(1)}, (p.y - ${LAKE.z.toFixed(1)}) / ${LAKE.rz.toFixed(1)})) / (1.0 + 0.09 * sin(round * 3.0 + 1.0) + 0.05 * sin(round * 7.0));
      float shore = 46.0 + 5.0 * sin(p.y * 0.011) + 2.0 * sin(p.y * 0.037) - 22.0 * exp(-pow((p.y - ${SPIT.z.toFixed(1)}) / 75.0, 2.0)), run = sin(uTime * 0.55 + texture2D(tNoise, vec2(0.3, p.y * 0.004)).r * 9.0) * 2.6 + (fine - 0.5) * 1.6;
      float lagoon = length((p - vec2(${SPIT.x.toFixed(1)}, ${SPIT.z.toFixed(1)})) / vec2(${SPIT.rx.toFixed(1)}, ${SPIT.rz.toFixed(1)}));
      float out_ = min((1.0 - min(pond, lagoon)) * 60.0 + (fine - 0.5) * 0.8, 200.0), deep = p.y < ${(BEACH.z + 60).toFixed(1)} ? p.x - shore + run : -99.0;
      sea = smoothstep(-0.12, 0.12, max(out_, deep));
      sheltered = out_ > deep; float depth = max(out_, deep), damp_ = smoothstep(-7.0, -0.5, max(out_, deep - run + 2.6));
      float soft = smoothstep(0.44, 0.56, broad + (fine - 0.5) * 0.2);
      vec4 floor_ = soil(p, 1.0, 0.3), mud = mix(soil(p, 0.0, 0.24), soil(p, 2.0, 0.24) * vec4(0.8, 0.86, 0.9, 1.0), soft), grass = soil(p, 3.0, 0.2), sand = soil(p, 4.0, 0.22);
      vec4 c = mix(floor_, grass, valley); c.rgb = mix(c.rgb, c.rgb * mix(vec3(0.72, 0.86, 0.46), vec3(1.3, 1.15, 0.66), smoothstep(0.4, 0.62, mid)) * (0.55 + 0.9 * texture2D(tNoise, p * 0.47).r), valley * 0.85);
      // Moss and small green things on the forest floor
      c.rgb = mix(c.rgb, vec3(0.09, 0.13, 0.03) * (0.4 + 1.5 * c.g), (1.0 - valley) * smoothstep(0.5, 0.66, mid) * 0.8);
      c = mix(c, mud, track * 0.92); c = mix(c, vec4(sand.rgb * vec3(1.75, 2.0, 2.3) * (0.8 + 0.5 * texture2D(tNoise, vec2(p.x * 0.05, p.y * 0.012)).g), sand.a), beach);
      c = mix(c, mud, smoothstep(-5.0, -1.0, out_) * 0.8);
      float layer = beach > 0.5 ? 4.0 : track > 0.5 ? (broad > 0.5 ? 2.0 : 0.0) : valley > 0.5 ? 3.0 : 1.0, size = beach > 0.5 ? 0.22 : track > 0.5 ? 0.24 : valley > 0.5 ? 0.2 : 0.3; const float E = 0.03;
      float h0 = soil(p, layer, size).a;
      slope = (vec2(soil(p + vec2(E, 0.0), layer, size).a, soil(p + vec2(0.0, E), layer, size).a) - h0) / E * (beach > 0.5 ? 0.03 : 0.06);
      diffuseColor.rgb = c.rgb * (0.62 + 0.55 * mid) * mix(vec3(1.0), vec3(0.9, 0.95, 0.8), broad);
      // Puddles in the low spots of the way, and wet sand
      float puddle = track * smoothstep(0.52, 0.42, h0 + (fine - 0.5) * 0.3) * smoothstep(0.5, 0.62, texture2D(tNoise, p * 0.031 + 0.7).g);
      wetness = max(puddle, damp_ * 0.8 * (1.0 - sea));
      diffuseColor.rgb *= 1.0 - 0.5 * wetness;
      slope *= 1.0 - 0.96 * puddle - 0.6 * damp_ * beach;
      if (sea > 0.0) {
        float E2 = 0.35, w0 = waves(p); vec2 lift = (vec2(waves(p + vec2(E2, 0.0)), waves(p + vec2(0.0, E2))) - w0) / E2 * (deep > 0.0 ? 0.62 : 0.2);
        float swell_ = deep > 0.0 ? sin(p.x * 0.34 + uTime * 1.1 + mid * 5.0) : 0.0; lift.x += swell_ * 0.07 * smoothstep(0.0, 14.0, deep);
        // Three lines of foam that run ashore
        float line = deep > 0.0 ? smoothstep(0.93, 1.0, sin(p.x * 0.34 + uTime * 1.1 + mid * 5.0)) * smoothstep(46.0, 4.0, deep) + smoothstep(2.2, 0.0, deep) * 0.9 : smoothstep(0.7, 0.0, out_) * 0.25;
        float foam = clamp(line * smoothstep(0.35, 0.62, texture2D(tNoise, p * 0.23 + uTime * 0.02).r + line * 0.12), 0.0, 1.0) * mix(0.3, 1.0, smoothstep(300.0, 60.0, length(vViewPosition)));
        vec3 blue = mix(vec3(0.08, 0.16, 0.12), vec3(0.008, 0.045, 0.06), smoothstep(0.0, deep > 0.0 ? 26.0 : 14.0, depth));
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(blue, vec3(0.86, 0.88, 0.86), foam), sea);
        slope = mix(slope, lift, sea); wetness = mix(wetness, 1.0 - foam * 0.7, sea);
      }`,
    surface: 'roughnessFactor = mix(0.95, 0.07, clamp(wetness, 0.0, 1.0)); if (sea > 0.5) roughnessFactor += 0.16 * smoothstep(40.0, 400.0, length(vViewPosition));',
    normal: `float away = length(vViewPosition); normal = bumped(normal, -vViewPosition, slope * smoothstep(sea > 0.5 ? 190.0 : 70.0, 10.0, away), vW.xz - vec2(${X.toFixed(1)}, 0.0)); N = inverseTransformDirection(normal, viewMatrix);`,
    light: `
      float under = 1.0 - max(beach, max(sea, valley * 0.7)); reflectedLight.indirectDiffuse *= mix(0.95, 0.62, under);
      reflectedLight.directSpecular *= mix(0.2, 1.0, wetness); reflectedLight.indirectSpecular *= mix(0.2, 1.0, wetness) * mix(1.0, 0.5, under) * (1.0 - sea * (sheltered ? 0.72 : 0.38));`,
  }))
  g.receiveShadow = true
  return g
}

/** Green mountains all around, and one of them smokes. */
export async function createHills(sheet: IUniform, rand: Rand) {
  const parts: BufferGeometry[] = []
  const hill = (x: number, z: number, r: number, h: number, seed: number, crater = 0) => {
    const g = new PlaneGeometry(2, 2, 46, 46).rotateX(-Math.PI / 2), p = g.getAttribute('position') as BufferAttribute
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i), v = p.getZ(i), d = Math.hypot(u, v), a = Math.atan2(v, u)
      const ridge = 0.5 + 0.5 * Math.sin(a * 7 + seed + Math.sin(d * 6 + seed) * 1.2) * 0.6 + 0.2 * Math.sin(a * 17 + seed * 3 + d * 5)
      let y = Math.max(0, 1 - d) ** (crater ? 1.7 : 1.25) * (0.72 + 0.42 * ridge * Math.min(1, d * 2.4)) + 0.03 * Math.sin(u * 19 + seed) * Math.cos(v * 23) * Math.max(0, 1 - d)
      if (crater && d < crater) y = Math.min(y, (1 - crater) ** 1.7 * 0.93 - (crater - d) * 0.8)
      p.setXYZ(i, x + u * r, y * h - 2, z + v * r)
    }
    g.computeVertexNormals()
    parts.push(g)
  }
  hill(-1350, -3300, 1150, 900, 3, 0.075)
  for (const [x, z, r, h] of [[-700, -2300, 520, 260], [-1700, -1500, 800, 420], [-900, -600, 480, 230], [-1100, 500, 620, 330], [900, 900, 700, 300], [-200, 1500, 800, 340], [700, 260, 430, 190], [1500, 100, 700, 360], [780, -420, 360, 170], [-320, -3600, 700, 300], [-2400, -400, 900, 520]]) { await breathe(); hill(x, z, r, h, rand() * 40) }
  await breathe()
  const mesh = new Mesh(mergeGeometries(parts), world(new MeshStandardMaterial({ roughness: 0.95 }), 'jungle-hill', {
    uniforms: { tJungle: sheet }, air: 0.55,
    head: 'precision highp sampler2DArray; uniform sampler2DArray tJungle;',
    albedo: /* glsl */ `
      vec3 flat_ = normalize(cross(dFdx(vW), dFdy(vW))); vec2 wall = abs(flat_.x) > abs(flat_.z) ? vW.zy : vW.xy;
      float bare = max(smoothstep(0.82, 0.6, abs(flat_.y)), smoothstep(230.0, 420.0, vW.y + 120.0 * texture2D(tNoise, vW.xz * 0.002).r));
      vec3 rock = texture(tJungle, vec3(wall * 0.012, 5.0)).rgb * (0.6 + 0.6 * texture2D(tNoise, wall * 0.004).r);
      float tree = texture2D(tNoise, vW.xz * 0.045 + vW.y * 0.02).r, crowns = texture2D(tNoise, vW.xz * 0.16 + vW.y * 0.06).g;
      vec3 wood = mix(vec3(0.018, 0.04, 0.012), vec3(0.085, 0.13, 0.035), tree) * (0.45 + 1.1 * crowns);
      diffuseColor.rgb = mix(wood, rock * 0.8, bare);`,
    light: 'reflectedLight.directSpecular *= 0.1; reflectedLight.indirectSpecular *= 0.1;',
  }))
  mesh.frustumCulled = false
  return mesh
}

/** Where trees may stand: outside the way, the valley, the lake and the beach. `edge` is how far from the open land. */
export function edge(x: number, z: number) {
  const way = Math.abs(x) - WAY
  const out = (r: Rect) => Math.max(r.x0 - x, x - r.x1, r.z0 - z, z - r.z1)
  return Math.min(z > BEACH.z ? way : 1e3, out({ x0: VALLEY.x0, x1: 168, z0: VALLEY.z0, z1: VALLEY.z1 }), out({ x0: BEACH.x0 - 4, x1: 1e4, z0: BEACH.end - 400, z1: BEACH.z }), (lake(x, z) - 1) * 60, (Math.hypot((x - SPIT.x) / SPIT.rx, (z - SPIT.z) / SPIT.rz) - 1) * 60)
}

export function plant(rand: Rand, solids: Rect[]) {
  const all: Record<Plant, Matrix4[]> = { fern: [], shrub: [], cycad: [], treefern: [], conifer: [], far: [] }, v = new Vector3()
  const put = (id: Plant, x: number, z: number, size: number, tall = 1) => all[id].push(place(x, id === 'fern' ? -0.05 : -0.1, z, rand() * 6.28, size, size * tall, size))
  /** Tries places at random and keeps those whose distance to the open land fits. Most of them along the way, where they are seen. */
  const sow = (n: number, near: number, far: number, gap: number, put_: (x: number, z: number) => void) => {
    const taken = new Set<number>()
    for (let i = 0, k = 0; i < n && k < n * 40; k++) {
      v.set(-150 + rand() * 330, 0, 470 - rand() * (k % 8 ? 1500 : 2300))
      if (k % 3 && (v.z > VALLEY.z1 + 10 || v.z < VALLEY.z0 - 10) && v.z > BEACH.z - 10) v.x = (rand() < 0.5 ? -1 : 1) * (WAY + near + rand() * (far - near))
      const d = edge(v.x, v.z)
      if (d < near || d > far) continue
      if (gap) { const key = Math.round(v.x / gap) * 10000 + Math.round(v.z / gap); if (taken.has(key)) continue; taken.add(key) }
      put_(v.x, v.z); i++
    }
  }
  const stand = (x: number, z: number, r: number) => { if (edge(x, z) < 9) solids.push({ x0: x - r, x1: x + r, z0: z - r, z1: z + r }) }
  sow(380, 2.5, 24, 5, (x, z) => { const s = 0.75 + rand() * 0.5; put('conifer', x, z, s, 0.9 + rand() * 0.3); stand(x, z, 0.7 * s) })
  sow(1100, 14, 85, 5, (x, z) => put('far', x, z, 0.8 + rand() * 0.5, 0.85 + rand() * 0.4))
  // Nothing hard stands inside the line a car can reach, so nobody gets caught on it
  sow(420, 1.9, 15, 3.6, (x, z) => { const s = 0.7 + rand() * 0.6; put('treefern', x, z, s, 0.75 + rand() * 0.6); stand(x, z, 0.3) })
  sow(900, 0.6, 15, 2.4, (x, z) => put('shrub', x, z, 0.75 + rand() * 0.8))
  sow(200, 1.9, 9, 4, (x, z) => { put('cycad', x, z, 0.75 + rand() * 0.55); stand(x, z, 0.35) })
  sow(2600, -2.4, 6, 1, (x, z) => put('fern', x, z, 0.6 + rand() * 0.8))
  // The edge of the forest along the beach
  const fringe = (n: number, near: number, far: number, put_: (x: number, z: number) => void) => { for (let i = 0; i < n; i++) { const x = BEACH.x0 - near - rand() * (far - near), z = BEACH.z - 10 - rand() * 1100; if (edge(x, z) > near - 5 && Math.abs(z - SPIT.z) > 100) put_(x, z) } }
  fringe(90, 9, 40, (x, z) => { put('conifer', x, z, 0.75 + rand() * 0.45); stand(x, z, 0.6) })
  fringe(170, 26, 90, (x, z) => put('far', x, z, 0.8 + rand() * 0.5))
  fringe(80, 5, 20, (x, z) => put('treefern', x, z, 0.8 + rand() * 0.6, 1.1))
  fringe(80, 3, 12, (x, z) => put('cycad', x, z, 0.8 + rand() * 0.6))
  fringe(170, 5, 16, (x, z) => put('shrub', x, z, 0.8 + rand() * 0.7))
  fringe(260, 2, 14, (x, z) => put('fern', x, z, 0.6 + rand() * 0.8))
  // Loose groups in the valley, never on the way
  for (let i = 0; i < 90; i++) {
    const cx = -68 + rand() * 106, cz = VALLEY.z0 + 10 + rand() * (VALLEY.z1 - VALLEY.z0 - 20)
    if (Math.abs(cx) < 13 || lake(cx, cz) < 1.04 || (Math.abs(cz - 8) < 26 && cx < 40)) continue
    const n = 2 + Math.floor(rand() * 5)
    for (let k = 0; k < n; k++) put('fern', cx + (rand() - 0.5) * 5, cz + (rand() - 0.5) * 5, 0.5 + rand() * 0.8)
    if (rand() < 0.45) { put('cycad', cx, cz, 0.9 + rand() * 0.5); solids.push({ x0: cx - 0.4, x1: cx + 0.4, z0: cz - 0.4, z1: cz + 0.4 }) } else if (rand() < 0.4) { put('treefern', cx, cz, 1, 1.1); solids.push({ x0: cx - 0.3, x1: cx + 0.3, z0: cz - 0.3, z1: cz + 0.3 }) }
  }
  return all
}
