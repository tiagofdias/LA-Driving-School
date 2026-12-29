import { Mesh, PlaneGeometry, ShaderMaterial, type Object3D } from 'three'
import { DONUT } from './map'
import type { Impact, Pose } from './physics'
import type { Other, Traffic } from './traffic'
import type { Shot } from './quake'

/** Its size as built on the roof, and the same places as in landmarks.ts. */
const OUT = 5.65, HALF = 1.7, HOME = { x: (DONUT.x0 + DONUT.x1) / 2, y: 9.4, z: (DONUT.z0 + DONUT.z1) / 2, yaw: -Math.PI / 5 }
const WOBBLE = 1.3, DROP = 1.1, FILM = 4.1, END = -24
const ease = (k: number) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k) }

/** The doughnut on the roof is only held by four bolts. Whoever drives against the shop finds out. */
export class Donut {
  phase: 'loose' | 'roll' | 'down' | null = null
  /** Cars that are a good deal lower now. */
  readonly flat: Other[] = []
  private t = 0
  private x = 0
  private z = 0
  private v = 0
  private spin = 0
  private readonly from = { x: 0, y: 0 }

  /** The dark place where it touches the street. */
  readonly shade = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying vec2 vUv; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.62 * smoothstep(0.5, 0.05, length(vUv))); }',
  }))

  constructor(private readonly ring: Object3D, private readonly traffic: Traffic) {
    ring.rotation.order = 'YXZ'
    this.shade.visible = false
    this.shade.renderOrder = 1
  }
  private ground() {
    const { shade, ring } = this, lie = this.phase === 'down' ? Math.abs(Math.sin(ring.rotation.x)) : 0, high = Math.max(0, ring.position.y - OUT)
    shade.visible = !!this.phase && Math.abs(ring.position.x) < 12
    shade.position.set(ring.position.x, 0.02, ring.position.z)
    shade.rotation.y = ring.rotation.y
    shade.scale.set(8 + lie * 6 + high, 1, 4.6 + lie * 9 + high)
  }

  /** A car has just hit something. */
  knock(hit: Impact, pose: Pose) {
    if (this.phase || hit.speed < 2.6 || hit.what === 'person' || pose.x < 5 || pose.z < DONUT.z0 - 3 || pose.z > DONUT.z1 + 3) return false
    this.phase = 'loose'
    this.t = this.spin = this.v = 0
    return true
  }
  get holds() { return this.phase === 'loose' && this.t < FILM - 0.4 }

  /** Returns what there is to tell: it has begun, it lies down, or how hard it hit the visitor. */
  update(dt: number, car: Pose) { const news = this.move(dt, car); if (this.phase || this.shade.visible) this.ground(); return news }
  private move(dt: number, car: Pose): 'go' | 'down' | 'squash' | null {
    const { ring } = this
    if (!this.phase) return null
    this.t += dt
    const { t } = this
    if (this.phase === 'loose' && t < WOBBLE + DROP) {
      const k = Math.min(1, t / WOBBLE), f = Math.max(0, (t - WOBBLE) / DROP), y = f ? HOME.y + 1.4 * f - (HOME.y + 1.4 - OUT) * f * f : HOME.y
      this.x = HOME.x * (1 - f)
      this.z = HOME.z + 3 * f
      ring.position.set(this.x, Math.max(OUT, y), this.z)
      ring.rotation.set(Math.sin(t * 13) * 0.13 * k * (1 - f), HOME.yaw + (Math.PI / 2 - HOME.yaw) * ease(f), -f * 1.4)
      this.spin = -f * 1.4
      return null
    }
    if (this.phase !== 'down') {
      // Off it goes, from one row of parked cars to the other
      const go = t - WOBBLE - DROP, hop = go < 1.5 ? Math.abs(Math.sin(go * 4.4)) * 1.5 * (1 - go / 1.5) ** 2 : 0
      this.v = Math.min(16.5, this.v + 4.6 * dt)
      const was = this.x
      this.z += this.v * dt
      this.x = Math.sin((this.z - HOME.z) * 0.034) * 7.6 * ease(go / 2)
      this.spin -= (this.v * dt) / OUT
      const side = (this.x - was) / Math.max(dt, 0.004)
      ring.position.set(this.x, OUT + hop, this.z)
      ring.rotation.set(-side * 0.045, Math.PI / 2 + Math.atan2(side, Math.max(this.v, 3)), this.spin)
      this.press(this.traffic.parked)
      this.press(this.traffic.cars)
      if (this.phase === 'loose' && t > FILM) { this.phase = 'roll'; return 'go' }
      if (this.z > END) { this.phase = 'down'; this.t = 0; this.from.x = ring.rotation.x; this.from.y = ring.rotation.y; return 'down' }
      return this.over(car) ? 'squash' : null
    }
    // Falls over like a coin
    const k = Math.min(1, t / 2.6), lie = ease(k * 1.5), rattle = Math.sin(t * 17) * 0.12 * (1 - k) * lie
    ring.position.y = OUT + (HALF - OUT) * lie + Math.abs(rattle) * 2
    ring.position.z = this.z + this.v * 0.5 * k * (2 - k)
    ring.rotation.set(this.from.x + (Math.PI / 2 - this.from.x) * lie + rattle, this.from.y + k * 0.9, this.spin - k)
    // Somebody puts it back once nobody looks
    if (t > 6 && Math.hypot(car.x - ring.position.x, car.z - ring.position.z) > 130) this.home()
    return null
  }
  private over(p: Pose) { return Math.abs(p.x - this.x) < HALF + 1.1 && Math.abs(p.z - this.z) < 3.4 }
  private press(list: Other[]) {
    for (const c of list) if (!c.flat && this.over(c.pose)) { c.flat = 0.01; c.hold = true; c.v = 0; this.flat.push(c) }
  }
  home() {
    if (!this.phase) return
    this.phase = null
    this.ring.position.set(HOME.x, HOME.y, HOME.z)
    this.ring.rotation.set(0, HOME.yaw, 0)
    for (const c of this.flat.splice(0)) { c.flat = 0; c.hold = false }
  }

  shot(tall: boolean): Shot | null {
    if (this.phase !== 'loose' || this.t > FILM) return null
    const { x, y, z } = this.ring.position, late = ease((this.t - WOBBLE) / 1.6)
    return { eye: [-8.6, 1.5 + late * 0.7, HOME.z + 17 + late * 16], look: [x * 0.8, y * 0.85, z], fov: (tall ? 66 : 46) + late * 8 }
  }
}
