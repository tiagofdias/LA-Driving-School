import { AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, Group, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, NormalBlending, PlaneGeometry, Points, ShaderMaterial } from 'three'
import { COMMON, END, shared } from './shared'

const GRAIN = 700
/** Drops that fall and bubbles that rise. */
export class Drops {
  readonly points: Points
  private readonly at = new Float32Array(GRAIN * 3)
  /** Size, and how much is left of it. */
  private readonly look = new Float32Array(GRAIN * 2)
  private readonly v = new Float32Array(GRAIN * 3)
  private readonly long = new Float32Array(GRAIN)
  private next = 0
  private busy = 0

  /** `ring` is 1 for bubbles and 0 for spray. */
  constructor(private readonly ring: number) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(this.at, 3))
    g.setAttribute('aLook', new BufferAttribute(this.look, 2))
    this.points = new Points(g, new ShaderMaterial({
      uniforms: { ...shared, uRing: { value: ring } }, transparent: true, depthWrite: false, blending: NormalBlending,
      vertexShader: /* glsl */ `
        attribute vec2 aLook; varying float vLeft, vSeed; varying vec3 vW;
        void main() { vSeed = fract(float(gl_VertexID) * 0.61803); vLeft = aLook.y; vW = position; vec4 v = viewMatrix * vec4(position, 1.0); gl_Position = vLeft <= 0.0 ? vec4(2.0) : projectionMatrix * v; gl_PointSize = min(220.0, aLook.x * 900.0 / max(0.3, -v.z)); }`,
      fragmentShader: /* glsl */ `
        ${COMMON} uniform float uRing; varying float vLeft, vSeed; varying vec3 vW;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q);
          if (r > 1.0) discard;
          vec3 light = uSun * uSunPower * 0.22 + uMid * 0.8 + uHorizon * 0.35 + uNight * vec3(0.05, 0.09, 0.14);
          float shine = smoothstep(0.16, 0.0, length(q - vec2(-0.35, -0.4))), rim = smoothstep(0.35, 0.95, r);
          float torn = smoothstep(0.38, 0.72, texture2D(tNoise, q * vec2(0.16, 0.09) + vSeed * vec2(7.0, 3.0)).r);
          float a = mix((1.0 - r) * (0.08 + 0.42 * torn), 0.12 + 0.5 * rim + shine, uRing) * smoothstep(0.0, 0.25, vLeft);
          gl_FragColor = vec4(haze(light * mix(0.55 + 0.5 * torn, 0.7 + shine * 1.6, uRing), vW), a);
          ${END}
        }`,
    }))
    this.points.frustumCulled = false
    this.points.renderOrder = 14
  }
  add(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, long: number) {
    const i = this.next
    this.next = (i + 1) % GRAIN
    this.at.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.look.set([size, 1], i * 2); this.long[i] = long
    this.busy = Math.max(this.busy, long)
  }
  /** Bubbles pop at the `level`, drops end there. */
  update(dt: number, time: number, level: number) {
    this.points.visible = this.busy > 0
    if (this.busy <= 0) return
    this.busy -= dt
    const { at, v, look, ring } = this
    for (let i = 0; i < GRAIN; i++) {
      if (look[i * 2 + 1] <= 0) continue
      look[i * 2 + 1] -= dt / this.long[i]
      const k = i * 3
      if (ring) {
        const drag = Math.exp(-dt * 2.2)
        v[k] = v[k] * drag + Math.sin(time * 5 + i) * dt * 1.1; v[k + 2] = v[k + 2] * drag + Math.cos(time * 4.3 + i * 1.7) * dt * 1.1
        v[k + 1] += (1.7 + (i % 7) * 0.16 - v[k + 1]) * Math.min(1, dt * 3)
        if (at[k + 1] > level - 0.1) look[i * 2 + 1] = 0
      } else {
        v[k + 1] -= 9.8 * dt
        look[i * 2] += dt * 0.35
        if (at[k + 1] < Math.max(0, level) && v[k + 1] < 0) look[i * 2 + 1] = 0
      }
      for (let n = 0; n < 3; n++) at[k + n] += v[k + n] * dt
    }
    const { position, aLook } = this.points.geometry.attributes
    position.needsUpdate = aLook.needsUpdate = true
  }
  clear() { this.look.fill(0); this.busy = 0; this.points.visible = false; this.points.geometry.attributes.aLook.needsUpdate = true }
}

/** The surface, light that falls through it, and what drifts below it. The water itself is part of `haze` in shared.ts. */
export class Water {
  readonly group = new Group()
  readonly bubbles = new Drops(1)
  readonly spray = new Drops(0)
  private readonly surface: Mesh
  private readonly shafts: Mesh
  private readonly dust: Points
  private readonly swirl: Mesh
  private readonly turn = { value: 0 }

  constructor() {
    this.surface = new Mesh(new PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2), new ShaderMaterial({
      uniforms: shared, transparent: true, depthWrite: false, side: DoubleSide,
      vertexShader: 'varying vec3 vW; void main() { vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec3 vW;
        void main() {
          vec3 v = vW - cameraPosition; float d = length(v); v /= d;
          vec2 p = vW.xz, m = vec2(uTime * 0.35, uTime * 0.21);
          vec2 wave = (texture2D(tNoise, (p + m * 1.7) * 0.018).rg - 0.5) * 0.3 + (texture2D(tNoise, (p.yx - m) * 0.061).gr - 0.5) * 0.45 + (texture2D(tNoise, (p + m.yx * 2.0) * 0.21).rg - 0.5) * 0.6 * exp(-d * 0.02) + (texture2D(tNoise, (p.yx * 1.3 - m * 3.0) * 0.43).gr - 0.5) * 0.4 * exp(-d * 0.06);
          vec3 N = normalize(vec3(wave.x * 0.32, 1.0, wave.y * 0.32)), sky = mix(uHorizon, uZenith, 0.35), c; float a;
          if (cameraPosition.y > uSea.x) {
            float f = 0.03 + 0.97 * pow(1.0 - max(dot(-v, N), 0.0), 5.0); vec3 r = reflect(v, N); r.y = abs(r.y);
            c = mix(uHorizon, mix(uMid, uZenith, smoothstep(0.1, 0.8, r.y)), smoothstep(0.0, 0.25, r.y));
            c += uSun * uSunPower * pow(max(dot(r, uSunDir), 0.0), 260.0) * 5.0;
            vec3 body = abyss(vec3(0.0, 0.3, 0.0), uSea.x);
            float foam = smoothstep(0.62, 0.8, texture2D(tNoise, p * 0.05 + m * 0.02).r + texture2D(tNoise, p * 0.31 - m * 0.05).g * 0.35);
            a = clamp(0.55 + f, 0.0, 1.0);
            c = mix(body * 1.4, c, clamp(f * 0.8 + 0.05, 0.0, 0.8)) + foam * 0.05 * (uMid + uSun * uSunPower * 0.12);
            // It comes in a hurry, brown at the edges
            gl_FragColor = vec4(haze(c, vW + vec3(0.0, 0.01, 0.0)), a);
          } else {
            // From below the whole sky fits into one round window
            float up = v.y + dot(wave, v.xz) * 0.55, window = smoothstep(0.5, 0.78, up);
            float glint = pow(max(0.0, 1.0 - abs(wave.x + wave.y) * 3.2), 4.0);
            c = mix(abyss(vec3(v.x, 0.6, v.z), uSea.x) * (1.0 + 0.9 * glint), (sky * 1.2 + uSun * uSunPower * (0.16 + 0.9 * pow(max(dot(normalize(vec3(v.x, v.y * 1.3, v.z)), uSunDir), 0.0), 14.0))) * (0.75 + 0.5 * glint), window);
            gl_FragColor = vec4(haze(c, vW - vec3(0.0, 0.01, 0.0)), 1.0);
          }
          ${END}
        }`,
    }))
    this.surface.frustumCulled = false
    this.surface.renderOrder = 12

    // Shafts of light stand around the camera, wherever it goes
    const g = new InstancedBufferGeometry(), quad = new PlaneGeometry(1, 1, 1, 6), N = 26
    g.index = quad.index
    g.setAttribute('position', quad.getAttribute('position'))
    g.setAttribute('uv', quad.getAttribute('uv'))
    g.setAttribute('aSeed', new InstancedBufferAttribute(Float32Array.from({ length: N * 3 }, (_, i) => ((i * 0.61803 + (i % 3) * 0.271) * (1 + (i % 3))) % 1), 3))
    g.instanceCount = N
    this.shafts = new Mesh(g, new ShaderMaterial({
      uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: /* glsl */ `
        attribute vec3 aSeed; varying vec2 vUv; varying float vNear, vSeed; uniform vec4 uSea; uniform vec3 uSunDir;
        void main() {
          vUv = uv; vSeed = aSeed.z;
          vec2 at = mod(aSeed.xy * 110.0 - cameraPosition.xz, 110.0) - 55.0 + cameraPosition.xz;
          float h = uSea.x * uv.y; vec2 lean = -uSunDir.xz / max(uSunDir.y, 0.45) * 0.4 * (uSea.x - h);
          vec2 to = normalize(at - cameraPosition.xz + 0.001), side = vec2(-to.y, to.x) * position.x * (2.0 + 5.0 * aSeed.z) * (1.25 - 0.5 * uv.y);
          vNear = length(at - cameraPosition.xz);
          gl_Position = projectionMatrix * viewMatrix * vec4(at.x + lean.x + side.x, h, at.y + lean.y + side.y, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying float vNear, vSeed;
        void main() {
          float x = abs(vUv.x - 0.5) * 2.0, beam = texture2D(tNoise, vec2(vUv.x * 0.35 + vSeed * 7.0, uTime * 0.018 + vSeed)).r;
          float a = smoothstep(1.0, 0.1, x) * smoothstep(0.35, 0.75, beam) * smoothstep(0.0, 0.75, vUv.y) * smoothstep(6.0, 18.0, vNear) * smoothstep(55.0, 34.0, vNear) * step(cameraPosition.y, uSea.x);
          gl_FragColor = vec4(mix(vec3(0.35, 0.85, 0.9), uSun, 0.35) * uSunPower * 0.032 * a, 1.0);
          ${END}
        }`,
    }))
    this.shafts.frustumCulled = false
    this.shafts.renderOrder = 13

    const M = 520, seeds = Float32Array.from({ length: M * 3 }, (_, i) => Math.abs(Math.sin(i * 127.1 + 3.7) * 43758.5453) % 1), dust = new BufferGeometry()
    dust.setAttribute('position', new BufferAttribute(seeds, 3))
    this.dust = new Points(dust, new ShaderMaterial({
      uniforms: shared, transparent: true, depthWrite: false,
      vertexShader: /* glsl */ `
        varying float vA; uniform float uTime; uniform vec4 uSea;
        void main() {
          vec3 p = mod(position * 26.0 + vec3(sin(uTime * 0.2 + position.y * 40.0), -uTime * 0.12, cos(uTime * 0.17 + position.x * 40.0)) - cameraPosition, 26.0) - 13.0 + cameraPosition;
          vec4 v = viewMatrix * vec4(p, 1.0); float d = length(v.xyz);
          vA = smoothstep(13.0, 7.0, d) * smoothstep(0.4, 1.6, d) * step(p.y, uSea.x) * step(cameraPosition.y, uSea.x);
          gl_Position = projectionMatrix * v; gl_PointSize = (10.0 + 22.0 * fract(position.x * 91.7)) / max(0.5, -v.z);
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying float vA;
        void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(abyss(vec3(0.0, 1.0, 0.0), uSea.x) * 1.6 + 0.02, smoothstep(1.0, 0.2, r) * vA * 0.5); ${END} }`,
    }))
    this.dust.frustumCulled = false
    this.dust.renderOrder = 13

    // The whirl over the drain: narrow at the hole, wide at the surface
    const cone = new PlaneGeometry(1, 1, 72, 40), p = cone.getAttribute('position'), uv = cone.getAttribute('uv')
    for (let i = 0; i < p.count; i++) { const a = uv.getX(i) * Math.PI * 2, y = uv.getY(i), r = 0.1 + 0.16 * y + 0.74 * y ** 5; p.setXYZ(i, Math.cos(a) * r, y, Math.sin(a) * r) }
    this.swirl = new Mesh(cone, new ShaderMaterial({
      uniforms: { ...shared, uTurn: this.turn }, transparent: true, depthWrite: false, side: DoubleSide,
      vertexShader: 'varying vec2 vUv; varying vec3 vW; uniform float uTime, uTurn; void main() { vUv = uv; float s = uTurn * 0.05 * sin(uTime * 2.0 + uv.y * 7.0) * uv.y; vW = (modelMatrix * vec4(position + vec3(s, 0.0, s * 0.6), 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying vec3 vW; uniform float uTurn;
        void main() {
          float n = texture2D(tNoise, vec2(vUv.x * 2.0 + vUv.y * 1.6 - uTime * 0.9, vUv.y * 0.6 + uTime * 0.12)).r, m = texture2D(tNoise, vec2(vUv.x * 5.0 + vUv.y * 4.0 - uTime * 1.7, vUv.y * 2.0)).g;
          float foam = smoothstep(0.42, 0.8, n * 0.65 + m * 0.45);
          vec3 light = uMid * 0.7 + uSun * uSunPower * 0.16 + uNight * 0.05;
          gl_FragColor = vec4(haze(mix(light * vec3(0.25, 0.5, 0.55), light * 1.3, foam), vW), uTurn * (0.22 + 0.68 * foam) * smoothstep(1.0, 0.9, vUv.y));
          ${END}
        }`,
    }))
    this.swirl.frustumCulled = false
    this.swirl.renderOrder = 13
    this.group.add(this.surface, this.shafts, this.dust, this.swirl, this.bubbles.points, this.spray.points)
    this.off()
  }

  get level() { return shared.uSea.value.x }
  set level(y: number) { const on = y > -0.5; shared.uSea.value.set(y, on ? 1 : 0, 0, 0); this.surface.position.y = y; this.surface.visible = on; this.shafts.visible = this.dust.visible = y > 6 }
  /** The whirl at a place, 0 to 1. */
  whirl(k: number, x = 0, z = 0) { this.swirl.visible = k > 0; this.turn.value = k; this.swirl.position.set(x, 0, z); this.swirl.scale.set(8, Math.max(0.2, this.level), 8) }
  off() { this.level = -1; this.whirl(0); this.bubbles.clear(); this.spray.clear() }
}
