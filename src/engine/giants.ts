import { AdditiveBlending, CylinderGeometry, DodecahedronGeometry, DoubleSide, InstancedMesh, Mesh, MeshStandardMaterial, Object3D, ShaderMaterial, Vector3 } from 'three'
import { Adventure, ease, type Host, type Now } from './adventure'
import { Blast, Clutter } from './blast'
import { seeded } from './build'
import { world } from './materials'
import type { Pose } from './physics'
import type { Shot } from './quake'
import { COMMON, END, shared } from './shared'
import { touch } from './sunken'
import { calm, Monster, Robot, upright, type MonsterPose, type RobotPose } from './titans'

/** Where the horn has to be heard: at the top of Broadway, at night, with the sign on the hill straight ahead. */
const HEARD = { z: -470, half: 11 }
/** The robot's place, where the ground breaks open, and how close the monster comes, from middle to middle. South is +z. */
const HERE = -478, HOLE = -560, REACH = 34
const RISE = 8.2, TURN = 6.2, SIDE = 4.6
type Phase = 'rise' | 'turn' | 'fight' | 'won' | 'lost'
type Mine = 'stand' | 'brace' | 'hit' | 'beam'
type Theirs = 'come' | 'wait' | 'slam' | 'fire' | 'shell' | 'dizzy'

/** What the visitor sees of the fight: strength of both, and how full the beam is, 0 to 1. */
export interface Fight { me: number; foe?: number; beam?: number; /** What the first two bars are called. */ names: [string, string]; /** The weapons of the boat: torpedoes ready to go, how hot the laser is, and whether it has to cool down. */ arms?: { ready: number; heat: number; jammed: boolean } }

/** Moves one pose towards another. Whatever turns or walks all the time is set directly. */
function follow<T extends object>(s: T, to: T, k: number, but: (keyof T)[] = []) {
  for (const key of Object.keys(s) as (keyof T)[]) {
    if (but.includes(key)) continue
    const a = s[key], b = to[key]
    if (typeof a === 'number') s[key] = (a + ((b as number) - a) * k) as T[keyof T]
    else if (Array.isArray(a) && typeof a[0] === 'number') a.forEach((v: number, i) => { (a as number[])[i] = v + ((b as number[])[i] - v) * k })
  }
}
const ray = (body: string, color: string, many = false) => new ShaderMaterial({
  uniforms: { ...shared, uPower: { value: 0 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
  vertexShader: `varying vec2 vUv; varying vec3 vN, vV; void main() { vUv = uv; vec4 w = modelMatrix * ${many ? 'instanceMatrix * ' : ''}vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vN, vV; uniform float uPower; void main() { float edge = abs(dot(normalize(vN), vV)), a; ${body} gl_FragColor = vec4(${color} * a * uPower, 1.0); ${END} }`,
})


interface Shot3 { at: Vector3; v: Vector3; age: number; far: number }
/** Glowing rounds on their way. */
class Tracers {
  readonly mesh = new InstancedMesh(new CylinderGeometry(0.07, 0.07, 1, 6, 1, true).rotateX(Math.PI / 2), ray('a = 0.6 + edge;', 'vec3(1.0, 0.62, 0.2)', true), 40)
  private readonly list: Shot3[] = Array.from({ length: 40 }, () => ({ at: new Vector3(), v: new Vector3(), age: 9, far: 0 }))
  private next = 0
  private readonly dummy = new Object3D()
  constructor() { this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; (this.mesh.material as ShaderMaterial).uniforms.uPower.value = 3; this.clear() }
  fire(from: Vector3, to: Vector3) { const s = this.list[this.next++ % this.list.length], far = from.distanceTo(to); s.at.copy(from); s.v.copy(to).sub(from).divideScalar(far); s.far = far; s.age = 0 }
  update(dt: number) {
    let any = false
    this.list.forEach((s, i) => {
      s.age += dt
      const d = s.age * 190, on = d < s.far
      any ||= on
      this.dummy.position.copy(s.at).addScaledVector(s.v, d)
      this.dummy.lookAt(s.at)
      this.dummy.scale.set(1, 1, on ? 4.5 : 0)
      this.dummy.updateMatrix()
      this.mesh.setMatrixAt(i, this.dummy.matrix)
    })
    this.mesh.visible = any
    this.mesh.instanceMatrix.needsUpdate = true
  }
  clear() { for (const s of this.list) s.age = 9; this.mesh.visible = false }
}

/** Three honks at the sign, at night. Something large wakes up, and the car has more parts than anybody knew. */
export class Giants extends Adventure {
  private phase: Phase | null = null
  private t = 0
  private honks: number[] = []
  private called = false
  private robot?: Robot
  private monster?: Monster
  private asked = false
  private readonly blast = new Blast(300)
  private readonly rocks: Clutter
  private readonly tracers = new Tracers()
  private readonly beam = new Mesh(new CylinderGeometry(1.7, 0.45, 1, 32, 1, true).translate(0, 0.5, 0), ray('a = pow(edge, 1.3) * (0.8 + 0.2 * sin(vUv.y * 90.0 - uTime * 60.0));', 'mix(vec3(0.5, 0.8, 1.0), vec3(1.0), edge)'))
  private readonly mine = upright()
  private readonly theirs = calm()
  private act: Mine = 'stand'
  private actT = 0
  private foe: Theirs = 'come'
  private foeT = 0
  /** How far aside the robot stands, and where its feet are. */
  private x = 0
  private readonly steps = [{ x: 0, from: 0, to: 0, k: 1 }, { x: 0, from: 0, to: 0, k: 1 }]
  private spin = 0
  private whirl = 0
  private walk = 0
  private z = HOLE
  /** The monster throws itself forward this far. */
  private lunge = 0
  private me = 1
  private them = 1
  private charge = 0
  private aim = 0
  private struck = false
  private held = false
  private turns = 0
  private burst = 0
  private due = 0
  private shots = 0
  private readonly rand = seeded(88)
  private readonly to = new Vector3()

  constructor(private readonly load: () => Promise<{ robot: Robot; monster: Monster }>) {
    super()
    const stone = world(new MeshStandardMaterial({ roughness: 0.95 }), 'rubble', { both: 'varying vec3 vB;', vertex: 'vB = position;', albedo: 'float g = texture2D(tNoise, vB.xy * 0.6 + vB.z).r; diffuseColor.rgb = mix(vec3(0.05), vec3(0.3, 0.28, 0.25), smoothstep(-0.1, 0.25, vB.y + (g - 0.5) * 0.6)) * (0.6 + 0.8 * g);' })
    const places: (Pose & { y: number })[] = Array.from({ length: 90 }, () => { const a = this.rand() * 6.28, r = 3 + this.rand() * 9; return { x: Math.cos(a) * r * 0.9, z: HOLE + Math.sin(a) * r * 1.4, y: 0.35, yaw: a } })
    this.rocks = new Clutter(new DodecahedronGeometry(0.75).scale(1.2, 0.7, 1), stone, places, 0.4)
    this.beam.renderOrder = 7
    this.beam.frustumCulled = false
    this.group.add(this.blast.mesh, this.rocks.mesh, this.beam, this.tracers.mesh)
    this.reset()
  }

  /** Both bodies are heavy, so they are only fetched for somebody who is up there at night. */
  override present(free: boolean, x: number, z: number) {
    if (!free || this.asked || shared.uNight.value < 0.9 || Math.abs(x) > 60 || z > -380) return
    this.asked = true
    this.load().then(({ robot, monster }) => { this.robot = robot; this.monster = monster; robot.object.visible = monster.object.visible = false; this.group.add(robot.object, monster.object) }, () => { this.asked = false })
  }
  /** By day the sign wakes the Big One instead. */
  asleep(night: number) { return night > 0.9 && !!this.robot }
  /** How many times it has been called by now, or 0 if it cannot hear that. */
  honk(time: number, p: Pose): number {
    if (p.z > HEARD.z || Math.abs(p.x) > HEARD.half) return 0
    this.honks = [...this.honks.filter((h) => time - h < 6), time]
    this.called = this.honks.length > 2
    return this.honks.length
  }
  watch() { return this.called }
  begin(host: Host) {
    this.phase = 'rise'
    this.called = false
    this.honks = []
    this.t = this.actT = this.foeT = this.x = this.walk = this.whirl = this.lunge = this.charge = this.turns = this.burst = this.due = 0
    this.me = this.them = 1
    this.act = 'stand'
    this.foe = 'come'
    this.z = HOLE
    for (const s of this.steps) { s.x = s.from = s.to = 0; s.k = 1 }
    Object.assign(this.mine, upright())
    Object.assign(this.theirs, calm())
    this.holds = this.own = true
    this.rocks.mesh.visible = false
    host.evacuate()
    host.film(true)
    host.drive.place({ x: 0, z: HERE, yaw: 0 })
  }
  private dust(z: number, size: number, n: number, x = 0) {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, k = 0.4 + Math.random() * 0.6; this.blast.puff(x + Math.cos(a) * 3, 0.6, z + Math.sin(a) * 3, [Math.cos(a) * size * k, size * 0.25 * Math.random(), Math.sin(a) * size * k], size * 0.7, 1.6 + Math.random() * 1.4, 0) }
  }
  private spark(at: Vector3, n = 1) { for (let i = 0; i < n; i++) this.blast.puff(at.x, at.y, at.z, [(Math.random() - 0.5) * 12, Math.random() * 7, 3 + Math.random() * 7], 0.9, 0.22) }

  update(dt: number, now: Now, host: Host) {
    const { robot, monster } = this
    if (!robot || !monster) return host.over()
    this.t += dt; this.actT += dt; this.foeT += dt
    const mine = upright(), theirs = calm(), breath = Math.sin(now.time * 1.6)
    this.blast.update(dt)
    this.tracers.update(dt)
    // Hydraulics that never quite rest, and a beast that breathes
    mine.crouch = 0.5 + breath * 0.07; mine.lean = 0.05; mine.aim = 0.03 + breath * 0.012; mine.inward = 0.1; mine.pods = 0.05
    theirs.neck = 0.05 + breath * 0.05; theirs.head = 0.05 - breath * 0.04; theirs.sink = 0.25 + breath * 0.22; theirs.tail = Math.sin(now.time * 0.9) * 0.4; theirs.curl = 0.06 * Math.sin(now.time * 0.7)
    shared.uFilm.value.w *= Math.exp(-dt * 5)
    let under = 0, fold = 1, lunge = 0
    this.whirl = 0
    if (this.phase === 'rise') under = this.rise(dt, host, theirs, monster, robot)
    else if (this.phase === 'turn') fold = this.unfold(host, robot, mine)
    else if (this.phase === 'fight') lunge = this.fight(dt, now, host, mine, theirs)
    else this.end(now, host, mine, theirs)
    if (this.rocks.mesh.visible) this.rocks.update(dt, { x: 0, z: 900, yaw: 0 }, 0)

    // Quick for a blow, slow for everything else
    follow(this.mine, mine, 1 - Math.exp(-dt * (this.act === 'hit' ? 14 : 8)), ['feet'])
    follow(this.theirs, theirs, 1 - Math.exp(-dt * (this.foe === 'slam' && this.struck ? 26 : 5.5)), ['walk', 'twist', 'flip'])
    this.theirs.walk = this.walk; this.theirs.twist = this.whirl; this.theirs.flip = theirs.flip
    this.lunge += (lunge - this.lunge) * (1 - Math.exp(-dt * 9))
    this.tread(dt, host)
    robot.object.position.set(this.x, 0, HERE)
    robot.fold.value = fold
    robot.car.value.set(0, this.y + 0.6, this.place(robot) - HERE)
    robot.take(this.mine, this.spin)
    robot.settle()
    monster.object.position.set(0, under, this.z + this.lunge)
    monster.object.rotation.y = Math.PI
    monster.take(this.theirs)
    monster.settle()
    monster.rage.value = this.phase === 'won' ? 0.4 : this.foe === 'fire' ? 9 : this.them < 0.45 ? 6 : 3.5
    this.ride(robot, fold)
    host.drive.place({ x: this.phase === 'rise' ? 0 : robot.back.x, z: this.place(robot), yaw: 0 })
  }
  /** Where the car is: on the street first, later on the robot's back. */
  private place(robot: Robot) { return this.phase === 'rise' ? HERE : HERE + (robot.back.z - HERE) * (this.phase === 'turn' ? ease((this.t - 1.1) / 1.7) : 1) }
  private ride(robot: Robot, fold: number) {
    if (this.phase === 'rise') { this.y = this.pitch = 0; this.size = 1; return }
    const k = this.phase === 'turn' ? ease((this.t - 1.1) / 1.7) : 1
    this.size = 1 + 0.3 * ease((fold - 0.3) / 0.7)
    this.pitch = k * (Math.PI / 2 - this.mine.lean)
    this.y = k * (robot.back.y - 2.4)
  }
  /** The feet only move when the body is too far away from them, one after the other. */
  private tread(dt: number, host: Host) {
    const [l, r] = this.steps, busy = l.k < 1 || r.k < 1
    if (!busy) {
      const off = Math.abs(l.to - this.x) > Math.abs(r.to - this.x) ? l : r
      if (Math.abs(off.to - this.x) > 0.7) { off.from = off.x; off.to = this.x + Math.sign(this.x - off.to) * 0.9; off.k = 0 }
    }
    this.steps.forEach((s, i) => {
      if (s.k < 1) { s.k = Math.min(1, s.k + dt * 4.4); s.x = s.from + (s.to - s.from) * ease(s.k); if (s.k === 1) { host.bang(3); host.shake(0.16); if (this.phase === 'fight') this.dust(HERE, 2.5, 2, s.x + (i ? 3 : -3)) } }
      const f = this.mine.feet[i]
      f.x = s.x - this.x; f.up = Math.sin(s.k * Math.PI) * 1.1
    })
  }

  private rise(dt: number, host: Host, theirs: MonsterPose, monster: Monster, robot: Robot) {
    const { t } = this
    monster.object.visible = t > 2.4
    robot.object.visible = false
    this.due -= dt
    if (t < 5.4) host.shake(Math.min(1, 0.15 + t * 0.12))
    if (t > 1.2 && this.due < 0 && t < 5) { this.due = 0.13; this.dust(HOLE, 11, 5); if (t < 3) host.bang(3) }
    if (t > 2.3 && !this.burst) {
      this.burst = 1
      this.rocks.reset(); this.rocks.mesh.visible = true
      // The street breaks from below, as if something drove through it
      for (const s of [0, 1.57, 3.14, 4.71]) this.rocks.update(0.001, { x: 0, z: HOLE + Math.sin(s) * 5, yaw: s }, 12)
      this.blast.boom(0, HOLE, 18)
      host.bang(9); host.shake(1)
    }
    const up = ease((t - 2.4) / 2.9)
    // It digs itself out with both front feet
    theirs.rear = 0.5 * Math.sin(up * Math.PI); theirs.paw = [Math.max(0, Math.sin(t * 5)) * (1 - up), Math.max(0, -Math.sin(t * 5)) * (1 - up)]
    if (t > 5.3) {
      const k = Math.sin(Math.min(1, (t - 5.3) / 2.5) * Math.PI)
      theirs.rear = 0.62 * k; theirs.paw = [k, k]; theirs.reach = [0.35 * k, 0.35 * k]; theirs.neck = 0.45 * k; theirs.head = 0.3 * k; theirs.look = Math.sin(t * 7) * 0.16 * k
      host.shake(k * 0.6)
      if (this.burst < 2 && t > 5.6) { this.burst = 2; host.bang(9) }
    }
    if (t > RISE) { this.phase = 'turn'; this.t = 0; host.bang(8); host.shake(0.9); host.tell('Your car has one more gear', 'Nobody at the factory talks about it.', 5) }
    return (1 - up) * -Monster.HIGH
  }
  private unfold(host: Host, robot: Robot, mine: RobotPose): number {
    const { t } = this, k = Math.min(1, Math.max(0, (t - 1.3) / 3.1))
    robot.object.visible = t > 1.3
    if (t < 1.3) host.shake(0.25)
    if (t > 1.3 && this.burst < 3) { this.burst = 3; host.bang(6); this.blast.boom(0, HERE, 4) }
    // Everything that clicks into place can be heard
    for (const [i, at] of [1.9, 2.3, 2.6, 2.9, 3.2, 3.5, 3.8, 4.1].entries()) if (t > at && this.burst < 4 + i) { this.burst = 4 + i; host.bang(3 + (i % 3)); host.shake(0.3) }
    const down = ease((t - 4.2) / 0.35) * (1 - ease((t - 4.7) / 0.7))
    mine.crouch = 0.4 + down * 2.6; mine.lean = down * 0.3; mine.aim = (t < 4.9 ? -0.5 : 0.35 * Math.sin(Math.min(1, (t - 4.9) / 0.9) * Math.PI)); mine.pods = t < 4.7 ? -0.35 : 0.05
    this.spin += t > 5 ? 0.35 : 0
    if (t > 4.35 && this.burst < 12) { this.burst = 12; host.bang(9); host.shake(1); this.dust(HERE, 11, 22) }
    shared.uFilm.value.set(0, 9, HERE + 10, 26 * k)
    if (t > TURN) {
      this.phase = 'fight'
      this.t = this.foeT = 0
      host.film(false)
      host.tell('Robot, meet turtle', `Hold ${touch() ? 'Fire' : 'W'} to shoot. Step away from its paws and its fire. When it spins, brace. Every hit charges your headlights.`, 9)
    }
    return k
  }

  private go(act: Mine) { this.act = act; this.actT = 0 }
  private turnTo(foe: Theirs) { this.foe = foe; this.foeT = 0; this.struck = this.held = false }
  private hurtMe(by: number, host: Host) {
    this.me = Math.max(0, this.me - by)
    this.go('hit')
    host.shake(0.9); host.bang(9)
    this.spark(this.to.set(this.x, 8, HERE - 4), 8)
  }

  private fight(dt: number, now: Now, host: Host, mine: RobotPose, theirs: MonsterPose): number {
    const angry = this.them < 0.45, pace = angry ? 0.82 : 1, f = this.foeT
    let lunge = 0
    /* The monster */
    if (this.foe === 'come') {
      // Every step is heard all over town
      const left = HERE - REACH - this.z, speed = 8.5 * Math.min(1, Math.max(0.1, left / 3))
      this.z += speed * dt
      const before = Math.floor(this.walk * 2)
      this.walk += dt * 0.085 * speed
      theirs.stride = Math.min(1, speed / 5); theirs.roll = Math.sin(this.walk * Math.PI * 2) * 0.035
      if (Math.floor(this.walk * 2) !== before) { host.shake(0.5); host.bang(5); this.dust(this.z + 8, 5, 4, (before % 2 ? 1 : -1) * 5) }
      if (left < 0.4) this.turnTo('wait')
    } else if (this.foe === 'wait') {
      theirs.look = Math.atan2(-this.x, REACH) * 0.8
      if (f > (this.turns ? 1.5 : 0.8) * pace) {
        // First each of its three tricks once, then as it likes
        const i = this.turns++, trick = i < 3 ? i : Math.floor(this.rand() * 3)
        this.turnTo((['slam', 'fire', 'shell'] as const)[trick])
        this.aim = this.x || (this.rand() > 0.5 ? 1 : -1)
        host.bang(trick === 1 ? 4 : 5)
      }
    } else if (this.foe === 'slam') lunge = this.slam(host, theirs, pace)
    else if (this.foe === 'fire') this.breathe(host, theirs, pace)
    else if (this.foe === 'shell') lunge = this.whirlwind(dt, now, host, theirs)
    else if (this.foe === 'dizzy') {
      theirs.look = Math.sin(f * 4.2) * 0.5; theirs.neck = -0.12 + Math.cos(f * 4.2) * 0.14; theirs.roll = Math.sin(f * 2.1) * 0.07; theirs.sink = 1
      if (f > 2.6) this.turnTo('wait')
    }

    /* The robot */
    const side = (now.right ? 1 : 0) - (now.left ? 1 : 0), free = this.act === 'stand'
    if (free || this.act === 'brace') {
      if (now.hand && this.charge >= 1 && this.foe !== 'shell') { this.go('beam'); host.bang(6) }
      else if (now.brake !== (this.act === 'brace')) this.go(now.brake ? 'brace' : 'stand')
    }
    if (free && side) { this.x = Math.max(-SIDE, Math.min(SIDE, this.x + side * 8.5 * dt)); mine.roll = -side * 0.09; mine.lean = 0.1 }
    if (this.act === 'brace') { mine.crouch = 2.4; mine.lean = 0.34; mine.aim = 0.55; mine.inward = 0.5; mine.pods = -0.25 }
    else if (this.act === 'hit') { mine.lean = -0.4; mine.twist = 0.3; mine.aim = 0.5; mine.crouch = 1.4; if (this.actT > 0.6) this.go('stand') }
    else if (this.act === 'beam') this.shine(dt, host, mine)
    if (this.act !== 'beam') this.beam.visible = false
    const firing = free && now.gas
    this.shots = Math.min(1, Math.max(0, this.shots + dt * (firing ? 3.5 : -2)))
    this.spin += dt * this.shots * 26
    if (firing && this.shots > 0.5) this.shoot(dt, host, mine)

    const [w, brace, space] = touch() ? ['Fire', 'Brace', 'Lights'] : ['W', 'S', 'Space']
    const hint = this.foe === 'slam' && !this.struck ? `Step to the ${this.aim > 0 ? 'left' : 'right'}!` : this.foe === 'fire' && f < 2.6 ? 'It breathes fire! Step out of the way'
      : this.foe === 'shell' && f < 2.6 ? `It spins! Hold ${brace} to brace` : this.charge >= 1 ? `Headlights charged. Press ${space}` : this.foe === 'dizzy' ? `It is dizzy. Hold ${w} and give it everything` : `Hold ${w} to shoot`
    host.hint(hint)
    host.fight({ me: this.me, foe: this.them, beam: this.charge, names: ['Your car', 'Turtle'] })
    if (this.them <= 0 && this.act !== 'beam') this.finish('won', host)
    else if (this.me <= 0) this.finish('lost', host)
    return lunge
  }
  private shoot(dt: number, host: Host, mine: RobotPose) {
    const { robot } = this, shell = this.foe === 'shell'
    mine.kick = 0.16; mine.lean = 0.12
    this.due -= dt
    if (this.due > 0) return
    this.due = 0.055
    this.aimAt(this.to)
    const from = robot!.muzzles[Math.floor(this.actT / 0.055) % 2]
    this.tracers.fire(from, this.to)
    this.blast.puff(from.x, from.y, from.z, [0, 0.5, -6], 1.3, 0.09)
    if (Math.random() < 0.6) this.spark(this.to)
    host.shake(0.1)
    if (Math.random() < 0.45) host.bang(2)
    // Nothing goes through the shell
    if (shell) return
    const well = this.foe === 'dizzy' ? 2 : this.theirs.rear > 0.3 ? 1.6 : 1
    this.them = Math.max(0, this.them - 0.00105 * well)
    this.charge = Math.min(1, this.charge + 0.0042)
  }
  private aimAt(to: Vector3) { to.set((Math.random() - 0.5) * 7, 6.5 + Math.random() * 6 + this.theirs.rear * 5, this.z + this.lunge + 11 + Math.random() * 3) }

  /** Up on its hind legs, and down with all its weight on one side of the street. */
  private slam(host: Host, theirs: MonsterPose, pace: number): number {
    const f = this.foeT, up = 1.5 * pace, i = this.aim > 0 ? 0 : 1
    if (f < up) { const k = ease(f / (up * 0.7)); theirs.rear = 0.62 * k; theirs.paw[i] = k; theirs.paw[1 - i] = k * 0.45; theirs.reach[i] = 0.3; theirs.neck = 0.25 * k; return 5 * k }
    theirs.look = (i ? 1 : -1) * 0.25; theirs.neck = -0.15; theirs.sink = 1.2
    if (!this.struck) this.struck = true
    if (f > up + 0.14 && !this.held) {
      this.held = true
      const x = i ? -5 : 5
      host.shake(1); host.bang(9)
      this.dust(this.z + 21, 11, 18, x)
      this.blast.boom(x, this.z + 21, 4)
      if (this.x * (i ? -1 : 1) > -0.8) this.hurtMe(this.act === 'brace' ? 0.1 : 0.18, host)
      else this.charge = Math.min(1, this.charge + 0.1)
    }
    if (f > up + 1.1) this.turnTo('wait')
    return f < up + 0.7 ? 9 : 0
  }
  /** Into the shell, and down Broadway like the largest hockey puck in the world. */
  private whirlwind(dt: number, now: Now, host: Host, theirs: MonsterPose): number {
    const f = this.foeT, long = 4.2
    theirs.tuck = f < long - 0.35 ? 1 : 0
    this.whirl = Math.PI * 2 * 9 * ease((f - 0.5) / (long - 0.7))
    if (f > 0.5 && f < long - 0.5) { host.shake(0.3); this.due -= dt; if (this.act !== 'stand' && this.due < 0 || Math.random() < dt * 14) { const a = Math.random() * 6.28; this.due = 0.1; this.spark(this.to.set(Math.cos(a) * 7, 0.8, this.z + this.lunge + Math.sin(a) * 7), 2) } }
    if (f > 1.75 && !this.struck) {
      this.struck = true
      this.held = this.act === 'brace'
      host.bang(9); host.shake(1)
      if (!this.held) this.hurtMe(0.22, host)
    }
    if (this.struck && this.held && f < 2.9) { if (now.brake) { this.charge = Math.min(1, this.charge + dt * 0.4); this.spark(this.to.set(this.x + (Math.random() - 0.5) * 6, 5 + Math.random() * 4, HERE - 5.5), 2) } host.shake(0.55) }
    if (f > long) this.turnTo(this.held ? 'dizzy' : 'wait')
    // It runs up, pushes, and is thrown back
    return f < 1.15 ? -4 * ease(f) : f < (this.held ? 2.9 : 2.1) ? 17.5 : 0
  }
  private breathe(host: Host, theirs: MonsterPose, pace: number) {
    const f = this.foeT, on = 1.25 * pace, off = on + 1.35, { mouth } = this.monster!
    if (f < on) { theirs.neck = 0.4; theirs.head = 0.25; theirs.rear = 0.12; if (f < on * 0.7) this.aim = this.x; if (Math.random() < 0.5) this.blast.puff(mouth.x, mouth.y, mouth.z, [0, 1.5, 1], 1.2, 0.5) }
    else if (f < off) {
      theirs.neck = -0.05; theirs.look = -Math.atan2(this.aim, HERE - mouth.z) * 0.9
      const long = HERE - mouth.z + 5
      for (let i = 0; i < 5; i++) this.blast.puff(mouth.x, mouth.y, mouth.z, [(this.aim - mouth.x) * 1.8 + (Math.random() - 0.5) * 3, -2 + Math.random() * 3, long * (1.3 + Math.random() * 0.7)], 3.6 + Math.random() * 2.4, 0.8)
      shared.uFilm.value.set(this.aim * 0.6, 9, HERE - 7, 90)
      host.shake(0.35)
      if (f > on + 0.45 && !this.struck && Math.abs(this.x - this.aim) < 3.4) { this.struck = true; this.hurtMe(this.act === 'brace' ? 0.12 : 0.22, host) }
    } else if (f > off + 0.5) { if (!this.struck) this.charge = Math.min(1, this.charge + 0.1); this.turnTo('wait') }
  }
  /** High beams. */
  private shine(dt: number, host: Host, mine: RobotPose) {
    const k = this.actT, on = k > 0.45 && k < 1.85, y = 9.6, long = HERE - this.z - 13
    mine.crouch = 1.5; mine.lean = on ? -0.03 : 0.2; mine.aim = -0.35; mine.inward = -0.3; mine.pods = -0.5
    this.beam.visible = on
    if (on) {
      const p = Math.min(1, (k - 0.45) * 8) * Math.min(1, (1.85 - k) * 6)
      this.beam.position.set(this.x, y, HERE - 4)
      this.beam.rotation.set(-Math.PI / 2, 0, Math.atan2(this.x, long))
      this.beam.scale.set(1.8, Math.hypot(long, this.x), 1.8)
      ;(this.beam.material as ShaderMaterial).uniforms.uPower.value = p * 2.4
      shared.uFilm.value.set(this.x * 0.3, 12, HERE - long * 0.6, 130 * p)
      host.shake(0.5)
      if (Math.random() < 0.6) this.blast.puff((Math.random() - 0.5) * 5, y + Math.random() * 3, this.z + 15, [(Math.random() - 0.5) * 9, Math.random() * 6, 7], 3.2, 0.6)
      if (k > 0.8 && this.foe !== 'dizzy') { this.turnTo('dizzy'); host.bang(9) }
      this.them = Math.max(0, this.them - dt * 0.2)
    }
    if (k > 2.15) { this.charge = 0; this.go('stand') }
  }

  private finish(phase: Phase, host: Host) {
    this.phase = phase
    this.t = this.burst = 0
    this.beam.visible = false
    host.hint(null)
    host.fight(null)
    host.film(true)
    if (phase === 'won') { this.blast.boom(0, this.z + 8, 9, 5); host.bang(9); host.shake(1) }
  }
  private end(now: Now, host: Host, mine: RobotPose, theirs: MonsterPose) {
    const { t } = this, won = this.phase === 'won'
    if (won) {
      // A turtle on its back. It will need a moment
      theirs.flip = ease(t / 1.9)
      const k = ease((t - 2) / 0.6)
      theirs.paw = [0.4 + Math.sin(t * 5) * 0.5 * k, 0.4 - Math.sin(t * 5.6) * 0.5 * k]
      theirs.stride = k * 0.8; this.walk += 0.012 * k; theirs.neck = 0.35 * k; theirs.look = Math.sin(t * 2.6) * 0.5 * k; theirs.tail = Math.sin(t * 4) * 0.5; theirs.sink = 0; theirs.roll = Math.sin(t * 2.2) * 0.09 * k
      if (t > 1.75 && !this.burst) { this.burst = 1; host.bang(9); host.shake(1); this.dust(this.z, 15, 50) }
      if (t > 3.6) { mine.aim = 0.95; mine.inward = -0.15; mine.lean = -0.1; mine.crouch = 0; mine.pods = -0.3; if (t > 4.4 && t < 5.6 && Math.random() < 0.5) { const m = this.robot!.muzzles[Math.random() > 0.5 ? 1 : 0]; this.spin += 0.5; this.blast.puff(m.x, m.y, m.z, [0, 5, -3], 1.4, 0.1); this.tracers.fire(m, this.to.set(m.x * 1.5, 70, m.z - 45)); host.bang(3) } }
    } else {
      const k = ease(t / 1.6)
      mine.lean = 0.7 * k; mine.aim = -0.85 * k; mine.crouch = 3.6 * k; mine.pods = -0.75 * k; mine.roll = 0.08 * k
      if (t < 2.5 && Math.random() < 0.4) this.blast.puff(this.x + (Math.random() - 0.5) * 6, 9, HERE, [0, 3, 0], 2, 1.6, 0)
      if (t > 1.5 && !this.burst) { this.burst = 1; host.bang(8); host.shake(0.8); this.dust(HERE, 8, 20) }
      if (t > 2) { const r = Math.sin(Math.min(1, (t - 2) / 2.4) * Math.PI); theirs.rear = 0.6 * r; theirs.paw = [r, r]; theirs.neck = 0.4 * r; if (this.burst === 1) { this.burst = 2; host.bang(9) } }
    }
    if (t > 7 && !now.veil) host.fade(() => {
      host.drive.place({ x: 5.35, z: -540, yaw: 0 })
      host.over()
      if (won) host.tell('Los Angeles is safe', 'The turtle got a parking ticket for lying across two lanes of Broadway: $73. You got one too.', 10)
      else host.tell('Out of order', 'The turtle got bored and went home before the traffic. Honk three times under the sign to call it back.', 10)
    })
  }

  shot(_pose: Pose, tall: boolean): Shot | null {
    const { t } = this
    if (this.phase === 'rise') return t < 1.7
      ? { eye: [3.2, 0.9, HERE + 5.8 - t * 0.4], look: [-0.4, 1.4, HERE - 12], fov: tall ? 70 : 50 }
      : { eye: [-3.4, 1.1 + ease(t / 6) * 1.2, HOLE + 41], look: [0, 3 + ease((t - 2.4) / 2.8) * 9, HOLE], fov: tall ? 84 : 62 }
    if (this.phase === 'turn') { const a = -0.95 + ease(t / TURN) * 1.9, r = tall ? 27 : 22; return { eye: [Math.sin(a) * Math.min(9.5, r * 0.5), 2 + ease(t / TURN) * 2.5, HERE - Math.cos(a) * r], look: [0, 1.2 + ease((t - 1.1) / 2.4) * 6.3, HERE], fov: tall ? 80 : 60 } }
    if (this.phase === 'fight') return { eye: [this.x * 0.45 + (tall ? 3 : 10.5), 18.5, HERE + (tall ? 36 : 22)], look: [this.x * 0.3 + 0.5, 7.4, HERE - 16], fov: tall ? 76 : 58 }
    if (this.phase === 'won') return t < 3.4 ? { eye: [-6.5, 3 + t * 0.7, HERE - 9.5], look: [0, 9 - ease(t / 2.4) * 3, this.z], fov: tall ? 86 : 66 } : { eye: [-8 + (t - 3.4) * 0.5, 2.4, HERE - 19], look: [this.x * 0.5, 9.5, HERE], fov: tall ? 80 : 62 }
    if (this.phase === 'lost') return { eye: [-9, 5, HERE + 19], look: [0, 8.5, HERE - 12], fov: tall ? 80 : 62 }
    return null
  }
  override reset() {
    super.reset()
    this.phase = null
    this.called = false
    this.beam.visible = this.rocks.mesh.visible = false
    if (this.robot && this.monster) this.robot.object.visible = this.monster.object.visible = false
    this.blast.clear()
    this.tracers.clear()
    shared.uFilm.value.w = 0
  }
}
