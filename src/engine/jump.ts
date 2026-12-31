import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color, CylinderGeometry, Group, InstancedBufferAttribute, InstancedMesh, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, SRGBColorSpace } from 'three'
import { FONT } from './build'
import type { Pose } from './physics'
import { COMMON, END, shared } from './shared'

const ARCS = 16, STEPS = 12, SPARKS = 260, TRAIL = 70
/** The signs in the tunnel: how many years they count, how far apart they hang, and how fast they come. */
const YEARS = 9, APART = 27, RUSH = 62, EXIT = 170
/** Places on the car that lightning jumps between: right, up, ahead. */
const COILS: [number, number, number][] = [
  [-0.95, 0.35, 2.0], [0.95, 0.35, 2.0], [-0.98, 0.62, 0.9], [0.98, 0.62, 0.9], [-0.62, 1.14, 0.1], [0.62, 1.14, 0.1], [-1.0, 0.7, -0.8], [1.0, 0.7, -0.8], [-0.86, 0.95, -1.7], [0.86, 0.95, -1.7], [-0.5, 1.25, -1.6], [0.5, 1.25, -1.6], [0, 0.6, 2.25], [0, 1.18, -0.3],
]

/** All the light around the time machine, and the tunnel between two times: a freeway whose signs count the years. */
export class JumpFx {
  readonly group = new Group()
  /** Moves with the car. */
  private readonly rig = new Group()
  private readonly u = { uCharge: { value: 0 }, uBow: { value: 0 }, uFlash: { value: 0 }, uTrail: { value: -99 }, uRun: { value: 39 }, uDrift: { value: 1 }, uIn: { value: 0 }, uFrom: { value: new Color() }, uTo: { value: new Color() }, uTurn: { value: 0 } }
  private readonly trail: Mesh
  private readonly glow: Mesh
  private readonly screen: Mesh
  private readonly tunnel = new Group()
  private readonly signs: Mesh[] = []
  private readonly board = document.createElement('canvas')
  private readonly print = new CanvasTexture(this.board)
  /** When the exit came into sight, in seconds since the tunnel began. */
  private exit = -1
  flash = 0

  constructor() {
    const uniforms = { ...shared, ...this.u }
    /* Lightning: ribbons that find a new way 24 times a second */
    const pos: number[] = [], a: number[] = [], b: number[] = [], s: number[] = [], index: number[] = []
    for (let i = 0; i < ARCS; i++) {
      const p = COILS[(i * 5) % COILS.length], q = COILS[(i * 5 + 1 + (i % 4)) % COILS.length], base = pos.length / 3
      for (let k = 0; k <= STEPS; k++) for (const side of [-1, 1]) { pos.push(0, 0, 0); a.push(...p); b.push(...q); s.push(k / STEPS, side, i) }
      for (let k = 0; k < STEPS; k++) { const v = base + k * 2; index.push(v, v + 1, v + 2, v + 1, v + 3, v + 2) }
    }
    const arcs = new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)).setAttribute('aA', new BufferAttribute(new Float32Array(a), 3)).setAttribute('aB', new BufferAttribute(new Float32Array(b), 3)).setAttribute('aS', new BufferAttribute(new Float32Array(s), 3)).setIndex(index)
    const bolt = new Mesh(arcs, new ShaderMaterial({
      transparent: true, depthWrite: false, side: 2, blending: AdditiveBlending, uniforms,
      vertexShader: /* glsl */ `
        ${COMMON} uniform float uCharge; attribute vec3 aA, aB, aS; varying float vSide, vOn;
        vec3 way(float t, float id, float beat) {
          vec3 p = mix(aA, aB, t); float bow = t * (1.0 - t) * 4.0;
          // Bends away from the car, never through it
          vec3 out_ = normalize(vec3(p.x, p.y - 0.4, p.z * 0.45) + 1e-3);
          vec3 j = vec3(hash(vec2(t * 17.0 + id, beat)), hash(vec2(t * 23.0 + id, beat + 3.0)), hash(vec2(t * 29.0 + id, beat + 7.0))) - 0.5;
          return (p + out_ * bow * (0.22 + 0.4 * hash(vec2(id, beat))) + j * bow * 0.42) * vec3(1.0, 1.0, -1.0);
        }
        void main() {
          float beat = floor(uTime * 22.0) + aS.z * 13.0, t = aS.x;
          vOn = step(1.0 - uCharge * 0.85, hash(vec2(aS.z, floor(uTime * 16.0)))) ; vSide = aS.y;
          vec4 p = modelViewMatrix * vec4(way(t, aS.z, beat), 1.0), q = modelViewMatrix * vec4(way(t + 0.04, aS.z, beat), 1.0);
          vec2 d = normalize(q.xy - p.xy + 1e-5);
          p.xy += vec2(-d.y, d.x) * aS.y * (0.012 + 0.002 * -p.z);
          gl_Position = projectionMatrix * p;
        }`,
      fragmentShader: /* glsl */ `
        varying float vSide, vOn;
        void main() { float k = 1.0 - abs(vSide); gl_FragColor = vec4((vec3(0.25, 0.55, 1.0) * pow(k, 1.4) * 1.6 + vec3(1.0) * pow(k, 6.0) * 5.0) * vOn, 1.0); ${END} }`,
    }))
    bolt.frustumCulled = false
    bolt.renderOrder = 11

    /* Sparks that fly off the body and the back wheels */
    const line = new PlaneGeometry(1, 1), seeds = new Float32Array(SPARKS * 4)
    for (let i = 0; i < SPARKS * 4; i++) seeds[i] = Math.random()
    line.setAttribute('aSeed', new InstancedBufferAttribute(seeds, 4))
    const sparks = new InstancedMesh(line, new ShaderMaterial({
      transparent: true, depthWrite: false, side: 2, blending: AdditiveBlending, uniforms,
      vertexShader: /* glsl */ `
        ${COMMON} uniform float uCharge, uDrift; attribute vec4 aSeed; varying vec2 vUv; varying float vAge, vWarm;
        void main() {
          float life = 0.35 + aSeed.x * 0.5, age = fract(uTime / life + aSeed.y), t = age * life;
          vWarm = step(0.55, aSeed.z);
          float side = aSeed.w < 0.5 ? -1.0 : 1.0, spread = fract(aSeed.w * 7.3);
          vec3 from = vWarm > 0.5 ? vec3(side * 0.82, 0.06, 1.45) : vec3(side * (0.7 + 0.3 * spread), 0.35 + 0.8 * fract(aSeed.z * 9.1), mix(-2.1, 1.9, fract(aSeed.x * 5.7)));
          vec3 v = vec3(side * (0.4 + 2.6 * spread), 0.8 + 3.4 * fract(aSeed.y * 3.3), (5.0 + 13.0 * fract(aSeed.x * 11.0)) * uDrift);
          vec3 p = from + v * t + vec3(0.0, -4.9 * t * t, 0.0), q = from + v * (t + 0.022) + vec3(0.0, -4.9 * (t + 0.022) * (t + 0.022), 0.0);
          vec4 a = modelViewMatrix * vec4(p, 1.0), b = modelViewMatrix * vec4(q, 1.0);
          vec2 d = normalize(b.xy - a.xy + 1e-5);
          vec4 at = mix(a, b, position.y + 0.5); at.xy += vec2(-d.y, d.x) * position.x * (0.014 + 0.0016 * -at.z);
          vUv = uv; vAge = age;
          gl_Position = p.y < 0.0 || aSeed.x > uCharge ? vec4(2.0) : projectionMatrix * at;
        }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv; varying float vAge, vWarm;
        void main() { float k = (1.0 - abs(vUv.x - 0.5) * 2.0) * vUv.y; gl_FragColor = vec4(mix(vec3(0.45, 0.72, 1.0), vec3(1.0, 0.55, 0.16), vWarm) * k * (1.0 - vAge) * 7.0, 1.0); ${END} }`,
    }), SPARKS)
    sparks.frustumCulled = false
    sparks.renderOrder = 11

    /* The wall of light in front of the nose */
    const bow = new Mesh(new CylinderGeometry(1.75, 0.35, 1.5, 40, 12, true).rotateX(Math.PI / 2).scale(1, 0.62, 1).translate(0, 0.62, -2.2), new ShaderMaterial({
      transparent: true, depthWrite: false, side: 2, blending: AdditiveBlending, uniforms,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        ${COMMON} uniform float uBow; varying vec2 vUv;
        void main() {
          float n = texture2D(tNoise, vec2(vUv.x * 3.0, vUv.y * 0.35 - uTime * 2.6)).r, k = smoothstep(0.42, 0.72, n) * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.45, vUv.y);
          gl_FragColor = vec4((vec3(0.2, 0.5, 1.0) * k + vec3(0.8, 0.92, 1.0) * pow(k, 3.0)) * uBow * 1.9, 1.0); ${END}
        }`,
    }))
    bow.renderOrder = 10

    /* Light around the car, and the flash itself */
    this.glow = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv - 0.5; vec4 p = modelViewMatrix * vec4(0.0, 0.7, 0.0, 1.0); p.xy += position.xy * vec2(26.0, 15.0); gl_Position = projectionMatrix * p; }',
      fragmentShader: /* glsl */ `
        ${COMMON} uniform float uCharge, uBow, uFlash; varying vec2 vUv;
        void main() {
          float r = length(vUv) * 2.0, a = atan(vUv.y, vUv.x), rays = texture2D(tNoise, vec2(a * 0.6, uTime * 0.6)).r;
          float k = exp(-r * 7.0) * (0.12 * uCharge * uNight + 0.5 * uBow) + (exp(-r * 4.0) * 2.2 + pow(max(0.0, 1.0 - r), 2.0) * smoothstep(0.45, 0.8, rays) + exp(-abs(vUv.y) * 90.0) * max(0.0, 1.0 - r) * 1.5) * uFlash;
          gl_FragColor = vec4(vec3(0.62, 0.82, 1.0) * k * smoothstep(1.0, 0.7, r), 1.0); ${END}
        }`,
    }))
    this.glow.frustumCulled = false
    this.glow.renderOrder = 12
    this.screen = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms,
      vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: 'uniform float uFlash; void main() { gl_FragColor = vec4(vec3(0.86, 0.93, 1.0) * uFlash * uFlash, 1.0); }',
    }))
    this.screen.frustumCulled = false
    this.screen.renderOrder = 20
    this.rig.add(bolt, sparks, bow, this.glow)

    /* Two bands of light that stay on the road behind the car */
    this.trail = new Mesh(new PlaneGeometry(4, TRAIL, 1, 40).rotateX(-Math.PI / 2).translate(0, 0.03, -TRAIL / 2), new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms,
      vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        ${COMMON} uniform float uTrail, uRun; varying vec3 vP;
        void main() {
          float age = uTime - uTrail + vP.z / uRun, x = abs(abs(vP.x) - 0.82), run = 0.6 + 0.8 * texture2D(tNoise, vec2(vP.z * 0.05 + uTime * 1.4, step(0.0, vP.x) * 0.5)).r;
          float k = step(0.0, age) * exp(-age * 0.9) * smoothstep(4.0, 2.5, age) * smoothstep(0.0, 2.0, -vP.z) * smoothstep(2.0, 1.4, abs(vP.x));
          gl_FragColor = vec4((mix(vec3(0.25, 0.75, 1.0), vec3(0.6, 0.25, 1.0), smoothstep(0.0, 1.4, age)) * (exp(-x * 5.0) * 0.8 + exp(-x * 26.0) * 2.4) + vec3(1.2) * exp(-x * 60.0)) * k * run, 1.0); ${END}
        }`,
    }))
    this.trail.frustumCulled = this.trail.visible = false
    this.trail.renderOrder = 6

    /* The tunnel */
    const tube = new Mesh(new CylinderGeometry(7.5, 7.5, 330, 72, 1, true).rotateX(Math.PI / 2).translate(0, 2.2, -130), new ShaderMaterial({
      side: BackSide, depthTest: false, depthWrite: false, uniforms,
      vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        ${COMMON} uniform vec3 uFrom, uTo; uniform float uTurn, uIn; varying vec3 vP;
        float streaks(float a, float z, float many, float speed, float thin) {
          float lane = floor(a * many), across = abs(fract(a * many) - 0.5) * 2.0, r = hash(vec2(lane, many));
          float run = fract((z + uTime * speed * (0.7 + 0.6 * r)) / (60.0 + 70.0 * r) + r * 9.0);
          return smoothstep(1.0, 0.2, across) * smoothstep(1.0 - thin, 1.0, run) * step(0.35, r);
        }
        void main() {
          float a = atan(vP.y - 2.2, vP.x) / 6.28318 + 0.5, far = clamp(-vP.z / 290.0, 0.0, 1.0);
          vec3 tint = mix(uFrom, uTo, smoothstep(0.0, 1.0, uTurn * 1.6 - (1.0 - far) * 0.6));
          float n = texture2D(tNoise, vec2(a * 2.0, -vP.z * 0.004 - uTime * 0.5)).r * texture2D(tNoise, vec2(a * 4.0 + 0.3, -vP.z * 0.011 - uTime * 0.9)).g;
          vec3 c = tint * tint * (0.04 + smoothstep(0.16, 0.5, n) * 0.26);
          c += tint * streaks(a, -vP.z, 64.0, -190.0, 0.4) * 0.8 + vec3(1.0, 0.95, 0.88) * streaks(a, -vP.z, 110.0, -300.0, 0.22) * 0.8;
          // Rings of light, like the lamps of a road tunnel
          c += vec3(1.0, 0.9, 0.75) * smoothstep(0.03, 0.0, abs(fract(-vP.z / 27.0 + uTime * ${(RUSH / 27).toFixed(3)}) - 0.5)) * 0.9 * smoothstep(0.35, 0.3, abs(fract(a * 24.0) - 0.5)) * step(0.25, sin(a * 6.28318 - 3.14159) * 0.5 + 0.5);
          c = mix(c, mix(tint, vec3(1.0), 0.6) * 1.6, pow(far, 2.2));
          gl_FragColor = vec4(c * uIn, 1.0); ${END}
        }`,
    }))
    tube.renderOrder = -20
    tube.frustumCulled = false
    const end = new Mesh(new CircleGeometry(8, 48).translate(0, 2.2, -290), new MeshBasicMaterial({ color: '#fff6ea', depthTest: false, depthWrite: false, fog: false }))
    end.renderOrder = -21
    end.frustumCulled = false
    this.tunnel.add(tube, end)
    this.board.width = 1024
    this.board.height = 2048
    this.print.colorSpace = SRGBColorSpace
    this.print.anisotropy = 8
    const face = new MeshBasicMaterial({ map: this.print, transparent: true, fog: false })
    face.color.setScalar(1.15)
    for (let i = 0; i <= YEARS; i++) {
      const g = new PlaneGeometry(1, 0.75), uv = g.getAttribute('uv'), last = i === YEARS
      for (let k = 0; k < 4; k++) uv.setXY(k, (uv.getX(k) + (i % 2)) / 2, 1 - (Math.floor(i / 2) + 1 - uv.getY(k)) * 0.1875)
      const s = new Mesh(g, face), side = i % 3 === 2 ? 0 : i % 3 ? 1 : -1
      s.position.set(last ? 0 : side * 4.3, last ? 5.6 : side ? 2.6 + (i % 2) * 1.1 : 6.4, 0)
      s.scale.setScalar(last ? 7 : 4)
      s.rotation.y = last ? 0 : -side * 0.22
      s.frustumCulled = false
      this.signs.push(s)
      this.tunnel.add(s)
    }
    this.tunnel.visible = false
    this.rig.add(this.tunnel)
    this.group.add(this.rig, this.trail, this.screen)
  }

  /** Paints the signs for a trip from one year to another. */
  letter(from: number, to: number, name: string, tints: [string, string]) {
    const c = this.board.getContext('2d')!
    c.clearRect(0, 0, 1024, 2048)
    c.textAlign = 'center'
    c.textBaseline = 'alphabetic'
    for (let i = 0; i <= YEARS; i++) {
      const x = (i % 2) * 512, y = Math.floor(i / 2) * 384, last = i === YEARS, year = Math.round(from + (to - from) * ((i + 0.5) / YEARS) ** 1.25), name_ = (y: number) => (y < -99999 ? `${(-y / 1e6).toFixed(y > -1e7 ? 1 : 0)}M BC` : String(y))
      c.fillStyle = '#fff'
      c.beginPath(); c.roundRect(x + 14, y + 14, 484, 356, 34); c.fill()
      c.fillStyle = '#00693c'
      c.beginPath(); c.roundRect(x + 23, y + 23, 466, 338, 27); c.fill()
      c.fillStyle = '#fff'
      c.font = `700 52px ${FONT}`
      c.fillText(last ? name : 'YEAR', x + 256, y + 92, 430)
      c.font = `800 176px ${FONT}`
      c.fillText(name_(last ? to : year), x + 256, y + 246, 440)
      if (last) { c.fillStyle = '#ffd21f'; c.fillRect(x + 32, y + 276, 448, 74); c.fillStyle = '#111' }
      c.font = `800 54px ${FONT}`
      c.fillText(last ? 'EXIT ONLY' : i === YEARS - 1 ? 'NEXT EXIT' : i % 2 ? 'NO U-TURN' : 'KEEP GOING', x + 256, y + 332, 430)
    }
    this.print.needsUpdate = true
    this.u.uFrom.value.set(tints[0])
    this.u.uTo.value.set(tints[1])
  }
  /** Moves the signs. The exit comes as soon as the other time is `ready`. True once the car has passed it. */
  pass(t: number, ready: boolean) {
    this.tunnel.visible = true
    if (ready && this.exit < 0 && t > 1.9) this.exit = t
    const end = this.exit < 0 ? -1e4 : (t - this.exit) * RUSH - EXIT, loop = YEARS * APART
    this.signs.forEach((s, i) => {
      let z = t * RUSH - 45 - i * APART
      if (i === YEARS) z = end
      else if (this.exit < 0) while (z > 14) z -= loop
      s.position.z = z
      s.visible = z < 14 && z > -250 && (i === YEARS || z > end + 12)
    })
    this.u.uIn.value = Math.min(1, t * 4)
    this.u.uTurn.value = this.exit < 0 ? 0 : Math.min(1, (t - this.exit) / 1.8)
    return this.exit >= 0 && end > -4
  }
  /** Out of the tunnel. */
  out() { this.tunnel.visible = false; this.exit = -1 }

  /** `charge` and `bow` run from 0 to 1. `wind` is how fast the air passes, as a share of 88 mph. */
  set(car: Pose, charge: number, bow: number, wind = 1) {
    this.rig.position.set(car.x, 0, car.z)
    this.rig.rotation.y = car.yaw
    this.u.uCharge.value = charge
    this.u.uBow.value = bow
    this.u.uDrift.value = wind
    this.rig.visible = charge > 0.01 || bow > 0.01 || this.flash > 0.003 || this.tunnel.visible
  }
  bang(force = 1) { this.flash = Math.max(this.flash, force) }
  /** Leaves light on the road from here on, as fast as the car goes. */
  streak(from: Pose, time: number, speed: number) {
    this.trail.position.set(from.x, 0, from.z)
    this.trail.rotation.y = from.yaw
    this.u.uTrail.value = time
    this.u.uRun.value = speed
    this.trail.visible = true
  }
  update(dt: number, time: number) {
    this.flash = Math.max(0, this.flash - dt * (0.8 + this.flash * 3.4))
    this.u.uFlash.value = this.flash
    this.screen.visible = this.flash > 0.003
    if (time - this.u.uTrail.value > 7) this.trail.visible = false
  }
  /** Nothing of the old place comes along. */
  clear() { this.trail.visible = false; this.u.uTrail.value = -99 }
}
