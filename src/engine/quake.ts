import { BoxGeometry, Group, InstancedBufferAttribute, InstancedMesh, Mesh, MeshStandardMaterial, Object3D, PlaneGeometry, ShaderMaterial, Vector3 } from 'three'
import { seeded } from './build'
import { world } from './materials'
import type { Pose } from './physics'
import { COMMON, END, shared } from './shared'

/** Where on Broadway the ground opens, and where it stops. South is +z, the way out. */
const NORTH_END = -606, SAFE = -78
/** Where the horn has to be heard: at the top of the street, with the sign on the hill straight ahead. */
const HEARD = { z: -530, half: 11 }
/** The car after the film: turned around, in its lane, ready to go. */
const GO: Pose = { x: -5.35, z: -548, yaw: Math.PI }
const FILM = 6.4, FALL = 1.9, AFTER = 3.6
const SLABS = 150, PUFFS = 70
type Phase = 'film' | 'run' | 'caught' | 'won'
export interface Shot { shake?: number; eye: [number, number, number]; look: [number, number, number]; fov: number }
export type Outcome = 'go' | 'lost' | 'saved'

const dummy = new Object3D()
const ease = (k: number) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k) }

/** The Big One. The ground opens behind the car, and there is one way to go. */
export class Quake {
  readonly group = new Group()
  phase: Phase | null = null
  t = 0
  /** How far south the crack has come. */
  private front = NORTH_END
  private readonly uFront = { value: NORTH_END }
  /** Where the car goes down: x, z, and how far the hole has opened under it. */
  private readonly uPit = { value: new Vector3() }
  private readonly slabs: InstancedMesh
  private readonly list: { x: number; z: number; yaw: number; tilt: number; lift: number; size: number; sink: boolean }[]
  private readonly dust: InstancedMesh
  private readonly fade: InstancedBufferAttribute
  private readonly puffs = Array.from({ length: PUFFS }, () => ({ at: new Vector3(), v: new Vector3(), age: 1 }))
  private next = 0
  private due = 0
  private honks: number[] = []
  /** Which way the car tips when it goes down. */
  fall = 0

  constructor() {
    const long = SAFE - NORTH_END + 40
    const crack = new Mesh(new PlaneGeometry(19, long).rotateX(-Math.PI / 2).translate(0, 0.024, NORTH_END + long / 2 - 4), new ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, uniforms: { ...shared, uFront: this.uFront, uPit: this.uPit },
      vertexShader: 'varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec3 vP; uniform float uFront; uniform vec3 uPit;
        float step1(float z, float s, float n) { float i = floor(z / s), k = fract(z / s); return mix(hash(vec2(i, n)), hash(vec2(i + 1.0, n)), k) - 0.5; }
        float jag(float z, float n) { return step1(z, 4.3, n) * 2.4 + step1(z, 1.3, n + 3.0) * 1.1 + step1(z, 0.37, n + 7.0) * 0.34; }
        // The two edges of the gap at a place along the street
        vec2 edges(float z) {
          float open = smoothstep(0.0, 34.0, uFront - z), c = sin(z * 0.045) * 1.7 * open, w = 4.3 * open;
          float rough = smoothstep(0.0, 14.0, uFront - z);
          vec2 e = vec2(c - w, c + w);
          float pit = uPit.z * smoothstep(8.5, 3.0, abs(z - uPit.y));
          e = mix(e, vec2(min(e.x, uPit.x - 2.6), max(e.y, uPit.x + 2.6)), pit);
          return e + vec2(jag(z, 1.0), jag(z, 9.0)) * rough;
        }
        void main() {
          float s = uFront - vP.z;
          if (s < 0.0) discard;
          vec2 e = edges(vP.z);
          vec3 day = (uMid * 0.5 + uHorizon * 0.35) + uSun * uSunPower * 0.16 + vec3(1.0, 0.72, 0.42) * uNight * 0.06;
          if (vP.x > e.x && vP.x < e.y) {
            // Looks down into the gap until it meets one of its walls
            vec3 d = normalize(vP - cameraPosition), q = vP;
            float go = 0.12, hit = 0.0, side = 0.0;
            for (int i = 0; i < 26; i++) {
              q += d * go; go *= 1.17;
              vec2 w = edges(q.z);
              // Ledges: the walls come closer further down
              float in_ = 0.12 * -q.y + 0.35 * step1(q.y, 1.1, floor(q.z * 0.4));
              if (q.x < w.x + in_ || q.x > w.y - in_) { hit = 1.0; side = q.x < w.x + in_ ? 1.0 : -1.0; break; }
            }
            float deep = -q.y;
            vec3 n = texture2D(tNoise, vec2(q.z * 0.13, q.y * 0.31)).rgb, m = texture2D(tNoise, vec2(q.z * 0.6, q.y * 0.9)).rgb;
            float bed = deep + (n.r - 0.5) * 0.7;
            vec3 c = mix(vec3(0.05), vec3(0.42, 0.4, 0.36), smoothstep(0.3, 0.36, bed));
            c = mix(c, vec3(0.3, 0.19, 0.11), smoothstep(0.8, 0.95, bed));
            c = mix(c, vec3(0.2, 0.115, 0.07), smoothstep(0.35, 0.65, fract(bed * 0.43 + n.g * 0.4)) * step(0.95, bed));
            c *= 0.45 + 1.1 * m.r;
            float lit = side * uSunDir.x > 0.0 ? 1.25 : 0.7;
            c *= day * lit * exp(-deep * 0.24);
            // Something glows a long way down
            c += vec3(1.0, 0.28, 0.04) * smoothstep(9.0, 24.0, deep) * (0.35 + 0.9 * n.b) * 0.45;
            if (hit < 0.5) c = vec3(0.8, 0.2, 0.03) * (0.25 + 0.5 * n.g);
            gl_FragColor = vec4(haze(c, vP), 1.0);
          } else {
            float off = vP.x < e.x ? e.x - vP.x : vP.x - e.y;
            // Crumbled edge, then fine cracks that run away from it
            vec2 g = vP.xz;
            float a = abs(textureLod(tNoise, g * 0.031, 3.0).r - 0.5), b = abs(textureLod(tNoise, g * 0.07 + 0.4, 3.0).g - 0.5);
            float near = exp(-off * 0.42) * smoothstep(0.0, 6.0, s);
            float line = max(smoothstep(0.018 * near + 0.002, 0.0, a), smoothstep(0.022 * near, 0.0, b) * near);
            float lip = smoothstep(0.42, 0.05, off + (texture2D(tNoise, g * 0.8).r - 0.5) * 0.5) * smoothstep(0.0, 3.0, s);
            float k = max(line * smoothstep(0.03, 0.3, near), lip);
            if (k < 0.01) discard;
            vec3 c = mix(vec3(0.012), vec3(0.33, 0.29, 0.24) * (0.4 + texture2D(tNoise, g * 1.7).g), lip) * day;
            gl_FragColor = vec4(haze(c, vP), k);
          }
          ${END}
        }`,
    }))
    crack.renderOrder = 1

    // Pieces of the road that stand up along the edge
    const rand = seeded(1994)
    this.list = Array.from({ length: SLABS }, (_, i) => {
      const z = NORTH_END + 6 + ((SAFE - NORTH_END - 24) * (i + rand() * 0.8)) / SLABS, side = rand() < 0.5 ? -1 : 1, sink = rand() < 0.35
      return { x: Math.sin(z * 0.045) * 1.7 + side * (sink ? 2.6 + rand() * 1.4 : 4.6 + rand() * 1.9), z, yaw: rand() * 6.28, tilt: side * (0.25 + rand() * 0.75), lift: rand() * 0.35, size: 0.55 + rand() ** 2 * 1.5, sink }
    })
    const block = new BoxGeometry(1.5, 0.3, 1.2, 3, 1, 3), p = block.getAttribute('position')
    for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], h = Math.sin(x * 91 + z * 57) * 0.13; p.setXYZ(i, x + h, y, z + Math.sin(x * 37 - z * 83) * 0.12) }
    block.computeVertexNormals()
    this.slabs = new InstancedMesh(block, world(new MeshStandardMaterial({ roughness: 0.95 }), 'slab', {
      both: 'varying float vUp;', vertex: 'vUp = position.y;',
      albedo: 'float bit = texture2D(tNoise, vW.xz * 0.7 + vW.y * 0.4).r; diffuseColor.rgb = mix(vec3(0.3, 0.27, 0.22), vec3(0.085), smoothstep(-0.02, 0.03, vUp)) * (0.55 + 0.9 * bit);',
    }), SLABS)
    this.slabs.castShadow = this.slabs.receiveShadow = true
    this.slabs.frustumCulled = false

    const quad = new PlaneGeometry(1, 1)
    this.fade = new InstancedBufferAttribute(new Float32Array(PUFFS * 4).fill(1), 4)
    quad.setAttribute('aPuff', this.fade)
    this.dust = new InstancedMesh(quad, new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: shared,
      vertexShader: /* glsl */ `
        attribute vec4 aPuff; varying vec2 vUv; varying float vAge; varying vec3 vW;
        void main() { vUv = uv - 0.5; vAge = aPuff.w; vW = aPuff.xyz; vec4 v = viewMatrix * vec4(vW, 1.0); v.xy += position.xy * (2.2 + vAge * 8.5); gl_Position = vAge >= 1.0 ? vec4(2.0) : projectionMatrix * v; }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying float vAge; varying vec3 vW;
        void main() {
          float r = length(vUv) * 2.0, n = texture2D(tNoise, vUv * 0.3 + vW.xz * 0.13 + vAge * 0.07).r;
          vec3 c = vec3(0.6, 0.5, 0.38) * ((uMid + uHorizon) * 0.3 + uSun * uSunPower * 0.13 + vec3(1.0, 0.72, 0.42) * uNight * 0.08);
          gl_FragColor = vec4(haze(c, vW), smoothstep(1.0, 0.1, r + n * 0.55) * (1.0 - vAge) * smoothstep(0.0, 0.1, vAge) * 0.6);
          ${END}
        }`,
    }), PUFFS)
    this.dust.frustumCulled = false
    this.dust.renderOrder = 8
    this.group.add(crack, this.slabs, this.dust)
    this.group.visible = false
  }

  /** Counts the horn. Three times within four seconds, in the right place, is enough. */
  honk(time: number, pose: Pose) {
    this.honks = [...this.honks.filter((t) => time - t < 4), time]
    if (this.phase || this.honks.length < 3 || pose.z > HEARD.z || Math.abs(pose.x) > HEARD.half || Math.cos(pose.yaw) < 0.6) return false
    this.honks = []
    this.phase = 'film'
    this.t = 0
    this.fall = 0
    this.uPit.value.set(0, 0, 0)
    this.front = NORTH_END
    for (const q of this.puffs) q.age = 1
    this.group.visible = true
    return true
  }
  /** The city as it was. */
  mend() {
    this.phase = null
    this.fall = 0
    this.group.visible = false
    this.front = this.uFront.value = NORTH_END
    shared.uQuake.value = 0
  }

  /** The visitor has no say for the moment. */
  get holds() { return !!this.phase && this.phase !== 'run' }
  /** Where the car has to stand, during the film. */
  get place(): Pose | null { return this.phase === 'film' ? GO : null }
  /** How hard it shakes, from 0 to 1. */
  get force() {
    if (this.phase === 'film') return ease((this.t - 0.5) / 1.4)
    if (this.phase === 'run') return 0.62 + 0.38 * Math.max(0, Math.sin(this.t * 0.9))
    return this.phase ? Math.max(0, 1 - this.t / 1.8) : 0
  }

  update(dt: number, car: Pose): Outcome | null {
    if (!this.phase) return null
    this.t += dt
    shared.uQuake.value = this.force
    let news: Outcome | null = null
    if (this.phase === 'film') {
      // It opens far away first, then comes closer
      this.front = NORTH_END + ease((this.t - 3.5) / 2.9) * 40
      if (this.t > FILM) { this.phase = 'run'; this.t = 0; news = 'go' }
    } else if (this.phase === 'run') {
      // However fast the car is, the tip of the crack runs next to it. Below 38 mph it gets ahead
      const gap = car.z - this.front, level = car.z - 34 + 36 * ease(this.t / 5) + Math.sin(this.t * 1.3) * 4
      this.front = Math.max(this.front + (8 + 9 * ease(this.t / 9)) * dt, level)
      this.front = Math.min(this.front, SAFE - 8)
      if (gap < -19) { this.phase = 'caught'; this.t = 0 }
      else if (car.z > SAFE) { this.phase = 'won'; this.t = 0 }
    } else if (this.phase === 'caught') {
      this.uPit.value.set(car.x, car.z, ease(this.t / 0.55))
      this.fall = Math.min(1, Math.max(0, this.t - 0.35) / (FALL - 0.35))
      this.front += 7 * dt
      if (this.t > FALL && this.t - dt <= FALL) news = 'lost'
    } else if (this.t > AFTER && this.t - dt <= AFTER) news = 'saved'
    this.uFront.value = this.front
    this.move(dt)
    return news
  }

  private move(dt: number) {
    this.list.forEach((s, i) => {
      const k = Math.min(1, Math.max(0, (this.front - s.z - 5) / 9)), up = k * (2 - k) + Math.sin(k * 9) * 0.12 * (1 - k)
      dummy.position.set(s.x, s.sink ? -0.17 - 5 * k * k : -0.17 + up * (0.2 + s.lift), s.z)
      dummy.rotation.set(0, s.yaw, 0)
      dummy.rotateZ(s.tilt * (s.sink ? k * 2 : up * 0.7))
      dummy.scale.setScalar(k > 0 && !(s.sink && k === 1) ? s.size : 0)
      dummy.updateMatrix()
      this.slabs.setMatrixAt(i, dummy.matrix)
    })
    this.slabs.instanceMatrix.needsUpdate = true
    this.due += dt * (this.phase === 'won' ? 0 : this.front > NORTH_END + 1 ? 17 : 0)
    while (this.due > 1) {
      this.due--
      const pit = this.phase === 'caught', q = this.puffs[this.next++ % PUFFS], z = pit ? this.uPit.value.y + (Math.random() - 0.5) * 9 : this.front - 4 - Math.random() ** 2 * 34
      q.at.set(pit ? this.uPit.value.x + (Math.random() - 0.5) * 7 : (Math.random() - 0.5) * 9, 0.3, z)
      q.v.set((Math.random() - 0.5) * 1.8, 1.4 + Math.random() * 2, 2 + Math.random() * 3)
      q.age = 0
    }
    this.puffs.forEach((q, i) => {
      if (q.age < 1) { q.age = Math.min(1, q.age + dt / 2.6); q.at.addScaledVector(q.v, dt) }
      this.fade.setXYZW(i, q.at.x, q.at.y, q.at.z, q.age)
    })
    this.fade.needsUpdate = true
  }

  /** The camera, while there is a film. */
  shot(car: Pose, tall: boolean): Shot | null {
    const { t } = this
    if (this.phase === 'film') {
      // The sign on the hill, then the towers, then the street in front of the car
      if (t < 1.9) return { eye: [1.5, 2.4, -552], look: [1.5, 2.4 + 62, -952], fov: (tall ? 24 : 15) - t }
      if (t < 3.7) return { eye: [-3, 1.1, -500 + t], look: [7 + t, 16, -540], fov: tall ? 74 : 58 }
      return { eye: [2.6, 1.15 + (t - 3.7) * 0.16, -536 + (t - 3.7) * 1.2], look: [-1.6, 0.9, -562], fov: tall ? 66 : 48 }
    }
    if (this.phase === 'caught') return { eye: [car.x + 7.5, 5.2, car.z + 9.5], look: [car.x, 0.5 - this.fall * 3.2, car.z], fov: tall ? 60 : 44 }
    if (this.phase === 'won') { const k = ease(t / AFTER); const z = Math.min(1, car.z + 9); return { eye: [4.5 - k * 3, 2.4 + k * 3, z + k * 4], look: [-1.5, 0.9, z - 34], fov: tall ? 66 : 50 } }
    return null
  }
}
