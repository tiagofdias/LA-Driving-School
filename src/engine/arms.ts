import { BoxGeometry, CylinderGeometry, Group, Mesh, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three'
import type { Blast } from './blast'
import { Builder } from './build'
import type { Pose } from './physics'
import { COMMON, END, shared } from './shared'
import type { Drops } from './water'

const ease = (k: number) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k) }
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
/** Where the tubes lie on the deck, and where the laser stands on the wing between the turbines. */
const TUBE = { x: 1.3, y: 0.84, z: 0.3 }, WING = { y: 2.02, z: 3.4 }
/** Seconds for a new torpedo, metres per second, and how far the laser gets. */
const LOAD = 1.9, SPEED = 46, FAR = 75
/** Light that stays red in front of a bright sky, which light that only adds itself would not. */
const light = (much: string, color: string) => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 0 } }, transparent: true, depthWrite: false,
  vertexShader: 'varying vec2 vUv; varying vec3 vN, vV; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vN, vV; uniform float uPower; void main() { float edge = abs(dot(normalize(vN), vV)); gl_FragColor = vec4(${color} * uPower, ${much}); ${END} }`,
})
const v = new Vector3(), w = new Vector3()

interface Fish { mesh: Mesh; on: boolean; t: number; yaw: number; side: number; at: Vector3; v: Vector3; due: number }
/** What the weapons need to know about the rest of the river. */
export interface Waters {
  /** What the laser follows, and what a torpedo swims to. */
  lock: Vector3 | null
  goal: Vector3 | null
  level(x: number, z: number): number
  /** True once a torpedo has hit something. */
  hit(at: Vector3): boolean
}

/** Two torpedo tubes and a laser. The dealer calls it the harbor package. */
export class Arms {
  /** Rides on the boat. */
  readonly mount = new Group()
  /** What has left the boat. */
  readonly loose = new Group()
  /** 0 to 1: how hot the laser is, and how far each tube is loaded. */
  heat = 0
  readonly tubes = [1, 1]
  /** Too hot to shoot. */
  jammed = false
  /** The laser burns on what it follows. */
  burning = false
  /** Something has just been fired. */
  fired = false
  readonly end = new Vector3()
  private readonly turret = new Group()
  private readonly gun = new Group()
  private readonly racks: Group[] = []
  private readonly noses: Mesh[] = []
  private readonly fish: Fish[] = []
  private readonly core = new Mesh(new CylinderGeometry(0.05, 0.05, 1, 10, 1, true).translate(0, 0.5, 0), light('1.0', 'vec3(1.0, 0.62, 0.5)'))
  private readonly glow = new Mesh(new CylinderGeometry(0.34, 0.24, 1, 20, 1, true).translate(0, 0.5, 0), light('pow(edge, 2.4) * (0.6 + 0.12 * sin(vUv.y * 70.0 - uTime * 80.0))', 'vec3(1.0, 0.045, 0.02)'))
  private readonly dot = new Mesh(new SphereGeometry(0.5, 16, 12), light('pow(edge, 2.2)', 'mix(vec3(1.0, 0.07, 0.02), vec3(1.0, 0.75, 0.6), pow(edge, 7.0))'))
  private due = 0
  private was = false

  constructor(private readonly spray: Drops, private readonly mist: Blast) {
    const steel = { rough: 0.28, metal: 0.9 }, dark = { rough: 0.45, metal: 0.5 }
    const foot = new Builder(), gun = new Builder()
    foot.add(new CylinderGeometry(0.2, 0.26, 0.14, 24).translate(0, 0.07, 0), '#1b1d21', dark)
    foot.add(new CylinderGeometry(0.13, 0.13, 0.2, 20).translate(0, 0.2, 0), '#b9bec4', steel)
    for (const e of [-1, 1]) foot.add(new BoxGeometry(0.05, 0.3, 0.2).translate(e * 0.19, 0.38, 0), '#1b1d21', dark)
    foot.add(new BoxGeometry(0.42, 0.05, 0.2).translate(0, 0.25, 0), '#1b1d21', dark)
    // Two barrels, cooling rings, and a lens that glows
    gun.add(new BoxGeometry(0.3, 0.22, 0.62).translate(0, 0, 0.06), '#e9ebe8', { rough: 0.3, metal: 0.1 })
    gun.add(new BoxGeometry(0.31, 0.05, 0.4).translate(0, 0.03, 0.06), '#ffc629', { rough: 0.35 })
    for (const e of [-1, 1]) {
      gun.add(new CylinderGeometry(0.045, 0.055, 0.95, 18).rotateX(Math.PI / 2).translate(e * 0.08, 0, -0.7), '#30343a', steel)
      for (let i = 0; i < 5; i++) gun.add(new TorusGeometry(0.066, 0.013, 8, 20).translate(e * 0.08, 0, -0.42 - i * 0.12), '#b9bec4', steel)
      gun.add(new CylinderGeometry(0.036, 0.036, 0.02, 16).rotateX(Math.PI / 2).translate(e * 0.08, 0, -1.18), '#ff4a35', 3)
    }
    this.turret.position.set(0, WING.y, WING.z)
    this.gun.position.y = 0.44
    this.gun.add(gun.mesh())
    this.turret.add(foot.mesh(), this.gun)
    this.mount.add(this.turret)
    const body = (b: Builder) => {
      b.add(new CylinderGeometry(0.12, 0.12, 1.3, 20).rotateX(Math.PI / 2), '#e9ebe8', { rough: 0.25, metal: 0.2 })
      b.add(new SphereGeometry(0.12, 20, 12).scale(1, 1, 1.5).translate(0, 0, -0.65), '#ffc629', { rough: 0.3 })
      b.add(new CylinderGeometry(0.122, 0.122, 0.09, 20).rotateX(Math.PI / 2).translate(0, 0, -0.42), '#d8262e', { rough: 0.3 })
      b.add(new CylinderGeometry(0.12, 0.05, 0.3, 20).rotateX(-Math.PI / 2).translate(0, 0, 0.8), '#30343a', steel)
      for (let i = 0; i < 4; i++) b.add(new BoxGeometry(0.02, 0.17, 0.2).translate(0, 0.13, 0.8).rotateZ((i * Math.PI) / 2 + 0.785), '#30343a', steel)
      return b.mesh()
    }
    for (const e of [-1, 1]) {
      const rack = new Group(), b = new Builder()
      b.add(new CylinderGeometry(0.165, 0.165, 1.5, 26, 1, true).rotateX(Math.PI / 2), '#22252a', { rough: 0.4, metal: 0.6 })
      b.add(new CylinderGeometry(0.15, 0.15, 1.46, 22, 1, true).rotateX(Math.PI / 2).scale(-1, 1, 1), '#08090a', { rough: 0.9 })
      b.add(new CylinderGeometry(0.16, 0.16, 0.03, 22).rotateX(Math.PI / 2).translate(0, 0, 0.72), '#22252a', dark)
      for (const z of [-0.74, -0.2, 0.74]) b.add(new TorusGeometry(0.168, 0.018, 8, 28).translate(0, 0, z), '#b9bec4', steel)
      for (const z of [-0.45, 0.45]) b.add(new BoxGeometry(0.14, 0.2, 0.12).translate(0, -0.22, z), '#1b1d21', dark)
      const nose = body(new Builder())
      nose.position.z = 0.05
      rack.position.set(e * TUBE.x, TUBE.y, TUBE.z)
      rack.add(b.mesh(), nose)
      this.racks.push(rack)
      this.noses.push(nose)
      this.mount.add(rack)
    }
    for (let i = 0; i < 4; i++) {
      const mesh = body(new Builder())
      this.loose.add(mesh)
      this.fish.push({ mesh, on: false, t: 0, yaw: 0, side: 1, at: new Vector3(), v: new Vector3(), due: 0 })
    }
    for (const m of [this.core, this.glow, this.dot]) { m.frustumCulled = false; m.renderOrder = 12; this.loose.add(m) }
    this.show(0)
    this.clear()
  }

  /** Everything comes up out of the deck. */
  show(k: number) {
    this.mount.visible = k > 0
    this.racks.forEach((r, i) => { const o = ease(k * 1.6 - i * 0.25); r.scale.setScalar(Math.max(0.01, o)); r.position.y = TUBE.y - 0.35 * (1 - o); r.rotation.z = (i ? -1 : 1) * 2.4 * (1 - o) })
    const o = ease(k * 1.8 - 0.8)
    this.turret.scale.setScalar(Math.max(0.01, o))
    this.gun.rotation.x = 1.1 * (1 - o)
  }
  clear() {
    this.heat = 0
    this.tubes.fill(1)
    this.jammed = this.burning = this.was = false
    this.core.visible = this.glow.visible = this.dot.visible = false
    for (const f of this.fish) { f.on = false; f.mesh.visible = false }
  }
  /** How many torpedoes are ready. */
  get ready() { return this.tubes.filter((k) => k >= 1).length }

  update(dt: number, boat: Pose & { vx: number; vz: number }, torpedo: boolean, laser: boolean, sea: Waters) {
    this.fired = false
    // Torpedoes, one tube after the other
    this.tubes.forEach((k, i) => { this.tubes[i] = Math.min(1, k + dt / LOAD); this.noses[i].visible = this.tubes[i] > 0.6; this.noses[i].position.z = 0.05 + 0.9 * (1 - ease((this.tubes[i] - 0.6) / 0.4)) })
    if (torpedo && !this.was) {
      const i = this.tubes[0] >= 1 ? 0 : 1, f = this.fish.find((o) => !o.on)
      if (this.tubes[i] >= 1 && f) {
        this.tubes[i] = 0
        this.noses[i].visible = false
        this.fired = true
        this.racks[i].getWorldPosition(f.at)
        const fx = -Math.sin(boat.yaw), fz = -Math.cos(boat.yaw)
        f.at.x += fx; f.at.z += fz
        f.v.set(boat.vx + fx * 15, 2.2, boat.vz + fz * 15)
        Object.assign(f, { on: true, t: 0, yaw: boat.yaw, side: i ? 1 : -1, due: 0 })
        for (let n = 0; n < 7; n++) this.mist.puff(f.at.x, f.at.y, f.at.z, [f.v.x * 0.3 + (Math.random() - 0.5) * 2, 0.6 + Math.random(), f.v.z * 0.3 + (Math.random() - 0.5) * 2], 0.9, 0.7, n < 2 ? 0.8 : 0)
      }
    }
    this.was = torpedo
    for (const f of this.fish) if (f.on) this.swim(f, dt, sea)

    // The laser turns by itself. All it needs is somebody who holds the button
    const from = this.turret.getWorldPosition(v)
    from.y += 0.44
    const lock = sea.lock && sea.lock.distanceTo(from) < FAR ? sea.lock : null, ahead = w.set(boat.x - Math.sin(boat.yaw) * 38, 0, boat.z - Math.cos(boat.yaw) * 38)
    if (lock) ahead.copy(lock); else ahead.y = sea.level(ahead.x, ahead.z)
    const dx = ahead.x - from.x, dz = ahead.z - from.z, far = Math.hypot(dx, dz)
    this.turret.rotation.y += turnTo(this.turret.rotation.y, Math.atan2(-dx, -dz) - boat.yaw) * Math.min(1, dt * 16)
    this.gun.rotation.x += (Math.atan2(ahead.y - from.y, far) - this.gun.rotation.x) * Math.min(1, dt * 16)
    if (this.jammed && this.heat < 0.3) this.jammed = false
    const on = laser && !this.jammed
    this.heat = Math.min(1, Math.max(0, this.heat + dt * (on ? 0.36 : -0.34)))
    if (this.heat >= 1) this.jammed = true
    this.burning = on && !!lock
    this.core.visible = this.glow.visible = this.dot.visible = on
    if (!on) return
    this.end.copy(ahead)
    const dir = ahead.sub(from), long = dir.length()
    dir.divideScalar(long)
    from.addScaledVector(dir, 1.15)
    for (const m of [this.core, this.glow]) { m.position.copy(from); m.quaternion.setFromUnitVectors(m.up, dir); m.scale.set(1, long - 1.15, 1) }
    const flicker = 0.85 + Math.random() * 0.3
    ;(this.core.material as ShaderMaterial).uniforms.uPower.value = 2.6 * flicker
    ;(this.glow.material as ShaderMaterial).uniforms.uPower.value = 1.9 * flicker
    ;(this.dot.material as ShaderMaterial).uniforms.uPower.value = 2.4 * flicker
    this.dot.position.copy(this.end)
    this.dot.scale.setScalar(0.9 + Math.random() * 0.5)
    // Steam and sparks where it burns
    this.due += dt * 40
    while (this.due > 1) {
      this.due--
      const a = Math.random() * 6.283, r = 1 + Math.random() * 3
      this.spray.add(this.end.x, this.end.y + 0.1, this.end.z, Math.cos(a) * r, 2 + Math.random() * 3, Math.sin(a) * r, 0.07 + Math.random() * 0.1, 0.4)
      if (Math.random() < 0.35) this.mist.puff(this.end.x, this.end.y + 0.3, this.end.z, [Math.cos(a) * 0.6, 1.6 + Math.random() * 1.6, Math.sin(a) * 0.6], 1.1, 0.7, Math.random() < 0.3 ? 0.7 : 0)
    }
  }

  private swim(f: Fish, dt: number, sea: Waters) {
    f.t += dt
    const top = sea.level(f.at.x, f.at.z) - 0.12
    if (f.at.y > top + 0.05 && f.t < 1.2) f.v.y -= 16 * dt
    else {
      if (f.due === 0) for (let i = 0; i < 12; i++) this.spray.add(f.at.x, top + 0.2, f.at.z, (Math.random() - 0.5) * 5, 2 + Math.random() * 3, (Math.random() - 0.5) * 5, 0.15 + Math.random() * 0.2, 0.6)
      // It looks for its target by itself, but it cannot turn on the spot
      if (sea.goal) { const off = turnTo(f.yaw, Math.atan2(-(sea.goal.x - f.at.x), -(sea.goal.z - f.at.z))); f.yaw += Math.sign(off) * Math.min(Math.abs(off), 2.3 * dt) }
      const speed = Math.min(SPEED, Math.hypot(f.v.x, f.v.z) + 60 * dt)
      f.v.set(-Math.sin(f.yaw) * speed, 0, -Math.cos(f.yaw) * speed)
      f.at.y += (top - f.at.y) * Math.min(1, dt * 14)
      f.due += dt * 45
      while (f.due > 1) {
        f.due--
        const back = 0.9 + Math.random() * 1.2, x = f.at.x + Math.sin(f.yaw) * back, z = f.at.z + Math.cos(f.yaw) * back
        this.spray.add(x, top + 0.25, z, f.v.x * 0.25 + (Math.random() - 0.5) * 2.4, 1.6 + Math.random() * 2.6, f.v.z * 0.25 + (Math.random() - 0.5) * 2.4, 0.16 + Math.random() * 0.22, 0.6)
        if (Math.random() < 0.45) this.mist.puff(x, top + 0.2, z, [(Math.random() - 0.5) * 1.4, 0.5, (Math.random() - 0.5) * 1.4], 0.9, 0.8, 0)
      }
    }
    f.at.addScaledVector(f.v, dt)
    f.mesh.position.copy(f.at)
    f.mesh.rotation.set(Math.atan2(f.v.y, Math.hypot(f.v.x, f.v.z)), f.yaw, f.t * 5 * f.side, 'YXZ')
    f.mesh.visible = true
    if (sea.hit(f.at)) this.burst(f)
    else if (f.t > 3.4) this.burst(f)
  }
  private burst(f: Fish) {
    f.on = f.mesh.visible = false
    const { x, y, z } = f.at
    this.mist.boom(x, z, 5.5, y)
    for (let i = 0; i < 46; i++) { const a = Math.random() * 6.283, r = Math.random() * 6; this.spray.add(x, y + 0.4, z, Math.cos(a) * r, 5 + Math.random() * 10, Math.sin(a) * r, 0.25 + Math.random() * 0.5, 1 + Math.random() * 0.5) }
  }
}
