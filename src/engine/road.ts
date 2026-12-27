import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DoubleSide, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector4, type Texture } from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { COMMON, shared } from './shared'

const VERTEX = /* glsl */ `
${COMMON}
uniform mat4 textureMatrix;
varying vec4 vMirror; varying vec3 vFlat, vWorld;
void main() {
  vFlat = (modelMatrix * vec4(position, 1.0)).xyz;
  vWorld = bend(vFlat);
  vMirror = textureMatrix * (inverse(modelMatrix) * vec4(vWorld, 1.0));
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`

const FRAGMENT = /* glsl */ `
${COMMON}
uniform sampler2D tDiffuse;
uniform float uMirror;
uniform vec4 uParked[2];
uniform vec4 uBay; // centre x, centre z, strength, state (0 open, 1 parked)
uniform vec3 uGuide;
uniform vec2 uCarSize;
varying vec4 vMirror; varying vec3 vFlat, vWorld;

float stripe(float x, float at, float w) { float aa = fwidth(x) + 0.004; return smoothstep(w + aa, w, abs(x - at)); }
vec2 toLocal(vec2 p, vec4 car) { p -= car.xy; float c = cos(car.z), s = sin(car.z); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }

void main() {
  float x = vFlat.x, g = vFlat.z - uDist;
  vec3 view = normalize(cameraPosition - vWorld);
  float dist = length(cameraPosition - vWorld);
  float detail = exp(-dist * 0.035);

  // Asphalt, paint and pavement
  float grain = noise(vec2(x, g) * 9.0) * 0.5 + noise(vec2(x, g) * 38.0) * 0.5;
  float patches = noise(vec2(x * 0.35, g * 0.12));
  vec3 albedo = vec3(0.052, 0.052, 0.06) * (0.8 + 0.35 * patches + (grain - 0.5) * 0.7 * detail);
  float street = step(abs(x), 9.7);
  float dash = step(fract(g / 12.0), 0.32);
  float white = (stripe(abs(x), 3.62, 0.06) * dash + stripe(abs(x), 7.1, 0.05)) * street;
  float inBay = step(7.1, abs(x)) * street;
  white = max(white, stripe(abs(mod(vFlat.z - uBay.y, 7.0) - 3.5), 0.0, 0.05) * inBay * step(abs(x), 9.3));
  float yellow = stripe(abs(x), 0.14, 0.05);
  float worn = 0.72 + 0.28 * smoothstep(0.25, 0.6, grain * 0.6 + patches * 0.5);
  albedo = mix(albedo, vec3(0.72, 0.72, 0.68), white * worn);
  albedo = mix(albedo, vec3(0.85, 0.5, 0.06), yellow * worn);
  float walk = 1.0 - street;
  float seam = max(stripe(abs(mod(g, 1.8) - 0.9), 0.0, 0.015), stripe(abs(x), 10.05, 0.02));
  albedo = mix(albedo, vec3(0.2, 0.185, 0.18) * (0.85 + 0.2 * grain) * (1.0 - 0.45 * seam * detail), walk);
  albedo = mix(albedo, vec3(0.34), step(9.7, abs(x)) * step(abs(x), 9.95));

  // Light: sky, low sun, street lamps, headlights
  vec3 light = uAmbient * 0.85 + uSun * uSunPower * max(uSunDir.y, 0.0) * 1.6;
  float lz = mod(g + LAMP_GAP * 0.5, LAMP_GAP) - LAMP_GAP * 0.5;
  float pool = exp(-(pow(abs(x) - 6.6, 2.0) * 0.045 + lz * lz * 0.011));
  light += vec3(1.0, 0.66, 0.36) * pool * uNight * 1.5;

  vec2 car = toLocal(vFlat.xz, uCar);
  float ahead = -car.y - 1.9;
  float beam = 0.0;
  for (int i = 0; i < 2; i++) {
    float o = car.x + (i == 0 ? 0.72 : -0.72);
    beam += exp(-pow(o / (0.55 + max(ahead, 0.0) * 0.17), 2.0));
  }
  beam *= smoothstep(0.2, 3.5, ahead) * exp(-max(ahead, 0.0) * 0.065);
  light += vec3(1.0, 0.93, 0.8) * beam * uCar.w * 2.4;
  light += vec3(1.0, 0.05, 0.03) * exp(-length(vec2(car.x * 0.7, car.y - 3.0))) * uCar.w * 0.9;

  float shade = smoothstep(0.5, -0.45, box(car, uCarSize, min(uCarSize.x, 0.5)));
  for (int i = 0; i < 2; i++) shade = max(shade, smoothstep(0.5, -0.45, box(toLocal(vFlat.xz, uParked[i]), vec2(0.95, 2.2), 0.5)) * uParked[i].w);
  vec3 c = albedo * light * (1.0 - 0.9 * shade);

  // Damp road: a rough mirror that sharpens in the wet patches
  float wet = mix(0.35, 1.0, smoothstep(0.42, 0.68, noise(vec2(x * 0.5 + 3.0, g * 0.09)) * 0.7 + patches * 0.3)) * mix(1.0, 0.25, walk);
  wet = mix(wet * (0.35 + 0.65 * uNight), 0.95, uStudio);
  float fresnel = 0.05 + 0.95 * pow(1.0 - max(view.y, 0.0), 5.0);
  vec3 mirror = mix(uHorizon, uMid, 0.45) * (1.0 - uStudio);
  if (uMirror > 0.5) {
    vec2 uv = vMirror.xy / vMirror.w;
    float ripple = (noise(vec2(x * 14.0, g * 5.0)) - 0.5) * mix(0.02, 0.0015, uStudio) * detail;
    float smear = mix(0.02, 0.004, max(uStudio, wet * 0.4));
    mirror = vec3(0.0);
    for (int i = 0; i < 6; i++) {
      float k = float(i) - 2.5 + (hash(gl_FragCoord.xy) - 0.5) * (1.0 - uStudio * 0.6);
      mirror += min(texture2D(tDiffuse, uv + vec2(ripple, k * smear + ripple)).rgb, vec3(4.0));
    }
    mirror /= 6.0;
  }
  c += mirror * wet * mix(fresnel * 0.9 + 0.04, 0.2 + 0.5 * fresnel, uStudio) * (1.0 - shade * 0.6);

  // Garage floor: the car stands in the middle of a dial, like the needle of a speedometer
  if (uStudio > 0.001) {
    vec2 p = vFlat.xz - uCar.xy;
    float r = length(p), a = atan(p.x, -p.y);
    float aa = fwidth(r) + 0.006;
    float ring = smoothstep(0.012 + aa, 0.012, abs(r - 3.55)) * 0.8;
    float tickId = floor(a / 6.28318 * 72.0 + 0.5);
    float major = step(abs(mod(tickId, 6.0)), 0.5);
    float tick = smoothstep(0.02 + aa, 0.02, abs(a - tickId * 6.28318 / 72.0) * r) * step(3.75, r) * step(r, mix(3.95, 4.3, major));
    float sweep = exp(-mod(a - uTime * 0.5, 6.28318) * 1.4);
    vec3 dial = uGuide * (ring + tick * (0.35 + 0.65 * major)) * (0.3 + 1.4 * sweep);
    vec3 floorC = vec3(0.006, 0.016, 0.018) + vec3(0.03, 0.09, 0.085) * exp(-r * 0.32);
    c = mix(c, floorC * (1.0 - 0.85 * shade) + mirror * (0.16 + 0.5 * fresnel) + dial, uStudio);
  }

  // The parking bay lights up when it is time to park
  if (uBay.z > 0.001) {
    vec2 q = vec2(x, vFlat.z) - uBay.xy;
    float d = box(q, vec2(1.25, 3.3), 0.2), aa2 = fwidth(d) + 0.01;
    float edge = smoothstep(0.04 + aa2, 0.04, abs(d));
    float fill = smoothstep(0.0, -0.1, d) * (0.1 + 0.05 * sin(uTime * 3.0)) + smoothstep(0.0, -0.1, d) * uBay.w * 0.25;
    c += uGuide * (edge * 1.3 + fill) * uBay.z * (1.0 - shade * 0.8);
  }

  gl_FragColor = vec4(uStudio > 0.0 ? mix(haze(c, vWorld), c * exp(-dist * 0.03), uStudio) : haze(c, vWorld), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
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
    const geometry = new PlaneGeometry(130, 330, 1, 60)
    this.mesh = new Reflector(geometry, {
      textureWidth: 512, textureHeight: 512, clipBias: 0.001, multisample: 0,
      shader: {
        name: 'Road',
        uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
      },
    })
    this.mesh.rotation.x = -Math.PI / 2
    this.mesh.position.z = -135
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

  get mirrorTexture(): Texture { return this.mesh.getRenderTarget().texture }
}

/** The instructor: a line of light on the road that shows where to go next. */
export class GuideLine {
  static readonly POINTS = 72
  readonly mesh: Mesh
  readonly strength = { value: 1 }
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
        ${COMMON} attribute float aRun; varying vec2 vUv; varying float vRun; varying vec3 vW;
        void main() { vUv = uv; vRun = aRun; vW = bend(position); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
      fragmentShader: /* glsl */ `
        ${COMMON} uniform vec3 uGuide; uniform float uStrength; varying vec2 vUv; varying float vRun; varying vec3 vW;
        void main() {
          float e = abs(vUv.x);
          float core = smoothstep(0.42, 0.3, e), halo = pow(1.0 - e, 2.0) * 0.4;
          float chevron = smoothstep(0.32, 0.5, abs(fract((vRun + uDist + e * 0.55) / 2.4 - uTime * 0.8) - 0.5) * 1.0 + 0.12);
          float fade = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
          gl_FragColor = vec4(uGuide * (core * mix(0.35, 1.7, chevron) + halo) * fade * uStrength * (1.0 - uStudio), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }))
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 2
  }

  /** `at` returns the ground position of point i, as [x, z]. */
  update(at: (i: number) => [number, number], half = 0.42) {
    const n = GuideLine.POINTS, p = this.position.array as Float32Array
    const run = this.mesh.geometry.getAttribute('aRun') as BufferAttribute
    let total = 0, [px, pz] = at(0)
    let dx = 0, dz = -1
    for (let i = 0; i < n; i++) {
      const [x, z] = i ? at(i) : [px, pz]
      const [nx, nz] = at(Math.min(i + 1, n - 1))
      const l = Math.hypot(nx - x, nz - z)
      if (l > 1e-4) { dx = (nx - x) / l; dz = (nz - z) / l }
      total += Math.hypot(x - px, z - pz)
      px = x; pz = z
      p.set([x + dz * half, 0.025, z - dx * half, x - dz * half, 0.025, z + dx * half], i * 6)
      run.setX(i * 2, total)
      run.setX(i * 2 + 1, total)
    }
    this.position.needsUpdate = true
    run.needsUpdate = true
  }
}
