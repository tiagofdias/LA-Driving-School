import { BoxGeometry, BufferAttribute, BufferGeometry, CircleGeometry, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Path, PlaneGeometry, ShaderMaterial, Shape, SphereGeometry, Vector4, type Material, type Matrix4, type Texture } from 'three'
import { ease } from './adventure'
import type { Assets } from './assets'
import { Backdrop } from './backdrop'
import { breathe, Builder, canvas, fitText, pick, place, printed, seeded } from './build'
import { facadeMaterial, T, Walls } from './buildings'
import type { Era } from './era'
import { block } from './landmarks'
import { world } from './materials'
import type { Pose } from './physics'
import { COMMON, END, LAMPS, shared } from './shared'
import { palmTrees } from './street'

/**
 * The LA River, far east of the city in the same scene. Places in it are told by `s`, metres down the river, which is
 * north, and `u`, metres to the right of its middle. The middle wanders, see `bend`.
 */
export const O = { x: 6000 }
const smooth = (a: number, b: number, v: number) => ease((v - a) / (b - a))
const BENDS = [[-500, 0], [200, 0], [400, -38], [600, 24], [800, 24], [1010, -32], [1165, 0], [2000, 0]]
export const bend = (s: number) => {
  const i = Math.max(1, BENDS.findIndex(([at]) => at > s)), [a, x] = BENDS[i - 1], [b, y] = BENDS[i]
  return x + (y - x) * smooth(a, b, s)
}
/** How far the middle moves aside per metre. */
export const drift = (s: number) => (bend(s + 0.5) - bend(s - 0.5))
/** Heights: the concrete floor with its two weirs, the banks, and the water once it is back. */
export const WEIRS = [{ s: 432, long: 7, high: 2.3 }, { s: 772, long: 8, high: 3.2 }]
export const bed = (s: number) => 6.6 - WEIRS.reduce((h, w) => h + w.high * smooth(w.s, w.s + w.long, s), 0)
export const rim = (s: number) => 16.2 - 5.5 * smooth(240, 1000, s)
export const DEEP = 3.4
const level = (s: number) => 6.6 + DEEP - WEIRS.reduce((h, w) => h + w.high * smooth(w.s - 2, w.s + w.long + 3, s), 0)
export const FLOOR = 16, BANK = 34
/** Where a hull still floats. */
export const REACH = 19.5
export const FROM = -420, HEAD = 1306, LAST = 1390
/** How rough the water is. */
const ROUGH = [[-500, 0.13], [235, 0.13], [265, 0.5], [335, 0.42], [380, 0.2], [430, 0.35], [445, 1], [560, 0.7], [610, 0.25], [700, 0.25], [765, 0.4], [785, 1.25], [860, 0.9], [965, 0.7], [1010, 0.25], [1150, 0.14], [2000, 0.14]]
export const rough = (s: number) => { const i = Math.max(1, ROUGH.findIndex(([at]) => at > s)), [a, x] = ROUGH[i - 1], [b, y] = ROUGH[i]; return x + ((y - x) * (s - a)) / (b - a) }

/** The same waves as in the shader below. */
const wave = (s: number, u: number, t: number) => 0.5 * Math.sin(s * 0.36 - t * 1.5 + u * 0.13) + 0.32 * Math.sin(s * 0.23 + u * 0.31 + t * 1.7) + 0.2 * Math.sin(u * 0.5 - s * 0.15 + t * 2.6)
/** How high the water stands at a place, or the floor where it has not come yet. */
export function surface(s: number, u: number, t: number, front: number) {
  const d = front - s - 1.5 * Math.sin(u * 0.33 + t * 2)
  if (d <= 0) return bed(s)
  const k = 1 - Math.exp(-d / 4)
  return bed(s) + (level(s) + rough(s) * wave(s, u, t) + 2.4 * Math.exp(-(((d - 7) / 6) ** 2)) - bed(s)) * k
}
export const toWorld = (s: number, u: number) => ({ x: O.x + bend(s) + u, z: -s })
export const toRiver = (x: number, z: number) => ({ s: -z, u: x - O.x - bend(-z) })
/** The way downstream, as a heading. */
export const down = (s: number) => -Math.atan(drift(s))

/** Bridges with feet in the water. `half` is how wide a foot is, `long` how far it reaches along the river. */
export interface Pier { s: number; u: number; half: number; long: number }
export const PIERS: Pier[] = [
  ...[-7.6, 7.6].map((u) => ({ s: 345, u, half: 1.25, long: 9 })),
  { s: 640, u: 0, half: 1.7, long: 6 },
  ...[-10.5, 0, 10.5].map((u) => ({ s: 905, u, half: 1.15, long: 7.5 })),
]
export const tide = {
  /** How far down the river the water has come. */
  uFront: { value: -999 },
  /** The boat: x, z, yaw, speed. No hull, no hole in the water: x = 0. */
  uBoat: { value: new Vector4() },
  /** How high it floats, or flies. */
  uHull: { value: 0 },
}

/* ------------------------------------------------------------------ concrete */

/** A strip along the river between two lines, each a place across and a height. */
class Strips {
  private readonly p: number[] = []
  private readonly flow: number[] = []
  private readonly index: number[] = []
  add(steps: number[], a: (s: number) => [number, number], b: (s: number) => [number, number], kind: number) {
    const from = this.p.length / 3
    steps.forEach((s, i) => {
      for (const [u, y] of [a(s), b(s)]) { this.p.push(O.x + bend(s) + u, y, -s); this.flow.push(s, u, rim(s), kind) }
      if (i) { const v = from + i * 2; this.index.push(v - 2, v - 1, v, v - 1, v + 1, v) }
    })
  }
  mesh(material: Material) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3))
    g.setAttribute('aFlow', new BufferAttribute(new Float32Array(this.flow), 4))
    g.setIndex(this.index)
    g.computeVertexNormals()
    const m = new Mesh(g, material)
    m.receiveShadow = true
    return m
  }
}

const concreteMaterial = (map: Texture) => world(new MeshStandardMaterial({ roughness: 0.9 }), 'channel', {
  uniforms: { ...tide, tSlab: { value: map } },
  both: 'varying vec4 vFlow;', vertexHead: 'attribute vec4 aFlow;', vertex: 'vFlow = aFlow;',
  head: 'uniform sampler2D tSlab; uniform float uFront; float damp_;',
  albedo: /* glsl */ `
    float s = vFlow.x, u = vFlow.y, kind = vFlow.w, eye = distance(cameraPosition, vW), low = 1.0 - smoothstep(1.7, 2.0, abs(u));
    vec2 q = vec2(u, s) * 0.16;
    vec3 slab = texture2D(tSlab, q).rgb, big = texture2D(tNoise, vec2(u, s) * 0.012).rgb, mid = texture2D(tNoise, vec2(u, s) * 0.07).rgb;
    // Poured in slabs: joints with weeds and tar in them, and every slab has its own gray
    vec2 cell = vec2(u + 100.0, s + 500.0) / vec2(6.0, 9.0), at = fract(cell);
    float wide = 0.012 + eye * 0.0004, joint = max(smoothstep(wide, 0.0, min(at.x, 1.0 - at.x)), smoothstep(wide * 0.7, 0.0, min(at.y, 1.0 - at.y))) * exp(-eye * 0.012);
    float tone = hash(floor(cell));
    diffuseColor.rgb = mix(vec3(0.43, 0.405, 0.365), slab * 1.1, 0.55) * (0.72 + 0.16 * tone + 0.42 * (big.r - 0.3) + 0.3 * (mid.g - 0.5));
    float steep = kind > 0.5 && kind < 1.5 ? 1.0 : 0.0;
    // Rain has run down the banks for ninety years
    float run = texture2D(tNoise, vec2(s * 0.09, u * 0.012)).r * texture2D(tNoise, vec2(s * 0.031, 0.4)).g;
    diffuseColor.rgb *= 1.0 - steep * 0.75 * smoothstep(0.2, 0.42, run) * smoothstep(12.0, 30.0, abs(u));
    // The line that the last flood left
    float line = vW.y - (vFlow.z - 5.6 + (mid.r - 0.5) * 1.4);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.6, 0.5), steep * smoothstep(0.5, -0.8, line));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.055, 0.03) + 0.06 * mid.g * vec3(0.8, 1.0, 0.3), joint * (0.55 + 0.45 * mid.b));
    if (kind > 1.5) { diffuseColor.rgb = mix(vec3(0.2, 0.165, 0.115), vec3(0.13, 0.125, 0.12), smoothstep(0.42, 0.55, big.g)) * (0.7 + 0.6 * mid.r); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.14, 0.055), smoothstep(0.55, 0.7, mid.b) * 0.7); }
    if (kind < 0.5) {
      // Where cars have been, and the thin stream in the middle
      float rubber = smoothstep(0.35, 0.0, abs(abs(u - 6.0 - 3.0 * sin(s * 0.021)) - 0.8)) * smoothstep(0.45, 0.6, mid.r + 0.1 * big.b);
      diffuseColor.rgb *= 1.0 - 0.45 * rubber;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.055, 0.03), low * 0.85);
      diffuseColor.rgb *= 1.0 - 0.35 * smoothstep(5.0, 1.8, abs(u)) * (0.4 + mid.g);
    }
    damp_ = max(low * step(kind, 0.5), smoothstep(-2.0, 6.0, uFront - s) * smoothstep(0.6, -0.3, line + 0.6) * step(kind, 1.5));
    diffuseColor.rgb *= 1.0 - 0.5 * damp_ * (1.0 - low * step(kind, 0.5));
    // The shade under a car
    if (kind < 0.5) { vec2 o = vW.xz - uCar.xy; float c = cos(uCar.z), n = sin(uCar.z); o = vec2(c * o.x - n * o.y, n * o.x + c * o.y); diffuseColor.rgb *= 1.0 - 0.8 * smoothstep(1.35, 0.6, abs(o.x)) * smoothstep(2.9, 1.9, abs(o.y)) * step(uFront, s); }`,
  surface: 'roughnessFactor = mix(0.92, 0.1, damp_ * (0.65 + 0.35 * texture2D(tNoise, vW.xz * 0.21 + uTime * 0.02).r));',
  normal: 'if (damp_ > 0.05) { vec2 r = texture2D(tNoise, vW.xz * 0.33 + vec2(0.0, uTime * 0.3)).rg - 0.5; N = normalize(N + vec3(r.x, 0.0, r.y) * 0.16 * damp_); normal = normalize((viewMatrix * vec4(N, 0.0)).xyz); }',
  // Lamps stand on both banks
  light: /* glsl */ `
    if (uNight > 0.02) { float along = 45.0 * floor(vFlow.x / 45.0 + 0.5) - vFlow.x, up = vFlow.z + 7.0 - vW.y;
      reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.72, 0.42) * uNight * 1.5 * (lampAt(vec3(-35.0 - vFlow.y, up, -along), N) + lampAt(vec3(35.0 - vFlow.y, up, -along), N) + 0.03); }`,
})

/* --------------------------------------------------------------------- water */

async function water() {
  const p: number[] = [], flow: number[] = [], more: number[] = [], across = 27, wide = 66, step = 1.3, n = Math.round((LAST - FROM) / step), parts = 14, group = new Group()
  const material = new ShaderMaterial({
    uniforms: { ...shared, ...tide }, transparent: true, depthWrite: true,
    vertexShader: /* glsl */ `
      attribute vec4 aFlow; attribute vec3 aMore; uniform float uTime, uFront; varying vec4 vFlow; varying vec3 vW, vN; varying vec3 vMore; varying float vD;
      float wave(float s, float u) { return 0.5 * sin(s * 0.36 - uTime * 1.5 + u * 0.13) + 0.32 * sin(s * 0.23 + u * 0.31 + uTime * 1.7) + 0.2 * sin(u * 0.5 - s * 0.15 + uTime * 2.6); }
      float high(float s, float u) {
        float d = max(0.0, uFront - s - 1.5 * sin(u * 0.33 + uTime * 2.0)), k = 1.0 - exp(-d / 4.0);
        return mix(aMore.x - 0.25, position.y + aMore.y * (s - aFlow.x) + aFlow.z * wave(s, u) + 2.4 * exp(-pow((d - 7.0) / 6.0, 2.0)), k);
      }
      void main() {
        vFlow = aFlow; vMore = aMore; float s = aFlow.x, u = aFlow.y, h = high(s, u);
        vD = uFront - s - 1.5 * sin(u * 0.33 + uTime * 2.0);
        vN = vec3(-(high(s, u + 0.6) - h) / 0.6, 1.0, (high(s + 0.6, u) - h) / 0.6);
        vW = vec3(position.x, h, position.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON} ${LAMPS} uniform vec4 uBoat; uniform float uHull; varying vec4 vFlow; varying vec3 vW, vN, vMore; varying float vD;
      float fleck(vec2 p) { return texture2D(tNoise, p).r * 0.6 + texture2D(tNoise, p * 2.7 + 0.3).g * 0.4; }
      void main() {
        if (vD < 0.15) discard;
        float s = vFlow.x, u = vFlow.y, A = vFlow.z;
        // The boat as it sees this place: how far to the side, and how far behind its middle
        vec2 q = vW.xz - uBoat.xy; float c = cos(uBoat.z), n = sin(uBoat.z), side = abs(c * q.x - n * q.y), back = n * q.x + c * q.y;
        if (uBoat.x > 0.0 && side < 1.36 * smoothstep(-4.9, -1.6, back) && back < 3.75 && vW.y > uHull - 0.25 && vW.y < uHull + 1.3) discard;
        vec3 v = vW - cameraPosition; float d = length(v); v /= d;
        float t = uTime * (6.0 + 5.0 * min(A, 1.0));
        vec2 p = vec2(u, s - t), r = vec2(u, s - t * 0.6);
        vec2 ripple = (texture2D(tNoise, p * vec2(0.09, 0.05)).rg - 0.5) * 0.7 + (texture2D(tNoise, r.yx * 0.17).gr - 0.5) * 0.55 * exp(-d * 0.012) + (texture2D(tNoise, p * 0.47).rg - 0.5) * 0.4 * exp(-d * 0.05);
        vec3 N = normalize(vN * vec3(1.0, 1.0, 1.0) + vec3(ripple.x, 0.0, ripple.y) * (0.34 + 0.4 * A));
        float f = 0.02 + 0.98 * pow(1.0 - max(dot(-v, N), 0.0), 5.0); vec3 ray = reflect(v, N); ray.y = abs(ray.y);
        vec3 sky = mix(uHorizon, mix(uMid, uZenith, smoothstep(0.1, 0.8, ray.y)), smoothstep(0.0, 0.3, ray.y));
        // The banks stand in the way of the lowest part of the sky
        sky = mix(vec3(0.3, 0.27, 0.22) * (uMid * 0.4 + uSun * uSunPower * 0.1 + uNight * 0.02), sky, smoothstep(0.05, 0.28, ray.y + abs(ray.z) * 0.12));
        vec3 light = uMid * 0.42 + uGround * 0.25 + uSun * uSunPower * 0.17 * max(dot(N, uSunDir), 0.0);
        // It comes with half the mountains in it
        vec3 mud = mix(vec3(0.2, 0.155, 0.085), vec3(0.105, 0.12, 0.07), smoothstep(0.35, 0.65, texture2D(tNoise, p * 0.012).b));
        vec3 body = mud * light * (1.0 + 1.4 * max(vN.z * 0.6 + 0.1, 0.0));
        vec3 color = mix(body, sky, clamp(f * 0.85, 0.0, 0.62)) + uSun * uSunPower * pow(max(dot(ray, uSunDir), 0.0), 220.0) * 3.0;

        /* Foam: at the wall of water, on rough water, behind the weirs, round every foot of a bridge, along the banks and behind the boat */
        float bed_ = vMore.x, net = fleck(p * vec2(0.13, 0.075)), fine = fleck(p * vec2(0.42, 0.3));
        float want = vMore.z + smoothstep(0.35, 1.2, A) * 0.42 * (0.55 + 0.9 * smoothstep(-0.25, 0.35, -vN.z));
        float tumble = fleck(vec2(u * 0.21, vW.y * 0.16 + uTime * 0.7 + s * 0.05));
        want = max(want, mix(0.42 + 0.5 * smoothstep(0.45, 0.62, tumble), 0.95, smoothstep(bed_ + 3.6, bed_ + 6.0, vW.y)) * exp(-max(vD - 9.0, 0.0) * 0.06) * smoothstep(60.0, 50.0, vD));
        float bank = 16.0 + 18.0 * clamp((vW.y - vMore.x) / max(vFlow.w - vMore.x, 0.1), 0.0, 1.0);
        want = max(want, 0.75 * smoothstep(3.0, 0.2, bank - abs(u)));
        if (uBoat.x > 0.0) {
          float w = abs(uBoat.w) / 20.0, stern = back - 3.6;
          want = max(want, 1.1 * w * smoothstep(-1.0, 0.8, stern) * exp(-max(stern, 0.0) * 0.035) * smoothstep(1.7 + stern * 0.05, 0.4, side));
          want = max(want, 1.0 * w * exp(-max(back + 3.0, 0.0) * 0.04) * step(-4.6, back) * smoothstep(0.9 + back * 0.03, 0.0, abs(side - 1.5 - max(back + 2.0, 0.0) * 0.24)));
        }
        float foam = smoothstep(1.0 - want, 1.32 - want, net * 0.75 + fine * 0.45);
        // Thick foam tears open and has hollows
        float torn = fleck(p * vec2(0.62, 0.21) + ripple * 0.4), hollow = fleck(p * vec2(1.5, 0.6) + 0.4);
        foam *= (0.55 + 0.6 * fine) * mix(0.42, 1.0, smoothstep(0.36, 0.56, torn));
        color = mix(color, (uMid * 0.55 + uHorizon * 0.12 + uSun * uSunPower * 0.2 * (0.35 + 0.65 * max(dot(N, uSunDir), 0.0)) + uNight * vec3(0.03, 0.035, 0.05)) * vec3(0.97, 0.94, 0.86) * (0.5 + 0.45 * smoothstep(0.32, 0.62, hollow) + 0.25 * smoothstep(0.4, 0.62, torn)), clamp(foam, 0.0, 1.0) * 0.92);
        if (uNight > 0.02) {
          float along = 45.0 * floor(s / 45.0 + 0.5) - s; vec3 lamps = vec3(0.0);
          for (int i = 0; i < 4; i++) { float al = i < 2 ? along : along - 45.0 * (along < 0.0 ? -1.0 : 1.0); vec3 to = vec3((i == 0 || i == 2 ? -35.0 : 35.0) - u, vFlow.w + 7.0 - vW.y, -al); lamps += vec3(1.0, 0.7, 0.4) * smoothstep(45.0, 22.5, abs(al)) * (pow(max(dot(ray, normalize(to)), 0.0), 60.0) * 2.4 + lampAt(to, N) * (0.03 + 0.5 * foam)); }
          color += (lamps + lampLight(vW, N) * (0.04 + 0.5 * foam)) * uNight;
        }
        float edge = clamp((bank - abs(u)) * 0.7, 0.0, 1.0);
        gl_FragColor = vec4(haze(color, vW), mix(0.0, 0.93 + 0.07 * foam, edge));
        ${END}
      }`,
  })
  for (let k = 0; k < parts; k++) {
    await breathe()
    const a = Math.round((n * k) / parts), b = Math.round((n * (k + 1)) / parts), g = new BufferGeometry(), index: number[] = []
    p.length = flow.length = more.length = 0
    for (let i = a; i <= b; i++) {
      const s = FROM + i * step, x = O.x + bend(s), y = level(s), A = rough(s), fall = (level(s + 0.5) - level(s - 0.5))
      // White water below the weirs, and in front of and behind every foot
      const boil = WEIRS.reduce((m, w) => Math.max(m, 0.85 * smooth(w.s - 1, w.s + 3, s) * (1 - smooth(w.s + w.long, w.s + w.long + 26, s))), 0)
      for (let j = 0; j < across; j++) {
        const u = (j / (across - 1) - 0.5) * wide
        const wake = PIERS.reduce((m, o) => { const at = s - o.s, off = Math.abs(u - o.u) - o.half; return Math.max(m, at < 0 ? 0.8 * smooth(-o.long - 5, -o.long, at) * (1 - smooth(0, 2.5, off)) : 0.7 * (1 - smooth(o.long, o.long + 30, at)) * (1 - smooth(0, 2 + at * 0.05, off))) }, 0)
        p.push(x + u, y, -s); flow.push(s, u, A, rim(s)); more.push(bed(s), fall, Math.max(boil, wake))
      }
      if (i > a) for (let j = 1; j < across; j++) { const v = (i - a) * across + j; index.push(v - across - 1, v - across, v - 1, v - across, v, v - 1) }
    }
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('aFlow', new BufferAttribute(new Float32Array(flow), 4)); g.setAttribute('aMore', new BufferAttribute(new Float32Array(more), 3))
    g.setIndex(index)
    g.computeBoundingSphere()
    g.boundingSphere!.radius += 6
    const m = new Mesh(g, material)
    m.renderOrder = 6
    group.add(m)
  }
  return group
}

/* ------------------------------------------------------------------- bridges */

const STONE = '#c9c1b1', PALE = '#d8d4ca'
/** A wall across the river with openings in it, `deep` along the river. */
function arches(b: Builder, wide: number, low: number, top: number, holes: { u: number; half: number; foot: number; spring: number; crown: number }[], deep: number, color: string) {
  const shape = new Shape()
  shape.moveTo(-wide, low); shape.lineTo(wide, low); shape.lineTo(wide, top); shape.lineTo(-wide, top); shape.closePath()
  for (const h of holes) {
    const o = new Path(), N = 14
    o.moveTo(h.u - h.half, h.foot); o.lineTo(h.u + h.half, h.foot)
    for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI; o.lineTo(h.u + Math.cos(a) * h.half, h.spring + Math.sin(a) * (h.crown - h.spring)) }
    o.closePath()
    shape.holes.push(o)
  }
  b.add(new ExtrudeGeometry(shape, { depth: deep, bevelEnabled: false }).translate(0, 0, -deep / 2), color, { rough: 0.9 })
}
/** Railing with posts, and lamps that glow at night. */
function deck(b: Builder, y: number, half: number, wide = 60) {
  for (const z of [-half, half]) {
    b.box(-wide, wide, y, y + 0.35, z - 0.3, z + 0.3, PALE); b.box(-wide, wide, y + 0.95, y + 1.15, z - 0.22, z + 0.22, PALE)
    for (let u = -wide; u <= wide; u += 2) b.box(u - 0.14, u + 0.14, y + 0.35, y + 0.95, z - 0.14, z + 0.14, PALE)
    for (let u = -45; u <= 45; u += 15) { b.rod(u, y + 1.1, z, 0.11, 4.6, '#3a3d3c', undefined, 8, 0.07); b.add(new SphereGeometry(0.34, 12, 8).translate(u, y + 5.9, z), '#ffd9a0', 2.2) }
  }
}
function nose(b: Builder, p: Pier, y: number, high: number, color: string) {
  b.box(p.u - p.half, p.u + p.half, y - 1, y + high, -p.long + 1.6, p.long - 1.6, color)
  for (const e of [-1, 1]) b.add(new CylinderGeometry(p.half, p.half, high + 1, 18).scale(1, 1, 1.5).translate(p.u, y + (high - 1) / 2, e * (p.long - 1.6)), color, { rough: 0.9 })
}

async function bridges(g: Group) {
  const at = (s: number) => { const b = new Builder(); b.at(O.x + bend(s), 0, -s, down(s)); return b }, feet = (s: number) => PIERS.filter((p) => p.s === s)
  await breathe()
  // Sixth Street: ribbons of white concrete that lean outwards
  for (const [s, far] of [[118, 0], [-215, 1], [1088, 1]]) {
    const b = at(s), y = rim(s) + 3.4
    b.box(-60, 60, y - 1.6, y, -9, 9, PALE)
    deck(b, y, 9)
    for (const side of [-1, 1]) {
      for (const span of far ? [0] : [-1, 0, 1]) {
        const mid = span * 58, half = 29, high = span ? 9 : 14
        let last: [number, number, number] | null = null
        for (let i = 0; i <= 22; i++) {
          const k = (i / 22) * 2 - 1, h = high * (1 - k * k), p: [number, number, number] = [mid + k * half, y + h - 0.6, side * (9.6 + h * 0.3)]
          if (last) b.beam(last, p, 0.85, '#e8e5dd', { rough: 0.6 }, 10)
          if (i % 2 === 0 && h > 1.4) b.beam(p, [p[0], y, side * 9.2], 0.06, '#b9bcbc')
          last = p
        }
      }
      for (const u of [-27, 27]) b.beam([u, bed(s) + 4, side * 5], [u, y - 1.4, side * 8.4], 1.35, '#dedad0', { rough: 0.7 }, 12)
    }
    await breathe()
    g.add(b.mesh())
  }
  await breathe()
  // Fourth Street: arches from 1931
  { const s = 345, b = at(s), y = rim(s) + 2.6, w = bed(s); arches(b, 60, w - 1, y, [{ u: 0, half: 6.2, foot: w - 0.9, spring: y - 6.4, crown: y - 1.5 }, ...[-1, 1].map((e) => ({ u: e * 17, half: 8, foot: w - 0.9, spring: y - 6.6, crown: y - 1.5 })), ...[-1, 1].map((e) => ({ u: e * 33, half: 5.6, foot: w + 7, spring: y - 5, crown: y - 1.6 }))], 13, STONE); deck(b, y, 6.6); for (const p of feet(s)) nose(b, p, w, 8.4, STONE); g.add(b.mesh()) }
  await breathe()
  // The railway: old steel, and a freight train that has been waiting for years
  {
    const s = 640, b = at(s), y = rim(s) + 1.6, steel = '#4b3a30', f = { rough: 0.8, metal: 0.3 }
    for (const z of [-3.4, 3.4]) {
      b.box(-52, 52, y - 0.9, y, z - 0.35, z + 0.35, steel, f); b.box(-52, 52, y + 7, y + 7.6, z - 0.3, z + 0.3, steel, f)
      for (let i = -6; i < 6; i++) { const a = i * 8.6, c = a + 8.6; b.box(a - 0.2, a + 0.2, y, y + 7, z - 0.2, z + 0.2, steel, f); b.beam([a, i % 2 ? y : y + 7, z], [c, i % 2 ? y + 7 : y, z], 0.2, steel, f) }
    }
    for (let u = -50; u <= 50; u += 4.3) { b.box(u - 0.15, u + 0.15, y + 7.1, y + 7.5, -3.4, 3.4, steel, f); b.box(u - 0.3, u + 0.3, y - 0.7, y - 0.35, -3.4, 3.4, '#2e2722', f) }
    const colors = ['#7e2f22', '#2f4a63', '#8a6a2a', '#5b5f61']
    for (let i = 0; i < 4; i++) { const u = -45 + i * 17.5; b.box(u, u + 15.6, y + 0.7, y + 4.6, -1.5, 1.5, colors[i], { rough: 0.7, metal: 0.2 }); for (let k = 1; k < 15; k++) b.box(u + k * 1.04 - 0.07, u + k * 1.04 + 0.07, y + 0.8, y + 4.5, -1.6, 1.6, colors[i], { rough: 0.7, metal: 0.2 }); b.box(u + 1, u + 3.5, y, y + 0.6, -1.1, 1.1, '#26221f', f); b.box(u + 12, u + 14.5, y, y + 0.6, -1.1, 1.1, '#26221f', f) }
    for (const p of feet(s)) nose(b, p, bed(s), y - bed(s) - 0.9, '#9d9486')
    for (const e of [-1, 1]) b.box(e * 31 - 3, e * 31 + 3, bed(s), y - 0.9, -5, 5, '#9d9486')
    await breathe()
    g.add(b.mesh())
  }
  await breathe()
  // Three feet in the worst of the rapids
  { const s = 905, b = at(s), y = rim(s) + 3, w = bed(s); b.box(-60, 60, y - 2.1, y, -7, 7, STONE); for (let u = -44; u <= 44; u += 4) b.box(u - 0.35, u + 0.35, y - 3, y - 2, -6.6, 6.6, STONE); deck(b, y, 7); for (const p of feet(s)) nose(b, p, w, y - w - 2, STONE); for (const e of [-1, 1]) b.box(e * 26 - 1.2, e * 26 + 1.2, w, y - 2, -6, 6, STONE); g.add(b.mesh()) }
  await breathe()
  // Behind the start the river comes out of a bridge as well
  { const s = -385, b = at(s), y = rim(s) + 3, w = bed(s); arches(b, 70, w - 1, y, [-1, 0, 1].map((e) => ({ u: e * 15, half: 6.4, foot: w - 0.9, spring: y - 6, crown: y - 1.6 })), 16, STONE); deck(b, y, 8); g.add(b.mesh()) }
}

/** The last wall: three tunnels, and only the one in the middle is wide enough. */
export const GATE = { half: 7, high: 9.4 }
async function tunnel(g: Group) {
  const b = new Builder(), s = HEAD, y = rim(s), w = bed(s)
  b.at(O.x + bend(s), 0, -s - 2.5)
  arches(b, 62, w - 1.5, y + 2.4, [{ u: 0, half: GATE.half, foot: w - 1.4, spring: w + 4.6, crown: w + GATE.high }, ...[-1, 1].map((e) => ({ u: e * 15.5, half: 4.4, foot: w - 1.4, spring: w + 4, crown: w + 7 }))], 5, '#b9b1a1')
  b.box(-62, 62, y + 2.4, y + 3.1, -3, 3, PALE); b.box(-9.6, 9.6, w + 10.4, w + 11.1, 2.4, 3.1, PALE)
  await breathe()
  // Dark, wet and long
  const dark = '#5d5548', long = LAST - HEAD
  for (const [u, half, high] of [[0, GATE.half, GATE.high], [-15.5, 4.4, 7], [15.5, 4.4, 7]]) {
    b.box(u - half - 0.6, u - half, w - 1.5, w + high + 0.4, -long, -2.4, dark, 0.05); b.box(u + half, u + half + 0.6, w - 1.5, w + high + 0.4, -long, -2.4, dark, 0.05); b.box(u - half, u + half, w + high, w + high + 0.5, -long, -2.4, dark, 0.05)
    if (u) b.box(u - half, u + half, w - 1.5, w + high, -30, -29, '#0b0a09')
  }
  for (let k = 12; k < long; k += 12) b.box(-0.8, 0.8, w + GATE.high - 0.25, w + GATE.high, -k - 0.3, -k + 0.3, '#ffb560', 3)
  b.box(-GATE.half, GATE.half, w - 1.5, w + GATE.high, -long - 1, -long, '#ffe6bd', 0.9)
  g.add(b.mesh())
  const face = new Mesh(new PlaneGeometry(17, 1.9), printed(canvas(1360, 152, (c) => { c.fillStyle = '#b9b1a1'; c.fillRect(0, 0, 1360, 152); c.fillStyle = '#4a443a'; c.textAlign = 'center'; fitText(c, 'LOS ANGELES  ·  1938', 680, 116, 1240, 118, 800) }), 0.25))
  face.position.set(O.x + bend(s), w + 12.3, -s + 0.03)
  g.add(face)
}

/* --------------------------------------------------------------------- banks */

const painted = (map: Texture) => world(new MeshStandardMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, roughness: 0.9 }), 'mural', {
  albedo: 'diffuseColor.a *= 0.55 + 0.6 * smoothstep(0.25, 0.6, texture2D(tNoise, vW.xz * 0.19).r);',
})
/** Pictures on the slopes. Somebody has painted a cat on the cover of every storm drain. */
async function murals(g: Group) {
  const lay = (m: Mesh, s: number, side: number, up: number) => {
    const y0 = bed(s), y1 = rim(s), lean = Math.atan2(y1 - y0, BANK - FLOOR), u = side * (FLOOR + (BANK - FLOOR) * up)
    m.position.set(O.x + bend(s) + u, y0 + (y1 - y0) * up + 0.04, -s)
    m.rotation.set(-lean, side * -Math.PI / 2 + down(s), 0, 'YXZ')
    // It lies on the slope with its top at the top of the bank
    m.rotation.x = -(Math.PI / 2 - lean)
    m.receiveShadow = true
    g.add(m)
  }
  const words = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => painted(canvas(w, h, (c) => { c.textAlign = 'center'; draw(c) }))
  lay(new Mesh(new PlaneGeometry(46, 11.5), words(2048, 512, (c) => { c.lineJoin = 'round'; c.lineWidth = 34; c.strokeStyle = '#13265c'; c.font = '900 400px "Overpass Variable", sans-serif'; c.strokeText('LA RIVER', 1024, 400, 1900); const f = c.createLinearGradient(0, 60, 0, 440); f.addColorStop(0, '#ffcf3f'); f.addColorStop(0.55, '#ff7a3c'); f.addColorStop(1, '#d63b6b'); c.fillStyle = f; c.fillText('LA RIVER', 1024, 400, 1900) })), 190, 1, 0.52)
  await breathe()
  lay(new Mesh(new PlaneGeometry(26, 8), words(1300, 400, (c) => { c.fillStyle = '#f1ede2'; fitText(c, 'WATER MAY RISE', 650, 170, 1240, 170, 900); fitText(c, 'WITHOUT WARNING', 650, 330, 1240, 150, 900) })), 66, -1, 0.5)
  await breathe()
  lay(new Mesh(new PlaneGeometry(20, 6), words(1000, 300, (c) => { c.fillStyle = '#f1ede2'; fitText(c, 'TOLD YOU', 500, 215, 900, 230, 900) })), 560, -1, 0.72)
  await breathe()
  const cat = (fur: string, eye: string, kind: number) => printed(canvas(512, 512, (c) => {
    c.fillStyle = '#77736b'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#8d8980'; c.beginPath(); c.arc(256, 256, 246, 0, 7); c.fill(); c.strokeStyle = '#5a564f'; c.lineWidth = 14; c.beginPath(); c.arc(256, 256, 236, 0, 7); c.stroke()
    c.fillStyle = fur; c.beginPath(); c.moveTo(92, 230); c.lineTo(110, 60); c.lineTo(212, 132); c.lineTo(300, 132); c.lineTo(402, 60); c.lineTo(420, 230); c.quadraticCurveTo(430, 420, 256, 440); c.quadraticCurveTo(82, 420, 92, 230); c.fill()
    c.fillStyle = '#e99aa2'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(256 + s * 132, 96); c.lineTo(256 + s * 122, 176); c.lineTo(256 + s * 72, 142); c.fill() }
    if (kind) { c.fillStyle = '#f3efe6'; c.beginPath(); c.ellipse(256, 350, 92, 72, 0, 0, 7); c.fill() } else { c.strokeStyle = '#2a211b'; c.lineWidth = 15; for (const s of [-1, 1]) for (const y of [230, 268, 306]) { c.beginPath(); c.moveTo(256 + s * 158, y - 8); c.lineTo(256 + s * 112, y); c.stroke() } }
    for (const s of [-1, 1]) { c.fillStyle = eye; c.beginPath(); c.ellipse(256 + s * 68, 252, 36, 30, 0, 0, 7); c.fill(); c.fillStyle = '#101010'; c.beginPath(); c.ellipse(256 + s * 68, 252, 9, 27, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(256 + s * 68 + 8, 240, 6, 0, 7); c.fill() }
    c.fillStyle = '#d9808a'; c.beginPath(); c.moveTo(236, 318); c.lineTo(276, 318); c.lineTo(256, 340); c.fill()
    c.strokeStyle = '#1b1714'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(256, 340); c.quadraticCurveTo(250, 372, 214, 366); c.moveTo(256, 340); c.quadraticCurveTo(262, 372, 298, 366); c.stroke()
    c.lineWidth = 4; for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(256 + s * 60, 344 + k * 12); c.lineTo(256 + s * 178, 336 + k * 30); c.stroke() }
  }), 0.2)
  const cats = [cat('#d98a3a', '#7fd06a', 0), cat('#3a3a40', '#ffd24a', 1), cat('#a9a6a0', '#6ac1e8', 0)]
  await breathe()
  ;[[-60, -1], [22, 1], [96, -1], [150, -1], [255, 1], [298, -1], [480, 1], [585, 1], [690, -1], [735, 1], [845, -1], [960, 1], [1120, -1], [1190, 1]].forEach(([s, side], i) => lay(new Mesh(new CircleGeometry(2.1, 40), cats[i % 3]), s, side, 0.62))
}

/** Warehouses of the Arts District, palm trees, power lines, and downtown behind the west bank. */
async function banks(g: Group, assets: Assets) {
  const rand = seeded(1938), near = new Walls(), far = new Walls(), b = new Builder(), trees: Matrix4[] = []
  const tints = [[1, 0.92, 0.85], [1.15, 1.05, 0.95], [0.85, 0.8, 0.78], [1.1, 1.1, 1.08]], roofs = ['#77736c', '#8b867c', '#5f5b55']
  let id = 5000
  const house = (walls: Walls, x: number, z: number, w: number, d: number, y: number, h: number, layer: number) => {
    block(walls, x, z, w, d, y - 6, y + h, layer, pick(tints, rand), id++)
    b.box(x - w, x + w, y + h - 0.7, y + h - 0.4, z - d, z + d, pick(roofs, rand)); 
    for (const [x0, x1, z0, z1] of [[x - w - 0.2, x - w + 0.3, z - d, z + d], [x + w - 0.3, x + w + 0.2, z - d, z + d], [x - w, x + w, z - d - 0.2, z - d + 0.3], [x - w, x + w, z + d - 0.3, z + d + 0.2]]) b.box(x0, x1, y + h - 0.5, y + h + 0.45, z0, z1, '#a39b8c')
    for (let i = 0; i < 3; i++) { const ax = x + (rand() - 0.5) * w * 1.3, az = z + (rand() - 0.5) * d * 1.3, r = 0.7 + rand() * 1.5; b.box(ax - r, ax + r, y + h - 0.4, y + h + 0.8 + rand() * 1.6, az - r, az + r, '#9a9c9c') }
  }
  for (const side of [-1, 1]) for (let s = -400; s < 1420;) {
    await breathe()
    const d = 11 + rand() * 20, tall = rand() < 0.16, crossing = [118, -215, 1088, 345, 640, 905, -385].some((at) => Math.abs(at - s - d) < d + 13)
    if (!crossing) house(near, O.x + bend(s + d) + side * (61 + rand() * 12), -s - d, 13 + rand() * 4, d, rim(s + d), tall ? 24 + rand() * 20 : 7 + rand() * 9, tall ? pick([T.office, T.ribbon, T.slab], rand) : pick([T.loft, T.arch, T.slim, T.blankBrick, T.loft, T.long], rand))
    if (rand() < 0.8) house(near, O.x + bend(s + d) + side * (105 + rand() * 20), -s - d, 14, d, rim(s + d), 10 + rand() * 22, pick([T.pair, T.loft, T.office, T.slab, T.blank], rand))
    for (let k = 0; k < 3; k++) { const at = s + rand() * d * 2; if (rand() < 0.62) trees.push(place(O.x + bend(at) + side * (41.5 + rand() * 3), rim(at) - 0.1, -at, rand() * 6, 0.9 + rand() * 0.7)) }
    s += d * 2 + 2 + rand() * 9
  }
  await breathe()
  // Downtown, where it really is: behind the west bank
  for (let i = 0; i < 46; i++) { const s = 60 + rand() * 1250, away = Math.abs(s - 640) / 620, h = 45 + rand() * 190 * (1 - away * 0.75); house(far, O.x - 230 - rand() * 330, -s, 13 + rand() * 11, 13 + rand() * 11, 10, h, pick([T.glass, T.ribbon, T.grid, T.fins, T.office, T.slab], rand)) }
  for (let i = 0; i < 18; i++) house(far, O.x + 190 + rand() * 260, -rand() * 1400, 16 + rand() * 10, 16 + rand() * 10, 10, 14 + rand() * 38, pick([T.office, T.slab, T.ribbon], rand))
  await breathe()
  // Fence and lamps along the rim, pylons behind it
  for (const side of [-1, 1]) {
    const at = (s: number, u: number, y: number): [number, number, number] => [O.x + bend(s) + side * u, rim(s) + y, -s]
    for (let s = -400; s < HEAD; s += 4) { if (s % 80 === 0) await breathe(); const [x, y, z] = at(s, 36.4, 0); b.rod(x, y - 0.1, z, 0.045, 1.9, '#8f9492', undefined, 5); b.beam(at(s, 36.4, 1.75), at(s + 4, 36.4, 1.75), 0.03, '#8f9492', undefined, 4); b.beam(at(s, 36.4, 0.9), at(s + 4, 36.4, 0.9), 0.02, '#8f9492', undefined, 4) }
    for (let s = -405; s < HEAD; s += 45) { const [x, y, z] = at(s, 38, 0); b.rod(x, y, z, 0.13, 7.2, '#4a4d4c', undefined, 8, 0.08); b.beam([x, y + 7.1, z], [x - side * 2.6, y + 7.4, z], 0.06, '#4a4d4c'); b.box(x - side * 2.6 - 0.45, x - side * 2.6 + 0.45, y + 7.2, y + 7.36, z - 0.18, z + 0.18, '#ffd9a0', 2.6) }
  }
  let last: [number, number, number][] = []
  for (let s = -380; s <= 1420; s += 150) {
    await breathe()
    const x = O.x + bend(s) + 47, y = rim(s), z = -s, now: [number, number, number][] = []
    for (const [e, f] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { b.beam([x + e * 2.6, y, z + f * 2.6], [x + e * 0.5, y + 33, z + f * 0.5], 0.13, '#8c9296'); for (let k = 0; k < 6; k++) { const a = 1 - k / 6.4, c = 1 - (k + 1) / 6.4; b.beam([x + e * 2.6 * a, y + k * 5.2, z + f * 2.6 * a], [x - e * 2.6 * c, y + (k + 1) * 5.2, z + f * 2.6 * c], 0.06, '#8c9296', undefined, 4) } }
    for (const [k, w] of [[21, 6], [26, 5], [31, 4]]) { b.beam([x - w, y + k, z], [x + w, y + k, z], 0.13, '#8c9296'); for (const e of [-1, 1]) now.push([x + e * w, y + k - 1.1, z]) }
    // Wires hang
    last.forEach((a, i) => { const c = now[i]; for (let k = 0; k < 8; k++) { const p = (q: number): [number, number, number] => [a[0] + (c[0] - a[0]) * q, a[1] + (c[1] - a[1]) * q - 16 * q * (1 - q), a[2] + (c[2] - a[2]) * q]; b.beam(p(k / 8), p((k + 1) / 8), 0.035, '#202225', undefined, 3) } })
    last = now
  }
  await breathe()
  const close = near.mesh(facadeMaterial(assets.facades)), away = far.mesh(facadeMaterial(assets.facades, 0.42))
  await breathe()
  g.add(close, away)
  await breathe()
  g.add(b.mesh())
  await breathe()
  const palms = palmTrees(rand, assets.frond, trees)
  g.add(palms)
}

/* --------------------------------------------------------------------- world */

/** Everything the river is made of. The start is the tunnel that comes from 6th Street. */
export const START: Pose = { ...toWorld(8, -13.5), yaw: -Math.PI / 2 }
export async function createRiver(assets: Assets): Promise<Era> {
  await breathe()
  const group = new Group(), still = new Group(), backdrop = new Backdrop(assets.facades), steps: number[] = []
  for (let s = FROM; s <= LAST; s += WEIRS.some((w) => s > w.s - 8 && s < w.s + w.long + 5) ? 1 : 5) steps.push(s)
  await breathe()
  const c = new Strips()
  c.add(steps, (s) => [-1.9, bed(s) - 0.2], (s) => [1.9, bed(s) - 0.2], 0)
  for (const e of [-1, 1]) {
    const side = (u: number, y: number): [number, number] => [e * u, y], two = (a: (s: number) => [number, number], b: (s: number) => [number, number], kind: number) => (e < 0 ? c.add(steps, b, a, kind) : c.add(steps, a, b, kind))
    two((s) => side(1.9, bed(s) - 0.2), (s) => side(2.2, bed(s)), 0)
    two((s) => side(2.2, bed(s)), (s) => side(FLOOR, bed(s)), 0)
    two((s) => side(FLOOR, bed(s)), (s) => side(BANK, rim(s)), 1)
    two((s) => side(BANK, rim(s)), (s) => side(39, rim(s)), 1)
    two((s) => side(39, rim(s) - 0.02), (s) => side(900, rim(s) - 0.02), 2)
  }
  await breathe()
  still.add(c.mesh(concreteMaterial(assets.concrete)))
  await bridges(still)
  await tunnel(still)
  await banks(still, assets)
  await murals(still)
  // The way in: a storm drain in the west bank, tall enough for a car
  const b = new Builder(), y = bed(8), at = toWorld(8, -16)
  b.at(at.x, 0, at.z, -Math.PI / 2)
  arches(b, 5.4, y - 0.5, y + 6.4, [{ u: 0, half: 3.5, foot: y - 0.4, spring: y + 2.6, crown: y + 5 }], 1.6, '#b4ac9c')
  b.add(new BoxGeometry(11, 6.5, 14).translate(0, y + 3.1, 8.2), '#a9a192', { rough: 0.9 })
  b.box(-3.6, 3.6, y - 0.4, y + 5.1, 1, 1.1, '#050505')
  still.add(b.mesh())
  await breathe()
  const flood = await water()
  group.add(still, flood, backdrop.group)
  return {
    id: 'river', year: 1938, look: -1, group, still,
    ground: [{ x0: O.x - 15.4, x1: O.x + 15.4, z0: -215, z1: 210 }],
    box: { x0: O.x - 80, x1: O.x + 80, z0: -LAST - 10, z1: 430, top: 60 },
    start: START, stop: START, solids: [], close: [],
    update(_dt, _time, _car, _speed, eye) { flood.visible = tide.uFront.value > FROM; backdrop.group.position.set(O.x + (eye.x - O.x) * 0.94, 0, eye.z * 0.8) },
  }
}
