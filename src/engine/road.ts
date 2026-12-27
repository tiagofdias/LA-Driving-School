import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DoubleSide, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector4 } from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { CUSTOMS, PARK_Z, SCHOOL, type P2, type Rect } from './map'
import { COMMON, END, shared } from './shared'

const VERTEX = /* glsl */ `
${COMMON}
uniform mat4 textureMatrix;
varying vec4 vMirror; varying vec3 vWorld;
void main() {
  vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  vMirror = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`

const f = (n: number) => n.toFixed(2)
const inRect = (r: Rect) => `area(p, vec4(${f(r.x0)}, ${f(r.x1)}, ${f(r.z0)}, ${f(r.z1)}))`

/** All the ground in the city is this one plane, so every floor can carry a reflection. */
const FRAGMENT = /* glsl */ `
${COMMON}
uniform sampler2D tDiffuse;
uniform float uMirror;
uniform vec4 uParked[2];
uniform vec4 uBay; // centre x, centre z, strength, state (0 open, 1 parked)
uniform vec3 uGuide;
uniform vec2 uCarSize;
varying vec4 vMirror; varying vec3 vWorld;

float stripe(float x, float at, float w) { float aa = fwidth(x) + 0.004; return smoothstep(w + aa, w, abs(x - at)); }
float band(float x, float a, float b) { float aa = fwidth(x) + 0.004; return smoothstep(a - aa, a, x) * smoothstep(b + aa, b, x); }
vec2 toLocal(vec2 p, vec4 car) { p -= car.xy; float c = cos(car.z), s = sin(car.z); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float area(vec2 p, vec4 r) { return step(r.x, p.x) * step(p.x, r.y) * step(r.z, p.y) * step(p.y, r.w); }

// Paint on one street. x runs across it, with the right side of travel positive; g runs along it.
// c is the distance to the nearest crossing in the direction of travel.
vec2 paint(float x, float g, float c, float grain) {
  float open = step(15.9, abs(c));
  float dash = step(fract(g / 12.0), 0.32);
  float white = (stripe(abs(x), 3.62, 0.06) * dash + stripe(abs(x), 7.1, 0.05)) * open;
  white = max(white, stripe(abs(mod(g - ${f(PARK_Z)}, 7.0) - 3.5), 0.0, 0.05) * step(7.1, abs(x)) * step(abs(x), 9.3) * step(24.0, abs(c)));
  // Zebra bars, and a stop line on the side that is arriving
  white = max(white, step(fract(x / 1.2 + 0.25), 0.5) * band(abs(c), 11.0, 13.6) * step(abs(x), 9.1));
  white = max(white, band(abs(c), 14.9, 15.4) * step(0.3, x * -sign(c)) * step(abs(x), 7.1));
  float yellow = stripe(abs(x), 0.14, 0.05) * open;
  return vec2(white, yellow);
}

void main() {
  vec2 p = vWorld.xz;
  float dx = p.x - 160.0 * clamp(floor(p.x / 160.0 + 0.5), -1.0, 1.0);
  float dz = p.y - 200.0 * clamp(floor(p.y / 200.0 + 0.5), -3.0, 0.0);
  float ns = step(abs(dx), 9.7) * step(p.y, 9.7) * step(-609.7, p.y);
  float ew = step(abs(dz), 9.7) * step(abs(p.x), 169.7);
  vec3 view = normalize(cameraPosition - vWorld);
  float dist = length(cameraPosition - vWorld);
  float detail = exp(-dist * 0.035);

  // Rounded kerbs inside each block
  vec2 q0 = abs(vec2(dx, dz)) - 9.7;
  float within = step(abs(p.x), 160.0) * step(p.y, 0.0) * step(-600.0, p.y);
  float fillet = within * step(0.0, q0.x) * step(0.0, q0.y) * step(max(q0.x, q0.y), 5.0) * step(5.0, length(5.0 - q0));
  float street = max(max(ns, ew), fillet);
  float kerb = min(abs(q0.x) + step(q0.y, 0.0) * 9.0, abs(q0.y) + step(q0.x, 0.0) * 9.0);
  kerb = min(kerb, min(q0.x < 0.0 ? 9.0 : q0.x, q0.y < 0.0 ? 9.0 : q0.y));

  float school = ${inRect(SCHOOL.hall)}, workshop = ${inRect(CUSTOMS.hall)};
  float lot = max(${inRect({ ...SCHOOL.lot, x0: 9.7, x1: 46 })}, ${inRect({ ...CUSTOMS.apron, x0: 9.7 })}) * (1.0 - street);

  // Asphalt, paint and pavement
  float grain = noise(p * 9.0) * 0.5 + noise(p * 38.0) * 0.5;
  float patches = noise(p * vec2(0.31, 0.17));
  vec3 asphalt = vec3(0.052, 0.052, 0.06) * (0.8 + 0.35 * patches + (grain - 0.5) * 0.7 * detail);
  vec2 marks = vec2(0.0);
  if (ns > 0.5 && ew < 0.5) marks = paint(dx, p.y, -dz, grain);
  if (ew > 0.5 && ns < 0.5) marks = paint(dz, p.x, dx, grain);
  // Stalls in front of the school, and the way across the pavement
  float stall = stripe(abs(mod(p.y - ${f(SCHOOL.door.z)} + 1.5, 3.2) - 1.6), 0.0, 0.05) * step(34.2, p.x) * step(p.x, 39.8) * step(2.4, abs(p.y - ${f(SCHOOL.door.z)})) * step(abs(p.y - ${f(SCHOOL.door.z)}), 23.0);
  marks.x = max(marks.x, stall * lot);
  marks.x = max(marks.x, step(fract(p.x / 1.1), 0.5) * step(abs(p.y - ${f(SCHOOL.door.z)}), 1.7) * step(34.0, p.x) * lot * step(p.y, -80.0) * step(-140.0, p.y));
  float worn = 0.72 + 0.28 * smoothstep(0.25, 0.6, grain * 0.6 + patches * 0.5);
  vec3 albedo = mix(asphalt, vec3(0.72, 0.72, 0.68), marks.x * worn);
  albedo = mix(albedo, vec3(0.85, 0.5, 0.06), marks.y * worn);

  float walk = (1.0 - street) * (1.0 - lot);
  float seam = max(stripe(abs(mod(p.x, 1.8) - 0.9), 0.0, 0.015), stripe(abs(mod(p.y, 1.8) - 0.9), 0.0, 0.015));
  vec3 slab = vec3(0.2, 0.185, 0.18) * (0.85 + 0.2 * grain) * (1.0 - 0.45 * seam * detail);
  albedo = mix(albedo, slab, walk);
  albedo = mix(albedo, vec3(0.36), walk * smoothstep(0.28, 0.24, kerb));

  // Light: sky, low sun, street lamps, headlights
  vec3 light = uAmbient * 0.85 + uSun * uSunPower * max(uSunDir.y, 0.0) * 1.6;
  vec2 lamp = mod(p + LAMP_GAP * 0.5, LAMP_GAP) - LAMP_GAP * 0.5;
  float pool = exp(-(pow(abs(dx) - 7.2, 2.0) * 0.045 + lamp.y * lamp.y * 0.011)) * step(-615.0, p.y) * step(p.y, 15.0)
    + exp(-(pow(abs(dz) - 7.2, 2.0) * 0.045 + lamp.x * lamp.x * 0.011)) * step(abs(p.x), 175.0);
  light += vec3(1.0, 0.66, 0.36) * min(pool, 1.2) * uNight * 1.5;
  // Light that falls out of the school's windows and the workshop door
  float spill = exp(-max(46.0 - p.x, 0.0) * 0.16) * smoothstep(22.0, 12.0, abs(p.y - ${f(SCHOOL.door.z)})) * step(p.x, 46.0) * step(20.0, p.x);
  light += vec3(1.0, 0.88, 0.7) * spill * (0.25 + 1.1 * uNight);
  spill = exp(-max(30.0 - p.x, 0.0) * 0.2) * smoothstep(7.0, 2.5, abs(p.y - ${f(CUSTOMS.door.z)})) * step(p.x, 30.0) * step(9.0, p.x);
  light += vec3(0.8, 0.92, 1.0) * spill * uDoors.x * 1.6;

  vec2 car = toLocal(p, uCar);
  float ahead = -car.y - 1.9;
  float beam = 0.0;
  for (int i = 0; i < 2; i++) {
    float o = car.x + (i == 0 ? 0.72 : -0.72);
    beam += exp(-pow(o / (0.55 + max(ahead, 0.0) * 0.17), 2.0));
  }
  beam *= smoothstep(0.2, 3.5, ahead) * exp(-max(ahead, 0.0) * 0.05);
  light += vec3(1.0, 0.93, 0.8) * beam * uCar.w * 2.6;
  light += vec3(1.0, 0.05, 0.03) * exp(-length(vec2(car.x * 0.7, car.y - 3.0))) * uCar.w * 0.9;

  // Floors indoors: pale terrazzo in the school, dark resin in the workshop
  float indoor = max(school, workshop);
  if (indoor > 0.5) {
    float chip = noise(p * 26.0) * 0.6 + noise(p * 61.0) * 0.4;
    vec3 terrazzo = mix(vec3(0.5, 0.48, 0.45), vec3(0.28, 0.33, 0.31), smoothstep(0.6, 0.72, chip) * detail);
    float joint = max(stripe(abs(mod(p.x, 2.0) - 1.0), 0.0, 0.008), stripe(abs(mod(p.y, 2.0) - 1.0), 0.0, 0.008));
    terrazzo *= 1.0 - 0.4 * joint * detail;
    vec3 resin = vec3(0.03, 0.033, 0.038) * (0.9 + 0.2 * patches);
    vec2 s = p - vec2(${f(CUSTOMS.spot.x)}, ${f(CUSTOMS.spot.z)});
    float edge = box(s, vec2(3.6, 1.9), 0.3);
    resin = mix(resin, vec3(0.9, 0.6, 0.05), stripe(edge, 0.0, 0.05));
    float hazard = step(fract((p.x + p.y) * 1.4), 0.5) * step(abs(p.x - 30.9), 0.35) * step(abs(p.y - ${f(CUSTOMS.door.z)}), 3.9);
    resin = mix(resin, vec3(0.9, 0.6, 0.05), hazard);
    albedo = school > 0.5 ? terrazzo : resin;
    light = school > 0.5 ? vec3(0.95, 0.92, 0.86) : vec3(0.8, 0.88, 0.95);
  }

  float shade = smoothstep(0.5, -0.45, box(car, uCarSize, min(uCarSize.x, 0.5)));
  for (int i = 0; i < 2; i++) shade = max(shade, smoothstep(0.5, -0.45, box(toLocal(p, uParked[i]), vec2(0.95, 2.2), 0.5)) * uParked[i].w);
  vec3 c = albedo * light * (1.0 - 0.9 * shade);

  // Damp road: a rough mirror that sharpens in the wet patches. Polished floors indoors.
  float wet = mix(0.35, 1.0, smoothstep(0.42, 0.68, noise(p * vec2(0.4, 0.13) + 3.0) * 0.7 + patches * 0.3)) * mix(1.0, 0.25, walk);
  wet = mix(wet * (0.35 + 0.65 * uNight), workshop > 0.5 ? 1.0 : 0.6, indoor);
  float fresnel = 0.05 + 0.95 * pow(1.0 - max(view.y, 0.0), 5.0);
  vec3 mirror = mix(mix(uHorizon, uMid, 0.45), vec3(0.5), indoor);
  if (uMirror > 0.5) {
    vec2 uv = vMirror.xy / vMirror.w;
    float ripple = (noise(p * vec2(14.0, 5.0)) - 0.5) * mix(0.02, 0.001, indoor) * detail;
    float smear = mix(mix(0.02, 0.012, wet * 0.5), 0.0035, indoor);
    mirror = vec3(0.0);
    for (int i = 0; i < 6; i++) {
      float k = float(i) - 2.5 + (hash(gl_FragCoord.xy) - 0.5);
      mirror += min(texture2D(tDiffuse, uv + vec2(ripple, k * smear + ripple)).rgb, vec3(4.0));
    }
    mirror /= 6.0;
  }
  c += mirror * wet * mix(fresnel * 0.9 + 0.04, workshop > 0.5 ? 0.16 + 0.6 * fresnel : 0.05 + 0.5 * fresnel, indoor) * (1.0 - shade * 0.6);

  // Neon under the car
  float under = exp(-max(box(car, uCarSize * vec2(1.0, 0.92), 0.4), 0.0) * 2.3);
  c += uGlow.rgb * uGlow.w * under * (0.35 + 0.65 * smoothstep(-0.5, 0.0, box(car, uCarSize, 0.4))) * (0.35 + albedo * 4.0) * 1.5;

  // The parking bay lights up when it is time to park
  if (uBay.z > 0.001) {
    float d = box(p - uBay.xy, vec2(1.25, 3.3), 0.2), aa2 = fwidth(d) + 0.01;
    float edge = smoothstep(0.04 + aa2, 0.04, abs(d));
    float fill = smoothstep(0.0, -0.1, d) * (0.1 + 0.05 * sin(uTime * 3.0)) + smoothstep(0.0, -0.1, d) * uBay.w * 0.25;
    c += uGuide * (edge * 1.3 + fill) * uBay.z * (1.0 - shade * 0.8);
  }

  gl_FragColor = vec4(haze(c, vWorld), 1.0);
  ${END}
}`

export class Road {
  readonly mesh: Reflector
  readonly uniforms: Record<string, { value: unknown }>
  readonly guide = { value: new Color('#3df5b0') }
  readonly bay = new Vector4(8.4, 0, 0, 0)
  /** Half width and half length of the shadow under the car. */
  readonly size = new Vector2(0.98, 2.3)
  readonly parked = [new Vector4(0, 0, 0, 0), new Vector4(0, 0, 0, 0)]
  private renderMirror: Mesh['onBeforeRender']

  constructor() {
    this.mesh = new Reflector(new PlaneGeometry(1400, 1400), {
      textureWidth: 512, textureHeight: 512, clipBias: 0.001, multisample: 0,
      shader: {
        name: 'Road',
        uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
      },
    })
    this.mesh.rotation.x = -Math.PI / 2
    this.mesh.position.set(0, 0, -300)
    this.mesh.frustumCulled = false
    const material = this.mesh.material as ShaderMaterial
    // Reflector copies its uniforms, so the shared ones are linked afterwards.
    Object.assign(material.uniforms, shared, {
      uMirror: { value: 1 }, uParked: { value: this.parked }, uBay: { value: this.bay }, uGuide: this.guide, uCarSize: { value: this.size },
    })
    this.uniforms = material.uniforms as Record<string, { value: unknown }>
    this.renderMirror = this.mesh.onBeforeRender
  }

  setMirror(on: boolean, width = 512, height = 512) {
    this.uniforms.uMirror.value = on ? 1 : 0
    this.mesh.onBeforeRender = on ? this.renderMirror : () => {}
    if (on) this.mesh.getRenderTarget().setSize(width, height)
  }
}

/** The instructor: a line of light on the road that shows where to go next. */
export class GuideLine {
  static readonly POINTS = 80
  readonly mesh: Mesh
  readonly strength = { value: 0 }
  private readonly position: BufferAttribute

  constructor(color: { value: Color }) {
    const n = GuideLine.POINTS
    const geometry = new BufferGeometry()
    this.position = new BufferAttribute(new Float32Array(n * 6), 3)
    const uv = new Float32Array(n * 4), index: number[] = []
    for (let i = 0; i < n; i++) {
      uv.set([-1, i / (n - 1), 1, i / (n - 1)], i * 4)
      if (i < n - 1) { const a = i * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
    }
    geometry.setAttribute('position', this.position)
    geometry.setAttribute('uv', new BufferAttribute(uv, 2))
    geometry.setAttribute('aRun', new BufferAttribute(new Float32Array(n * 2), 1))
    geometry.setIndex(index)
    this.mesh = new Mesh(geometry, new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: { ...shared, uGuide: color, uStrength: this.strength },
      vertexShader: /* glsl */ `
        attribute float aRun; varying vec2 vUv; varying float vRun;
        void main() { vUv = uv; vRun = aRun; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        ${COMMON} uniform vec3 uGuide; uniform float uStrength; varying vec2 vUv; varying float vRun;
        void main() {
          float e = abs(vUv.x);
          float core = smoothstep(0.42, 0.3, e), halo = pow(1.0 - e, 2.0) * 0.4;
          float chevron = smoothstep(0.32, 0.5, abs(fract((vRun + e * 0.55) / 2.4 - uTime * 0.8) - 0.5) + 0.12);
          float fade = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
          gl_FragColor = vec4(uGuide * (core * mix(0.35, 1.7, chevron) + halo) * fade * uStrength, 1.0);
          ${END}
        }`,
    }))
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 2
  }

  /** Lays the line over part of a path. `from` counts in points and may be fractional. */
  update(path: P2[], from: number, step = 1, half = 0.42) {
    const n = GuideLine.POINTS, p = this.position.array as Float32Array
    const run = this.mesh.geometry.getAttribute('aRun') as BufferAttribute
    const at = (i: number): P2 => {
      const k = Math.min(path.length - 1, Math.max(0, i)), a = Math.floor(k), b = Math.min(path.length - 1, a + 1), t = k - a
      return [path[a][0] + (path[b][0] - path[a][0]) * t, path[a][1] + (path[b][1] - path[a][1]) * t]
    }
    let dx = 0, dz = -1
    for (let i = 0; i < n; i++) {
      const k = from + i * step, [x, z] = at(k), [nx, nz] = at(k + 0.5), l = Math.hypot(nx - x, nz - z)
      if (l > 1e-4) { dx = (nx - x) / l; dz = (nz - z) / l }
      p.set([x + dz * half, 0.025, z - dx * half, x - dz * half, 0.025, z + dx * half], i * 6)
      run.setX(i * 2, k)
      run.setX(i * 2 + 1, k)
    }
    this.position.needsUpdate = true
    run.needsUpdate = true
  }
}
