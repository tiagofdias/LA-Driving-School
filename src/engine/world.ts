import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group,
  InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, PlaneGeometry, Quaternion, ShaderMaterial, Shape, SRGBColorSpace, Vector3,
  type Object3D,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { buildSign } from './letters'
import { COMMON, LAMP_GAP, shared, STREET } from './shared'

/** Small seeded generator, so the city looks the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const END = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`

/** Wraps an instance around the repeating street. All movement happens on the GPU. */
const TREADMILL = /* glsl */ `
vec3 tread(vec4 p, float speed) {
  float g = instanceMatrix[3].z;
  float edge = STREET - uBehind;
  float z = mod(g + uDist + uTime * speed + edge, STREET) - edge;
  p.z += z - g;
  if (speed == 0.0 && abs(instanceMatrix[3].x) < 14.0) {
    for (int i = 0; i < 5; i++) {
      float d = z - uBoards[i].x;
      if (instanceMatrix[3].x * uBoards[i].y > 0.0 && d > -4.0 && d < 24.0) return vec3(0.0, -80.0, 0.0);
    }
  }
  return bend(p.xyz);
}`

function instanced(geometry: BufferGeometry, material: ShaderMaterial, matrices: Matrix4[]) {
  const mesh = new InstancedMesh(geometry, material, matrices.length)
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m))
  mesh.frustumCulled = false
  return mesh
}

const place = (x: number, y: number, z: number, yaw = 0, sx = 1, sy = sx, sz = sx) =>
  new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), yaw), new Vector3(sx, sy, sz))

/* ---------------------------------------------------------------- buildings */

function buildings(rand: () => number) {
  const list: Matrix4[] = [], tint: number[] = []
  const stucco = ['#d98f76', '#e2b08c', '#c9797f', '#8fa7a6', '#e6cfae', '#b9738e', '#7f8fb0'].map((c) => new Color(c))
  for (const side of [-1, 1]) {
    for (let row = 0; row < 2; row++) {
      let z = 0
      while (z < STREET - 8) {
        const w = 9 + rand() * 12
        const h = row ? 6 + rand() * 6 : 4.2 + rand() * 2.8
        const d = 12
        list.push(place(side * ((row ? 36 : 21) + rand() * 1.5), 0, z + w / 2, 0, d, h, w - (rand() < 0.3 ? 3 : 0.3)))
        const c = stucco[Math.floor(rand() * stucco.length)]
        tint.push(c.r, c.g, c.b)
        z += w
      }
    }
  }
  const geometry = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  geometry.setAttribute('aTint', new InstancedBufferAttribute(new Float32Array(tint), 3))
  const material = new ShaderMaterial({
    uniforms: shared,
    vertexShader: /* glsl */ `
      ${COMMON} ${TREADMILL}
      attribute vec3 aTint;
      varying vec3 vTint, vWorld, vNormalW, vLocal; flat varying float vId; varying float vHeight;
      void main() {
        vec3 size = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vLocal = position * size; vHeight = size.y;
        vNormalW = normal; vTint = aTint; vId = float(gl_InstanceID);
        vWorld = tread(instanceMatrix * vec4(position, 1.0), 0.0);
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
  for (const side of [-1, 1]) for (let z = 4; z < STREET; z += 13.33) {
    if (rand() < 0.12) continue
    list.push(place(side * (11.6 + rand() * 0.5), 0, z + rand() * 5, rand() * 6.28, 1, 0.72 + rand() * 0.5, 1))
  }
  const material = new ShaderMaterial({
    side: DoubleSide,
    uniforms: shared,
    vertexShader: /* glsl */ `
      ${COMMON} ${TREADMILL}
      varying vec3 vWorld; varying float vCrown;
      void main() {
        vCrown = smoothstep(11.0, 12.5, position.y);
        vec4 p = instanceMatrix * vec4(position, 1.0);
        float sway = position.y * position.y * 0.0011;
        p.x += sin(uTime * 0.8 + instanceMatrix[3].z) * sway + vCrown * sin(uTime * 2.1 + position.x * 2.0) * 0.05;
        vWorld = tread(p, 0.0);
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
  for (const side of [-1, 1]) for (let z = 0; z < STREET; z += LAMP_GAP) list.push(place(side * 10.4, 0, z, side > 0 ? Math.PI : 0))
  const pole = mergeGeometries([
    new CylinderGeometry(0.06, 0.11, 8, 6).translate(0, 4, 0),
    new CylinderGeometry(0.045, 0.045, 3, 5).rotateZ(Math.PI / 2 - 0.12).translate(1.45, 8.05, 0),
    new BoxGeometry(0.8, 0.1, 0.3).translate(3.1, 8.2, 0),
  ])
  const group = new Group()
  group.add(instanced(pole, new ShaderMaterial({
    uniforms: shared,
    vertexShader: `${COMMON} ${TREADMILL} varying vec3 vWorld; void main() { vWorld = tread(instanceMatrix * vec4(position, 1.0), 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0); }`,
    fragmentShader: `${COMMON} varying vec3 vWorld; void main() { gl_FragColor = vec4(haze(uAmbient * 0.16, vWorld), 1.0); ${END} }`,
  }), list))
  const glow = instanced(new PlaneGeometry(1, 1), new ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      ${COMMON} ${TREADMILL} varying vec2 vUv; varying float vFade;
      void main() {
        vUv = uv - 0.5;
        vec3 w = tread(instanceMatrix * vec4(3.1, 8.1, 0.0, 1.0), 0.0);
        vec4 v = viewMatrix * vec4(w, 1.0);
        vFade = exp(v.z * 0.006) * (1.0 - uStudio);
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

/* ------------------------------------------------------------------ traffic */

function traffic(rand: () => number) {
  const cars: Matrix4[] = []
  for (const x of [-5.4]) for (let z = 0; z < STREET; z += 40) cars.push(place(x, 0, z + rand() * 26))
  // A sedan, cut out from its side profile. It is only ever seen in passing.
  const side = new Shape()
  side.moveTo(-2.2, 0.32)
  for (const [x, y] of [[-2.25, 0.72], [-1.9, 0.95], [-1.15, 1.02], [-0.55, 1.42], [0.75, 1.45], [1.4, 1.02], [2.1, 0.86], [2.28, 0.6], [2.2, 0.3]]) side.lineTo(x, y)
  const shell = new ExtrudeGeometry(side, { depth: 1.5, bevelSize: 0.13, bevelThickness: 0.14, bevelSegments: 2 }).translate(0, 0, -0.75).rotateY(-Math.PI / 2)
  const wheel = (x: number, z: number) => new CylinderGeometry(0.33, 0.33, 0.24, 14).rotateZ(Math.PI / 2).translate(x, 0.33, z).toNonIndexed()
  const body = mergeGeometries([shell, wheel(0.8, 1.4), wheel(-0.8, 1.4), wheel(0.8, -1.4), wheel(-0.8, -1.4)])
  const group = new Group()
  group.add(instanced(body, new ShaderMaterial({
    uniforms: shared,
    vertexShader: `${COMMON} ${TREADMILL} varying vec3 vWorld, vN, vP; void main() { vN = normal; vP = position; vWorld = tread(instanceMatrix * vec4(position, 1.0), 13.0); gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0); }`,
    fragmentShader: /* glsl */ `
      ${COMMON} varying vec3 vWorld, vN, vP;
      void main() {
        vec3 r = reflect(normalize(vWorld - cameraPosition), normalize(vN));
        vec3 c = mix(uHorizon, uMid, clamp(r.y * 3.0, 0.0, 1.0)) * 0.22 + uAmbient * 0.05;
        c *= mix(0.25, 1.0, smoothstep(0.3, 0.6, vP.y));
        float lamp = smoothstep(0.42, 0.5, abs(vP.x)) * step(0.6, vP.y) * step(vP.y, 0.76);
        c += lamp * step(2.12, vP.z) * vec3(1.0, 0.9, 0.75) * 4.0;
        c += lamp * step(vP.z, -2.1) * vec3(1.0, 0.06, 0.05) * 2.0;
        gl_FragColor = vec4(haze(c, vWorld), 1.0);
        ${END}
      }`,
  }), cars))
  const flare = instanced(new PlaneGeometry(1, 1), new ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      ${COMMON} ${TREADMILL} varying vec2 vUv; varying vec3 vC;
      void main() {
        vUv = uv - 0.5;
        vec3 w = tread(instanceMatrix * vec4(0.0, 0.68, 0.0, 1.0), 13.0);
        float front = step(w.z, cameraPosition.z);
        w.z += front > 0.5 ? 2.3 : -2.3;
        vec4 v = viewMatrix * vec4(w, 1.0);
        vC = mix(vec3(0.9, 0.06, 0.05), vec3(1.0, 0.86, 0.68), front) * (0.25 + 0.75 * uNight) * exp(v.z * 0.008) * (1.0 - uStudio);
        v.xy += position.xy * vec2(4.6, 2.4);
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON} varying vec2 vUv; varying vec3 vC;
      void main() {
        vec2 p = vUv * vec2(4.6, 2.4);
        float a = exp(-length(p - vec2(0.7, 0.0)) * 4.5) + exp(-length(p + vec2(0.7, 0.0)) * 4.5);
        gl_FragColor = vec4(vC * a * 1.3 * smoothstep(0.5, 0.3, max(abs(vUv.x), abs(vUv.y))), 1.0);
        ${END}
      }`,
  }), cars)
  flare.renderOrder = 6
  group.add(flare)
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
      vertexShader: `varying vec3 vW; void main() { vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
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
          gl_FragColor = vec4(c * (1.0 - uStudio), 1.0);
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
      vertexShader: `varying vec3 vN, vW; void main() { vN = normal; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec3 vN, vW;
        void main() {
          float face = max(vN.z, 0.0);
          // Real floodlights at night, warm bounce from the west at sunset
          vec3 c = uAmbient * (0.5 + 0.5 * face) + uSun * uSunPower * 0.2 * (0.4 + face) + face * vec3(1.0, 0.95, 0.86) * uNight * 0.75;
          gl_FragColor = vec4(mix(c, uFog, 0.12) * (1.0 - uStudio), 1.0);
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
        vW = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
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
        gl_FragColor = vec4(c * (1.0 - uStudio), 1.0);
        ${END}
      }`,
  }), towers)
  group.add(city)
  return group
}

/* ---------------------------------------- things with a fixed place by the road */

function panelMaterial(map: CanvasTexture, glow: number) {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { ...shared, uMap: { value: map }, uGlow: { value: glow } },
    vertexShader: `${COMMON} varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vW = bend((modelMatrix * vec4(position, 1.0)).xyz); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: /* glsl */ `
      ${COMMON} uniform sampler2D uMap; uniform float uGlow; varying vec2 vUv; varying vec3 vW;
      void main() {
        vec3 t = gl_FrontFacing ? texture2D(uMap, vUv).rgb : vec3(0.05);
        vec3 c = t * (uAmbient * 0.9 + uSun * uSunPower * 0.15 + uGlow * uNight);
        gl_FragColor = vec4(haze(c, vW), 1.0);
        ${END}
      }`,
  })
}
const steel = new ShaderMaterial({
  uniforms: shared,
  vertexShader: `${COMMON} varying vec3 vW, vN; void main() { vN = normal; vW = bend((modelMatrix * vec4(position, 1.0)).xyz); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
  fragmentShader: `${COMMON} varying vec3 vW, vN; void main() { gl_FragColor = vec4(haze(uAmbient * (0.2 + 0.2 * abs(vN.x)), vW), 1.0); ${END} }`,
})

function canvas(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  draw(el.getContext('2d')!)
  const t = new CanvasTexture(el)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 8
  return t
}
const FONT = '"Overpass Variable", Overpass, sans-serif'

export function wrapText(c: CanvasRenderingContext2D, text: string, width: number) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const next = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word
    if (c.measureText(next).width > width && lines[lines.length - 1]) lines.push(word)
    else lines[lines.length - 1] = next
  }
  return lines
}

/** An overhead freeway sign that names the next part of the page. */
export function createGantry(title: string, detail: string) {
  const map = canvas(1024, 384, (c) => {
    c.fillStyle = '#006b54'
    c.fillRect(0, 0, 1024, 384)
    c.strokeStyle = '#f4f7f2'
    c.lineWidth = 10
    c.beginPath()
    c.roundRect(16, 16, 992, 352, 34)
    c.stroke()
    c.fillStyle = '#f4f7f2'
    c.font = `800 134px ${FONT}`
    c.fillText(title, 64, 176)
    c.font = `600 76px ${FONT}`
    c.fillText(detail, 64, 300)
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

export interface Review { quote: string; title: string; author: string }

const POSTERS = [
  { sky: ['#ffb35c', '#f0697a'], ink: '#2b1038' },
  { sky: ['#f7c948', '#f08a24'], ink: '#231436' },
  { sky: ['#0f8f7c', '#0a4f5e'], ink: '#f3fff9' },
  { sky: ['#f4f1ea', '#f9b8a0'], ink: '#3a1639' },
]

export function createBillboard(review: Review, index: number, portrait: boolean) {
  const [w, h] = portrait ? [900, 1100] : [1600, 800]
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
    let size = portrait ? 104 : 118
    let lines: string[]
    do {
      c.font = `800 ${size}px ${FONT}`
      lines = wrapText(c, review.quote, w - 140)
      size -= 4
    } while (lines.length * size * 1.04 > h - 260)
    lines.forEach((l, i) => c.fillText(l, 70, 70 + size + i * size * 1.06))
    c.font = `600 ${portrait ? 52 : 50}px ${FONT}`
    c.fillText(review.author, 70, h - 70)
  })
  const [W, H] = portrait ? [6.4, 7.8] : [11, 5.5]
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

/* --------------------------------------------------------------------- world */

export class World {
  readonly group = new Group()
  /** Hills, sign and skyline. Phones see them lower, clear of the headline. */
  readonly backdrop = backdrop()
  /** Objects at a fixed distance along the drive. */
  private stops: { object: Object3D; at: number }[] = []

  constructor() {
    const rand = seeded(20413)
    this.group.add(this.backdrop, buildings(rand), palms(rand), lamps(), traffic(rand))
  }

  addStop(object: Object3D, at: number) {
    this.stops.push({ object, at })
    this.group.add(object)
  }

  removeStop(object: Object3D) {
    this.stops = this.stops.filter((s) => s.object !== object)
    this.group.remove(object)
  }

  /** Tells the roadside where the billboards are, plus a gap that keeps the hillside sign in view at the start. */
  update(dist: number, studio: number, boards: { object: Object3D; at: number }[]) {
    this.group.visible = studio < 0.97
    boards.forEach((b, i) => shared.uBoards.value[i].set(dist - b.at, Math.sign(b.object.position.x)))
    shared.uBoards.value[4].set(dist - 38, 1)
    for (const s of this.stops) {
      s.object.position.z = dist - s.at
      s.object.visible = s.object.position.z > -230 && s.object.position.z < 24 && studio < 0.98
    }
  }
}
