import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DoubleSide, Group,
  InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, PlaneGeometry, Quaternion, ShaderMaterial, SRGBColorSpace, Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Review } from '../content'
import { buildSign } from './letters'
import { BLOCK_X, BLOCK_Z, BOARDS, CLEAR, COLS, isClear, LAMP_GAP, NORTH, ROWS, signal, type Lamp, type Rect } from './map'
import { COMMON, END, shared } from './shared'

/** Small seeded generator, so the city looks the same on every visit. */
export function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

export function instanced(geometry: BufferGeometry, material: ShaderMaterial, matrices: Matrix4[]) {
  const mesh = new InstancedMesh(geometry, material, matrices.length)
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m))
  mesh.frustumCulled = false
  return mesh
}

export const place = (x: number, y: number, z: number, yaw = 0, sx = 1, sy = sx, sz = sx) =>
  new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), yaw), new Vector3(sx, sy, sz))

/* ---------------------------------------------------------------- buildings */

function buildings(rand: () => number, solids: Rect[]) {
  const list: Matrix4[] = [], tint: number[] = []
  const stucco = ['#d98f76', '#e2b08c', '#c9797f', '#8fa7a6', '#e6cfae', '#b9738e', '#7f8fb0'].map((c) => new Color(c))
  const add = (x: number, z: number, w: number, d: number, h: number) => {
    const r: Rect = { x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 }
    if (CLEAR.some(({ r: c }) => r.x1 > c.x0 && r.x0 < c.x1 && r.z1 > c.z0 && r.z0 < c.z1)) return
    list.push(place(x, 0, z, 0, w, h, d))
    const c = stucco[Math.floor(rand() * stucco.length)]
    tint.push(c.r, c.g, c.b)
    solids.push(r)
  }
  /** Shops shoulder to shoulder along a street. `north` lines run in z, the others in x. */
  const line = (north: boolean, at: number, from: number, to: number, low = 4.2, high = 2.8) => {
    for (let s = from; s < to - 5;) {
      const w = Math.min(9 + rand() * 12, to - s), gap = rand() < 0.3 ? 3 : 0.3, h = low + rand() * high
      if (north) add(at + rand() * 0.02, s + w / 2, 12, w - gap, h)
      else add(s + w / 2, at + rand() * 0.02, w - gap, 12, h)
      s += w
    }
  }
  for (const c of COLS) for (const k of [0, 1, 2]) {
    const z1 = -BLOCK_Z * k - 15, z0 = -BLOCK_Z * (k + 1) + 15
    for (const side of [-1, 1]) {
      if (c * side > 0) continue
      line(true, c * BLOCK_X + side * 21, z0, z1)
      line(true, c * BLOCK_X + side * 36, z0 + 14, z1 - 14, 6, side > 0 && c === 0 ? 3 : 9)
    }
  }
  for (const r of ROWS) for (const c of [0, 1]) for (const side of [-1, 1]) {
    if ((r === 0 && side > 0) || (r === -3 && side < 0)) continue
    line(false, r * BLOCK_Z + side * 21, (c - 1) * BLOCK_X + 28, c * BLOCK_X - 28, 5, 6)
  }
  // The city goes on behind the outer streets
  for (const side of [-1, 1]) {
    line(true, side * (BLOCK_X + 21), NORTH - 28, 28, 5, 6)
    line(true, side * (BLOCK_X + 38), NORTH - 40, 40, 8, 14)
    line(false, side > 0 ? 21 : NORTH - 21, -BLOCK_X - 14, BLOCK_X + 14, 5, 5)
    line(false, side > 0 ? 38 : NORTH - 38, -BLOCK_X - 30, BLOCK_X + 30, 8, side > 0 ? 14 : 6)
  }
  // Taller blocks in the middle, higher towards downtown in the west
  for (const k of [0, 1, 2]) for (const c of [-1, 1]) for (let i = 0; i < 7; i++) {
    const w = 14 + rand() * 9, x = c * (62 + (i % 2) * 34 + rand() * 6), z = -BLOCK_Z * k - 46 - i * 17
    add(x, z, w, w - 2, c < 0 ? 16 + rand() * rand() * 62 : 7 + rand() * 9)
  }
  const geometry = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  geometry.setAttribute('aTint', new InstancedBufferAttribute(new Float32Array(tint), 3))
  const material = new ShaderMaterial({
    uniforms: shared,
    vertexShader: /* glsl */ `
      ${COMMON}
      attribute vec3 aTint;
      varying vec3 vTint, vWorld, vNormalW, vLocal; flat varying float vId; varying float vHeight;
      void main() {
        vec3 size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vLocal = position * size; vHeight = size.y;
        vNormalW = normal; vTint = aTint; vId = float(gl_InstanceID);
        vWorld = (instanceMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON}
      varying vec3 vTint, vWorld, vNormalW, vLocal; flat varying float vId; varying float vHeight;
      void main() {
        vec3 light = uAmbient * (0.55 + 0.45 * vNormalW.y) + uSun * uSunPower * max(dot(vNormalW, uSunDir), 0.0) * 0.5;
        vec3 c = vTint * light * 0.62;
        if (abs(vNormalW.y) < 0.5) {
          float u = abs(vNormalW.x) > 0.5 ? vLocal.z : vLocal.x;
          float shop = 1.0 - step(3.4, vLocal.y);
          // Upstairs windows
          vec2 cell = vec2(u / 1.9, (vLocal.y - 3.8) / 2.7);
          vec2 id = floor(cell), f = fract(cell);
          float pane = step(0.2, f.x) * step(f.x, 0.8) * step(0.22, f.y) * step(f.y, 0.78) * (1.0 - shop) * step(vLocal.y, vHeight - 0.8);
          float on = step(0.52, hash(id + vId * 3.7));
          vec3 warm = mix(vec3(1.0, 0.62, 0.3), vec3(0.62, 0.82, 1.0), step(0.8, hash(id + vId)));
          c = mix(c, mix(mix(uMid, uHorizon, f.y) * 0.32, warm * (0.35 + 0.65 * f.y) * (0.5 + 0.5 * hash(id * 1.7 + vId)), on * smoothstep(0.1, 0.85, uNight)), pane);
          // Shop fronts, each with a lit sign band above the glass
          float bay = floor(u / 4.6);
          float glass = shop * step(0.35, vLocal.y) * step(vLocal.y, 2.6) * step(0.06, fract(u / 4.6)) * step(fract(u / 4.6), 0.94);
          float r = hash(vec2(bay, vId));
          vec3 neon = r < 0.3 ? vec3(1.0, 0.35, 0.42) : r < 0.55 ? vec3(0.2, 0.95, 0.72) : r < 0.8 ? vec3(1.0, 0.72, 0.25) : vec3(0.5, 0.65, 1.0);
          // Behind the glass: light from the ceiling, dark shapes on the floor, thin frames
          float up = clamp((vLocal.y - 0.35) / 2.25, 0.0, 1.0);
          float stock = smoothstep(0.0, 0.25, noise(vec2(u * 2.6 + vId * 9.0, bay)) * 0.8 + 0.12 - up);
          vec3 inside = warm * (0.16 + 0.75 * up * up) * mix(1.0, 0.22, stock);
          float frame = step(0.03, fract(u / 1.53)) * step(0.02, abs(up - 0.78));
          c = mix(c, mix(mix(uMid, uHorizon, 0.4 + 0.4 * up) * 0.3, inside, smoothstep(0.1, 0.8, uNight) * step(0.22, r)) * (0.25 + 0.75 * frame), glass);
          float band = shop * step(2.75, vLocal.y) * step(vLocal.y, 3.2) * step(0.12, fract(u / 4.6)) * step(fract(u / 4.6), 0.88);
          c = mix(c, neon * (0.25 + 1.9 * uNight), band * step(0.35, r));
        }
        gl_FragColor = vec4(haze(c, vWorld), 1.0);
        ${END}
      }`,
  })
  return instanced(geometry, material, list)
}

/* -------------------------------------------------------------------- palms */

function palmGeometry(rand: () => number) {
  const p: number[] = [], n: number[] = []
  const tri = (a: number[], b: number[], c: number[]) => {
    p.push(...a, ...b, ...c)
    for (let i = 0; i < 3; i++) n.push(0, 1, 0)
  }
  const H = 13
  // Trunk: a tapered, slightly bent column
  const ring = (t: number) => Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2, r = 0.24 - 0.11 * t + (t < 0.05 ? 0.12 : 0)
    return [Math.cos(a) * r + t * t * 0.9, t * H, Math.sin(a) * r]
  })
  for (let s = 0; s < 7; s++) {
    const a = ring(s / 7), b = ring((s + 1) / 7)
    for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; tri(a[i], b[i], b[j]); tri(a[i], b[j], a[j]) }
  }
  // Crown: arched fronds made of single-triangle leaflets
  for (let f = 0; f < 17; f++) {
    const yaw = f * 2.399, lift = 0.95 - (f / 17) * 1.75, len = 2.7 + rand() * 0.7
    const at = (t: number): [number, number, number] => {
      const out = t * len * Math.cos(lift * (1 - t * 0.5)), y = Math.sin(lift) * t * len - t * t * 1.7
      return [Math.cos(yaw) * out + 0.9, H + y, Math.sin(yaw) * out]
    }
    const side = [-Math.sin(yaw), 0, Math.cos(yaw)]
    for (let k = 1; k <= 11; k++) {
      const t = k / 11, a = at(t - 0.09), b = at(t + 0.02), tip = at(Math.min(t + 0.12, 1.1))
      const w = 0.62 * Math.sin(Math.min(t * 0.9 + 0.12, 1) * Math.PI) + 0.1
      for (const s of [-1, 1]) tri(a, b, [tip[0] + side[0] * w * s, tip[1] - w * 0.62, tip[2] + side[2] * w * s])
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  g.setAttribute('normal', new BufferAttribute(new Float32Array(n), 3))
  return g
}

function palms(rand: () => number) {
  const list: Matrix4[] = []
  const add = (x: number, z: number) => { if (isClear(x, z)) list.push(place(x, 0, z, rand() * 6.28, 1, 0.72 + rand() * 0.5, 1)) }
  for (const c of COLS) for (const side of [-1, 1]) for (let z = NORTH; z < 0; z += 13.33) {
    const off = Math.abs(((z % BLOCK_Z) + BLOCK_Z) % BLOCK_Z - 0)
    if (off > 18 && off < BLOCK_Z - 18 && rand() > 0.12) add(c * BLOCK_X + side * (12.3 + rand() * 0.4), z + rand() * 5)
  }
  for (const r of ROWS) for (const side of [-1, 1]) for (let x = -BLOCK_X; x < BLOCK_X; x += 20) {
    const off = ((x % BLOCK_X) + BLOCK_X) % BLOCK_X
    if (off > 18 && off < BLOCK_X - 18) add(x + rand() * 8, r * BLOCK_Z + side * (12.3 + rand() * 0.4))
  }
  // Mixed up, so that drawing fewer of them thins the rows evenly
  list.sort(() => rand() - 0.5)
  const material = new ShaderMaterial({
    side: DoubleSide,
    uniforms: shared,
    vertexShader: /* glsl */ `
      ${COMMON}
      varying vec3 vWorld; varying float vCrown;
      void main() {
        vCrown = smoothstep(11.0, 12.5, position.y);
        vec4 p = instanceMatrix * vec4(position, 1.0);
        float sway = position.y * position.y * 0.0011;
        p.x += sin(uTime * 0.8 + instanceMatrix[3].z) * sway + vCrown * sin(uTime * 2.1 + position.x * 2.0) * 0.05;
        vWorld = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON}
      varying vec3 vWorld; varying float vCrown;
      void main() {
        vec3 albedo = mix(vec3(0.17, 0.12, 0.1), vec3(0.07, 0.15, 0.08), vCrown);
        vec3 v = normalize(vWorld - cameraPosition);
        float through = pow(max(dot(v, uSunDir), 0.0), 8.0) * vCrown;
        vec3 c = albedo * (uAmbient * 0.9 + uSun * uSunPower * (0.12 + through * 0.9 + 0.35 * max(uSunDir.y * 3.0, 0.0)));
        c += albedo * vec3(1.0, 0.7, 0.4) * uNight * smoothstep(9.0, 2.0, vWorld.y) * 0.5;
        gl_FragColor = vec4(haze(c, vWorld), 1.0);
        ${END}
      }`,
  })
  return instanced(palmGeometry(rand), material, list)
}

/* ------------------------------------------------------------- street lamps */

function lamps() {
  const list: Matrix4[] = []
  const add = (x: number, z: number, yaw: number) => { if (isClear(x, z)) list.push(place(x, 0, z, yaw)) }
  for (const c of COLS) for (const side of [-1, 1]) for (let z = NORTH; z <= 0; z += LAMP_GAP) {
    if (z % BLOCK_Z) add(c * BLOCK_X + side * 11.9, z, side > 0 ? Math.PI : 0)
  }
  for (const r of ROWS) for (const side of [-1, 1]) for (let x = -BLOCK_X; x <= BLOCK_X; x += LAMP_GAP) {
    if (x % BLOCK_X) add(x, r * BLOCK_Z + side * 11.9, side > 0 ? Math.PI / 2 : -Math.PI / 2)
  }
  const pole = mergeGeometries([
    new CylinderGeometry(0.06, 0.11, 8, 6).translate(0, 4, 0),
    new CylinderGeometry(0.045, 0.045, 3, 5).rotateZ(Math.PI / 2 - 0.12).translate(1.45, 8.05, 0),
    new BoxGeometry(0.8, 0.1, 0.3).translate(3.1, 8.2, 0),
  ])
  const group = new Group()
  group.add(instanced(pole, new ShaderMaterial({
    uniforms: shared,
    vertexShader: `${COMMON} varying vec3 vWorld; void main() { vWorld = (instanceMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0); }`,
    fragmentShader: `${COMMON} varying vec3 vWorld; void main() { gl_FragColor = vec4(haze(uAmbient * 0.16, vWorld), 1.0); ${END} }`,
  }), list))
  const glow = instanced(new PlaneGeometry(1, 1), new ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      ${COMMON} varying vec2 vUv; varying float vFade;
      void main() {
        vUv = uv - 0.5;
        vec3 w = (instanceMatrix * vec4(3.1, 8.1, 0.0, 1.0)).xyz;
        vec4 v = viewMatrix * vec4(w, 1.0);
        vFade = exp(v.z * 0.006);
        v.xy += position.xy * 3.4;
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON} varying vec2 vUv; varying float vFade;
      void main() {
        float d = length(vUv) * 2.0;
        float a = exp(-d * 7.0) * 0.9 + smoothstep(0.13, 0.02, d) * 2.2;
        gl_FragColor = vec4(vec3(1.0, 0.72, 0.42) * a * uNight * vFade * smoothstep(1.0, 0.7, d), 1.0);
        ${END}
      }`,
  }), list)
  glow.renderOrder = 5
  group.add(glow)
  return group
}

/* ---------------------------------------------------- hills, sign, downtown */

const ridge = (x: number, k: number) =>
  Math.sin(x * 0.011 + k * 2.1) * 0.5 + Math.sin(x * 0.027 + k * 5.3) * 0.27 + Math.sin(x * 0.071 + k) * 0.1 + Math.sin(x * 0.19 + k * 3) * 0.035

const FRONT = { z: -330, base: 94, amp: 20, k: 0.4 }
/** Hill height: rises to the right of the road, stays low where downtown and the sun are. */
const hillTop = (x: number, l: typeof FRONT) => {
  const rise = 0.26 + 0.74 / (1 + Math.exp(-(x - 62) * 0.04))
  return Math.max(2, (l.base + ridge(x, l.k) * l.amp) * rise)
}

function backdrop() {
  const group = new Group()
  const layers = [{ z: -560, base: 118, amp: 50, k: 3.2 }, { z: -440, base: 92, amp: 44, k: 1.7 }, FRONT]
  layers.forEach((l, layer) => {
    const N = 160, W = 1500, p: number[] = [], idx: number[] = []
    for (let i = 0; i <= N; i++) {
      const x = (i / N - 0.5) * W, h = hillTop(x, l)
      p.push(x, -6, l.z + 40, x, h * 0.55, l.z + 16, x, h, l.z)
      if (i < N) { const a = i * 3; for (const o of [0, 1]) idx.push(a + o, a + 3 + o, a + 1 + o, a + 1 + o, a + 3 + o, a + 4 + o) }
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
    g.setIndex(idx)
    const m = new Mesh(g, new ShaderMaterial({
      uniforms: { ...shared, uLayer: { value: layer } },
      vertexShader: `varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        ${COMMON} uniform float uLayer; varying vec3 vW;
        void main() {
          float far = 1.0 - uLayer / 2.0;
          float scrub = noise(vW.xy * vec2(0.22, 0.34)) * 0.6 + noise(vW.xy * 0.9) * 0.4;
          vec3 near = uAmbient * vec3(0.24, 0.23, 0.26) * (0.6 + 0.8 * scrub) + uSun * uSunPower * max(uSunDir.y, 0.0) * vec3(0.5, 0.42, 0.24) * scrub;
          vec3 c = mix(near, uFog, 0.34 + far * 0.4 - (1.0 - smoothstep(0.0, 26.0, vW.y)) * -0.22);
          // House lights scattered over the slopes
          vec2 cell = floor(vW.xy * vec2(0.3, 0.42)), f = fract(vW.xy * vec2(0.3, 0.42)) - 0.5;
          float house = step(0.88, hash(cell + uLayer * 17.0)) * smoothstep(0.24, 0.05, length(f)) * smoothstep(60.0, 8.0, vW.y);
          c += house * vec3(1.0, 0.68, 0.36) * uNight * (0.9 - far * 0.5);
          gl_FragColor = vec4(c, 1.0);
          ${END}
        }`,
    }))
    m.frustumCulled = false
    group.add(m)
  })

  const signX = 163
  const sign = new Mesh(
    buildSign('LA DRIVING SCHOOL', 14, (x) => hillTop(x + signX, FRONT) * 0.86 - 2).translate(signX, 0, FRONT.z + 7),
    new ShaderMaterial({
      uniforms: shared,
      vertexShader: `varying vec3 vN, vW; void main() { vN = normal; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec3 vN, vW;
        void main() {
          float face = max(vN.z, 0.0);
          // Real floodlights at night, warm bounce from the west at sunset
          vec3 c = uAmbient * (0.5 + 0.5 * face) + uSun * uSunPower * 0.2 * (0.4 + face) + face * vec3(1.0, 0.95, 0.86) * uNight * 0.75;
          gl_FragColor = vec4(mix(c, uFog, 0.12), 1.0);
          ${END}
        }`,
    }),
  )
  sign.frustumCulled = false
  group.add(sign)

  // Downtown: a tight cluster of towers on the left of the road
  const rand = seeded(77)
  const towers: Matrix4[] = []
  for (let i = 0; i < 46; i++) {
    const u = (rand() + rand() + rand()) / 3 - 0.5
    const core = Math.exp(-u * u * 26)
    const w = 9 + rand() * 9
    towers.push(place(-122 + u * 230, -4, -300 - rand() * 70, rand() * 0.5, w, 16 + core * (30 + rand() * 62), w))
  }
  const city = instanced(new BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new ShaderMaterial({
    uniforms: shared,
    vertexShader: /* glsl */ `
      varying vec3 vW, vN, vL; flat varying float vId;
      void main() {
        vL = position * vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vN = mat3(instanceMatrix) * normal; vId = float(gl_InstanceID);
        vW = (instanceMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(vW, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON} varying vec3 vW, vN, vL; flat varying float vId;
      void main() {
        vec3 n = normalize(vN);
        vec3 c = mix(uAmbient * 0.3, uFog, 0.42 + 0.3 * (1.0 - smoothstep(0.0, 40.0, vW.y)));
        c += uSun * uSunPower * 0.12 * max(-n.x * sign(-uSunDir.x), 0.0);
        vec2 g = vec2(abs(n.x) > abs(n.z) ? vL.z : vL.x, vL.y) * vec2(0.62, 0.42);
        vec2 f = fract(g);
        float pane = step(0.25, f.x) * step(0.3, f.y);
        c += pane * step(0.6, hash(floor(g) + vId * 5.1)) * vec3(1.0, 0.78, 0.5) * smoothstep(0.25, 1.0, uNight) * (0.15 + 0.5 * hash(floor(g) * 1.3 + vId));
        gl_FragColor = vec4(c, 1.0);
        ${END}
      }`,
  }), towers)
  group.add(city)

  // Low hills all the way round, for when the car turns back
  const N = 120, p: number[] = [], idx: number[] = []
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2, R = 620, k = i === N ? 0 : i
    const h = 34 + 16 * Math.sin(k * 0.31) * Math.sin(k * 0.13 + 1) + 7 * Math.sin(k * 0.9)
    p.push(Math.sin(a) * R, -8, Math.cos(a) * R, Math.sin(a) * R, h, Math.cos(a) * R)
    if (i < N) { const v = i * 2; idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2) }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  g.setIndex(idx)
  const ring = new Mesh(g, new ShaderMaterial({
    side: DoubleSide, uniforms: shared,
    vertexShader: `varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `${COMMON} varying vec3 vW; void main() { gl_FragColor = vec4(mix(uAmbient * 0.3, uFog, 0.62 + 0.3 * smoothstep(30.0, 0.0, vW.y)), 1.0); ${END} }`,
  }))
  ring.frustumCulled = false
  group.add(ring)
  group.scale.setScalar(4)
  return group
}

/* ---------------------------------------- things with a fixed place by the road */

export function panelMaterial(map: CanvasTexture, glow: number) {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { ...shared, uMap: { value: map }, uLit: { value: glow } },
    vertexShader: `${COMMON} varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: /* glsl */ `
      ${COMMON} uniform sampler2D uMap; uniform float uLit; varying vec2 vUv; varying vec3 vW;
      void main() {
        vec3 t = gl_FrontFacing ? texture2D(uMap, vUv).rgb : vec3(0.05);
        vec3 c = t * (uAmbient * 0.9 + uSun * uSunPower * 0.15 + uLit * uNight);
        gl_FragColor = vec4(haze(c, vW), 1.0);
        ${END}
      }`,
  })
}
export const steel = new ShaderMaterial({
  uniforms: shared,
  vertexShader: `${COMMON} varying vec3 vW, vN; void main() { vN = normal; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
  fragmentShader: `${COMMON} varying vec3 vW, vN; void main() { gl_FragColor = vec4(haze(uAmbient * (0.2 + 0.2 * abs(vN.x)), vW), 1.0); ${END} }`,
})

export function canvas(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  draw(el.getContext('2d')!)
  const t = new CanvasTexture(el)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 8
  return t
}
export const FONT = '"Overpass Variable", Overpass, sans-serif'

export function wrapText(c: CanvasRenderingContext2D, text: string, width: number) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const next = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word
    if (c.measureText(next).width > width && lines[lines.length - 1]) lines.push(word)
    else lines[lines.length - 1] = next
  }
  return lines
}

/** Draws one line of text and makes it smaller until it fits. Nothing painted in the city may run off its sign. */
export function fitText(c: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, size: number, weight = 800) {
  do c.font = `${weight} ${size}px ${FONT}`
  while (c.measureText(text).width > width && (size -= 2) > 10)
  c.fillText(text, x, y)
  return size
}

/** An overhead freeway sign over the northbound lanes. */
function createGantry(title: string, detail: string) {
  const map = canvas(1024, 384, (c) => {
    c.fillStyle = '#006b54'
    c.fillRect(0, 0, 1024, 384)
    c.strokeStyle = '#f4f7f2'
    c.lineWidth = 10
    c.beginPath()
    c.roundRect(16, 16, 992, 352, 34)
    c.stroke()
    c.fillStyle = '#f4f7f2'
    fitText(c, title, 64, 176, 896, 134)
    fitText(c, detail, 64, 300, 896, 80, 650)
  })
  const g = new Group()
  const panel = new Mesh(new PlaneGeometry(8.4, 3.15).translate(4.4, 6.9, 0.25), panelMaterial(map, 0.95))
  const frame = new Mesh(mergeGeometries([
    new BoxGeometry(0.3, 8.2, 0.3).translate(10.2, 4.1, 0),
    new BoxGeometry(0.3, 8.2, 0.3).translate(-10.2, 4.1, 0),
    new BoxGeometry(20.6, 0.18, 0.18).translate(0, 8, 0),
    new BoxGeometry(20.6, 0.18, 0.18).translate(0, 7, 0),
  ]), steel)
  g.add(panel, frame)
  for (const m of g.children) m.frustumCulled = false
  return g
}

const POSTERS = [
  { sky: ['#ffb35c', '#f0697a'], ink: '#2b1038' },
  { sky: ['#f7c948', '#f08a24'], ink: '#231436' },
  { sky: ['#0f8f7c', '#0a4f5e'], ink: '#f3fff9' },
  { sky: ['#f4f1ea', '#f9b8a0'], ink: '#3a1639' },
]

function createBillboard(review: Review, index: number) {
  const [w, h] = [1600, 800]
  const look = POSTERS[index % POSTERS.length]
  const map = canvas(w, h, (c) => {
    const g = c.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, look.sky[0])
    g.addColorStop(1, look.sky[1])
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    // A road running off to one side, so each poster looks painted rather than typed
    c.fillStyle = 'rgba(20,10,40,.16)'
    c.beginPath()
    c.moveTo(w * 0.72, h * 0.62)
    c.lineTo(w * 0.76, h * 0.62)
    c.lineTo(w * 1.25, h)
    c.lineTo(w * 0.5, h)
    c.fill()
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
  const [W, H] = [11, 5.5]
  const g = new Group()
  g.add(
    new Mesh(new PlaneGeometry(W, H).translate(0, 3.2 + H / 2, 0.16), panelMaterial(map, 1.15)),
    new Mesh(mergeGeometries([
      new BoxGeometry(W + 0.3, H + 0.3, 0.24).translate(0, 3.2 + H / 2, 0),
      new BoxGeometry(0.35, 3.2, 0.35).translate(-W / 3.2, 1.6, 0),
      new BoxGeometry(0.35, 3.2, 0.35).translate(W / 3.2, 1.6, 0),
    ]), steel),
  )
  for (const m of g.children) m.frustumCulled = false
  return g
}

/* ------------------------------------------------------- signals and stop signs */

const LAMPS: Record<Lamp, [on: Color, index: number]> = { stop: [new Color('#ff2a1a'), 0], slow: [new Color('#ffb21e'), 1], go: [new Color('#22ffa0'), 2] }

/** Traffic lights along the main avenue. Each arriving street gets a mast on the far side. */
class Signals {
  readonly group = new Group()
  private readonly heads: { row: number; ns: boolean; at: number }[] = []
  private readonly lamps: InstancedMesh
  private readonly shown = new Map<string, Lamp>()
  private readonly off = new Color('#120d0b')

  constructor() {
    const masts: Matrix4[] = [], discs: Matrix4[] = []
    for (const r of ROWS) for (let q = 0; q < 4; q++) {
      // q quarter turns to the left of northbound; no mast where no street arrives
      if ((q === 0 && r === 0) || (q === 2 && r === -3)) continue
      const base = new Matrix4().makeTranslation(0, 0, r * BLOCK_Z).multiply(new Matrix4().makeRotationY((q * Math.PI) / 2))
      masts.push(base.clone())
      this.heads.push({ row: r, ns: q % 2 === 0, at: discs.length })
      for (const x of [3.6, 11.2]) for (let i = 0; i < 3; i++) {
        discs.push(base.clone().multiply(new Matrix4().makeTranslation(x, (x > 5 ? 3.5 : 6.3) - i * 0.4, -11.6 + 0.24)))
      }
    }
    const head = (x: number, y: number) => new BoxGeometry(0.46, 1.36, 0.36).translate(x, y - 0.4, -11.6)
    this.group.add(instanced(mergeGeometries([
      new CylinderGeometry(0.09, 0.13, 6.8, 8).translate(11.6, 3.4, -11.6).toNonIndexed(),
      new CylinderGeometry(0.06, 0.08, 8.3, 6).rotateZ(Math.PI / 2).translate(7.5, 6.6, -11.75).toNonIndexed(),
      head(3.6, 6.3).toNonIndexed(), head(11.2, 3.5).toNonIndexed(),
    ]), instancedSteel, masts))
    this.lamps = instanced(new CircleGeometry(0.15, 18), new ShaderMaterial({
      vertexShader: 'varying vec3 vC; varying vec2 vUv; void main() { vC = instanceColor; vUv = uv - 0.5; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vC; varying vec2 vUv; void main() { gl_FragColor = vec4(vC * (1.7 - length(vUv) * 1.6), 1.0); ${END} }`,
    }), discs)
    discs.forEach((_, i) => this.lamps.setColorAt(i, this.off))
    this.group.add(this.lamps)
  }

  update(time: number) {
    for (const h of this.heads) {
      const now = signal(h.row, h.ns, time), key = `${h.at}`
      if (this.shown.get(key) === now) continue
      this.shown.set(key, now)
      const [color, lit] = LAMPS[now]
      for (let i = 0; i < 6; i++) this.lamps.setColorAt(h.at + i, i % 3 === lit ? color : this.off)
      this.lamps.instanceColor!.needsUpdate = true
    }
  }
}

const instancedSteel = new ShaderMaterial({
  uniforms: shared,
  vertexShader: `${COMMON} varying vec3 vW, vN; void main() { vN = mat3(instanceMatrix) * normal; vW = (instanceMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
  fragmentShader: `${COMMON} varying vec3 vW, vN; void main() { gl_FragColor = vec4(haze(uAmbient * (0.2 + 0.2 * abs(vN.x)), vW), 1.0); ${END} }`,
})

function stopSigns() {
  const map = canvas(256, 256, (c) => {
    const eight = (r: number) => { c.beginPath(); for (let i = 0; i < 8; i++) c.lineTo(128 + r * Math.cos((i + 0.5) * Math.PI / 4), 128 + r * Math.sin((i + 0.5) * Math.PI / 4)); c.closePath(); c.fill() }
    c.fillStyle = '#c1121f'; c.fillRect(0, 0, 256, 256)
    c.fillStyle = '#f7f7f2'; eight(130)
    c.fillStyle = '#c1121f'; eight(119)
    c.fillStyle = '#f7f7f2'; c.textAlign = 'center'
    fitText(c, 'STOP', 128, 158, 176, 90)
  })
  const list: Matrix4[] = []
  for (const col of [-1, 1]) for (const r of ROWS) for (let q = 0; q < 4; q++) {
    if ((q === 0 && r === 0) || (q === 2 && r === -3) || (q === 1 && col === 1) || (q === 3 && col === -1)) continue
    list.push(new Matrix4().makeTranslation(col * BLOCK_X, 0, r * BLOCK_Z).multiply(new Matrix4().makeRotationY((q * Math.PI) / 2)).multiply(new Matrix4().makeTranslation(10.5, 0, 14.6)))
  }
  const face = new ShaderMaterial({
    side: DoubleSide, uniforms: { ...shared, uMap: { value: map } },
    vertexShader: `${COMMON} varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vW = (instanceMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: `${COMMON} uniform sampler2D uMap; varying vec2 vUv; varying vec3 vW; void main() { vec3 t = gl_FrontFacing ? texture2D(uMap, vUv).rgb : vec3(0.12); gl_FragColor = vec4(haze(t * (uAmbient * 0.9 + uSun * uSunPower * 0.15 + 0.55 * uNight), vW), 1.0); ${END} }`,
  })
  const g = new Group()
  g.add(
    instanced(new CircleGeometry(0.52, 8, Math.PI / 8).translate(0, 2.7, 0.05), face, list),
    instanced(new CylinderGeometry(0.04, 0.04, 3, 6).translate(0, 1.5, 0), instancedSteel, list),
  )
  return g
}

/* ---------------------------------------------------------------------- city */

export class City {
  readonly group = new Group()
  /** Everything too solid to walk or look through. */
  readonly solids: Rect[] = []
  /** Hills, sign and skyline. They follow the car most of the way, so they never come close. */
  private readonly backdrop = backdrop()
  private readonly signals = new Signals()
  private readonly palms: InstancedMesh
  private readonly allPalms: number

  constructor(reviews: Review[]) {
    const rand = seeded(20413)
    this.palms = palms(rand)
    this.allPalms = this.palms.count
    this.group.add(this.backdrop, buildings(rand, this.solids), this.palms, lamps(), this.signals.group, stopSigns())
    const stand = (o: Group, x: number, z: number, yaw = 0) => { o.position.set(x, 0, z); o.rotation.y = yaw; this.group.add(o) }
    stand(createGantry('LA Customs', 'Next right, drive in'), 0, -238)
    stand(createGantry('Parking practice', 'Right curb ahead'), 0, -446)
    reviews.slice(0, BOARDS.length).forEach((r, i) => stand(createBillboard(r, i), BOARDS[i].x, BOARDS[i].z, BOARDS[i].yaw))
  }

  thin(share: number) { this.palms.count = Math.round(this.allPalms * share) }

  update(time: number, x: number, z: number) {
    this.backdrop.position.set(x * 0.75, 0, z * 0.75)
    this.signals.update(time)
  }
}
