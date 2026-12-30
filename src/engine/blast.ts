import { InstancedBufferAttribute, InstancedMesh, Matrix4, Object3D, PlaneGeometry, ShaderMaterial, Vector3, type BufferGeometry, type Material } from 'three'
import { corners, type Pose } from './physics'
import { COMMON, END, FOLD_ALONE, shared } from './shared'

interface Puff { at: Vector3; v: Vector3; age: number; life: number; size: number; hot: number }
/** Balls of fire that turn into smoke. */
export class Blast {
  readonly mesh: InstancedMesh
  private readonly list: Puff[]
  private readonly place: InstancedBufferAttribute
  private readonly look: InstancedBufferAttribute
  private next = 0

  constructor(private readonly room = 140) {
    this.list = Array.from({ length: room }, () => ({ at: new Vector3(), v: new Vector3(), age: 1, life: 1, size: 1, hot: 1 }))
    const quad = new PlaneGeometry(1, 1)
    this.place = new InstancedBufferAttribute(new Float32Array(room * 4).fill(1), 4)
    this.look = new InstancedBufferAttribute(new Float32Array(room * 2), 2)
    quad.setAttribute('aPuff', this.place)
    quad.setAttribute('aLook', this.look)
    this.mesh = new InstancedMesh(quad, new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: shared,
      vertexShader: /* glsl */ `
        ${FOLD_ALONE} attribute vec4 aPuff; attribute vec2 aLook; varying vec2 vUv; varying float vAge, vHot, vId; varying vec3 vW;
        void main() {
          vId = fract(float(gl_InstanceID) * 0.618); vUv = uv - 0.5; vAge = aPuff.w; vHot = aLook.y; vW = aPuff.xyz;
          vec4 v = seen(vW); float a = aLook.x * 9.0 + vAge * 0.8, c = cos(a), s = sin(a);
          v.xy += mat2(c, s, -s, c) * position.xy * aLook.x * (0.45 + 1.25 * sqrt(vAge));
          gl_Position = vAge >= 1.0 ? vec4(2.0) : projectionMatrix * v;
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying float vAge, vHot, vId; varying vec3 vW;
        void main() {
          float r = length(vUv) * 2.0, n = texture2D(tNoise, vUv * 0.13 + vId * 0.37 + vAge * 0.03, 3.6).r, m = texture2D(tNoise, vUv * 0.21 + vId * 0.71 - vAge * 0.05, 3.6).r;
          float body = smoothstep(1.0, 0.25, r + (n - 0.5) * 1.9), heat = vHot * clamp(1.3 - vAge * 3.0 + (m - 0.5) * 3.2 - r * 0.45, 0.0, 1.0);
          vec3 day = (uMid + uHorizon) * 0.4 + uSun * uSunPower * 0.14; day = mix(day, (dot(day, vec3(0.33)) + 0.05) * vec3(1.0, 0.86, 0.72), uNight * 0.85);
          vec3 smoke = mix(vec3(0.05), vec3(0.42, 0.4, 0.38), 1.0 - vHot * 0.75) * (0.35 + 1.3 * m) * day;
          vec3 fire = mix(vec3(1.0, 0.16, 0.01), vec3(1.0, 0.8, 0.32), heat * heat) * heat * 5.5;
          gl_FragColor = vec4(mix(haze(smoke, vW), fire, smoothstep(0.02, 0.4, heat)), body * (1.0 - vAge * vAge) * smoothstep(0.0, 0.03, vAge) * mix(0.7, 0.96, heat));
          ${END}
        }`,
    }), room)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 8
  }
  puff(x: number, y: number, z: number, v: [number, number, number], size: number, life: number, hot = 1) {
    const p = this.list[this.next++ % this.room]
    p.at.set(x, y, z); p.v.set(...v)
    Object.assign(p, { age: 0, life, size: size * (0.75 + Math.random() * 0.5), hot })
  }
  /** One explosion, about `size` metres high. */
  boom(x: number, z: number, size: number, y = 0) {
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2, k = Math.random()
      this.puff(x + Math.cos(a) * k * size * 0.2, y + size * (0.12 + 0.3 * Math.random()), z + Math.sin(a) * k * size * 0.2, [Math.cos(a) * size * 0.5 * k, size * (0.35 + Math.random() * 0.75), Math.sin(a) * size * 0.5 * k], size * 0.75, 1.1 + Math.random() * 1.5)
    }
  }
  update(dt: number) {
    let any = false
    this.list.forEach((p, i) => {
      if (p.age < 1) { p.age = Math.min(1, p.age + dt / p.life); p.at.addScaledVector(p.v, dt); p.v.multiplyScalar(Math.exp(-dt * 1.7)); p.v.y += dt * 0.9; any = true }
      this.place.setXYZW(i, p.at.x, p.at.y, p.at.z, p.age)
      this.look.setXY(i, p.size, p.hot)
    })
    this.mesh.visible = any
    this.place.needsUpdate = this.look.needsUpdate = true
  }
  clear() { for (const p of this.list) p.age = 1; this.mesh.visible = false }
}

interface Bit { home: Pose & { y: number }; at: Vector3; v: Vector3; turn: Vector3; spin: Vector3; free: boolean }
const dummy = new Object3D(), far = new Matrix4().makeTranslation(0, -99, 0)
/** Light things that a car can plough through: cartons, planks. */
export class Clutter {
  readonly mesh: InstancedMesh
  private readonly list: Bit[]
  constructor(geometry: BufferGeometry, material: Material, places: (Pose & { y: number })[], private readonly half: number) {
    this.mesh = new InstancedMesh(geometry, material, places.length)
    this.mesh.castShadow = this.mesh.receiveShadow = true
    this.mesh.frustumCulled = false
    this.list = places.map((home) => ({ home, at: new Vector3(), v: new Vector3(), turn: new Vector3(), spin: new Vector3(), free: false }))
    this.reset()
  }
  get loose() { return this.list.some((b) => b.free) }
  reset() {
    for (const b of this.list) { b.at.set(b.home.x, b.home.y, b.home.z); b.turn.set(0, b.home.yaw, 0); b.free = false }
    this.draw()
  }
  /** Returns how many things the car has just hit. */
  update(dt: number, car: Pose, speed: number, y = 0): number {
    let hits = 0
    const c = Math.cos(car.yaw), s = Math.sin(car.yaw), box = corners(car), x0 = Math.min(...box.map((p) => p[0])) - this.half, x1 = Math.max(...box.map((p) => p[0])) + this.half, z0 = Math.min(...box.map((p) => p[1])) - this.half, z1 = Math.max(...box.map((p) => p[1])) + this.half
    const fx = -Math.sin(car.yaw), fz = -Math.cos(car.yaw), bump = Math.abs(speed) > 1.5
    for (const b of this.list) {
      const dx = b.at.x - car.x, dz = b.at.z - car.z
      if (bump && b.at.x > x0 && b.at.x < x1 && b.at.z > z0 && b.at.z < z1 && b.at.y < y + 1.9 && b.at.y > y - 0.6) {
        const right = dx * c - dz * s, r = () => Math.random() - 0.5
        if (!b.free) hits++
        b.free = true
        b.v.set(fx * speed * (0.75 + Math.random() * 0.4) + c * right * 3 + r() * 3, 2.4 + Math.random() * 0.24 * Math.abs(speed), fz * speed * (0.75 + Math.random() * 0.4) - s * right * 3 + r() * 3)
        b.spin.set(r() * 13, r() * 9, r() * 13)
      }
      if (!b.free) continue
      b.v.y -= 9.8 * dt
      b.at.addScaledVector(b.v, dt)
      b.turn.addScaledVector(b.spin, dt)
      if (b.at.y < this.half) {
        b.at.y = this.half
        b.v.set(b.v.x * 0.72, Math.max(0, -b.v.y * 0.32 - 0.5), b.v.z * 0.72)
        b.spin.multiplyScalar(0.55)
      }
    }
    // Once one is gone, those above it fall
    if (hits) for (const b of this.list) if (!b.free && b.at.y > this.half * 2) { b.free = true; b.v.set((Math.random() - 0.5) * 2, 0, (Math.random() - 0.5) * 2) }
    this.draw()
    return hits
  }
  private draw() {
    this.list.forEach((b, i) => {
      if (b.at.y < -50) { this.mesh.setMatrixAt(i, far); return }
      dummy.position.copy(b.at)
      dummy.rotation.set(b.turn.x, b.turn.y, b.turn.z)
      dummy.updateMatrix()
      this.mesh.setMatrixAt(i, dummy.matrix)
    })
    this.mesh.instanceMatrix.needsUpdate = true
  }
}
