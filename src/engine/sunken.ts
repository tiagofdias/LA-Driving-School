import { CylinderGeometry, Group, type Object3D, SphereGeometry, TorusGeometry, Vector3, Mesh, PlaneGeometry, CircleGeometry, RingGeometry, Quaternion } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Adventure, ease, type Host, type Now } from './adventure'
import { Builder, canvas, fitText, printed } from './build'
import { lay, reach, twist } from './limbs'
import { BLOCK_X, HYDRANTS, offset, type P2 } from './map'
import { placeFrom, seenFrom, type Drive, type Pose } from './physics'
import type { Shot } from './quake'
import { loadSea, Sea, type Hero } from './sea'
import { shared } from './shared'
import { Water } from './water'

/** How high the water stands, in metres. */
const DEEP = 34
/** Where the car surfaces as a submarine, where its battery gives up, and where somebody left the plug of the ocean. */
const DOWN: Pose = { x: 1.85, z: -62, yaw: 0 }, FLAT = { x: 2.6, z: -302 }, PLUG = { x: 0, z: -400, y: 1.7 }
/** Seconds of battery, and of air. */
const BATTERY = 75, AIR = 95
/** Bubbles rise from these holes in the street. A diver can breathe there. */
const VENTS: P2[] = [[-6.4, -326], [6.2, -352], [-5.6, -378], [6.4, -270], [-8, -416]]
const FLOOD = 14.5, SINK = 5.4, OUT = 6.6, DRAIN = 13.5
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
/** Between the houses there is water everywhere. Inside them is none of our business. */
const open = (x: number, z: number, m: number) => { const [dx, dz] = offset(x, z); return (Math.abs(dx) < m || Math.abs(dz) < m) && Math.abs(x) < BLOCK_X + m && z < m && z > -600 - m }

export const touch = () => matchMedia('(pointer: coarse)').matches
/** Keeps the eye off the surface itself, where it would see half of each side. */
const dip = (y: number, top: number) => (Math.abs(y - top) > 0.45 ? y : top + (y > top - 0.1 ? 0.45 : -0.45))

function sign() {
  const g = new Group(), b = new Builder()
  b.rod(0, 0, 0, 0.04, 2.5, '#8c9094'); b.box(-0.62, 0.62, 1.45, 2.5, -0.05, 0, '#d9dce0')
  const face = new Mesh(new PlaneGeometry(1.2, 1.01).translate(0, 1.975, 0.006), printed(canvas(720, 606, (c) => {
    c.textAlign = 'center'; c.fillStyle = '#0d4f7c'; c.fillRect(0, 0, 720, 606); c.strokeStyle = '#fff'; c.lineWidth = 12; c.strokeRect(20, 20, 680, 566)
    c.fillStyle = '#fff'; fitText(c, 'LA Water and Power', 360, 120, 600, 62, 700); fitText(c, 'Do not hit', 360, 260, 600, 118, 850); fitText(c, 'this hydrant', 360, 376, 600, 118, 850)
    c.fillStyle = '#ffd21f'; fitText(c, 'The ocean is behind it', 360, 510, 600, 62, 700)
  }), 0.8))
  g.add(b.mesh(), face)
  return g
}
/** The hydrant that comes off. It looks like all the others. */
function hydrant() {
  const b = new Builder(), c = '#c9a227', f = { rough: 0.45 }
  b.rod(0, -0.36, 0, 0.13, 0.56, c, f, 12); b.rod(0, 0.2, 0, 0.14, 0.16, c, f, 12, 0.05); b.beam([-0.24, 0.04, 0], [0.24, 0.04, 0], 0.06, c, f, 8); b.rod(0, -0.36, 0, 0.18, 0.05, c, f, 12)
  return b.mesh()
}
/** Fins, a propeller and a periscope. Yaw 0 looks north, like the cars. */
class Kit {
  readonly group = new Group()
  private readonly fins: Object3D[] = []
  private readonly screw: Object3D
  private readonly scope: Object3D
  private readonly rudders: Object3D[] = []
  constructor() {
    const coat = { rough: 0.3, metal: 0.55 }, brass = { rough: 0.25, metal: 0.9 }
    for (const s of [-1, 1]) for (const [z, w] of [[-1.35, 0.95], [1.4, 0.75]] as const) {
      const b = new Builder(), fin = new RoundedBoxGeometry(w, 0.07, 0.62, 3, 0.03), p = fin.getAttribute('position')
      // Swept back, and thinner towards the tip
      for (let i = 0; i < p.count; i++) { const k = p.getX(i) / w + 0.5; p.setY(i, p.getY(i) * (1.5 - k)); p.setZ(i, p.getZ(i) * (1.35 - k * 0.95) + k * k * 0.62); p.setX(i, p.getX(i) + w / 2) }
      b.add(fin, '#30363d', coat); b.add(new RoundedBoxGeometry(0.05, 0.06, 0.26, 2, 0.02).translate(w, 0, 0.62), s < 0 ? '#ff3020' : '#20ff60', 3)
      const o = new Group()
      o.add(b.mesh()); o.position.set(s * 0.86, 0.42, z); o.rotation.y = s < 0 ? Math.PI : 0
      if (s < 0) o.scale.z = -1
      this.fins.push(o); this.group.add(o)
    }
    const ring = new Builder()
    ring.add(new TorusGeometry(0.46, 0.05, 10, 36).scale(1, 1, 2.6), '#30363d', coat); ring.beam([0, 0, -0.5], [0, 0, 0.1], 0.07, '#8c9094', brass, 12)
    for (const a of [0, 1, 2]) { const t = (a / 3) * Math.PI * 2; ring.beam([0, 0, -0.08], [Math.cos(t) * 0.45, Math.sin(t) * 0.45, -0.08], 0.018, '#30363d', coat) }
    const blades = new Builder()
    blades.add(new SphereGeometry(0.1, 16, 12).scale(1, 1, 1.5), '#c08a3a', brass)
    for (let i = 0; i < 5; i++) blades.add(new RoundedBoxGeometry(0.15, 0.34, 0.025, 2, 0.012).rotateY(0.65).translate(0, 0.22, 0).rotateZ((i / 5) * Math.PI * 2), '#c08a3a', brass)
    this.screw = blades.mesh()
    const tail = new Group()
    tail.add(ring.mesh(), this.screw); tail.position.set(0, 0.52, 2.62)
    this.group.add(tail); this.rudders.push(tail)
    const s = new Builder()
    s.rod(0, 0, 0, 0.055, 1.5, '#8c9094', { rough: 0.25, metal: 0.9 }, 16); s.add(new CylinderGeometry(0.1, 0.075, 0.24, 18).translate(0, 1.56, 0), '#30363d', coat); s.add(new CylinderGeometry(0.075, 0.075, 0.06, 18).rotateX(Math.PI / 2).translate(0, 1.58, -0.09), '#bfe6ff', { rough: 0.05, glow: 1.4 })
    this.scope = s.mesh(); this.scope.position.set(0.42, 0.2, 0.35); this.group.add(this.scope)
    this.group.visible = false
  }
  private spin = 0
  set(k: number, p: Pose, y: number, pitch: number, roll: number, dt: number, speed: number, steer: number, time: number) {
    const { group } = this
    group.visible = k > 0.01
    group.position.set(p.x, y, p.z); group.rotation.set(pitch, p.yaw, roll, 'YXZ')
    for (const f of this.fins) f.scale.x = Math.max(0.01, ease(k * 1.4 - 0.2))
    this.rudders[0].scale.setScalar(Math.max(0.01, ease(k * 1.6 - 0.5))); this.rudders[0].rotation.y = steer * 0.35
    this.scope.scale.y = Math.max(0.01, ease(k * 1.5 - 0.5)); this.scope.rotation.y = Math.sin(time * 0.6) * 1.1
    this.screw.rotation.z = this.spin = (this.spin + dt * (2 + Math.abs(speed) * 3.2)) % (Math.PI * 2)
  }
}
/** A bath plug for an ocean, in a drain of polished steel. The ring stands on the plug, with its middle this high. */
const RING = { y: 0.98, r: 0.42 }
function plug() {
  const lid = new Group(), b = new Builder(), rubber = { rough: 0.55 }, steel = { rough: 0.2, metal: 0.95 }
  b.add(new CylinderGeometry(0.66, 0.55, 0.34, 56).translate(0, 0.16, 0), '#17191c', rubber); b.add(new CylinderGeometry(0.5, 0.63, 0.08, 56).translate(0, 0.37, 0), '#17191c', rubber)
  b.add(new TorusGeometry(0.6, 0.028, 12, 64).rotateX(Math.PI / 2).translate(0, 0.345, 0), '#c9ced3', steel); b.rod(0, 0.4, 0, 0.13, 0.1, '#c9ced3', steel, 28); b.rod(0, 0.5, 0, 0.07, 0.1, '#c9ced3', steel, 20)
  // The handle, painted so that nobody can miss it
  b.add(new TorusGeometry(RING.r, 0.042, 18, 56).translate(0, RING.y, 0), '#ff6a14', { rough: 0.35, glow: 0.35 })
  lid.add(b.mesh())
  const rim = new Builder(), chain = new Builder()
  for (let y = RING.y + RING.r + 0.05, i = 0; y < DEEP; y += 0.24, i++) { const k = Math.min(1, i / 9); chain.add(new SphereGeometry(0.085, 10, 8).translate(Math.sin(i * 0.19) * 0.22 * k, y, Math.cos(i * 0.16) * 0.2 * k - 0.24 * k), '#c9ced3', steel) }
  lid.add(chain.mesh())
  // The drain: a dish with a rolled edge and a dark hole
  rim.add(new TorusGeometry(2.6, 0.11, 14, 80).rotateX(Math.PI / 2).translate(0, 0.07, 0), '#c9ced3', steel); rim.add(new RingGeometry(0.62, 2.6, 80, 1).rotateX(-Math.PI / 2).translate(0, 0.1, 0), '#9aa1a7', { rough: 0.34, metal: 0.9 })
  rim.add(new TorusGeometry(0.68, 0.035, 12, 64).rotateX(Math.PI / 2).translate(0, 0.105, 0), '#c9ced3', steel); rim.add(new CircleGeometry(0.66, 48).rotateX(-Math.PI / 2).translate(0, 0.085, 0), '#020304', { rough: 1 })
  for (let i = 0; i < 8; i++) { const a = (i / 8 + 1 / 16) * Math.PI * 2; rim.add(new CylinderGeometry(0.075, 0.085, 0.035, 6).translate(Math.cos(a) * 2.2, 0.115, Math.sin(a) * 2.2), '#c9ced3', steel) }
  const all = new Group()
  all.add(rim.mesh(), lid)
  all.position.set(PLUG.x, 0, PLUG.z)
  all.visible = false
  return { all, lid }
}
/** Three hard pulls, seconds after somebody took hold of the ring, and the moment it gives way. */
const PULLS = [1.5, 2.55, 3.6], POP = 4.25, LET = 5.7, GONE = 8

/**
 * Somebody hit a fire hydrant, and the water never stopped. The car grows fins, the city belongs to the whales,
 * and the only way to get it dry again is a swim to the plug.
 */
export class Sunken extends Adventure {
  phase: 'flood' | 'sink' | 'sub' | 'out' | 'swim' | 'faint' | 'pull' | 'drain' | null = null
  t = 0
  /** Battery or air, 0 to 1. */
  tank = 1
  /** The driver is in the water. */
  empty = false
  /** Share of the way from a car to a submarine, and how far its doors are open. */
  fold = 0
  doors = 0
  /** How loud the flood is, and whether ears are under water. */
  roar = 0
  readonly water = new Water()
  readonly peek = { yaw: 0, pitch: 0 }
  sea: Sea | null = null
  private loading = false
  private readonly kit = new Kit()
  private readonly loose = hydrant()
  private readonly signs: Object3D
  private readonly plug = plug()
  private clock = 0
  private hit: P2 = [0, 0]
  private from: Pose = DOWN
  private speed = 0
  private lift = 0
  private turning = 0
  /** The diver. */
  private readonly me = { x: 0, y: 2, z: 0, yaw: 0, pitch: 0, roll: 0, v: 0, up: 0, w: 0 }
  private hold: { x: number; y: number; z: number; yaw: number; pitch: number; roll: number; side: 0 | 1 } | null = null
  private sting = 0
  private said = 0
  private breath = 0
  private leak = 0
  private readonly eye = new Vector3()
  private readonly look = new Vector3()
  private fresh = true
  private readonly seen = new Vector3()

  constructor(private readonly show: (thing: Object3D) => Promise<unknown>) {
    super()
    this.signs = sign()
    this.group.add(this.water.group, this.kit.group, this.loose, this.signs, this.plug.all)
    this.loose.visible = false
  }
  /** The hydrant on Broadway that carries the warning. */
  private marked(): P2 | undefined { return HYDRANTS.filter(([x, z]) => Math.abs(x) < 14 && Math.abs(offset(x, z)[1]) > 24).sort((a, b) => Math.abs(a[1] + 150) - Math.abs(b[1] + 150))[0] }

  present(free: boolean, x: number, z: number) {
    if (free && !this.loading) {
      this.loading = true
      const at = this.marked()
      if (at) { this.signs.position.set(at[0] + Math.sign(at[0]) * 0.5, 0.14, at[1] - 0.9); this.signs.rotation.y = Math.sign(at[0]) * -0.25 }
      void loadSea(import.meta.env.BASE_URL).then(async (file) => { const sea = new Sea(file); await this.show(sea.group); this.group.add(sea.group); sea.group.visible = false; this.sea = sea }).catch((error) => { console.warn('The sea stays away.', error) })
    }
    // Every hydrant in town leaks a little. Somebody should look into that
    if (free && !this.phase && this.sea) {
      const near = HYDRANTS.find((h) => Math.hypot(h[0] - x, h[1] - z) < 32)
      if (near && (this.leak = (this.leak + 1) % 2) === 0) { const s = -Math.sign(offset(near[0], near[1])[0]) || 1; this.water.spray.add(near[0] + s * 0.2, 0.52, near[1], s * (0.8 + Math.random() * 0.5), 1 + Math.random() * 0.6, (Math.random() - 0.5) * 0.4, 0.05, 0.55) }
      this.water.spray.update(1 / 60, 0, -1)
    }
  }

  watch(_dt: number, d: Drive, now: Now) {
    // Head on over the curb, or along the curb with the whole side
    const bump = now.hit?.what === 'curb' && now.hit.speed > 3.5
    if (!this.sea || (!bump && Math.abs(d.speed) < 5)) return false
    const at = HYDRANTS.find((h) => { const [r, a] = seenFrom(d.pose, h[0], h[1]); return Math.abs(r) < (bump ? 1.7 : 1.2) && Math.abs(a) < (bump ? 3.3 : 2.5) })
    if (!at) return false
    this.hit = at
    return true
  }

  begin(host: Host) {
    this.phase = 'flood'
    this.t = this.clock = this.fold = this.doors = this.said = 0
    this.tank = 1
    this.fresh = true
    this.from = { ...host.drive.pose }
    this.holds = this.own = true
    host.drive.speed = 0
    host.evacuate()
    host.film(true)
    host.shake(1)
    host.bang(8)
    this.loose.visible = true
    host.tell('You hit a fire hydrant', 'That happens. The water should stop in a second.', 4.5)
  }

  /** The jet over the broken pipe. */
  private jet(dt: number, power: number) {
    this.breath += dt * 210 * power
    const [x, z] = this.hit
    while (this.breath > 1) { this.breath--; const r = Math.random; this.water.spray.add(x + (r() - 0.5) * 0.2, 0.2, z + (r() - 0.5) * 0.2, (r() - 0.5) * 2.4, (11 + r() * 3.5) * power, (r() - 0.5) * 2.4, 0.16 + r() * 0.2, 2.6) }
  }
  private fizz(x: number, y: number, z: number, n: number, spread: number, size = 0.05) {
    for (let i = 0; i < n; i++) { const r = () => (Math.random() - 0.5) * 2 * spread; this.water.bubbles.add(x + r(), y + r() * 0.6, z + r(), r() * 1.5, 0.4 + Math.random(), r() * 1.5, size * (0.5 + Math.random()), 5 + Math.random() * 4) }
  }
  private often(dt: number, each: number) { return Math.random() < dt / each }

  update(dt: number, now: Now, host: Host) {
    const before = this.t, d = host.drive, { water, sea } = this
    this.t += dt
    this.clock += dt
    this.late = Math.min(0.1, this.late + dt)
    const { t } = this, passed = (s: number) => before < s && t >= s
    water.bubbles.update(dt, now.time, water.level)
    water.spray.update(dt, now.time, water.level)
    this.sting = Math.max(0, this.sting - dt)

    if (this.phase === 'flood') {
      const [x, z] = this.hit, k = Math.min(1, t / 3.1)
      this.jet(dt, Math.min(1, 0.55 + t * 0.3))
      // Up it goes, and down on the roof of somebody's afternoon
      this.loose.position.set(x + (this.from.x - x) * k * 0.8, 0.5 + 24 * k * (1 - k) * 1.0 + k * 0.3, z + (this.from.z - z) * k * 0.8 + k)
      this.loose.rotation.set(t * 7, t * 3, t * 5)
      if (passed(3.1)) { host.bang(6); this.loose.visible = false }
      this.roar = ease(t / 6)
      water.level = t < 1.6 ? -1 : t < 7.4 ? 0.03 + 2.4 * ease((t - 1.6) / 6.2) : 2.35 + (DEEP - 2.35) * ease((t - 7.4) / 6) ** 1.15
      // Cars float for a while. Not for long
      const wet = water.level, float = Math.max(0, wet - 0.62)
      this.y = t < 8.4 ? float : float * Math.max(0, 1 - (t - 8.4) / 2.2)
      this.pitch = (wet > 0.6 ? Math.sin(t * 1.7) * 0.05 : 0) - ease((t - 8.2) / 2) * 0.25
      this.roll = wet > 0.6 ? Math.sin(t * 1.3 + 1) * 0.07 : 0
      if (passed(4.8)) host.tell('It did not stop', 'The Pacific was on the other side of that pipe.', 5)
      host.shake(0.05 + this.roar * 0.12)
      if (t > FLOOD && !now.veil) {
        this.t = -9
        host.fade(() => { this.dive(host); host.film(true) })
      }
      return
    }
    this.roar *= Math.exp(-dt * 1.5)
    if (!sea) return
    this.vents(dt)
    if (this.phase === 'sink') {
      if (t < 0) return
      this.fold = ease((t - 1.5) / 2.2)
      this.y = 7.5 - 4.6 * ease(t / 4.4)
      this.pitch = -0.16 * Math.sin(Math.min(1, t / 4.4) * Math.PI)
      this.roll = 0.1 * Math.sin(t * 1.4) * (1 - t / SINK)
      if (passed(1.6)) host.bang(3)
      if (passed(2.6)) host.bang(2)
      if (t < 4) this.fizz(d.pose.x, this.y + 0.6, d.pose.z, this.often(dt, 0.02) ? 3 : 0, 0.9, 0.09)
      if (t > SINK) {
        this.phase = 'sub'
        this.t = 0
        this.speed = 3
        this.fresh = true
        host.film(false)
        host.tell('Your car is a submarine now', 'It was in the small print. Mind the whale, it has the right of way.', 8)
        host.hint(touch() ? 'Drive, rise and dive with the buttons. Follow the line north' : 'W to go, Space to rise, S to dive. Follow the line north')
      }
    } else if (this.phase === 'sub') this.sail(dt, now, host)
    else if (this.phase === 'out') this.leave(dt, t, passed, host)
    else if (this.phase === 'swim') this.swim(dt, now, host)
    else if (this.phase === 'pull' || this.phase === 'drain') this.unplug(dt, passed, now, host)
    const hero: Hero = this.empty ? this.me : { x: d.pose.x, y: this.y, z: d.pose.z, yaw: d.pose.yaw }
    this.kit.set(this.fold, d.pose, this.y, this.pitch, this.roll, dt, this.phase === 'sub' ? this.speed : 0, clamp(-this.turning, -1, 1), now.time)
    // At night somebody up there keeps a light on
    shared.uFilm.value.set(hero.x * 0.6 + this.seen.x * 0.4, hero.y + 6.5, hero.z * 0.6 + this.seen.z * 0.4, 55)
    sea.update(dt, this.clock, hero, this.seen, this.phase === 'drain' ? Math.min(1, t / (DRAIN - 4.6)) : 0, PLUG.z)
  }

  /** Under water, on Broadway. */
  private dive(host: Host) {
    this.phase = 'sink'
    this.t = this.clock = 0
    this.water.spray.clear()
    this.water.level = DEEP
    this.plug.all.visible = this.sea!.group.visible = true
    this.sea!.diver.object.visible = this.sea!.rider.object.visible = false
    this.plug.lid.position.set(0, 0, 0)
    this.loose.visible = false
    this.empty = false
    this.tank = 1
    host.drive.place(DOWN)
    host.drive.speed = 0
    host.hint(null)
    host.guide(Array.from({ length: 121 }, (_, i): P2 => [DOWN.x + ((FLAT.x - DOWN.x) * i) / 120, DOWN.z + ((FLAT.z - DOWN.z) * i) / 120]))
  }
  /** Moves something through the streets, and lets it slide along the houses. */
  private slip(p: { x: number; z: number }, dx: number, dz: number, m: number) {
    if (open(p.x + dx, p.z + dz, m)) { p.x += dx; p.z += dz; return true }
    if (open(p.x + dx, p.z, m)) p.x += dx
    else if (open(p.x, p.z + dz, m)) p.z += dz
    return false
  }
  private vents(dt: number) {
    for (const [x, z] of VENTS) if (Math.hypot(x - this.seen.x, z - this.seen.z) < 60 && this.often(dt, 0.045)) this.fizz(x, 0.3, z, 1, 0.28, 0.11)
  }

  private sail(dt: number, now: Now, host: Host) {
    const d = host.drive, p = { ...d.pose }, live = !now.veil
    this.tank = Math.max(0, this.tank - dt / BATTERY)
    const steer = live ? (now.left ? 1 : 0) - (now.right ? 1 : 0) : 0, rise = live ? (now.hand ? 1 : 0) - (now.brake ? 1 : 0) : 0
    this.speed += ((now.gas && live ? 13.5 : 1.2) - this.speed) * (1 - Math.exp(-dt * (now.gas ? 0.9 : 0.6)))
    this.turning += (steer * 1.05 - this.turning) * (1 - Math.exp(-dt * 3))
    this.lift += (rise * 5 - this.lift) * (1 - Math.exp(-dt * 2.2))
    p.yaw += this.turning * dt * Math.min(1, 0.45 + this.speed / 14)
    if (!this.slip(p, -Math.sin(p.yaw) * this.speed * dt, -Math.cos(p.yaw) * this.speed * dt, 11.6)) { if (this.speed > 5) { host.bang(3); host.shake(0.5) } this.speed *= Math.exp(-dt * 4) }
    this.y = clamp(this.y + this.lift * dt, 0.35, DEEP - 4)
    if ((this.y <= 0.35 && this.lift < 0) || (this.y >= DEEP - 4 && this.lift > 0)) this.lift = 0
    this.pitch += (Math.atan2(this.lift, Math.max(6, this.speed)) * 0.8 + Math.sin(now.time * 0.9) * 0.012 - this.pitch) * Math.min(1, dt * 3)
    this.roll += (this.turning * 0.26 + Math.sin(now.time * 0.7) * 0.015 - this.roll) * Math.min(1, dt * 3)
    d.pose = p
    d.speed = this.speed
    if (now.gas && this.often(dt, 0.05)) { const [bx, bz] = placeFrom(p, 0, -2.9); this.fizz(bx, this.y + 0.5, bz, 2, 0.25, 0.07) }
    if (this.said < 1 && this.t > 9) { this.said = 1; host.tell('Nobody honks down here', 'Speed limit: whatever the shark says.', 5) }
    const near = Math.abs(p.x) < 13 && p.z < FLAT.z + 6 && p.z > -372
    if ((near || this.tank <= 0) && !now.veil) {
      this.phase = 'out'
      this.t = -9
      host.hint(null)
      host.fade(() => this.stop(host))
    }
  }
  /** The battery is flat, right in front of LA Customs. */
  private stop(host: Host) {
    this.t = this.speed = this.lift = this.turning = 0
    this.tank = 0
    this.from = { x: FLAT.x, z: FLAT.z, yaw: 0.12 }
    host.drive.place(this.from)
    host.drive.speed = 0
    host.film(true)
    this.pitch = this.roll = 0
    this.y = 1.6
    Object.assign(this.me, { v: 0, up: 0, w: 0, pitch: 0, roll: 0 })
    host.tell('The battery is flat', 'Next charging station: 4,000 miles, and it is a coral reef.', 5)
  }
  private leave(dt: number, t: number, passed: (s: number) => boolean, host: Host) {
    if (t < 0) return
    const { me } = this, p = this.from
    this.y = 0.35 + 1.25 * (1 - ease(t / 1.6))
    if (passed(1.4)) { host.bang(3); this.fizz(p.x, 0.6, p.z, 26, 1.1, 0.07) }
    this.doors = ease((t - 1.5) / 0.7) * (1 - ease((t - 4.9) / 1.2))
    if (passed(2.3)) { const [x, z] = placeFrom(p, -1.0, 0.1); this.fizz(x, 1, z, 110, 0.75, 0.13); this.empty = true }
    // Out of the door and up, in a cloud of air
    if (t > 2.4) {
      const k = ease((t - 2.4) / 3.8), [x, z] = placeFrom(p, -0.9 - k * 1.9 + ease((t - 4.4) / 2) * 1.6, 0.1 + k * 3.4)
      const go = t > OUT - 1.5 ? 0 : Math.atan2(me.x - x, me.z - z)
      if (t > 2.5 && (t > OUT - 1.5 || Math.hypot(me.x - x, me.z - z) > 1e-4)) me.yaw += turnTo(me.yaw, go) * Math.min(1, dt * 5); else if (t < 2.6) me.yaw = p.yaw + 1.3
      Object.assign(me, { x, z, y: 0.95 + k * 1.75, v: 2.2, pitch: 0.4 * Math.sin(k * Math.PI), roll: 0 })
      this.pose(dt)
      if (this.often(dt, 0.06)) this.fizz(me.x, me.y + 0.3, me.z, 2, 0.15, 0.05)
    }
    if (passed(3.2)) host.tell('Your driver came prepared', 'The wetsuit was under the seat. So were the fins, and a sandwich.', 5)
    if (t > OUT) {
      this.phase = 'swim'
      this.t = this.said = 0
      this.tank = 1
      this.fresh = true
      host.film(false)
      host.hint(touch() ? 'Swim, rise and dive with the buttons. Find the plug at the next crossing' : 'Swim with W A D, Space to rise, S to dive. Find the plug at the next crossing')
      host.guide(Array.from({ length: 50 }, (_, i): P2 => [FLAT.x * (1 - i / 49), FLAT.z + ((PLUG.z + 3.6 - FLAT.z) * i) / 49]))
    }
  }
  /** Puts the body where the diver is. */
  private pose(dt: number, act?: (bone: (name: string) => Object3D) => void) {
    const { me } = this, { diver } = this.sea!, o = diver.object
    o.visible = true
    o.position.set(me.x, me.y, me.z)
    o.rotation.set(me.pitch, me.yaw, me.roll, 'YXZ')
    diver.mixer.update(dt * (0.32 + Math.min(1, Math.hypot(me.v, me.up) / 4.6) * 1.1))
    if (act) { o.updateMatrixWorld(true); act((name) => diver.bone(name)) }
    diver.settle()
  }

  private swim(dt: number, now: Now, host: Host) {
    const { me } = this, live = !now.veil, handle = Math.hypot(me.x - PLUG.x, me.z - PLUG.z, (me.y - PLUG.y) * 0.8), at = handle < 4.2
    this.y = 0.35
    host.drive.speed = 0
    this.tank = Math.max(0, this.tank - dt / AIR)
    const steer = live ? (now.left ? 1 : 0) - (now.right ? 1 : 0) : 0, rise = live ? (now.hand && !at ? 1 : 0) - (now.brake ? 1 : 0) : 0
    me.v += ((now.gas && live ? (at ? 1.4 : 5.2) : 0.35) - me.v) * (1 - Math.exp(-dt * 1.8))
    me.up += (rise * 3 - me.up) * (1 - Math.exp(-dt * 2.6))
    me.w += (steer * 1.75 - me.w) * (1 - Math.exp(-dt * 4))
    me.yaw += me.w * dt
    this.slip(me, -Math.sin(me.yaw) * me.v * dt, -Math.cos(me.yaw) * me.v * dt, 12.6)
    me.y = clamp(me.y + me.up * dt, 0.75, DEEP - 0.9)
    me.pitch += (Math.atan2(me.up, Math.max(2.4, me.v)) * 0.9 - me.pitch) * Math.min(1, dt * 4)
    me.roll += (me.w * 0.32 - me.roll) * Math.min(1, dt * 4)
    if (Math.sin(now.time * 1.9) > 0.55 && this.often(dt, 0.05)) { const [x, z] = placeFrom({ x: me.x, z: me.z, yaw: me.yaw }, 0, 0.85); this.fizz(x, me.y + 0.15, z, 2, 0.08, 0.045) }
    // Fresh air
    const vent = VENTS.some(([x, z]) => Math.hypot(x - me.x, z - me.z) < 1.9) || me.y > DEEP - 1.3
    if (vent) this.tank = Math.min(1, this.tank + dt * 0.45)
    if (vent && this.said < 1) { this.said = 1; host.tell('Fresh air', 'Straight from the subway. Come back whenever the tank runs low.', 5) }
    if (this.tank < 0.35 && this.said < 2) { this.said = 2; host.tell('Your air is running low', 'Swim into the bubbles that rise from the street, or up to the surface.', 6) }
    for (const s of this.sea!.sharks) {
      const q = s.object.position
      if (this.sting || Math.hypot(q.x - me.x, q.y - me.y, q.z - me.z) > 2) continue
      this.sting = 7
      this.tank = Math.max(0.05, this.tank - 0.18)
      me.up = -2.4; me.v = -2.5
      host.bang(5); host.shake(0.8)
      this.fizz(me.x, me.y, me.z, 40, 0.6, 0.08)
      host.tell('Sharks do not yield', 'It took a bite out of your air tank.', 5)
    }
    if (at) host.hint(touch() ? 'Press Rise to pull the plug' : 'Press Space to pull the plug')
    else if (this.t > 8) host.hint(handle > 40 ? 'Follow the line north to the plug' : 'Swim to the orange ring on the plug')
    this.pose(dt)
    if (at && now.hand && live) {
      this.phase = 'pull'
      this.t = 0
      // From the side where the diver is anyway
      this.hold = { ...me, side: me.z < PLUG.z ? 1 : 0 }
      host.hint(null)
      host.film(true)
      host.guide(null)
      return
    }
    if (this.tank <= 0 && live) {
      this.phase = 'faint'
      host.fade(() => {
        this.phase = 'swim'
        this.t = 9
        this.tank = 1
        this.said = 2
        this.fresh = true
        const [x, z] = placeFrom(this.from, -2, 3)
        Object.assign(me, { x, z, y: 2.6, yaw: 0, v: 0, up: 0, w: 0, pitch: 0, roll: 0 })
        host.tell('You ran out of air', 'A dolphin carried you back to the car. It also left a full tank, and a parking ticket.', 7)
      })
    }
  }

  /** Both hands on the ring, both fins on the steel, and three hard pulls. Then the plug gives way, all at once. */
  private heave(dt: number, t: number, passed: (s: number) => boolean, host: Host) {
    const { me, water, plug: { lid } } = this, from = this.hold
    if (!from) return
    const out = Math.max(0, t - POP), away = Math.max(0, t - LET), yaw = from.side * Math.PI, c = Math.cos(yaw), near = ease(t / 1.05)
    // How hard the pull is: up quickly, held for a moment, and back down
    const pull = PULLS.reduce((sum, s, i) => sum + (i === 2 ? ease((t - s) / 0.4) : ease((t - s) / 0.3) * (1 - ease((t - s - 0.62) / 0.3))), 0), shiver = out ? 0 : pull * Math.sin(t * 47) * 0.006
    // The plug: it gives a little with each pull, jumps, and sinks next to the drain
    const jump = 2.5 * ease(out / 1.1), fall = ease(away / 1.7)
    lid.position.set(-1.9 * fall * c, (out ? 0.09 + jump * (1 - fall) + 0.5 * fall : pull * (0.03 + 0.03 * PULLS.filter((s) => t > s).length)), 0.5 * fall * c)
    lid.rotation.set((out ? 0.5 * ease(out / 0.8) + 1.2 * fall : pull * -0.05) * c, 0, out ? 0.35 * Math.sin(out * 3) * (1 - fall) + 1.3 * fall : shiver)
    lid.updateMatrixWorld(true)
    const ring = (x: number, y: number, z: number) => new Vector3(x * c, y, z * c).applyMatrix4(lid.matrixWorld)
    const spot = (x: number, y: number, z: number) => new Vector3(PLUG.x + x * c, y, PLUG.z + z * c), way = (x: number, y: number, z: number) => new Vector3(x * c, y, z * c).normalize()

    // Where the hips are, and how upright the back is
    const grip = ring(0, RING.y, 0), stand = spot(0, 0.72 + pull * 0.22, 0.62 - pull * 0.17), lean = 0.95 + pull * 0.25, float = ease(out / 0.35)
    const hip = stand.lerp(new Vector3(grip.x, grip.y - 0.42, grip.z).add(way(0, 0, 1).multiplyScalar(0.5)), float), up = lean + (1.25 - lean) * float
    const s = Math.sin(up), k = Math.cos(up), pose = { x: hip.x, y: hip.y - (0.08 * k + 0.2 * s), z: hip.z - (0.08 * s - 0.2 * k) * c }
    if (!away) {
      Object.assign(me, { v: 1.2 * (1 - near) + float * 4, up: 0, pitch: from.pitch + (up - from.pitch) * near, roll: from.roll * (1 - near) + shiver, yaw: from.yaw + turnTo(from.yaw, yaw) * near })
      for (const n of ['x', 'y', 'z'] as const) me[n] = from[n] + (pose[n] - from[n]) * near
    } else {
      // The water takes the diver along, round and round
      const a = 0.9 + 1.4 * away * away, r = 0.75 + 1.5 * ease(away / 0.8) - 0.9 * ease((away - 0.9) / 1.4), l = ease(away / 0.5)
      const goal = { x: PLUG.x + Math.sin(a) * r * c, y: 2.5 - 1.1 * ease((away - 0.5) / 1.8), z: PLUG.z + Math.cos(a) * r * c }
      for (const n of ['x', 'y', 'z'] as const) me[n] = pose[n] + (goal[n] - pose[n]) * l
      Object.assign(me, { v: 5, up: 0, pitch: up + (0.15 - up) * l, yaw: yaw + (a - 0.9 - Math.PI / 2 * l), roll: 0.7 * l + Math.sin(away * 9) * 0.25 * l })
    }
    const arms = ease((t - 0.45) / 0.6) * (1 - ease(away / 0.25)), legs = ease((t - 0.55) / 0.6) * (1 - float)
    this.pose(dt, (bone) => {
      // Eyes on the ring
      twist(bone('neck'), new Quaternion().setFromAxisAngle(way(-1, 0, 0), 0.4 * arms)); twist(bone('head'), new Quaternion().setFromAxisAngle(way(-1, 0, 0), 0.35 * arms))
      for (const [n, side] of [['l', -1], ['r', 1]] as const) {
        const part = (name: string) => bone(`${n}_${name}`), at = (name: string) => new Vector3().setFromMatrixPosition(part(name).matrixWorld)
        // Feet flat on the steel, turned out so that the fins pass the plug
        const ankle = part('ankle'), flat = me.yaw, wide = new Vector3(Math.cos(flat), 0, -Math.sin(flat)).applyQuaternion(ankle.getWorldQuaternion(new Quaternion()).invert())
        reach(part('leg'), part('knee'), part('ankle'), spot(side * 0.34, 0.24, 0.86), way(side * 0.75, 0.25, -0.8), legs)
        if (legs) lay(ankle, at('toe').sub(at('ankle')), wide.applyQuaternion(ankle.getWorldQuaternion(new Quaternion())), way(side * 0.72, -0.12, -0.7), way(0.7, 0, side * 0.72), legs)
        // Hands over the top of the ring, with the fingers around it
        const a = 0.56, bar = ring(side * Math.sin(a) * RING.r, RING.y + Math.cos(a) * RING.r, 0), tube = ring(side * Math.cos(a), -Math.sin(a), 0).sub(ring(0, 0, 0)).normalize(), ahead = ring(0, 0, -1).sub(ring(0, 0, 0)).addScaledVector(new Vector3(0, 1, 0), -0.25).normalize()
        reach(part('shoulder'), part('elbow'), part('wrist'), bar.clone().addScaledVector(ahead, -0.1).add(new Vector3(0, 0.045, 0)), way(side, -0.55, 0.35), arms)
        if (!arms) continue
        lay(part('wrist'), at('middle').sub(at('wrist')), at('pinky').sub(at('index')), ahead, tube, arms)
        const curl = new Quaternion().setFromAxisAngle(way(-1, 0, 0), 0.75 * arms)
        for (const f of ['index', 'middle', 'ring', 'pinky']) for (const j of ['', '1', '2']) twist(part(f + j), curl)
      }
    })

    // Every pull squeezes some air out under the edge
    for (const s of PULLS) {
      if (passed(s + 0.12)) { host.bang(2.5); host.shake(0.3) }
      if (t > s + 0.1 && t < s + 0.6 && this.often(dt, 0.03)) { const a = Math.random() * Math.PI * 2; this.fizz(PLUG.x + Math.cos(a) * 0.66, 0.3, PLUG.z + Math.sin(a) * 0.66, 3, 0.12, 0.05) }
    }
    if (passed(POP)) {
      host.bang(9)
      host.shake(0.8)
      this.fizz(PLUG.x, 0.5, PLUG.z, 130, 0.9, 0.1)
      host.tell('You pulled the plug', 'On all of Los Angeles.', 4.5)
    }
    if (out && this.often(dt, 0.03)) this.fizz(PLUG.x, 0.4 + jump * 0.6, PLUG.z, 2, 0.8, 0.07)
    if (out > 0.6) host.shake(0.2)
    water.whirl(ease((out - 0.3) / 2.2), PLUG.x, PLUG.z)
  }

  /** The plug is out: first a pop, then the whole ocean. */
  private unplug(dt: number, passed: (s: number) => boolean, now: Now, host: Host) {
    const { t, water, plug: { lid } } = this
    if (this.phase === 'pull') {
      this.heave(dt, Math.max(0, t), passed, host)
      if (t > GONE && !now.veil) {
        this.t = -9
        host.fade(() => {
          this.phase = 'drain'
          this.t = 0
          this.empty = false
          this.hold = null
          this.sea!.diver.object.visible = false
          lid.visible = false
          this.from = { x: 1.85, z: -366, yaw: 0 }
          host.drive.place(this.from)
          host.film(true)
        })
      }
      return
    }
    if (t < 0) return
    const down = ease((t - 1.2) / (DRAIN - 5.6))
    water.level = t > DRAIN - 4.3 ? -1 : DEEP * (1 - down) - 0.3 * down
    water.whirl(water.level > 1.5 ? ease(t / 1) : 0, PLUG.x, PLUG.z)
    this.roar = Math.min(1, t / 2) * (1 - ease((t - DRAIN + 5) / 2))
    // The car sinks with the surface and lands on its wheels
    this.y = clamp(water.level - 0.7, 0, 9)
    this.fold = 1 - ease((t - DRAIN + 6.6) / 1.6)
    this.pitch = this.y > 0.1 ? Math.sin(t * 1.9) * 0.06 : this.pitch * Math.exp(-dt * 6)
    this.roll = this.y > 0.1 ? Math.sin(t * 1.4) * 0.08 : this.roll * Math.exp(-dt * 6)
    if (t < DRAIN - 5) host.shake(0.16)
    if (passed(DRAIN - 4.6)) { host.bang(5); for (let i = 0; i < 60; i++) { const a = Math.random() * 6.3; water.spray.add(this.from.x + Math.cos(a), 0.5, this.from.z + Math.sin(a) * 2, Math.cos(a) * 3, 2 + Math.random() * 2, Math.sin(a) * 3, 0.12, 1.2) } }
    // Somebody stayed on the hood
    const { rider } = this.sea!, [x, z] = placeFrom(this.from, 0.1, 1.72)
    rider.object.visible = t > DRAIN - 5.4
    rider.object.scale.setScalar(0.62)
    rider.object.position.set(x, this.y + this.hood - 0.04, z)
    rider.object.rotation.set(0, Math.PI + 0.5 + Math.sin(t * 0.8) * 0.4, 0)
    rider.mixer.update(dt * 1.6)
    rider.settle()
    if (t > DRAIN) {
      host.over()
      host.tell('Los Angeles is dry again', 'The water bill is $4.2 million. The crab on your hood says it was worth it.', 10)
    }
  }
  /** How high the hood of this car is, from the engine. */
  hood = 0.8

  shot(pose: Pose, tall: boolean): Shot | null {
    const { t, eye, look } = this, wide = tall ? 1.3 : 1, w = this.water.level
    const s = this.view(pose, tall, wide, t, w)
    if (s) { this.seen.set(...s.eye); this.fresh = true; return s }
    // Behind the submarine, or behind the diver
    const { me } = this, swim = this.empty, yaw = swim ? me.yaw : pose.yaw, y = swim ? me.y : this.y + 0.8, x = swim ? me.x : pose.x, z = swim ? me.z : pose.z
    const back = (swim ? 4.3 : 7.6) * wide, high = swim ? 1.15 : 2.1, a = yaw + this.peek.yaw, up = (swim ? me.pitch : this.pitch) * 0.6
    let r = back
    while (r > 1.4 && !open(x + Math.sin(a) * r, z + Math.cos(a) * r, 13.6)) r -= 0.15
    const to: [number, number, number] = [x + Math.sin(a) * r, clamp(y + high + this.peek.pitch * 6 - Math.sin(up) * r, 0.55, w - 0.5), z + Math.cos(a) * r], at: [number, number, number] = [x - Math.sin(a) * 3, y + 0.35 + Math.sin(up) * 2, z - Math.cos(a) * 3]
    const k = this.fresh ? 1 : 1 - Math.exp(-this.late * 5)
    this.late = 0
    this.fresh = false
    eye.lerp(this.tmp.set(...to), k)
    look.lerp(this.tmp.set(...at), this.fresh ? 1 : Math.min(1, k * 1.7))
    this.seen.copy(eye)
    return { eye: [eye.x, eye.y, eye.z], look: [look.x, look.y, look.z], fov: (tall ? 78 : 62) + (swim ? 0 : Math.min(1, this.speed / 14) * 8) }
  }
  /** Time since the camera last moved. */
  private late = 0
  private readonly tmp = new Vector3()
  private view(p: Pose, tall: boolean, wide: number, t: number, w: number): Shot | null {
    const { from, me } = this, fov = tall ? 74 : 56
    if (this.phase === 'flood') {
      const [hx, hz] = this.hit, [dx, dz] = offset(hx, hz), avenue = Math.abs(dx) < Math.abs(dz), side = Math.sign(avenue ? dx : dz) || 1
      // Across the street, then along it, then from above while it fills up
      const spot = (across: number, along: number): P2 => (avenue ? [hx - dx + side * across, hz + along] : [hx + along, hz - dz + side * across])
      if (t < 4.6) { const [x, z] = spot(-3.5 * wide, 9 - t * 0.6); return { eye: [x, 1.1 + t * 0.12, z], look: [(hx + from.x) / 2, 2.6 + Math.sin(Math.min(1, t / 3.1) * Math.PI) * 1.6, (hz + from.z) / 2], fov: fov + 8 } }
      if (t < 8.6) { const [x, z] = spot(-1, 13 * wide); return { eye: [x, Math.max(1.3, w + 0.55), z], look: [from.x, Math.max(0.9, w - 0.1) + 0.4, from.z], fov } }
      // The camera waits up here until the water gets to it
      const k = ease((t - 8.6) / 6), [x, z] = spot(-2, 46 - k * 8), [lx, lz] = spot(1, -30)
      return { eye: [x, dip(Math.max(20 + k * 13.2, w + 0.8 - ease((t - 13.2) / 1) * 3), w), z], look: [lx, 6 + k * 23, lz], fov: fov + 10 }
    }
    if (this.phase === 'sink') {
      const k = ease(t / SINK), a = -2.35 + k * 1.5, r = (5.4 + k * 1.2) * wide
      return { eye: [p.x + Math.sin(a) * r, this.y - 0.5 + k * 1.9, p.z + Math.cos(a) * r], look: [p.x, this.y + 0.55, p.z], fov: tall ? 66 : 50 }
    }
    if (this.phase === 'out') {
      const [ex, ez] = placeFrom(from, -4.4 * wide + ease((t - 3) / 3) * 0.6, 4.4 * wide - ease((t - 3.4) / 3) * 5.5), [lx, lz] = placeFrom(from, -0.6, 0.3), k = ease((t - 2.8) / 2)
      return { eye: [ex, 1.5 + ease((t - 3) / 3) * 1.3, ez], look: [lx + (me.x - lx) * k * (this.empty ? 1 : 0), 0.95 + (Math.max(0, me.y) - 0.95) * k * (this.empty ? 1 : 0), lz + (me.z - lz) * k * (this.empty ? 1 : 0)], fov: tall ? 68 : 52 }
    }
    if (this.phase === 'pull' && this.hold) {
      const c = this.hold.side ? -1 : 1, out = Math.max(0, t - POP - 0.15), at = (x: number, y: number, z: number): [number, number, number] => [PLUG.x + x * c, y, PLUG.z + z * c]
      // Close, from across the ring. Then back, when the plug comes out
      if (t < PULLS[2] - 0.1) { const k = ease(t / 3.4); return { eye: at((2.5 - k * 0.5) * wide, 1.35 + k * 0.25, (-1.25 - k * 0.35) * wide), look: at(0, 1.0, 0.42), fov: tall ? 62 : 48 } }
      if (!out) return { eye: at(1.35 * wide, 0.75, -1.75 * wide), look: at(0, 1.15, 0.4), fov: tall ? 66 : 52 }
      const k = ease(out / 3.4)
      return { eye: at((4.6 + k * 1.4) * wide, 2.2 + k * 2.3, (-3.4 - k) * wide), look: at(0, 1.9 - k * 0.3, 0.2), fov: tall ? 72 : 58 }
    }
    if (this.phase === 'drain') {
      if (t < DRAIN - 4.9) { const k = ease(t / 7); return { eye: [PLUG.x + 7 - k * 3, 21 - k * 12, PLUG.z + 31 - k * 5], look: [PLUG.x, 9 - k * 6, PLUG.z], fov: fov + 14 } }
      const k = ease((t - DRAIN + 4.9) / 4.6), [x, z] = placeFrom(from, 1.9 * wide, 4.4 * wide - k * 0.9)
      return { eye: [x, 1.45 - k * 0.15, z], look: [placeFrom(from, 0, 1.1 + k * 0.3)[0], this.hood + 0.05, placeFrom(from, 0, 1.1 + k * 0.3)[1]], fov: tall ? 56 : 42 }
    }
    return null
  }

  override reset() {
    super.reset()
    this.phase = null
    this.empty = false
    this.fold = this.doors = this.roar = this.breath = 0
    this.hold = null
    this.tank = 1
    shared.uFilm.value.w = 0
    this.water.off()
    this.kit.group.visible = this.loose.visible = this.plug.all.visible = false
    this.plug.lid.visible = true
    this.plug.lid.position.set(0, 0, 0)
    this.plug.lid.rotation.set(0, 0, 0)
    if (this.sea) { this.sea.group.visible = false; this.sea.diver.object.visible = this.sea.rider.object.visible = false }
  }
}
