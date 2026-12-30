import { AdditiveBlending, CylinderGeometry, DoubleSide, Mesh, PlaneGeometry, ShaderMaterial, TextureLoader, Vector3, SRGBColorSpace, type Group, type Object3D } from 'three'
import { Adventure, Air, ease, type Host, type Now } from './adventure'
import { gltf } from './assets'
import { Blast } from './blast'
import { draft } from './buildings'
import { seeded } from './build'
import { Cat } from './cat'
import { inside, SCHOOL, type P2, type Rect } from './map'
import type { Drive, Pose } from './physics'
import type { Shot } from './quake'
import { createRoom, DESK, DOCK, HALF, K, SOFA, STEAM, THROW, TOY, TRAPS, under, X, type Room } from './room'
import { COMMON, END, shared } from './shared'
import { WASH, Wash } from './wash'
import { Drops } from './water'

type Phase = 'in' | 'arrive' | 'desk' | 'wake' | 'floor' | 'start' | 'caught' | 'grow' | 'out'
type Mood = 'sleep' | 'stalk' | 'crouch' | 'leap' | 'rest' | 'swipe' | 'startled' | 'hop' | 'flee' | 'cower' | 'still'
/** Seconds: into the wash, out of the toy one, the cat wakes up, the robot starts, the car grows, and home. */
const ENTER = 3.4, ARRIVE = 7.4, WAKE = 5.2, STARTUP = 3.6, GROW = 6.2, OUT = 6
/** How long the robot cleans, and how far its edge is from its middle. */
const CLEAN = 13, ROUND = 7
const GRAVITY = 15
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const near = (a: number, b: number, k: number, dt: number) => b + (a - b) * Math.exp(-k * dt)
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
/** Which way to look to see something that is dx, dz away. */
const towards = (dx: number, dz: number) => Math.atan2(-dx, -dz)
const area = (x0: number, x1: number, z0: number, z1: number): Rect => ({ x0: X + x0, x1: X + x1, z0, z1 })
/** What a cat walks around, on the floor. */
const LARGE: Rect[] = [
  area(-146, -42, -108, 20), area(DESK.x0 - 2, DESK.x1 + 2, DESK.z0 - 2, HALF.z), area(SOFA.x0, SOFA.x1, SOFA.z0, SOFA.z1), area(THROW.x0, THROW.x1, THROW.z0, THROW.z1), area(0, 48, -41, -19), area(60, 148, 106, HALF.z), area(-160, -128, 4, 48),
  area(124, 160, -100, -42), area(98, 126, 24, 52), area(75, 101, 71, 93), area(-13, 1, 33, 43), area(140, 160, -18, 2), area(51, 65, -120, -104), area(139, 160, -128, -108), area(-22, -6, -132, -114),
]
/** Free places on the floor, where it can land. */
const OPEN: P2[] = [[14, 22], [84, 10], [90, -60], [40, -70], [-20, -60], [20, -100], [92, 40], [100, -116], [-60, -120], [-100, 34], [-60, 34], [10, 5]].map(([x, z]) => [X + x, z])
const REST: Pose = { x: X + 44, z: 21, yaw: 0 }

const pillar = () => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 0 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
  vertexShader: 'varying vec2 vUv; varying vec3 vN, vE; void main() { vUv = uv; vec4 v = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vE = v.xyz; gl_Position = projectionMatrix * v; }',
  fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vN, vE; uniform float uPower; void main() { float soft = abs(dot(normalize(vN), normalize(vE))), k = pow(1.0 - vUv.y, 1.6) * soft * soft * (0.75 + 0.25 * sin(vUv.y * 40.0 - uTime * 4.0)); gl_FragColor = vec4(vec3(1.0, 0.62, 0.16) * k * uPower * 0.3, 1.0); ${END} }`,
})
/** Where the cat is going to come down. */
const target = () => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 0 } }, transparent: true, depthWrite: false,
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `${COMMON} varying vec2 vUv; uniform float uPower; void main() { float r = length(vUv), a = atan(vUv.y, vUv.x), ring = smoothstep(0.86, 0.9, r) * smoothstep(1.0, 0.96, r) * step(0.35, fract(a * 1.9099 + uTime * 0.7)), in_ = smoothstep(1.0, 0.1, r); vec3 c = mix(vec3(0.05, 0.01, 0.0), vec3(1.6, 0.22, 0.05), ring); gl_FragColor = vec4(c, max(ring, in_ * 0.55) * uPower); ${END} }`,
})

/** The car comes out of the wash a little smaller than it went in. */
export class Small extends Adventure {
  private phase: Phase | null = null
  private t = 0
  private time = 0
  private asked = false
  private ready = false
  private room?: Room
  private cat?: Cat
  private readonly wash = new Wash()
  private readonly rand = seeded(12)
  private readonly dust = new Blast(120)
  private readonly drops = new Drops(1)
  private readonly mark = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), target())
  private readonly beacon = new Mesh(new CylinderGeometry(6, 6, 90, 40, 1, true).translate(0, 45, 0), pillar())
  /** What is solid, with a rectangle around each to find it quickly. */
  private near: { rect: Rect; box: P2[]; y0: number; y1: number; top?: (x: number, z: number) => number; soft?: boolean }[] = []
  private readonly air: Air = new Air(GRAVITY, (x, z): number => this.height(x, z, this.air.y))
  /** What is left of the car, and how long nothing can hurt it. */
  private hull = 1
  private safe = 0
  private caught = 0
  private falls = 0
  /** Knocked through the room, until it has wheels on the ground again. */
  private toss: { vx: number; vz: number; spin: number; t: number } | null = null
  private flown = false
  /** The cat. */
  private mood: Mood = 'sleep'
  private moodT = 0
  private cool = 0
  private shy = 0
  private readonly from = new Vector3()
  private readonly to = new Vector3()
  private fly = 1
  private arc = 6
  private next: Mood = 'rest'
  private lastSeen = 0
  private hits = 0
  /** The robot: 0 waits, 1 cleans, 2 goes home, 3 is done. */
  private robot = 0
  private robotT = 0
  private rv = 0
  private told = 0
  private due = 0
  private bounced = 0
  private wasLevel = 30

  constructor(private readonly show: (thing: Object3D) => Promise<void>, private readonly door: (open: boolean) => void) {
    super()
    this.mark.renderOrder = 9
    this.mark.visible = this.beacon.visible = false
    this.beacon.renderOrder = 8
    this.beacon.frustumCulled = false
    this.group.add(this.wash.group, this.mark, this.beacon, this.dust.mesh, this.drops.points)
    this.reset()
  }

  override present(_free: boolean, x: number, z: number) {
    const w = this.wash.group
    w.visible = this.phase === null || this.phase === 'in' || this.phase === 'out'
    if (this.phase === null && w.visible && x > 60 && x < 400 && Math.abs(z - WASH.z) < 130) this.wash.update(Math.min(0.05, shared.uTime.value - this.time || 0), shared.uTime.value)
    if (this.phase === null) this.time = shared.uTime.value
    // The room is built for those who come down this street
    if (!this.asked && x > 60 && x < 400 && Math.abs(z - WASH.z) < 25) this.build()
  }
  private build() {
    this.asked = true
    void (async () => {
      const base = import.meta.env.BASE_URL, [sheet, models, body, street] = await Promise.all([draft(`${base}textures/room.webp`, true, 2), gltf.loadAsync(`${base}models/small.glb`), gltf.loadAsync(`${base}models/cat.glb`), new TextureLoader().loadAsync(`${base}textures/outside.webp`)])
      street.colorSpace = SRGBColorSpace
      const room = createRoom(sheet, models.scene as unknown as Group, street), cat = new Cat(body.scene, K)
      this.near = room.blocks.map((b) => { const xs = b.box.map((p) => p[0]), zs = b.box.map((p) => p[1]); return { ...b, rect: { x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) } } })
      this.room = room
      this.cat = cat
      this.nap()
      cat.update(0)
      cat.object.visible = true
      room.era.group.add(cat.object)
      await this.show(room.era.group)
      this.group.add(cat.object)
      cat.object.visible = false
      this.ready = true
    })()
  }
  private nap() {
    const { cat, room } = this
    if (!cat || !room) return
    const a = room.asleep
    cat.place(X + a.x, a.z, a.yaw, DESK.y).settle('loaf')
    cat.lid = 1; cat.speed = cat.leap = cat.wiggle = cat.watch = cat.reach = cat.paw = cat.tilt = 0
    this.set('sleep')
  }

  watch(_dt: number, d: Drive) {
    const p = d.pose
    return p.x > 165.5 && Math.abs(p.z - WASH.z) < 6.6 && Math.sin(p.yaw) < -0.75 && d.speed > 0.5
  }
  begin(host: Host) {
    if (!this.asked) this.build()
    this.phase = 'in'
    this.t = this.caught = this.falls = this.told = this.robot = this.robotT = this.hits = this.bounced = 0
    this.hull = 1
    this.own = this.holds = true
    host.evacuate()
    host.film(true)
  }
  override heard() {
    const { cat } = this
    if (!cat || this.shy > 0 || (this.phase !== 'floor' && this.phase !== 'desk')) return
    if (this.mood === 'sleep') { this.lastSeen = 99; return }
    if (this.mood !== 'stalk' && this.mood !== 'crouch' && this.mood !== 'rest' && this.mood !== 'swipe') return
    this.shy = 9
    this.cry = 'hiss'
    this.set('startled')
  }

  private go(phase: Phase) { this.phase = phase; this.t = 0 }
  private set(m: Mood) { this.mood = m; this.moodT = 0 }

  /* --------------------------------------------------- what is solid here */

  /** The highest thing below `y` that carries a car. */
  private height(x: number, z: number, y: number): number {
    let h = 0
    for (const b of this.near) {
      if (b.y1 <= h || !inside(b.rect, x, z) || !within(b.box, x, z)) continue
      const top = b.top ? b.top(x, z) : b.y1
      if (top <= y + 1.1 && top > h) h = top
    }
    return h
  }
  override floor = (x: number, z: number) => (this.inRoom ? this.height(x, z, Math.max(this.y, 0) + 1.2) : 0)
  private get inRoom() { return this.phase !== null && this.phase !== 'in' && this.phase !== 'out' }
  /** Only what stands as high as the car is in its way. */
  private walls(p: Pose) {
    const era = this.room!.era, y = this.y
    era.close.length = era.solids.length = 0
    for (const b of this.near) {
      const { rect: r } = b, cx = clamp(p.x, r.x0, r.x1), cz = clamp(p.z, r.z0, r.z1), far = Math.max(Math.abs(cx - p.x), Math.abs(cz - p.z))
      if (far > 16 || b.y0 > y + 1.5) continue
      const top = b.top ? b.top(cx, cz) : b.y1
      if (top <= y + 1.1) continue
      if (far < 6) era.close.push(b.box)
      if (top > y + 2.4) era.solids.push(r)
    }
    const v = this.room!.vacuum.position
    if (y < 2.5) era.close.push(Array.from({ length: 10 }, (_, i): P2 => [v.x + X + Math.cos(i * 0.6283) * ROUND, v.z + Math.sin(i * 0.6283) * ROUND]))
  }

  /* ------------------------------------------------------------ the story */

  update(dt: number, now: Now, host: Host) {
    this.t += dt
    this.time = now.time
    const d = host.drive
    this.dust.update(dt)
    this.drops.update(dt, now.time, 200)
    switch (this.phase) {
      case 'in': return this.enter(dt, now, host)
      case 'arrive': if (!now.veil) this.arrive(host); break
      case 'wake': this.wake(dt, host); break
      case 'start': this.startup(host); break
      case 'caught': this.carry(dt, now, host); break
      case 'grow': this.grow(dt, now, host); break
      case 'out': return this.out(dt, host)
      default: if (!now.veil) this.play(dt, now, host)
    }
    if (!this.room || !this.cat || !this.inRoom) return
    this.clean(dt, host)
    this.fling(dt)
    if (this.phase !== 'caught') this.hunt(dt, d, host)
    else this.cat.update(dt)
    this.finish(d)
  }
  /** What the light, the marks and the shadows need to know. */
  private finish(d: Drive) {
    const { cat, room } = this
    under.uToy.value.set(d.pose.x, d.pose.z, d.pose.yaw, this.size === 1 ? this.y : -99)
    under.uPaws.value.set(cat!.x, cat!.z, cat!.yaw, cat!.y - (cat!.leap > 0.1 ? 20 : 0))
    const goal = this.phase === 'floor' ? (this.robot === 0 ? DOCK : this.robot >= 2 ? STEAM : null) : null
    this.beacon.visible = !!goal
    if (goal) {
      const far = Math.hypot(X + goal.x - d.pose.x, goal.z - d.pose.z)
      this.beacon.position.set(X + goal.x, 0, goal.z)
      this.beacon.scale.set(goal === DOCK ? 1.35 : 1, 1, goal === DOCK ? 1.35 : 1)
      ;(this.beacon.material as ShaderMaterial).uniforms.uPower.value = clamp((far - 12) / 30, 0, 1)
    }
    room!.light.value = this.robot === 1 || (this.phase === 'start' && this.t > 0.5) ? 1 : 0
    if (this.robot >= 2) this.steam(STEAM.x, 11.5, STEAM.z)
  }
  private steam(x: number, y: number, z: number) {
    this.due += 0.4
    while (this.due > 1) { this.due--; this.dust.puff(X + x + (this.rand() - 0.5) * 0.6, y, z + (this.rand() - 0.5) * 0.6, [(this.rand() - 0.5) * 2.4, -7 - this.rand() * 3, (this.rand() - 0.5) * 2.4], 3.2 + this.rand() * 1.5, 1.5 + this.rand() * 0.7, -1) }
  }

  private enter(dt: number, now: Now, host: Host) {
    const { t, wash } = this, d = host.drive, p = d.pose
    d.speed = near(d.speed, p.x > WASH.x - 6 ? 2.1 : 6.5, 2.4, dt)
    d.pose = { x: Math.min(WASH.x + 3.4, p.x + d.speed * dt), z: near(p.z, WASH.z, 2, dt), yaw: p.yaw + turnTo(p.yaw, -Math.PI / 2) * Math.min(1, dt * 4) }
    const into = clamp((d.pose.x - WASH.x + 4.4) / 5, 0, 1)
    if (d.pose.x >= WASH.x + 3.4) d.speed = 0
    // The hand climbs into the red, and the car takes that personally
    wash.heat = near(wash.heat, into > 0.05 ? 1 : 0.35, 1.5, dt)
    wash.foam = near(wash.foam, into > 0 ? 1 : 0.15, 2, dt)
    wash.push = near(wash.push, into > 0.05 && into < 0.98 ? 0.75 : 0, 5, dt)
    wash.update(dt, now.time)
    const k = clamp((d.pose.x - WASH.x + 2.4) / 4, 0, 1)
    this.size = 1 - 0.72 * ease(k) + 0.07 * Math.sin(t * 19) * k * (1 - k) * 4
    this.y = 0.13 * ease((d.pose.x - 169) / 2)
    this.hum = 0.5 * k
    if (this.told < 1 && k > 0.12) { this.told = 1; this.cry = 'squeak' }
    if (t > ENTER && k > 0.85 && !now.veil && this.ready) host.fade(() => {
      const { room } = this, start = room!.era.start
      this.cry = 'squeak'
      this.size = 1
      this.hum = 0
      this.nap()
      this.cat!.object.visible = true
      for (const b of room!.bits) { b.on = false; b.home.decompose(b.body.position, b.body.quaternion, b.body.scale) }
      room!.vacuum.position.set(DOCK.x, 0, DOCK.z)
      room!.vacuum.rotation.y = towards(1, 0.75)
      host.travel(room!.era, start)
      wash.calm()
      this.go('arrive')
      this.arrive(host)
    })
  }

  /** Out of a toy, and into a room that has no end. */
  private arrive(host: Host) {
    const { t } = this, d = host.drive, k = ease((t - 0.7) / 3.2), x = X + TOY.x - 4 + 17.5 * k
    d.pose = { x, z: TOY.z, yaw: -Math.PI / 2 }
    d.speed = t > 0.7 && t < 3.9 ? 5.5 : 0
    this.y = DESK.y
    if (t < 3 && this.rand() < 0.5) this.drops.add(X + TOY.x + 8, DESK.y + 0.5 + this.rand() * 3.5, TOY.z + (this.rand() - 0.5) * 6, 1 + this.rand() * 4, 1, (this.rand() - 0.5) * 2, 0.12 + this.rand() * 0.3, 2.4)
    if (t < ARRIVE) return
    this.go('desk')
    this.own = this.holds = false
    d.place(d.pose)
    this.air.start(d.pose)
    this.air.y = DESK.y
    this.wasLevel = DESK.y
    this.safe = 1
    host.film(false)
    host.tell('Smaller than advertised', 'Welcome to the front desk of your own driving school. You are five inches long. The water was a little too hot.', 9)
    host.hint('Cross the desk. And quietly, please')
  }

  /** Driving, falling, bouncing, and running into things. */
  private play(dt: number, now: Now, host: Host) {
    const d = host.drive, { air } = this, room = this.room!
    this.safe = Math.max(0, this.safe - dt)
    this.shy = Math.max(0, this.shy - dt)
    if (this.toss) this.tumble(dt, d)
    const before = this.wasLevel, drop = air.update(dt, d.pose, this.toss ? 0 : d.speed)
    this.y = air.y
    if (!this.toss) {
      this.pitch = air.pitch
      this.roll = near(this.roll, 0, 6, dt)
      // Nobody steers in the air
      const flying = air.time > 0.18
      if (flying !== this.flown) { this.flown = flying; this.own = flying; if (!flying) { const s = d.speed; d.place(d.pose); d.speed = s } }
      if (flying) {
        const p = d.pose, nx = p.x - Math.sin(p.yaw) * d.speed * dt, nz = p.z - Math.cos(p.yaw) * d.speed * dt
        if (this.free(nx, nz)) d.pose = { x: nx, z: nz, yaw: p.yaw }
        else { d.speed *= -0.25; host.bang(3) }
      }
    }
    if (air.time === 0) this.wasLevel = air.y
    if (drop > 5) {
      const on = this.near.find((b) => b.soft && Math.abs(b.y1 - air.y) < 0.4 && within(b.box, d.pose.x, d.pose.z))
      for (let i = 0; i < 10; i++) { const a = i * 0.63; this.dust.puff(d.pose.x + Math.cos(a), air.y + 0.3, d.pose.z + Math.sin(a), [Math.cos(a) * 5, 1, Math.sin(a) * 5], 1.6, 0.8, 0) }
      if (on && drop > 7) {
        air.up = Math.min(13, drop * 0.62)
        air.y += 0.05
        this.cry = 'boing'
        if (!this.bounced++) host.tell('Suspension test: passed', 'That sofa has been in the waiting area since 1994. It has never been this useful.', 5)
      } else {
        host.bang(Math.min(8, drop * 0.35)); host.shake(Math.min(0.9, drop * 0.04))
        if (before - air.y > 12 && !this.toss) { this.hurt(host, 0.1); if (!this.falls++) host.tell('Thirty inches', 'That is a cliff when you are this size. Your insurance has questions.', 5) }
      }
    }
    this.walls(d.pose)
    this.touch(d, host)
    if (this.phase !== 'desk' && this.phase !== 'floor') return
    const p = d.pose, lx = p.x - X
    if (now.hit && now.hit.speed > 9) host.shake(0.3)
    if (this.phase === 'desk') {
      if ((lx > -63 && this.y > 20) || this.y < 20 || this.lastSeen === 99) return this.go('wake'), this.begun(host)
      return
    }
    host.fight({ me: this.hull, names: ['Bodywork', ''] })
    const high = this.y > 22, sofa = this.y > 8
    host.hint(
      high ? 'Off the desk. The blue binder is a ramp' : sofa ? 'Down the red blanket'
        : this.robot === 0 ? 'Ram the robot behind the school desks' : this.robot === 1 ? 'Now get to the coffee machine' : 'Into the steam at the coffee machine',
    )
    if (!sofa && this.told < 3) { this.told = 3; host.tell('This is a smart office', 'The coffee machine starts once the floor is clean. The robot cleans the floor. And no cat has ever liked that robot.', 9) }
    if (this.robot === 0 && this.y < 2.5) {
      const v = room.vacuum.position, far = Math.hypot(p.x - X - v.x, p.z - v.z)
      if (far < ROUND + 3.1 && ((now.hit?.speed ?? 0) > 1.5 || Math.abs(d.speed) > 2.5)) { this.go('start'); this.holds = true; host.film(true); host.hint(null); host.fight(null); host.bang(3); this.cry = 'beep'; return }
    }
    if (this.robot >= 2 && this.y < 3 && Math.hypot(lx - STEAM.x, p.z - STEAM.z) < 6.5) {
      this.go('grow')
      this.own = this.holds = true
      this.toss = null
      host.film(true); host.hint(null); host.fight(null)
      this.mark.visible = false
    }
  }
  private begun(host: Host) {
    this.holds = true
    this.told = 2
    host.film(true)
    host.hint(null)
  }
  /** Is there room for a car at this height? */
  private free(x: number, z: number) {
    const g = HALF
    if (Math.abs(x - X) > g.x - 2.4 || Math.abs(z) > g.z - 2.4) return false
    return !this.near.some((b) => { if (b.y0 > this.y + 1.4 || !inside(b.rect, x, z, 0.9)) return false; const top = b.top ? b.top(clamp(x, b.rect.x0, b.rect.x1), clamp(z, b.rect.z0, b.rect.z1)) : b.y1; return top > this.y + 1.1 && within(b.box, x, z, 0.9) })
  }
  /** Batted across the room. */
  private tumble(dt: number, d: Drive) {
    const o = this.toss!, p = d.pose
    o.t += dt
    let { x, z } = p
    if (this.free(x + o.vx * dt, z)) x += o.vx * dt; else o.vx *= -0.5
    if (this.free(x, z + o.vz * dt)) z += o.vz * dt; else o.vz *= -0.5
    const low = this.air.time === 0
    if (low) { const k = Math.exp(-dt * 2.6); o.vx *= k; o.vz *= k; o.spin *= Math.exp(-dt * 2.2) }
    d.pose = { x, z, yaw: p.yaw + o.spin * dt }
    this.roll = near(this.roll, low ? 0 : Math.sin(o.t * 5) * 0.35, 6, dt)
    this.pitch = near(this.pitch, 0, 4, dt)
    if (!(low && Math.hypot(o.vx, o.vz) < 7) && o.t < 2.4) return
    this.toss = null
    this.own = this.flown = false
    d.place(d.pose)
    d.speed = Math.max(0, -Math.sin(d.pose.yaw) * o.vx - Math.cos(d.pose.yaw) * o.vz)
  }
  private bat(d: Drive, vx: number, vz: number, up: number, spin: number) {
    this.toss = { vx, vz, spin, t: 0 }
    this.own = true
    this.flown = false
    this.air.up = up
    this.air.y += 0.1
    d.speed = 0
  }
  private hurt(host: Host, much: number) {
    if (this.safe > 0) return false
    this.safe = 1.4
    this.hull = Math.max(0, this.hull - much)
    host.bang(5)
    host.shake(0.7)
    return true
  }

  /** Mousetraps, and everything that is light enough to fly. */
  private touch(d: Drive, host: Host) {
    const p = d.pose, { air } = this
    if (this.y < 1.5 && !this.toss) for (const [x, z] of TRAPS) if (Math.hypot(p.x - X - x, p.z - z) < 3.2 && air.time === 0) {
      air.up = 15
      air.y += 0.1
      this.cry = 'snap'
      host.shake(0.6)
      if (this.told < 4) { this.told = 4; host.tell('Snap', 'Mousetraps are springs with a bad reputation. You missed the cheese.', 5) }
    }
    const fast = Math.hypot(d.speed, 0)
    if (fast > 2) for (const b of this.room!.bits) {
      const o = b.body.position, dx = o.x + X - p.x, dz = o.z - p.z
      if (b.v.lengthSq() > 40 || Math.abs(dx) > 5 || Math.abs(dz) > 5 || Math.abs(o.y - this.y) > 1 + b.r * 1.5) continue
      const f = -Math.sin(p.yaw) * dx - Math.cos(p.yaw) * dz, s = Math.cos(p.yaw) * dx - Math.sin(p.yaw) * dz
      if (Math.abs(f) > 2.2 + b.r * 0.6 || Math.abs(s) > 0.95 + b.r * 0.6) continue
      this.knock(b, -Math.sin(p.yaw) * d.speed * 1.15 + Math.cos(p.yaw) * s * 3, -Math.cos(p.yaw) * d.speed * 1.15 - Math.sin(p.yaw) * s * 3, 2.5 + fast * 0.22)
      host.bang(1.4 + b.r)
    }
  }
  private knock(b: Room['bits'][number], vx: number, vz: number, up: number) {
    const r = this.rand
    b.on = true
    b.v.set(vx + r() - 0.5, up * (0.8 + r() * 0.5), vz + r() - 0.5)
    const k = 5 / Math.max(0.6, b.r)
    b.spin.set((r() - 0.5) * 2 * k, (r() - 0.5) * 2 * k, (r() - 0.5) * 2 * k)
  }
  private fling(dt: number) {
    for (const b of this.room!.bits) {
      if (!b.on) continue
      const o = b.body.position, low = b.r > 1.45 ? b.r * 0.9 : 0.06
      b.v.y -= GRAVITY * dt
      let x = o.x + b.v.x * dt, z = o.z + b.v.z * dt
      if (Math.abs(x) > HALF.x - b.r - 1) { x = o.x; b.v.x *= -0.5 }
      if (Math.abs(z) > HALF.z - b.r - 1) { z = o.z; b.v.z *= -0.5 }
      o.set(x, o.y + b.v.y * dt, z)
      b.body.rotation.x += b.spin.x * dt; b.body.rotation.y += b.spin.y * dt; b.body.rotation.z += b.spin.z * dt
      const h = this.height(X + x, z, o.y + 0.6) + low
      if (o.y < h) {
        o.y = h
        b.v.y = Math.abs(b.v.y) > 3 ? Math.abs(b.v.y) * 0.42 : 0
        b.v.x *= 0.8; b.v.z *= 0.8; b.spin.multiplyScalar(0.7)
        if (b.v.lengthSq() < 1.5) { b.on = false; b.v.set(0, 0, 0) }
      }
    }
  }

  /* -------------------------------------------------------------- the cat */

  private wake(dt: number, host: Host) {
    const { t } = this, cat = this.cat!, d = host.drive
    this.play0(dt, d)
    cat.lid = t < 0.7 ? 1 : 1 - 0.92 * ease((t - 0.7) / 0.5) * (t > 1.55 && t < 1.75 ? 0.1 : 1)
    cat.eye.set(d.pose.x, this.y + 0.6, d.pose.z)
    cat.watch = ease((t - 0.9) / 0.7)
    if (t > 1.1 && this.told < 2.5) { this.told = 2.5; this.cry = 'purr' }
    if (t > 2.2) { cat.pose = t < 2.9 ? 'crouch' : 'stand'; cat.lid = 0 }
    if (t > 3.3 && this.told < 2.7) { this.told = 2.7; this.cry = 'meow' }
    if (t < WAKE) return
    this.go('floor')
    this.holds = false
    cat.lid = -1
    this.lastSeen = 0
    this.cool = 2.6
    this.safe = 2
    this.set('stalk')
    host.film(false)
    host.tell('This is Clutch', 'She is the office manager. She hates mice, vacuum cleaners and anything that moves by itself. A honk startles her, for a moment.', 9)
  }
  /** Gravity still works while the film runs. */
  private play0(dt: number, d: Drive) {
    this.air.update(dt, d.pose, d.speed)
    this.y = this.air.y
    this.pitch = this.air.pitch
    if (this.flown && this.air.time === 0) { this.flown = this.own = false; d.place(d.pose) }
    this.walls(d.pose)
  }

  private hunt(dt: number, d: Drive, host: Host) {
    const cat = this.cat!, p = d.pose, m = (this.moodT += dt * (this.robot >= 2 ? 1.08 : 1)), dx = p.x - cat.x, dz = p.z - cat.z, far = Math.hypot(dx, dz), playing = this.phase === 'floor'
    // She goes easier on those she has already caught
    this.cool = Math.max(0, this.cool - dt / (1 + 0.45 * this.caught))
    cat.eye.set(p.x, this.y + 0.6, p.z)
    const mark = this.mark.material as ShaderMaterial
    mark.uniforms.uPower.value = 0
    if (this.mood !== 'sleep' && this.phase !== 'wake') cat.watch = near(cat.watch, this.mood === 'flee' ? 0 : 1, 4, dt)
    cat.wiggle = near(cat.wiggle, this.mood === 'crouch' ? 1 : 0, 8, dt)
    if (this.mood !== 'swipe') cat.reach = near(cat.reach, 0, 9, dt)
    const face = (yaw: number, rate: number) => { const o = turnTo(cat.yaw, yaw); cat.yaw += clamp(o, -rate * dt, rate * dt); return Math.abs(turnTo(cat.yaw, yaw)) }
    const hidden = this.y < 3 && this.room!.cover.some((r) => inside(r, p.x, p.z))
    switch (this.mood) {
      case 'sleep': case 'still': cat.speed = 0; break
      case 'stalk': {
        if (!playing) { cat.speed = near(cat.speed, 0, 6, dt); cat.pose = 'stand'; break }
        // Whoever changes floors is followed
        const level = this.y > 22 ? DESK.y : this.y > 9 ? SOFA.seat : 0
        this.lastSeen = Math.abs(level - cat.y) > 3 && this.air.time < 0.2 ? this.lastSeen + dt : 0
        if (this.lastSeen > (cat.y > 1 ? 0.7 : 1e9)) { this.jumpTo(this.landing(p), 0, 'stalk'); break }
        const run = far > 46 && !hidden
        cat.pose = run ? 'run' : 'stalk'
        // Those who hide are waited for at the edge
        const goal = this.edge(p.x, p.z, hidden), left = Math.hypot(goal[0] - cat.x, goal[1] - cat.z), speed = left < 3 ? 0 : run ? 21 : hidden ? 10 : 8.5
        if (speed) { this.prowl(goal, speed, dt, run ? 3.4 : 2.4) } else { cat.speed = near(cat.speed, 0, 6, dt); face(towards(dx, dz), 1.6) }
        const off = Math.abs(turnTo(cat.yaw, towards(dx, dz))), same = Math.abs(this.y - cat.y) < 4
        if (this.cool > 0 || !same || this.safe > 0.4) break
        if (far < 19 && off < 0.95 && far > 5) { this.set('swipe'); cat.paw = turnTo(cat.yaw, towards(dx, dz)) > 0 ? -1 : 1 }
        else if (!hidden && cat.y < 1 && far < 44 && far > 17 && off < 0.6 && this.y < 3) { this.set('crouch'); if (this.rand() < 0.35) this.cry = 'chirp' }
        break
      }
      case 'crouch': {
        const wait = 1.15
        cat.pose = 'crouch'
        cat.speed = near(cat.speed, 0, 10, dt)
        face(towards(dx, dz), 2.2)
        // It aims where the car is going to be, until just before it jumps
        if (m < wait - 0.3) {
          const lead = 0.75, ax = p.x - Math.sin(p.yaw) * d.speed * lead, az = p.z - Math.cos(p.yaw) * d.speed * lead, l = Math.hypot(ax - cat.x, az - cat.z) || 1, k = Math.min(1, 48 / l)
          this.to.set(cat.x + (ax - cat.x) * k, 0, cat.z + (az - cat.z) * k)
          const [x, z] = clear(this.to.x, this.to.z, 3)
          this.to.x = x; this.to.z = z
        }
        mark.uniforms.uPower.value = clamp(m / 0.35, 0, 1)
        this.mark.position.set(this.to.x, this.height(this.to.x, this.to.z, 1) + 0.1, this.to.z)
        this.mark.scale.set(10.5, 1, 10.5)
        if (hidden && m < wait - 0.35) { this.set('stalk'); this.cool = 0.5; break }
        if (m > wait) {
          const l = Math.hypot(this.to.x - cat.x, this.to.z - cat.z) || 1, back = 6.5
          this.jumpTo([this.to.x - ((this.to.x - cat.x) / l) * back, this.to.z - ((this.to.z - cat.z) / l) * back], 0, 'rest', 0.52, 5.5)
        }
        break
      }
      case 'leap': case 'hop': {
        const k = Math.min(1, m / this.fly), pounce = this.mood === 'leap'
        cat.x = this.from.x + (this.to.x - this.from.x) * k
        cat.z = this.from.z + (this.to.z - this.from.z) * k
        cat.y = this.from.y + (this.to.y - this.from.y) * k + this.arc * 4 * k * (1 - k)
        const climb = (this.to.y - this.from.y + this.arc * 4 * (1 - 2 * k)) / Math.max(8, Math.hypot(this.to.x - this.from.x, this.to.z - this.from.z))
        cat.tilt = near(cat.tilt, Math.atan(climb) * 0.65, 14, dt)
        cat.leap = Math.sin(Math.min(1, k * 1.15) * Math.PI) ** 0.6 || 0
        cat.pose = 'run'
        cat.speed = 0
        if (pounce && k < 1) { mark.uniforms.uPower.value = 1; this.mark.position.y = this.height(this.mark.position.x, this.mark.position.z, 1) + 0.1 }
        if (k < 1) break
        cat.leap = cat.tilt = 0
        cat.y = this.to.y
        for (let i = 0; i < 12; i++) { const a = i * 0.524; this.dust.puff(cat.x + Math.cos(a) * 4, cat.y + 0.4, cat.z + Math.sin(a) * 4, [Math.cos(a) * 8, 1.2, Math.sin(a) * 8], 2.6, 0.9, 0) }
        host.bang(4)
        host.shake(clamp(1 - far / 90, 0.1, 0.55))
        this.set(this.next)
        if (!pounce) break
        // Did it land on the car?
        const px = cat.x - Math.sin(cat.yaw) * 6.5, pz = cat.z - Math.cos(cat.yaw) * 6.5, ox = p.x - px, oz = p.z - pz, off = Math.hypot(ox, oz)
        if (off < 5 && this.y < 3 && playing && this.hurt(host, 0.28)) {
          this.hits++
          const l = off || 1
          this.bat(d, (ox / l) * 16 - Math.sin(cat.yaw) * 14, (oz / l) * 16 - Math.cos(cat.yaw) * 14, 9, this.rand() < 0.5 ? 6 : -6)
          this.lost(host)
        } else if (off < 14 && playing) this.cry = 'chirp'
        break
      }
      case 'rest':
        cat.pose = m < 0.35 ? 'crouch' : 'stand'
        cat.speed = near(cat.speed, 0, 8, dt)
        if (m > 0.4) face(towards(dx, dz), 1.7)
        if (m > (this.robot >= 2 ? 1 : 1.35)) { this.set('stalk'); this.cool = this.robot >= 2 ? 0.4 : 1 }
        break
      case 'swipe': {
        // Up goes the paw, and stays there just long enough to be seen
        const up = 0.62, hit = 0.14
        cat.pose = hidden ? 'crouch' : 'stalk'
        cat.speed = near(cat.speed, 0, 9, dt)
        if (m < up) {
          face(towards(dx, dz), 1.5)
          this.from.set(cat.x + (dx / far) * 9 + Math.cos(cat.yaw) * cat.paw * 5, cat.y + 9.5, cat.z + (dz / far) * 9 - Math.sin(cat.yaw) * cat.paw * 5)
          const l = Math.min(far, 13)
          this.to.set(cat.x + (dx / far) * l, cat.y + 0.6, cat.z + (dz / far) * l)
          cat.at.copy(this.from)
          cat.reach = ease(m / 0.3)
          mark.uniforms.uPower.value = clamp(m / 0.2, 0, 0.9)
          this.mark.position.set(this.to.x, this.height(this.to.x, this.to.z, cat.y + 1) + 0.1, this.to.z)
          this.mark.scale.set(7.5, 1, 7.5)
          break
        }
        const k = ease((m - up) / hit)
        cat.at.lerpVectors(this.from, this.to, k)
        cat.reach = 1
        if (m > up + hit && m - dt * 1.2 <= up + hit) {
          const off = Math.hypot(p.x - this.to.x, p.z - this.to.z)
          host.bang(3)
          if (off < 3.9 && Math.abs(this.y - cat.y) < 3 && playing && this.hurt(host, 0.16)) {
            this.hits++
            const s = -cat.paw
            this.bat(d, Math.cos(cat.yaw) * s * 21 - Math.sin(cat.yaw) * 8, -Math.sin(cat.yaw) * s * 21 - Math.cos(cat.yaw) * 8, 5.5, s * -8)
            this.lost(host)
          }
          for (const b of this.room!.bits) { const o = b.body.position, bx = o.x + X - this.to.x, bz = o.z - this.to.z; if (Math.hypot(bx, bz) < 5 && Math.abs(o.y - cat.y) < 3) this.knock(b, Math.cos(cat.yaw) * -cat.paw * 16 + bx, -Math.sin(cat.yaw) * -cat.paw * 16 + bz, 6) }
        }
        if (m > up + 0.55) { this.set('stalk'); this.cool = cat.y > 1 ? 2.2 : 1.1 }
        break
      }
      case 'startled': {
        // Straight up, and backwards
        const k = Math.min(1, m / 0.45)
        cat.pose = 'scared'
        if (k < 1) { const back = 22 * dt, x = cat.x + Math.sin(cat.yaw) * back, z = cat.z + Math.cos(cat.yaw) * back; if (cat.y > 1 || !LARGE.some((r) => inside(r, x, z, 5))) { cat.x = clamp(x, X - 150, X + 150); cat.z = clamp(z, -122, 122) } cat.speed = -14; cat.tilt = 0.12 * Math.sin(k * Math.PI) } else { cat.speed = 0; cat.tilt = 0 }
        if (m > 2.1) { this.set('stalk'); this.cool = 0.8 }
        break
      }
      case 'flee': {
        // Nothing is safer than the sofa
        cat.pose = 'run'
        if (this.robot >= 2) { this.set('stalk'); break }
        this.prowl([X + 14, 23], 27, dt, 4.5)
        if (Math.hypot(cat.x - X - 8, cat.z - 78) < 70 && cat.y < 1) this.jumpTo([X + 9, 78], SOFA.seat, 'cower', 1, 12)
        break
      }
      case 'cower': {
        const v = this.room!.vacuum.position
        cat.pose = 'scared'
        cat.speed = 0
        cat.eye.set(v.x + X, 2, v.z)
        face(towards(v.x + X - cat.x, v.z - cat.z), 2)
        if (this.robot >= 2 && playing) {
          // Back again, and between the car and the coffee
          const [x, z] = clear(X + STEAM.x - 26, STEAM.z + 12, 6)
          cat.pose = 'stand'
          this.jumpTo([x, z], 0, 'stalk', 1.7, 9)
          this.cry = 'meow'
        }
        break
      }
    }
    this.mark.visible = mark.uniforms.uPower.value > 0
    cat.update(dt)
  }
  /** Not enough left of the car. */
  private lost(host: Host) {
    if (this.hull > 0) { if (this.hits === 1) host.hint('Get out of the ring before she lands'); return }
    this.caught++
    this.go('caught')
    this.toss = null
    this.own = this.holds = true
    this.mark.visible = false
    this.air.up = 0
    this.set('still')
    host.hint(null)
    host.fight(null)
    host.film(true)
  }
  private jumpTo(at: P2, y: number, then: Mood, time?: number, arc?: number) {
    const cat = this.cat!, l = Math.hypot(at[0] - cat.x, at[1] - cat.z)
    this.from.set(cat.x, cat.y, cat.z)
    this.to.set(at[0], y, at[1])
    this.fly = time ?? clamp(l / 52 + 0.35, 0.7, 1.9)
    this.arc = arc ?? 6 + l * 0.05
    this.next = then
    cat.yaw = towards(at[0] - cat.x, at[1] - cat.z)
    this.set(then === 'rest' ? 'leap' : 'hop')
  }
  /** A free place not too close to the car. */
  private landing(p: Pose): P2 {
    const cat = this.cat!, ok = OPEN.filter(([x, z]) => Math.hypot(x - p.x, z - p.z) > 30)
    return ok.reduce((a, b) => (Math.hypot(a[0] - cat.x, a[1] - cat.z) < Math.hypot(b[0] - cat.x, b[1] - cat.z) ? a : b))
  }
  /** Where to wait for a car: next to it, or as close as the furniture lets a cat go. */
  private edge(x: number, z: number, hidden: boolean): P2 {
    if (this.cat!.y > 1) return [clamp(x, X - 125, X - 34), clamp(z, 64, 88)]
    return hidden || LARGE.some((r) => inside(r, x, z, 5)) ? clear(x, z, 5.5) : [x, z]
  }
  /** One step on its way, around the furniture. */
  private prowl(goal: P2, speed: number, dt: number, rate: number) {
    const cat = this.cat!, low = cat.y < 1
    let [gx, gz] = goal
    if (low) {
      const r = LARGE.filter((o) => crosses(o, cat.x, cat.z, gx, gz, 4)).sort((a, b) => gap(a, cat.x, cat.z) - gap(b, cat.x, cat.z))[0]
      if (r) {
        const m = 7, ways: P2[] = ([[r.x0 - m, r.z0 - m], [r.x1 + m, r.z0 - m], [r.x1 + m, r.z1 + m], [r.x0 - m, r.z1 + m]] as P2[]).filter(([x, z]) => Math.abs(x - X) < HALF.x - 5 && Math.abs(z) < HALF.z - 5 && !crosses(r, cat.x, cat.z, x, z, 4))
        const cost = ([x, z]: P2) => Math.hypot(x - cat.x, z - cat.z) + Math.hypot(x - goal[0], z - goal[1])
        if (ways.length) { const best = ways.reduce((a, b) => (cost(a) < cost(b) ? a : b)); if (Math.hypot(best[0] - cat.x, best[1] - cat.z) > 2) [gx, gz] = best }
      }
    }
    const off = turnTo(cat.yaw, towards(gx - cat.x, gz - cat.z))
    cat.yaw += clamp(off, -rate * dt, rate * dt)
    cat.speed = near(cat.speed, speed * Math.max(0.25, Math.cos(off)), 5, dt)
    let x = cat.x - Math.sin(cat.yaw) * cat.speed * dt, z = cat.z - Math.cos(cat.yaw) * cat.speed * dt
    if (low) [x, z] = clear(x, z, 4)
    cat.x = clamp(x, X - HALF.x + 7, X + HALF.x - 7)
    cat.z = clamp(z, -HALF.z + 7, HALF.z - 7)
  }

  /** In its mouth, all the way back. */
  private carry(dt: number, now: Now, host: Host) {
    const { t } = this, cat = this.cat!, d = host.drive, p = d.pose
    cat.reach = near(cat.reach, 0, 6, dt)
    cat.watch = near(cat.watch, 0, 5, dt)
    if (t < 0.9) {
      const l = Math.hypot(p.x - cat.x, p.z - cat.z), yaw = towards(p.x - cat.x, p.z - cat.z)
      cat.yaw += turnTo(cat.yaw, yaw) * Math.min(1, dt * 6)
      cat.pose = 'stalk'
      const step = clamp(l - 11, -12 * dt, 26 * dt)
      cat.x -= Math.sin(cat.yaw) * step; cat.z -= Math.cos(cat.yaw) * step
      cat.speed = step / Math.max(dt, 1e-3)
      this.air.update(dt, p, 0)
      this.y = this.air.y
    } else {
      cat.pose = 'stand'
      cat.speed = near(cat.speed, 9, 3, dt)
      const [x, z] = cat.y < 1 ? clear(cat.x - Math.sin(cat.yaw) * cat.speed * dt, cat.z - Math.cos(cat.yaw) * cat.speed * dt, 4) : [cat.x - Math.sin(cat.yaw) * cat.speed * dt * 0.2, cat.z]
      cat.x = clamp(x, X - 150, X + 150); cat.z = clamp(z, -122, 122)
      const k = ease((t - 0.9) / 0.5), yaw = cat.yaw + Math.PI / 2
      d.pose = { x: near(p.x, cat.mouth.x - Math.sin(cat.yaw) * 0.9, 4 + k * 40, dt), z: near(p.z, cat.mouth.z - Math.cos(cat.yaw) * 0.9, 4 + k * 40, dt), yaw: p.yaw + turnTo(p.yaw, yaw) * Math.min(1, dt * 8) }
      this.y = near(this.y, cat.mouth.y - 1.3, 4 + k * 40, dt)
      this.roll = 0.12 * Math.sin(t * 7)
      this.pitch = 0.05 * Math.sin(t * 5)
    }
    if (t > 0.9 && this.told < 90) { this.told = 90 + this.told; this.cry = 'purr'; host.tell('Caught', this.caught > 1 ? 'Again. She is starting to like you.' : 'She does not bite. She delivers.', 4) }
    if (t < 3.8 || now.veil) return
    host.fade(() => {
      this.told -= 90
      this.hull = 1
      this.safe = 3
      this.pitch = this.roll = 0
      d.place(REST)
      this.air.start(REST)
      this.y = this.air.y = this.wasLevel = 0
      this.own = this.holds = this.flown = false
      cat.place(X + (this.robot >= 2 ? 78 : -4), this.robot >= 2 ? -50 : -64, Math.PI, 0)
      this.cool = 2
      this.set('stalk')
      this.go('floor')
      host.film(false)
      host.tell('Returned to sender', 'She put you back on the rug, next to the yarn. Stay under furniture, and honk when she gets too close.', 7)
    })
  }

  /* ------------------------------------------------------------ the robot */

  private startup(host: Host) {
    const { t } = this
    this.air.update(1 / 60, host.drive.pose, 0)
    if (t > 1.1 && this.told < 5) { this.told = 5; this.cry = 'beep'; host.tell('Cleaning. Please remove small cars from the floor', 'The robot is awake. The cat has heard it too.', 7) }
    if (t < STARTUP) return
    this.robot = 1
    this.robotT = 0
    // A breather, as thanks for the help with the floor
    this.hull = Math.min(1, this.hull + 0.4)
    this.go('floor')
    this.holds = false
    const cat = this.cat!
    if (cat.y > 1) this.jumpTo(this.landing(host.drive.pose), 0, 'flee'); else this.set('flee')
    this.cry = 'hiss'
    host.film(false)
  }
  private clean(dt: number, host: Host) {
    const room = this.room!, o = room.vacuum, v = o.position, cat = this.cat!
    this.rotor = 0
    if (this.phase === 'start') { o.rotation.y += Math.sin(this.t * 9) * dt * 2 * clamp(this.t - 0.8, 0, 1); this.hum = 0.6 * clamp(this.t - 0.6, 0, 1); return }
    if (this.robot === 0 || this.robot === 3) { this.hum = near(this.hum, 0, 3, dt); return }
    this.robotT += dt
    this.hum = near(this.hum, 0.45, 4, dt)
    let gx: number, gz: number
    if (this.robot === 1) {
      // After the cat, along the open floor
      const high = cat.y > 3
      gx = high ? 12 + Math.sin(this.robotT * 0.6) * 18 : cat.x - X
      gz = high ? 46 : cat.z
      if (this.robotT > CLEAN) {
        this.robot = 2
        this.cry = 'beep'
        host.tell('Floor clean. Coffee?', 'The robot goes back to its dock, the machine lets off steam, and the cat has seen that the coast is clear. Hurry!', 8)
      }
    } else { gx = DOCK.x; gz = DOCK.z; if (Math.hypot(v.x - gx, v.z - gz) < 2) { this.robot = 3; return } }
    // It bumps along the furniture like all of them do
    const yaw = towards(gx - v.x, gz - v.z), off = turnTo(o.rotation.y, yaw)
    o.rotation.y += clamp(off, -2.6 * dt, 2.6 * dt)
    this.rv = near(this.rv, Math.abs(off) < 0.6 ? 19 : 5, 3, dt)
    const nx = v.x - Math.sin(o.rotation.y) * this.rv * dt, nz = v.z - Math.cos(o.rotation.y) * this.rv * dt, stop = this.near.some((b) => b.y0 < 3 && b.y1 > 1 && !(this.robot === 2 && nx < -120 && nz < -96) && inside(b.rect, X + nx, nz, ROUND) && gap2(b.box, X + nx, nz) < ROUND)
    if (stop) { this.rv = 0; v.x += Math.sin(o.rotation.y + 1.2) * 14 * dt; v.z += Math.cos(o.rotation.y + 1.2) * 14 * dt; o.rotation.y += 2.2 * dt } else { v.x = nx; v.z = nz }
    v.x = clamp(v.x, -HALF.x + ROUND + 2, HALF.x - ROUND - 2); v.z = clamp(v.z, -HALF.z + ROUND + 2, HALF.z - ROUND - 2)
    if (this.rand() < 0.25) this.dust.puff(X + v.x + Math.sin(o.rotation.y) * 7, 0.6, v.z + Math.cos(o.rotation.y) * 7, [0, 1, 0], 1.6, 0.8, 0)
    // It pushes the car along, and says sorry
    const p = host.drive.pose, dx = p.x - X - v.x, dz = p.z - v.z, far = Math.hypot(dx, dz)
    if (far < ROUND + 1.6 && this.y < 2 && !this.toss && this.phase === 'floor') this.bat(host.drive, (dx / far) * 14, (dz / far) * 14, 2.5, 2)
  }

  /* ---------------------------------------------------------- home again */

  private grow(dt: number, now: Now, host: Host) {
    const { t } = this, d = host.drive, cat = this.cat!, p = d.pose, k = clamp((t - 1) / 3.6, 0, 1)
    if (this.told < 6) { this.told = 6; this.set('still'); this.cry = 'squeak'; const [x, z] = clear(X + STEAM.x - 22, STEAM.z + 17, 4); cat.place(x, z, towards(X + STEAM.x - x, STEAM.z - z), 0).settle('crouch') }
    d.speed = 0
    d.pose = { x: near(p.x, X + STEAM.x - 2, 3, dt), z: near(p.z, STEAM.z, 3, dt), yaw: p.yaw + turnTo(p.yaw, 0.35) * Math.min(1, dt * 2) }
    // In three pushes, like dough
    const steps = [0, 0.33, 0.66].reduce((s, a) => s + ease((k - a) / 0.2), 0) / 3
    this.size = 1 + 4.6 * steps + 0.12 * Math.sin(t * 24) * (k > 0 && k < 1 ? 1 : 0) * (1 + steps)
    this.y = this.height(p.x, p.z, 1)
    this.pitch = this.roll = 0
    this.hum = 0.3 + 0.6 * k
    if (k > 0 && k < 1 && Math.floor(t * 8) !== Math.floor((t - dt) * 8)) host.shake(0.25 + 0.4 * k)
    cat.pose = k < 0.3 ? 'crouch' : 'scared'
    cat.wiggle = k > 0 && k < 0.25 ? 1 : 0
    if (k > 0.3) { const back = 5.5 * dt * (1 - k); const [x, z] = clear(cat.x + Math.sin(cat.yaw) * back, cat.z + Math.cos(cat.yaw) * back, 3); cat.x = x; cat.z = z; cat.speed = -5 * (1 - k) }
    cat.eye.set(p.x, 1 + this.size * 1.4, p.z)
    if (k > 0.32 && this.told < 7) { this.told = 7; this.cry = 'hiss' }
    for (let i = 0; i < 2; i++) this.dust.puff(p.x + (this.rand() - 0.5) * 4 * this.size, 0.5 + this.rand() * 3 * this.size, p.z + (this.rand() - 0.5) * 5 * this.size, [(this.rand() - 0.5) * 6, 3, (this.rand() - 0.5) * 6], 3 + 1.6 * this.size, 1.2, -1)
    if (t < GROW - 1.2 || now.veil) return
    host.fade(() => {
      const { door } = SCHOOL
      host.travel(null, { x: door.x + 9, z: door.z, yaw: Math.PI / 2 })
      this.wash.calm()
      this.go('out')
      this.size = 0.55
      this.y = 0
      this.hum = 0
      this.dust.clear()
      cat.resize(1)
      cat.place(door.x + 5, door.z + 0.9, Math.PI / 2, 0.13).settle('stand')
      cat.watch = 0
      host.film(true)
    })
  }
  private out(dt: number, host: Host) {
    const { t } = this, d = host.drive, cat = this.cat!, { door } = SCHOOL, p = d.pose, slow = ease((t - 1.5) / 1.6), speed = t < 0.35 ? 0 : 11 * (1 - slow)
    this.door(t < 5.4)
    d.speed = speed
    d.pose = { x: p.x - speed * dt, z: door.z, yaw: Math.PI / 2 }
    this.size = near(this.size, p.x < door.x + 1.5 ? 1 : 0.55, 7, dt)
    if (this.size > 0.985) this.size = 1
    this.y = p.x > door.x - 1.2 ? 0.13 : near(this.y, 0, 9, dt)
    if (this.told < 8 && p.x < door.x + 1) { this.told = 8; host.bang(5); host.shake(0.6); this.cry = 'boing' }
    if (t < 1.6) for (let i = 0; i < 2; i++) this.dust.puff(door.x + 0.6 - this.rand() * 1.5, 0.3 + this.rand() * 2.2, door.z + (this.rand() - 0.5) * 2.6, [-3 - this.rand() * 4, 0.6 + this.rand(), (this.rand() - 0.5) * 2], 1.5, 1.6, -1)
    // It follows as far as the step, and pretends that nothing happened
    const goal = door.x - 1.6, go = t > 1.7 && cat.x > goal
    cat.pose = go ? 'stand' : t > 1.7 ? 'sit' : 'stand'
    cat.speed = near(cat.speed, go ? 2.1 : 0, 6, dt)
    cat.x = Math.max(goal, cat.x - cat.speed * dt)
    cat.eye.set(p.x, 1, p.z)
    cat.watch = near(cat.watch, 1, 2, dt)
    if (t > 4.5 && this.told < 9) { this.told = 9; this.cry = 'meow' }
    cat.update(dt)
    if (t < OUT) return
    d.place(d.pose)
    host.over()
    host.tell(this.caught ? 'Objects may be larger than they appear' : 'Not a scratch', this.caught ? `The cat caught you ${this.caught === 1 ? 'once' : `${this.caught} times`}. She would like you to come back. The wash has refunded your nine dollars.` : 'The cat wants a rematch. The wash has refunded your nine dollars, in tiny coins.', 9)
  }

  shot(p: Pose, tall: boolean): Shot | null {
    const { t, cat } = this, wide = tall ? 1.35 : 1, y = this.y
    switch (this.phase) {
      case 'in': { const k = ease(t / 4.5); return { eye: [WASH.x - 14.5 + k * 3, 1.5 + k * 0.5, WASH.z + 5.8 - k * 1.2], look: [WASH.x - 1.5, 3.1 + k * 0.3, WASH.z + 0.2], fov: 56 * wide } }
      case 'arrive': {
        // First only a car wash. Then how large the desk is, and then the room
        const a = ease((t - 0.4) / 3), b = ease((t - 3.2) / 3.4), x0 = X + TOY.x + 19
        return { eye: [x0 + a * 1.5 - b * 17, y + 1.1 + a * 0.9 + b * 8.5, TOY.z - 4.5 - 5 * Math.sin(b * Math.PI) - b * 17], look: [Math.min(p.x + 3, x0 - 8) + b * 24, y + 2.2 - a * 0.6 + b * 0.5, p.z + b * 1.5], fov: (46 + b * 16) * wide }
      }
      case 'wake': {
        const c = cat!, h = c.head
        if (t < 2.1) { const k = ease(t / 2.1); return { eye: [h.x - 15 + k * 3, h.y + 1.4, h.z - 9 + k * 2.4], look: [h.x + 0.5, h.y + 0.5, h.z], fov: 24 * wide } }
        const k = ease((t - 2.1) / 3), dx = c.x - p.x, dz = c.z - p.z, l = Math.hypot(dx, dz) || 1
        return { eye: [p.x - (dx / l) * 8 + (dz / l) * 3, y + 1.3 + k * 0.7, p.z - (dz / l) * 8 - (dx / l) * 3], look: [c.x, c.y * 0.4 + y * 0.6 + 5 + k * 4, c.z], fov: 58 * wide }
      }
      case 'start': { const v = this.room!.vacuum.position, k = ease(t / STARTUP); return { eye: [X + v.x + 25 - k * 3, 2.2 + k * 2.2, v.z - 7 + k * 2], look: [X + v.x + 1, 2.2, v.z + 1], fov: 50 * wide } }
      case 'caught': { const c = cat!, a = c.yaw + 0.75 - t * 0.12; return { eye: [c.x - Math.sin(a) * 31, c.y + 8 + t * 0.7, c.z - Math.cos(a) * 31], look: [c.x - Math.sin(c.yaw) * 6, c.y + 7.5, c.z - Math.cos(c.yaw) * 6], fov: 46 * wide } }
      case 'grow': { const k = ease((t - 0.4) / 4), c = cat!; return { eye: [p.x + 9 + k * 5, 1.5 + k * 1.2, p.z + 13 + k * 9], look: [p.x * 0.68 + c.x * 0.32, 2.5 + k * 4, p.z], fov: (54 + k * 10) * wide } }
      case 'out': { const k = ease((t - 1.9) / 2), { door } = SCHOOL; return { eye: [door.x - 14 + k * 9, 1.15 - k * 0.6, door.z + 5.4 - k * 3], look: [Math.max(p.x, door.x - 5) * (1 - k) + (door.x - 1.4) * k, 1 - k * 0.68, door.z + 0.8 * k], fov: (46 - k * 14) * wide } }
    }
    return null
  }

  override reset() {
    super.reset()
    this.phase = null
    this.back = this.fold = this.roar = 0
    this.toss = null
    this.flown = false
    this.mark.visible = this.beacon.visible = false
    this.wash.calm()
    this.dust.clear()
    this.drops.clear()
    this.door(false)
    under.uToy.value.w = under.uPaws.value.w = -99
    if (this.cat) { this.cat.resize(K); this.cat.object.visible = false }
  }
}

/** Is a point in this box, or closer to it than `more`? */
function within(box: P2[], x: number, z: number, more = 0) {
  let sign = 0
  for (let i = 0; i < box.length; i++) {
    const [ax, az] = box[i], [bx, bz] = box[(i + 1) % box.length], l = Math.hypot(bx - ax, bz - az) || 1, side = ((bx - ax) * (z - az) - (bz - az) * (x - ax)) / l
    sign ||= winding(box)
    if (side * sign < -more) return false
  }
  return true
}
const winding = (box: P2[]) => { const [a, b, c] = box; return Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) || 1 }
/** How far it is to a box. */
function gap2(box: P2[], x: number, z: number) {
  if (within(box, x, z)) return 0
  let best = Infinity
  box.forEach(([ax, az], i) => { const [bx, bz] = box[(i + 1) % box.length], lx = bx - ax, lz = bz - az, k = clamp(((x - ax) * lx + (z - az) * lz) / (lx * lx + lz * lz || 1), 0, 1); best = Math.min(best, Math.hypot(ax + lx * k - x, az + lz * k - z)) })
  return best
}
const gap = (r: Rect, x: number, z: number) => Math.hypot(clamp(x, r.x0, r.x1) - x, clamp(z, r.z0, r.z1) - z)
/** Does the way from one place to another lead through it? */
function crosses(r: Rect, ax: number, az: number, bx: number, bz: number, m: number) {
  let a = 0, b = 1
  for (const [p, d, lo, hi] of [[ax, bx - ax, r.x0 - m, r.x1 + m], [az, bz - az, r.z0 - m, r.z1 + m]]) {
    if (Math.abs(d) < 1e-6) { if (p < lo || p > hi) return false; continue }
    const u = (lo - p) / d, w = (hi - p) / d
    a = Math.max(a, Math.min(u, w)); b = Math.min(b, Math.max(u, w))
  }
  return a < b - 1e-3
}
/** The closest place outside of all large furniture. */
function clear(x: number, z: number, m: number): P2 {
  for (let i = 0; i < 4; i++) {
    const r = LARGE.find((o) => inside(o, x, z, m - 0.01))
    if (!r) break
    const ways = [[x - r.x0 + m, r.x0 - m, z], [r.x1 + m - x, r.x1 + m, z], [z - r.z0 + m, x, r.z0 - m], [r.z1 + m - z, x, r.z1 + m]].filter(([, a, b]) => Math.abs(a - X) < HALF.x - 5 && Math.abs(b) < HALF.z - 5).sort((a, b) => a[0] - b[0])
    if (!ways.length) break
    ;[, x, z] = ways[0]
  }
  return [x, z]
}
