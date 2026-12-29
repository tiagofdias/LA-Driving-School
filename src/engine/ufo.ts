import { AdditiveBlending, ConeGeometry, CylinderGeometry, DoubleSide, Group, LatheGeometry, Mesh, ShaderMaterial, SphereGeometry, TorusGeometry, Vector2 } from 'three'
import { Adventure, ease, type Host, type Now } from './adventure'
import { Builder } from './build'
import { offset, onRoad } from './map'
import { corners, placeFrom, separate, type Drive, type Pose } from './physics'
import type { Shot } from './quake'
import { COMMON, END, shared } from './shared'

/** How high the examination takes place, and the space, seen from where the car was picked up. */
const SKY = 120, BAY = { x: 7, z: -5, half: 1.75, long: 3.7 }, ROOM = 24
const WAIT = 3.5, DOWN = 3.4, LIFT = 6.8, TIME = 80
const CHROME = { rough: 0.16, metal: 1 }

/** A visitor from far away. They like hubcaps. */
function saucer() {
  const g = new Group(), b = new Builder()
  const turned = (points: [number, number][]) => new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), 72)
  b.add(turned([[0, -0.9], [2.6, -0.95], [2.9, -0.4], [6.8, -0.75], [7.2, -0.35], [8.7, -0.3], [9, 0], [8.7, 0.3], [7.2, 0.45], [5.4, 0.9], [3.2, 1.5], [0, 1.6]]), '#c9ced6', CHROME)
  // Whitewall, spokes, and a badge in the middle, like the wheel of an old convertible
  b.add(new TorusGeometry(7.9, 0.34, 8, 72).rotateX(Math.PI / 2).translate(0, -0.14, 0), '#f1efe6', { rough: 0.5, glow: 0.35 })
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a)
    b.beam([c * 2.7, -0.75, s * 2.7], [c * 6.7, -0.95, s * 6.7], 0.2, '#dfe3e8', CHROME, 8)
    b.add(new SphereGeometry(0.2, 10, 8).translate(Math.cos(a + 0.26) * 8.8, 0, Math.sin(a + 0.26) * 8.8), i % 3 ? '#ffcf5a' : '#ff5a3c', 4)
  }
  b.add(new CylinderGeometry(1.7, 1.9, 0.3, 40).translate(0, -1.05, 0), '#b9ffe2', 5)
  b.add(new SphereGeometry(3, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.8, 1).translate(0, 1.4, 0), '#3b6a74', { rough: 0.05, metal: 0.6, glow: 0.25 })
  g.add(b.mesh())
  return g
}
/** The examiner: one eye, a tie, and a clipboard that floats. */
function visitor() {
  const g = new Group(), b = new Builder(), skin = '#8a5fd0', soft = { rough: 0.45 }
  b.add(new SphereGeometry(0.42, 20, 14).scale(1, 0.62, 0.9).translate(0, 0.35, 0), '#2a2d3a', { rough: 0.3, metal: 0.5 })
  b.add(new TorusGeometry(0.46, 0.05, 8, 32).rotateX(Math.PI / 2).translate(0, 0.18, 0), '#7dffd0', 3)
  b.add(new CylinderGeometry(0.14, 0.27, 0.6, 14).translate(0, 0.82, 0), '#f0efe8', soft)
  b.box(-0.045, 0.045, 0.66, 1.08, -0.245, -0.2, '#d2303a', soft)
  b.rod(0, 1.1, 0, 0.055, 0.22, skin, soft)
  b.add(new SphereGeometry(0.33, 24, 18).scale(1.12, 0.86, 1).translate(0, 1.55, 0), skin, soft)
  b.add(new SphereGeometry(0.2, 20, 16).translate(0, 1.58, -0.21), '#fbfbf4', { rough: 0.1, glow: 0.35 })
  b.add(new SphereGeometry(0.1, 16, 12).translate(0, 1.58, -0.345), '#101010', { rough: 0.05 })
  for (const s of [-1, 1]) {
    b.beam([s * 0.12, 1.8, 0], [s * 0.26, 2.12, 0.05], 0.02, skin, soft)
    b.add(new SphereGeometry(0.06, 10, 8).translate(s * 0.26, 2.14, 0.05), '#ffd34d', 3)
    b.beam([s * 0.2, 1.05, 0], [s * 0.42, 0.88, -0.32], 0.04, skin, soft)
  }
  b.box(0.2, 0.62, 0.8, 1.3, -0.47, -0.44, '#8a6234', soft); b.box(0.23, 0.59, 0.83, 1.24, -0.435, -0.425, '#f6f4ea', { glow: 0.3 })
  g.add(b.mesh())
  g.scale.setScalar(1.5)
  return g
}
/** What stands in front of the space and behind it, in orbit: a satellite, and a small ship of the same make. */
function satellite() {
  const b = new Builder()
  b.box(-0.85, 0.85, -0.7, 0.8, -1.2, 1.2, '#c69a3a', { rough: 0.35, metal: 0.7 })
  for (const s of [-1, 1]) { b.beam([s * 0.8, 0, 0], [s * 1.2, 0, 0], 0.07, '#c9ccd1'); for (const z of [-1, 0, 1]) b.box(Math.min(s * 1.2, s * 2.9), Math.max(s * 1.2, s * 2.9), -0.03, 0.03, z - 0.45, z + 0.45, '#1f3f8a', { rough: 0.2, metal: 0.4, glow: 0.3 }) }
  b.add(new ConeGeometry(0.8, 0.45, 24, 1, true).rotateX(Math.PI).translate(0, 1.2, 0), '#e8eaee', { rough: 0.4 })
  b.rod(0, 0.8, 0, 0.03, 0.9, '#c9ccd1')
  b.add(new SphereGeometry(0.09, 10, 8).translate(0, 1.72, 0), '#ff4030', 5)
  return b.mesh()
}

const glowing = (color: string, body: string) => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 0 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
  vertexShader: 'varying vec2 vUv; varying vec3 vN, vV; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vN, vV; uniform float uPower; void main() { float a; ${body} gl_FragColor = vec4(${color} * a * uPower, 1.0); ${END} }`,
})

/** Stop on a dark street at night, away from the main avenue, and wait. */
export class Ufo extends Adventure {
  private phase: 'come' | 'lift' | 'park' | 'done' | null = null
  private t = 0
  private still = 0
  /** Nobody gets picked up twice in a row. */
  private rest = 0
  private at: Pose = { x: 0, z: 0, yaw: 0 }
  private readonly ship = saucer()
  private readonly who = visitor()
  private readonly guests = [satellite(), saucer()]
  private readonly beam = new Mesh(new CylinderGeometry(1.7, 3.4, 1, 48, 1, true).translate(0, -0.5, 0), glowing('vec3(0.55, 1.0, 0.86)', 'float edge = pow(abs(dot(vN, vV)), 1.6); a = edge * (0.5 + 0.5 * smoothstep(0.2, 0.8, sin(vUv.y * 60.0 + uTime * 9.0))) * (0.35 + 0.65 * vUv.y);'))
  private readonly bay = new Mesh(new CylinderGeometry(1, 1, 1, 4, 1, true).rotateY(Math.PI / 4).scale(Math.SQRT2 * BAY.half, 1, Math.SQRT2 * BAY.long), glowing('mix(vec3(1.0, 0.75, 0.2), vec3(0.2, 1.0, 0.65), step(1.5, uPower))', 'a = smoothstep(0.55, 0.0, vUv.y) * 0.5 + smoothstep(0.03, 0.0, abs(vUv.y - 0.02)) * 1.6;'))
  private readonly jets: Mesh[] = []
  private vx = 0
  private vz = 0
  private turn = 0
  private inside = 0
  private knocks = 0
  private passed = false

  constructor() {
    super()
    this.guests[1].scale.setScalar(0.27)
    this.guests[1].scale.y = 0.5
    const flame = glowing('vec3(0.5, 0.8, 1.0)', 'a = pow(vUv.y, 2.0) * (0.7 + 0.3 * sin(uTime * 70.0));')
    for (let i = 0; i < 2; i++) this.jets.push(new Mesh(new ConeGeometry(0.16, 1.5, 14, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.75), flame))
    this.group.add(this.ship, this.who, ...this.guests, this.beam, this.bay, ...this.jets)
    this.group.visible = false
    this.beam.renderOrder = this.bay.renderOrder = 7
  }
  private power(m: Mesh, v: number) { (m.material as ShaderMaterial).uniforms.uPower.value = v; m.visible = v > 0.01 }

  watch(dt: number, drive: Drive, _now: Now, night: number) {
    const { x, z } = drive.pose, [ox, oz] = offset(x, z)
    this.rest = Math.max(0, this.rest - dt)
    // A side street, and not on a crossing
    const dark = night > 0.9 && !this.rest && Math.abs(x) > 45 && Math.max(Math.abs(ox), Math.abs(oz)) > 26 && onRoad(x, z)
    this.still = dark && Math.abs(drive.speed) < 0.3 ? this.still + dt : 0
    return this.still > WAIT
  }
  begin(host: Host) {
    this.phase = 'come'
    this.t = this.still = this.knocks = this.inside = 0
    this.passed = false
    this.at = { ...host.drive.pose }
    this.group.visible = true
    this.who.visible = this.bay.visible = false
    for (const g of this.guests) g.visible = false
    for (const j of this.jets) j.visible = false
    this.holds = true
    host.evacuate()
    host.film(true)
  }

  update(dt: number, now: Now, host: Host) {
    this.t += dt
    const { t, at, ship } = this, d = host.drive, wave = Math.sin(now.time * 1.3)
    ship.rotation.y = now.time * 0.5
    if (this.phase === 'come' || this.phase === 'lift') {
      const down = ease(t / DOWN)
      ship.position.set(at.x + (1 - down) * 40, 80 - 64 * down + wave * 0.3, at.z - (1 - down) * 60)
      ship.rotation.z = (1 - down) * -0.35
      this.hum = 0.25 + 0.6 * down
      this.power(this.beam, ease((t - DOWN) / 0.5) * 1.1)
      const up = Math.max(0, (t - DOWN - 0.7) / (LIFT - DOWN - 0.7))
      this.y = up * up * 13
      this.roll = Math.sin(now.time * 1.7) * 0.12 * Math.min(1, up * 4)
      this.pitch = Math.sin(now.time * 1.1) * 0.1 * Math.min(1, up * 4)
      this.beam.position.set(at.x, ship.position.y - 0.9, at.z)
      this.beam.scale.set(1, Math.max(0.1, ship.position.y - 0.9), 1)
      if (up > 0) { d.place({ ...at, yaw: at.yaw + up * up * 2.4 }); host.shake(0.12) }
      shared.uFilm.value.set(at.x, this.y + 6, at.z, 9 * down)
      if (this.phase === 'come' && t > DOWN) { this.phase = 'lift'; host.bang(3) }
      if (t > LIFT && !now.veil) host.fade(() => this.enter(host))
      return
    }
    // Up there
    const bob = (n: number) => Math.sin(now.time * 0.9 + n * 2) * 0.12
    ship.position.set(at.x - 3, SKY + 21 + wave * 0.4, at.z - 6)
    this.guests[0].position.set(at.x + BAY.x, SKY + 0.6 + bob(1), at.z + BAY.z - 6.4)
    this.guests[1].position.set(at.x + BAY.x, SKY + 0.6 + bob(2), at.z + BAY.z + 7)
    this.guests[1].rotation.y = now.time * 0.3
    this.who.position.set(at.x + BAY.x + 4.4, SKY + 0.4 + bob(3) * 2, at.z + BAY.z)
    this.who.rotation.y = Math.atan2(-(d.pose.x - this.who.position.x), -(d.pose.z - this.who.position.z))
    shared.uFilm.value.set(at.x + 2, SKY + 12, at.z + 4, 70)
    this.y = SKY + bob(0)
    this.hum = 0.3
    if (now.veil) return
    if (this.phase === 'park') this.fly(dt, now, host)
    else {
      this.vx *= 1 - dt; this.vz *= 1 - dt
      if (t > 3.6) host.fade(() => {
        const [good, k] = [this.passed, this.knocks]
        d.place(at)
        host.over()
        host.tell(good ? 'Licensed on 14 planets' : 'Failed on 14 planets', good ? (k ? `${k} ${k === 1 ? 'dent' : 'dents'} in the neighbors, but that’s how they park at home too.` : 'Not a scratch. They want you as an instructor.') : 'They wrote “too human” on the form. Wait on a dark street if you want to try again.', 9)
        this.rest = 40
      })
    }
  }
  private enter(host: Host) {
    const { at } = this
    this.phase = 'park'
    this.t = this.vx = this.vz = this.turn = this.roll = this.pitch = 0
    this.own = true
    this.holds = false
    this.power(this.beam, 0)
    this.power(this.bay, 1)
    for (const o of [this.who, ...this.guests]) o.visible = true
    host.drive.place({ x: at.x - 5, z: at.z + 9, yaw: 0 })
    host.film(false)
    host.tell('Zero gravity, one space', 'W pushes, S pulls, A and D turn you. Space is the only brake up here.', 7)
    host.hint('Parallel park between the satellite and the small ship')
  }
  /** Nothing holds the car but its own push. */
  private fly(dt: number, now: Now, host: Host) {
    const d = host.drive, p = { ...d.pose }, { at } = this, push = (now.gas ? 2.9 : 0) - (now.brake ? 2.4 : 0), hold = Math.exp(-dt * (now.hand ? 2.6 : 0.1))
    this.vx = (this.vx - Math.sin(p.yaw) * push * dt) * hold
    this.vz = (this.vz - Math.cos(p.yaw) * push * dt) * hold
    this.turn = (this.turn + ((now.left ? 1 : 0) - (now.right ? 1 : 0)) * 1.9 * dt) * Math.exp(-dt * (now.hand ? 3.5 : 0.9))
    p.x += this.vx * dt; p.z += this.vz * dt; p.yaw += this.turn * dt
    const bounce = (nx: number, nz: number, depth: number) => {
      p.x += nx * depth; p.z += nz * depth
      const into = -(this.vx * nx + this.vz * nz)
      if (into <= 0) return
      this.vx += nx * into * 1.6; this.vz += nz * into * 1.6
      this.turn += (nx * Math.cos(p.yaw) - nz * Math.sin(p.yaw)) * into * 0.12
      if (into > 0.5) { this.knocks++; host.bang(into * 2.5); host.shake(Math.min(1, into / 3)) }
    }
    for (const [i, g] of this.guests.entries()) {
      const r = i ? 2.3 : 1.5, box = corners({ x: g.position.x, z: g.position.z, yaw: 0 }, i ? r : 2.9, r, r), m = separate(corners(p), box)
      if (m) { const l = Math.hypot(...m) || 1; bounce(m[0] / l, m[1] / l, l) }
    }
    // The light keeps everyone from floating off to Pasadena
    const far = Math.hypot(p.x - at.x, p.z - at.z)
    if (far > ROOM) bounce((at.x - p.x) / far, (at.z - p.z) / far, far - ROOM)
    d.place(p)
    this.roll = Math.max(-0.3, Math.min(0.3, this.turn * 0.22))
    this.pitch = (now.gas ? 0.05 : now.brake ? -0.05 : 0)
    this.jets.forEach((j, i) => {
      this.power(j, now.gas ? 1.4 : 0)
      const [x, z] = placeFrom(p, i ? 0.55 : -0.55, -2.25)
      j.position.set(x, this.y + 0.4, z)
      j.rotation.y = p.yaw
    })
    const dx = Math.abs(p.x - at.x - BAY.x), dz = Math.abs(p.z - at.z - BAY.z), v = Math.hypot(this.vx, this.vz), fits = dx < 0.75 && dz < 1.1 && Math.abs(Math.sin(p.yaw)) < 0.24
    this.bay.position.set(at.x + BAY.x, SKY + 0.1, at.z + BAY.z)
    this.power(this.bay, fits ? 2 : 1)
    this.inside = fits && v < 0.7 ? this.inside + dt : 0
    if (fits && v >= 0.7) host.hint('Hold Space to stop')
    if (this.inside > 0.9 || this.t > TIME) {
      this.passed = this.inside > 0.9
      this.phase = 'done'
      this.t = 0
      for (const j of this.jets) j.visible = false
      host.hint(null)
      host.film(true)
      if (this.passed) host.bang(2)
    }
  }

  shot(pose: Pose, tall: boolean): Shot | null {
    const { at, t } = this, wide = tall ? 1.4 : 1
    if (this.phase === 'come' || this.phase === 'lift') {
      const [x, z] = placeFrom(at, 3.4 * wide, 7.4 * wide), k = ease((t - DOWN) / 2)
      if (t < DOWN * 0.45) { const [ex, ez] = placeFrom(at, 2.2 * wide, 4.6 * wide); return { eye: [ex, 1.1, ez], look: [at.x, 1 + t * 0.7, at.z], fov: tall ? 64 : 50 } }
      return { eye: [x, 0.8, z], look: [at.x, 5.5 + k * 3 + this.y * 0.5, at.z], fov: tall ? 84 : 72 }
    }
    if (this.phase === 'park') return { eye: [at.x + (pose.x - at.x) * 0.35 - 3.5 * wide, SKY + 12 * wide, at.z + 14 * wide + (pose.z - at.z) * 0.45], look: [at.x + 2.2 + (pose.x - at.x) * 0.45, SKY - 0.5, at.z - 1 + (pose.z - at.z) * 0.45], fov: tall ? 64 : 48 }
    if (this.phase === 'done') return { eye: [this.who.position.x - 3.4, SKY + 3, this.who.position.z + 5.4 - t * 0.2], look: [this.who.position.x - 0.7, SKY + 1.9, this.who.position.z], fov: tall ? 56 : 42 }
    return null
  }
  reset() {
    super.reset()
    this.phase = null
    this.group.visible = false
    shared.uFilm.value.w = 0
  }
}
