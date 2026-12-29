import { Group } from 'three'
import type { Cones } from './cones'
import type { Dog } from './dog'
import { DrillRun, fits, parkPath, type Drill, type DrillId, type Space } from './drills'
import { blackout, braker, crosswalk, puller, runner, siren, works, type Happening, type Scene } from './events'
import { BAY_FLOOR, BLOCK_X, broken, byHydrant, CUSTOMS, findRoute, inside, LIMIT, LOTS, nearest, offset, onRoad, SCHOOL, signal, YARD, type P2 } from './map'
import type { People } from './people'
import { MPH, placeFrom, seenFrom, type Impact, type Pose } from './physics'
import { along, drawRoute, laneOf, turnIn, type ExamRoute } from './route'
import { SICK } from './sick'
import { couch, mob, mom, star, stray } from './surprises'
import { stopsOf, type Traffic } from './traffic'

export interface Fault { text: string; critical: boolean; time: number }
export interface Report { result: 'pass' | 'fail'; faults: Fault[]; praise: string[]; time: number; mph: number }
export interface ExamState {
  active: boolean
  say: string
  /** Who says it. */
  from: 'examiner' | 'mom'
  /** All that is shown on the way: how many, not what. */
  errors: number
  allowed: number
  progress: number
  /** The examiner sleeps. */
  asleep: boolean
  /** Only there once the exam is over. */
  report: Report | null
}
/** As on the DMV score sheet: up to 15 errors, and not a single critical one. */
const ALLOWED = 15
/** Four miles per hour, a brisk walk. Whoever goes faster over a line where they must stop fails the exam. */
const ROLL = 1.8
export const QUIET: ExamState = { active: false, say: '', from: 'examiner', errors: 0, allowed: ALLOWED, progress: 0, asleep: false, report: null }

/** From one crossing past the next: the examiner nods off, unless someone drives like a beginner. */
interface Nap { at: number; to: number; phase: 'wait' | 'drowsy' | 'asleep' | 'over'; clock: number; /** 1 wakes them up. */ stir: number }
/** Metres per second squared that nobody sleeping notices. */
const GENTLE = 5
const DREAMS = ['Zzz… no, no, the blue folder…', 'Zzz… both hands on the wheel, grandma…', 'Zzz… I said decaf…']

type Phase = 'ask' | 'do' | 'back' | 'done'
/** Something the examiner asks for on the way. */
interface Task { kind: 'park' | 'pull' | 'stop' | 'turn'; at: number; phase: Phase; space?: Space; clock: number; from: P2; seen: number; yaw: number }

type Street = Task['kind']
/** Maneuvers that happen on the street, and those that need the cones and cars of the practice yard. */
const STREET: Street[] = ['park', 'pull', 'stop', 'turn']
const OFF_STREET: DrillId[] = ['left', 'nose', 'angled', 'garage', 'turn', 'uturn', 'side', 'slalom', 'reverse', 'eight']
/** How many the examiner asks for in one exam, in each place. */
const IN_STREET = 2, IN_YARD = 2
/** A maneuver in the practice yard: still to come, about to start, driven, just finished. */
interface Trip { id: DrillId; phase: 'plan' | 'go' | 'drive' | 'back' | 'over'; clock: number }
/** The exam picks up the examiner at the school, crosses the avenue to the practice yard, and goes from there to the road. */
type Stage = 'pickup' | 'across' | 'yard' | 'street'

const GATE_Z = (YARD.gate.z0 + YARD.gate.z1) / 2
/** The car waits in front of the school, its right side to the building. */
const WAITING: Pose = { x: 42.2, z: -102.6, yaw: 0 }
/** From the door to the passenger seat. */
const DOORSTEP: P2 = [46.4, SCHOOL.door.z], TO_CAR: P2[] = [[45, SCHOOL.door.z + 1.2], [WAITING.x + 1.75, WAITING.z - 0.3]]
/** Around the parked cars and straight over the avenue. */
const ACROSS: P2[] = (() => {
  const { x, z } = WAITING, line: P2[] = [], corner: P2 = [x, z - 7], end: P2 = [x - 7.5, z - 7]
  for (let i = 0; i <= 12; i++) { const u = i / 12, v = 1 - u; line.push([v * v * x + 2 * u * v * corner[0] + u * u * end[0], v * v * z + (2 * u * v + u * u) * end[1]]) }
  for (let k = end[0] - 1; k > -22; k--) line.push([k, GATE_Z + (end[1] - GATE_Z) * Math.max(0, (k - 9) / (end[0] - 9))])
  return line
})()
const ARRIVE: Space = { x: -21.5, z: GATE_Z, yaw: Math.PI / 2, half: 2.2, long: 3.6 }

/** One driving test. Every start draws another route and other things that happen on it. */
export class Exam {
  state: ExamState = { ...QUIET }
  route: ExamRoute = drawRoute()
  readonly props = new Group()
  /** The space the examiner wants the car in, if any. */
  space: Space | null = null
  /** The stretch of curb where the examiner wants the car to stop. */
  curb: Space | null = null
  /** Slow gear for the maneuver. */
  careful = false
  index = 0
  private faults: Fault[] = []
  private praise: string[] = []
  private readonly cool = new Map<string, number>()
  private happenings: { h: Happening; on: boolean; over: boolean }[] = []
  private task: Task | null = null
  private queue: Task[] = []
  private trips: Trip[] = []
  private nap: Nap | null = null
  private before = { v: 0, yaw: 0 }
  private readonly run = new DrillRun()
  /** What the last exam asked for. The next one asks for something else first. */
  private recent = new Set<string>()
  /** What has happened in the exams so far. It takes a while until something happens again. */
  private met = new Set<string>()
  private passed = 0
  private slowest = 99
  /** Metres before the line where the signal came on, and where the examiner asked for the turn. */
  private lead = 0
  private asked = 0
  private slow = 0
  private said = new Set<string>()
  private clock = 0
  private top = 0
  private idle = 0
  private wrong = 0
  private hush = 0
  private pulled = false
  private stage: Stage = 'street'
  /** Things in the way that are not cars. */
  solid: Scene['solid'] = []
  /** Runs around in the city as soon as it has loaded. */
  dog: Dog | null = null
  /** The dog has moved in. */
  adopted = false
  /** The examiner is on the phone. */
  calling = false
  rings = false
  /** How loud the music on the street is, 0 to 1. */
  loud = 0
  /** Something heavy has landed. The engine takes it from here. */
  thud = 0
  /** Which side the examiner sits on, and where their lap is. */
  side = 1
  lap: Scene['lap'] = () => ({ x: 0, z: 0, yaw: 0, y: 0 })
  private honked = false
  private steps = 0
  /** How many halves of the avenue the car has come to, on the way across. */
  private lanes = 0
  private signaled = false
  private at: Pose = WAITING

  constructor(private readonly traffic: Traffic, private readonly people: People, private readonly cones: Cones) {}

  /** `wish` picks events by name, for trying things out. */
  start(wish?: string[]): Pose {
    const rand = Math.random, last = this.route.way
    // Draws until everything fits: the maneuvers, someone at a crosswalk, and something nobody expects
    for (let k = 0; k < 120; k++) {
      this.stop()
      this.route = drawRoute(rand, last)
      this.plan(rand, wish)
      if (wish || (this.queue.length >= (k < 80 ? IN_STREET : 1) && this.happenings.length + (this.nap ? 1 : 0) > 1 && this.happenings.some((e) => e.h.name === 'crosswalk'))) break
    }
    this.recent = new Set([...this.queue.map((t) => t.kind as string), ...this.trips.map((t) => `yard ${t.id}`)])
    for (const { h } of this.happenings) this.met.add(h.name)
    if (this.met.size > 10) this.met.clear()
    this.faults = []
    this.praise = []
    this.cool.clear()
    this.said.clear()
    this.index = this.passed = this.clock = this.top = this.idle = this.wrong = this.hush = this.lead = this.asked = this.slow = 0
    this.slowest = 99
    this.pulled = false
    this.steps = this.lanes = 0
    this.signaled = false
    // For trying out things on the road, the exam starts there
    if (!this.trips.length) { this.stage = 'street'; this.state = { ...QUIET, active: true }; return this.leaveYard() }
    this.stage = 'pickup'
    const { examiner } = this.people
    examiner.ride = examiner.y = null
    examiner.place(...DOORSTEP, Math.PI / 2)
    examiner.play('idle')
    this.state = { ...QUIET, active: true, say: 'Good to meet you. I’m your examiner today. One moment, I’ll get in.' }
    return WAITING
  }

  /** Fills the straight stretches with things that happen. */
  private plan(rand: () => number, wish?: string[]) {
    const { legs, crossings } = this.route
    const shuffled = <T,>(list: T[]) => list.map((v): [number, T] => [rand(), v]).sort((a, b) => a[0] - b[0]).map((v) => v[1])
    this.happenings = []
    this.task = null
    this.queue = []
    this.trips = []
    const add = (h: Happening) => this.happenings.push({ h, on: false, over: false })
    // A place on a leg that keeps clear of its crosswalk and both crossings
    const room = (i: number, before = 34, after = 34, skip = 24) => {
      const l = legs[i], ok: number[] = []
      for (let k = l.from + (i ? skip : 78); k < l.to - after; k++) if (l.zebra === null || k > l.zebra + 18 || k < l.zebra - before) ok.push(k)
      return ok.length ? ok[Math.floor(rand() * ok.length)] : null
    }
    const free = shuffled(legs.map((_, i) => i))
    const take = (use: (i: number) => boolean) => { const k = free.findIndex((i) => use(i)); if (k >= 0) free.splice(k, 1) }

    // Maneuvers: some in the practice yard first, the others on the street, anywhere along the way
    const fresh = <T extends string>(list: T[], sort: string) => { const l = shuffled(list); return [...l.filter((k) => !this.recent.has(sort + k)), ...l.filter((k) => this.recent.has(sort + k))] }
    const kinds = wish ? STREET.filter((k) => wish.includes(k)) : fresh(STREET, '').slice(0, IN_STREET)
    // Turning around changes the way, so it comes last and nothing is planned behind it
    let end = Infinity
    // Streets with shops only allow a U-turn at a crossing. From a left turn, the way is in the correct lane already
    if (kinds.includes('turn')) {
      const fit = crossings.map((_, i) => i).filter((i) => i > 0), i = fit.reverse().find((k) => crossings[k].turn > 0) ?? fit[0]
      if (i) {
        const { at } = crossings[i]
        crossings[i].turn = 1
        crossings[i].back = true
        this.queue.push({ kind: 'turn', at, phase: 'ask', clock: 0, from: [0, 0], seen: 0, yaw: along(this.route.path, at - 4).yaw })
        end = at
        free.splice(0, free.length, ...free.filter((k) => k < i))
      }
    }
    // Someone always wants to cross
    if (!wish || wish.includes('crosswalk')) take((i) => { const z = legs[i].zebra; if (z === null || z < 70) return false; add(crosswalk(z, rand)); return true })
    for (const kind of kinds.filter((k) => k !== 'turn')) take((i) => {
      let at: number | null = null
      for (let k = 0; k < 20 && at === null; k++) {
        const place = room(i, 50, kind === 'stop' ? 40 : 46)
        if (place === null) return false
        const lane = along(this.route.path, place), p = along(this.route.path, place, 8.35 - laneOf(lane))
        if (kind === 'stop' || ![-7, 0, 7].some((d) => byHydrant(...placeFrom(p, 0, d)))) at = place
      }
      if (at === null) return false
      // Before a left turn the way runs in the left lane, further from the curb
      const lane = along(this.route.path, at), curb = along(this.route.path, at, 8.35 - laneOf(lane))
      const task: Task = { kind, at, phase: 'ask', clock: 0, from: [0, 0], seen: 0, yaw: lane.yaw }
      this.queue.push(task)
      if (kind === 'park') {
        const p = curb, bay: Space = { ...p, half: 1.3, long: 3.45 }
        this.traffic.clear(p.x, p.z, 17, 0)
        for (const d of [-7.1, 7.1]) { const [x, z] = placeFrom(p, 0, d); this.traffic.parked.push(this.traffic.make({ model: d > 0 ? 1 : 0, pose: { x, z, yaw: p.yaw } })) }
        task.space = bay
      } else if (kind === 'pull') { task.space = { ...curb, half: 1.3, long: 8.5 }; this.traffic.clear(curb.x, curb.z, 34, 0) }
      return true
    })
    this.queue.sort((a, b) => a.at - b.at)
    // A nap needs two stretches in a row with nothing else on them
    if (wish ? wish.includes('nap') : rand() < 0.4) {
      const i = free.find((k) => free.includes(k + 1))
      if (i !== undefined) {
        this.nap = { at: legs[i].from + (i ? 8 : 78), to: Math.min(legs[i + 1].to - 58, this.route.path.length - 134), phase: 'wait', clock: 0, stir: 0 }
        free.splice(0, free.length, ...free.filter((k) => k !== i && k !== i + 1))
      }
    }
    const yard = wish ? OFF_STREET.filter((id) => wish.includes(`yard ${id}`)) : fresh(OFF_STREET, 'yard ').filter((id) => !(kinds.includes('turn') && id === 'uturn')).slice(0, IN_YARD)
    this.trips = yard.map((id): Trip => ({ id, phase: 'plan', clock: 0 }))
    const others: Record<string, (at: number, i: number) => Happening | null> = {
      runner: (at) => runner(at, rand), braker: (at) => braker(at, rand), puller: (at) => puller(at), 
      // Only where the way really runs through the closed lane
      works: (at) => (laneOf(along(this.route.path, at - 20)) > 4.5 && laneOf(along(this.route.path, at)) > 4.5 ? works(at) : null), siren: (at) => siren(at),
      sofa: (at) => couch(at), star: (at) => star(at), dog: (at) => stray(at),
      mob: (_, i) => { const z = legs[i].zebra; return z !== null && z > 78 ? mob(z) : null },
      // Somewhere the way does not turn around
      mom: (_, i) => { const c = crossings.find((n) => Math.abs(n.at - legs[i].to) < 3); return c && !c.back && c.at < end && c.at - legs[i].from > 135 ? mom(c.at, c.turn) : null },
    }
    for (const name of shuffled((wish ?? Object.keys(others)).filter((n) => others[n])).sort((a, b) => +this.met.has(a) - +this.met.has(b))) take((i) => {
      // The police car needs a straight street behind the visitor, and they need time to get back into their lane
      const at = name === 'siren' ? room(i, 0, 78, 40) : room(i, 40, name === 'works' ? 52 : name === 'star' || name === 'sofa' ? 50 : 30), h = at !== null ? others[name](at, i) : null
      if (h) add(h)
      return !!h
    })
    const dark = crossings.filter((c) => c.lights && c.at < end)
    if (dark.length && (wish ? wish.includes('blackout') : rand() < 0.3)) { const c = dark[Math.floor(rand() * dark.length)]; add(blackout(c.at, c.node[1])) }
  }

  stop() {
    const s = this.scene({ x: 0, z: 0, yaw: 0 }, 0, 0, 0)
    for (const e of this.happenings) if (e.on && !e.over) e.h.end(s)
    this.happenings = []
    this.task = null
    this.queue = []
    this.trips = []
    this.nap = null
    this.space = this.curb = null
    this.careful = false
    broken.row = 9
    this.solid = []
    this.adopted = this.calling = this.rings = false
    this.loud = 0
    if (this.dog) this.dog.object.visible = false
    this.traffic.reset()
    this.cones.set([])
    this.state = { ...QUIET }
  }

  private scene(pose: Pose, speed: number, time: number, blink: number): Scene {
    return {
      route: this.route, traffic: this.traffic, people: this.people, cones: this.cones, props: this.props, pose, speed, index: this.index, time, blink,
      told: (at) => this.said.has(`c${this.route.crossings.findIndex((c) => c.at === at)}`), honked: this.honked, solid: this.solid, side: this.side, lap: this.lap, dog: this.dog, adopted: this.adopted, adopt: () => { this.adopted = true },
      phone: (on, ring = false) => { this.calling = on; this.rings = ring }, music: (n) => { this.loud = n }, thump: (n) => { this.thud = Math.max(this.thud, n) },
      say: (t, hold, who) => this.say(t, hold, who), fault: (t, c) => this.fault(t, c), praise: (t) => { if (!this.praise.includes(t)) this.praise.push(t) },
    }
  }
  private say(text: string, hold = 4, from: ExamState['from'] = 'examiner') {
    if (text === this.state.say) return
    this.state = { ...this.state, say: text, from }
    this.hush = hold
  }
  private fault(text: string, critical = false, wait = 9) {
    if ((this.cool.get(text) ?? -1) > this.clock || this.state.report) return
    // Nobody writes down what nobody saw
    if (this.state.asleep && !critical) return
    this.cool.set(text, this.clock + wait)
    this.faults.push({ text, critical, time: this.clock })
    this.state = { ...this.state, errors: this.faults.length }
    if (critical || this.faults.length > ALLOWED) this.finish()
  }
  finish() {
    if (!this.state.active || this.state.report) return
    const failed = this.faults.some((f) => f.critical) || this.faults.length > ALLOWED
    this.state = {
      ...this.state, progress: failed ? this.state.progress : 1, say: '', asleep: false,
      report: { result: failed ? 'fail' : 'pass', faults: this.faults, praise: this.praise, time: this.clock, mph: this.top },
    }
    this.space = null
    this.careful = false
  }

  /** Returns true when there is something new to show. */
  update(dt: number, time: number, pose: Pose, speed: number, input: { throttle: number; brake: boolean; blink: number }, onCurb: boolean, impact: Impact | null, hits: number): boolean {
    const old = this.state
    if (!old.active || old.report) return false
    const v = Math.abs(speed), mph = v * MPH, { path, crossings } = this.route
    if (this.stage === 'pickup') { this.board(dt); return this.state !== old }
    if (this.stage === 'across' && !this.trip) { this.clock += dt; this.over(pose, v, onCurb, impact); return this.state !== old }
    if (this.trip) { this.clock += dt; this.away(dt, pose, mph, input.throttle !== 0, impact, hits); return this.state !== old }
    const [i, off] = nearest(path, pose.x, pose.z, Math.max(0, this.index - 3), 45)
    if (off < 11) this.index = i
    if (v > 0.5 || this.pulled) this.clock += dt
    this.top = Math.max(this.top, mph)
    this.hush = Math.max(0, this.hush - dt)
    const progress = Math.round((this.index / path.length) * 40) / 40
    if (progress !== this.state.progress) this.state = { ...this.state, progress }

    /* Pulling out */
    if (!this.pulled) {
      this.enter(pose)
      if (!this.signaled && Math.abs(pose.x) < 9.4) { this.signaled = true; if (input.blink !== this.route.out) this.fault('Pulled out without a signal') }
      if (Math.abs(pose.x) < 8.4 && Math.abs(Math.cos(pose.yaw)) > 0.85) {
        this.pulled = true
        this.say(`Good. The limit is ${LIMIT}. Signal 100 feet before every turn, and follow the road until I say otherwise.`)
      }
    }

    /* What happens on the way */
    this.solid = []
    const s = this.scene(pose, v, time, input.blink)
    this.honked = false
    for (const e of this.happenings) {
      if (e.over) continue
      if (!e.on && this.index > e.h.at - Math.max(e.h.early, 0)) { e.on = true; e.h.begin(s) }
      if (e.on && e.h.update(dt, s)) { e.over = true; e.h.end(s) }
      if (this.state.report) return true
    }
    if (!this.task || this.task.phase === 'done') this.task = this.queue.shift() ?? null
    this.perform(dt, pose, v, speed, input)

    this.doze(dt, pose, v, onCurb || !!impact || !!hits)
    if (this.state.report) return true

    /* Where to go */
    const next = crossings[this.passed]
    if (next) {
      const gap = next.at - this.index, where = next.lights ? (broken.row === next.node[1] ? 'The lights are out ahead. Treat it as a stop sign, then' : 'At the lights,') : 'At the stop sign,'
      const onRed = next.lights && next.turn < 0 && broken.row !== next.node[1] ? ' If they’re red, stop first, then go when it’s clear.' : ''
      const way = next.turn < 0 ? `turn right.${onRed}` : next.back ? 'make a U-turn when it’s safe. Take the left lane, and drive to the middle before you turn.' : next.turn > 0 ? 'turn left.' : 'go straight on.'
      if (this.pulled && gap < (this.calling ? 135 : 88) && this.hush <= 0 && !this.said.has(`c${this.passed}`) && this.task?.phase !== 'do' && this.task?.phase !== 'back') { this.said.add(`c${this.passed}`); this.asked = gap; this.say(this.state.asleep ? `Zzz… ${next.turn < 0 ? 'turn right… no, the other right… right…' : next.turn > 0 ? 'left… turn left, mom…' : 'straight on… to the beach…'} zzz.` : `${where} ${way}`) }
      this.lead = next.turn && input.blink === next.turn ? Math.max(this.lead, gap) : 0
      // Only a stop at the line counts, not one further back in a queue
      if (gap < 7.5 && gap > -1.5) this.slowest = Math.min(this.slowest, v)
      if (gap < -1.2 && off < 9) this.cross(next, time, pose, input.blink)
    } else if (this.index > path.length - 128 && !this.said.has('end') && this.hush <= 0 && this.task?.phase !== 'do') {
      this.said.add('end')
      this.say('LA Customs is coming up on the right. Signal and turn in.')
    }

    /* How it is done */
    this.rules(pose, v, onCurb, impact, hits)
    // Wrong side of the street, away from the crossings
    const [dx, dz] = offset(pose.x, pose.z), straight = Math.max(Math.abs(dx), Math.abs(dz)) > 22 && Math.min(Math.abs(dx), Math.abs(dz)) < 9.7
    this.wrong = this.pulled && straight && laneOf(pose) < -0.7 && v > 2 && off > 3 && !this.turning ? this.wrong + dt : 0
    if (this.wrong > 1.3) this.fault('Drove on the wrong side of the road', true)
    this.hesitate(dt, time, pose, v, input.throttle)
    if (off > 17 && v < 14 && !this.careful && !this.turning) this.detour(pose)

    return this.state !== old
  }

  /** The examiner had a short night. */
  private doze(dt: number, pose: Pose, v: number, bump: boolean) {
    const n = this.nap, turned = Math.abs(Math.atan2(Math.sin(pose.yaw - this.before.yaw), Math.cos(pose.yaw - this.before.yaw))), pull = Math.abs(v - this.before.v)
    this.before = { v, yaw: pose.yaw }
    if (!n || n.phase === 'over') return
    if (n.phase === 'wait') {
      if (this.index < n.at) return
      if (this.index > n.at + 30) { n.phase = 'over'; return }
      if (this.hush > 0) return
      n.phase = 'drowsy'
      this.say('You’re doing fine. I’ll just… rest my eyes… for a second.', 4)
    }
    n.clock += dt
    if (n.phase === 'drowsy') {
      if (n.clock < 3.4) return
      n.phase = 'asleep'
      n.clock = 0
      this.state = { ...this.state, asleep: true }
      this.say('Zzz…', 3)
      return
    }
    const jolt = Math.max(pull / Math.max(dt, 0.004), (turned / Math.max(dt, 0.004)) * v * 0.7)
    n.stir = bump ? 1 : Math.max(0, n.stir + (Math.max(0, jolt - GENTLE) * 0.22 - 0.22) * dt)
    if (n.stir >= 1) return this.wake()
    if (this.hush <= 0 && n.clock > 6) { n.clock = 0; this.say(DREAMS[Math.floor(this.index / 40) % DREAMS.length], 3) }
    if (this.index > n.to) {
      n.phase = 'over'
      this.state = { ...this.state, asleep: false }
      this.praise.push('Drove so smoothly that the examiner slept')
      this.say('Hm? Oh. I was only checking the comfort. Very smooth.', 2.5)
    }
  }
  /** Too rough, or too loud. */
  private wake() {
    this.nap!.phase = 'over'
    this.state = { ...this.state, asleep: false }
    this.fault('Woke up the examiner')
    this.say('What? Who? I was NOT asleep. I’m writing that down.', 3)
  }
  honk() { this.honked = true; if (this.state.asleep) this.wake(); else if (this.state.active && !this.state.report && this.stage === 'street' && !this.nap?.clock) this.say('That’s the horn. It works. Thank you.', 2) }
  /** How deep they sleep, from 0 to 1. */
  get sleep() { const n = this.nap; return !n || !this.state.active || this.state.report ? 0 : n.phase === 'drowsy' ? Math.min(0.55, n.clock / 5) : n.phase === 'asleep' ? 1 - 0.6 * n.stir : 0 }

  /** What holds everywhere outside the yard. */
  private rules(pose: Pose, v: number, onCurb: boolean, impact: Impact | null, hits: number) {
    const mph = v * MPH
    if (mph >= LIMIT + 10) this.fault('Drove 10 mph over the speed limit', true)
    else if (mph > LIMIT + 4) this.fault('Drove over the speed limit', false, 10)
    if (v > 0.8 && !onRoad(pose.x, pose.z, 0.1) && ![...LOTS, BAY_FLOOR].some((r) => inside(r, pose.x, pose.z, 1))) this.fault('Drove on the sidewalk', true)
    else if (onCurb && v > 0.8) this.fault('Touched the curb', false, 7)
    if (impact?.what === 'car' && impact.speed > 0.6) this.fault(this.solid.find((o) => o.box.some(([x, z]) => Math.hypot(x - pose.x, z - pose.z) < 4))?.name ?? 'Hit another car', true)
    if (impact?.what === 'person') this.fault('Hit a person', true)
    if (hits) this.fault('Hit a cone', true)
    for (const p of this.people.near(pose.x, pose.z)) {
      const [right, ahead] = seenFrom(pose, p.x, p.z), [dx, dz] = offset(p.x, p.z)
      if (v > 2.6 && ahead > 0 && ahead < 3.4 && Math.abs(right) < 1.7 && (Math.abs(dx) < 9.4 || Math.abs(dz) < 9.4)) this.fault('Drove at a person on the road', true)
    }
  }

  /** The car has just gone over a line. */
  private cross(c: ExamRoute['crossings'][0], time: number, pose: Pose, blink: number) {
    const { slowest, lead, asked } = this, stopped = slowest < 0.45, row = c.node[1], out = broken.row === row
    this.passed++
    this.slowest = 99
    this.lead = this.asked = 0
    if (!c.lights && !stopped) this.fault(slowest > ROLL ? 'Ran a stop sign' : 'Rolled through a stop sign', slowest > ROLL)
    if (c.lights && out && !stopped) this.fault('Didn’t stop at lights that were out', slowest > ROLL)
    // Turning right on red is legal in California, after a full stop
    if (c.lights && !out && signal(row, c.ns, time) === 'stop') {
      if (c.turn >= 0 || slowest > ROLL) this.fault('Ran a red light', true)
      else if (!stopped) this.fault('Turned right on red without a full stop')
      else if (this.traffic.fromLeft(pose.x, pose.z, -Math.sin(pose.yaw), -Math.cos(pose.yaw), 18)) this.fault('Turned right on red in front of another car')
    }
    if (c.turn && blink !== c.turn) this.fault(c.back ? 'Made a U-turn without a signal' : `Turned ${c.turn < 0 ? 'right' : 'left'} without a signal`)
    // 100 feet is 30 metres. Whoever was told late is excused
    else if (c.turn && lead < 27 && asked > 45) this.fault('Signaled less than 100 feet before the turn')
    const lane = laneOf(pose)
    if (c.turn > 0 && lane > 4.2) this.fault(`${c.back ? 'Made a U-turn' : 'Turned left'} from the wrong lane`, true)
    if (c.turn < 0 && lane < 3) this.fault('Turned right from the wrong lane', true)
  }

  /** Standing still without a reason. */
  private hesitate(dt: number, time: number, pose: Pose, v: number, throttle: number) {
    const next = this.route.crossings[this.passed], gap = next ? next.at - this.index : 99
    const red = next && gap < 34 && (next.lights ? signal(next.node[1], next.ns, time) !== 'go' : gap < 4)
    const ahead = (x: number, z: number, far: number) => { const [r, a] = seenFrom(pose, x, z); return a > 0 && a < far && Math.abs(r) < 7 }
    const reasonToSlow = !this.pulled || red || this.careful || (this.task && this.task.phase !== 'done' && this.task.phase !== 'ask')
      || this.traffic.cars.some((c) => ahead(c.pose.x, c.pose.z, 18) || c.siren) || this.traffic.obstacles.some((o) => ahead(o.x, o.z, 22)) || this.people.near(pose.x, pose.z, 22).some((p) => ahead(p.x, p.z, 20) && Math.min(...offset(p.x, p.z).map(Math.abs)) < 10.8)
    this.idle = v < 0.4 && !throttle && !reasonToSlow ? this.idle + dt : 0
    // Ten below the limit is an error too, away from crossings and with nothing in the way
    const last = this.route.crossings[this.passed - 1], open = gap > 60 && (!last || this.index - last.at > 60) && this.index > 60 && this.index < this.route.path.length - 110
    this.slow = open && !reasonToSlow && v >= 0.4 && v * MPH < LIMIT - 10 ? this.slow + dt : 0
    if (this.slow > 9) { this.slow = 0; this.fault('Drove too slowly', false, 20) }
    if (this.idle > 8) { this.idle = 0; this.fault('Stood still without a reason', false, 12); this.say('It’s clear. Drive on, please.') }
  }

  /** A missed turn is a mistake, but the test goes on: here is another way. */
  private detour(pose: Pose) {
    this.fault(this.calling ? 'Took directions from the examiner’s mom' : 'Missed the way', false, 20)
    if (this.state.report) return
    this.reroute(pose)
    this.say('That wasn’t the way I asked for. No problem, I’ll take you back to the route.')
  }
  /** Another way to LA Customs, from wherever the car is. */
  private reroute(pose: Pose) {
    const { door, spot } = CUSTOMS
    const way = turnIn(findRoute(pose.x, pose.z, pose.yaw, { x: 9, z: door.z + 11 }), spot), old = this.route
    const s = this.scene(pose, 0, 0, 0)
    for (const e of this.happenings) if (!e.over) { if (e.on) e.h.end(s); e.over = true }
    this.task = null
    this.queue = []
    if (this.nap) this.nap.phase = 'over'
    this.state = { ...this.state, asleep: false }
    this.space = this.curb = null
    this.route = { ...old, path: way, crossings: crossingsOn(way), legs: [] }
    this.index = this.passed = 0
    this.said.clear()
    this.slowest = 99
  }

  /** The examiner walks out of the school and gets in. The car stands still until then. */
  get boarding() { return this.state.active && this.stage === 'pickup' }
  private board(dt: number) {
    const { examiner } = this.people, to = TO_CAR[this.steps]
    if (examiner.step(dt, ...to, 1.75) > 0.15 || ++this.steps < TO_CAR.length) return
    this.stage = 'across'
    this.say('Thanks for picking me up. First the training yard, straight across the avenue. Go when it’s clear.')
  }
  /** Cars on the avenue go first. Looks at one side of it when the car gets there. */
  private yielded(pose: Pose, side: number) {
    const cut = this.traffic.cars.some((c) => {
      const { x, z, yaw } = c.pose, way = -Math.cos(yaw), gap = (pose.z - z) * way
      return Math.sign(x) === side && Math.abs(x) < 9 && Math.abs(way) > 0.8 && c.v > 4 && gap > 0 && gap < c.v * 1.5
    })
    if (cut) this.fault('Pulled out in front of another car')
  }
  /** Into the avenue from the side: first one half, then perhaps the other. */
  private enter(pose: Pose) {
    const west = this.stage === 'street', from = west ? -1 : 1
    if (this.lanes === 0 && pose.x * from < 9.4) { this.lanes = 1; this.yielded(pose, from) }
    if (this.lanes === 1 && pose.x * from < 0.4) { this.lanes = 2; this.yielded(pose, -from) }
  }
  /** From the school to the gate of the yard. */
  private over(pose: Pose, v: number, onCurb: boolean, impact: Impact | null) {
    const [, off] = nearest(ACROSS, pose.x, pose.z), mph = v * MPH
    this.at = pose
    this.enter(pose)
    this.top = Math.max(this.top, mph)
    this.rules(pose, v, onCurb, impact, 0)
    if (this.state.report) return
    const lost = off > 26
    if (lost) this.fault('Missed the way', false, 20)
    if (lost || (inside(YARD.lot, pose.x, pose.z) && pose.x < -18)) { this.stage = 'yard'; this.trips[0].phase = 'go' }
  }
  private get trip() { return this.trips.find((t) => t.phase === 'go' || t.phase === 'drive' || t.phase === 'back') }
  private get following() { return this.trips.find((t) => t.phase === 'plan') }
  /** Back on the way, for a car that is stuck. */
  get place(): Pose {
    if (this.stage === 'street') return along(this.route.path, Math.max(1, this.index - 2))
    return this.stage === 'pickup' ? WAITING : along(ACROSS, Math.max(0, nearest(ACROSS, this.at.x, this.at.z)[0] - 2))
  }
  /** Where the car has to be taken now, if anywhere: to the start of the next maneuver, or to the gate. */
  get move(): 'yard' | 'street' | null {
    const t = this.trip
    if (!this.state.active || this.state.report || !t) return null
    return t.phase === 'go' ? 'yard' : t.phase === 'back' && t.clock > 1.6 ? (this.following ? 'yard' : 'street') : null
  }
  /** The maneuver in the yard, while it lasts. */
  get yard(): Drill | null { const t = this.trip; return this.state.active && t && t.phase !== 'go' ? this.run.drill : null }
  /** The car stands at the start of the maneuver. */
  enterYard(): Drill {
    let t = this.trip!
    if (t.phase === 'back') { t.phase = 'over'; t = this.following! }
    t.phase = 'drive'
    t.clock = 0
    this.run.start(t.id)
    this.careful = this.run.drill.careful
    this.state = { ...this.state, say: this.run.drill.brief }
    return this.run.drill
  }
  /** At the gate again, facing the road. */
  leaveYard(): Pose {
    if (this.trip) this.trip.phase = 'over'
    this.careful = false
    this.stage = 'street'
    this.signaled = false
    this.lanes = this.idle = this.slow = 0
    this.traffic.clear(0, GATE_Z, 13, 30)
    this.say(`Now the road. Signal ${this.route.out > 0 ? 'left' : 'right'}, let the traffic pass, and turn ${this.route.out > 0 ? 'left' : 'right'} out of the gate.`, 3)
    return this.route.start
  }
  private away(dt: number, pose: Pose, mph: number, moving: boolean, impact: Impact | null, hits: number) {
    const t = this.trip!, { drill } = this.run, name = drill.name.toLowerCase()
    t.clock += dt
    if (t.phase !== 'drive') return
    this.run.step(dt, pose, mph, moving, hits)
    if (hits) this.fault(`Hit a cone: ${name}`, false, 2)
    if (impact?.what === 'car' && impact.speed > 0.4) this.fault(`Hit a parked car: ${name}`, impact.speed > 2, 3)
    if (this.state.report) return
    const end = (text: string) => { t.phase = 'back'; t.clock = 0; this.say(text) }
    if (this.run.state.done) { this.praise.push(`${drill.name}${this.run.state.hits ? '' : ' without touching anything'}`); end(this.following ? 'Good, that’s it. One more in here.' : 'Good, that’s it. Now let’s go out on the road.') }
    else if (!inside(YARD.lot, pose.x, pose.z, 2)) { this.fault(`Left the practice yard: ${name}`); end('We weren’t finished, but let’s carry on.') }
    else if (t.clock > drill.par[1] * 2 + 25) { this.fault(`Took too long: ${name}`); end('Let’s leave it there and carry on.') }
  }

  /** Parking, pulling over, emergency stop. */
  private perform(dt: number, pose: Pose, v: number, speed: number, input: { throttle: number; brake: boolean; blink: number }) {
    const t = this.task
    if (!t || t.phase === 'done') return
    const gap = t.at - this.index
    t.clock += dt
    const done = (praise?: string) => {
      t.phase = 'done'
      this.careful = false
      this.space = this.curb = null
      if (praise && !this.praise.includes(praise)) this.praise.push(praise)
      this.hush = 0
    }

    if (t.phase === 'back') {
      if (t.kind === 'pull') {
        const [right, ahead] = seenFrom({ ...pose, x: t.from[0], z: t.from[1] }, pose.x, pose.z)
        if (ahead < -13) {
          if (laneOf(pose) < 7.75) this.fault('Backed up more than 3 feet from the curb')
          else if (Math.abs(right) > 0.7) this.fault('Didn’t keep straight while reversing')
          else this.praise.push('Reversed in a straight line')
          t.kind = 'park'; t.clock = 0; this.careful = false
          this.say('That’s far enough. Signal left and pull out when it’s clear.', 6)
        } else if (ahead > 4 || t.clock > 50) { this.fault('Didn’t reverse when asked'); done() }
      } else if (laneOf(pose) < 6.6 && speed > 1) {
        if (input.blink !== 1) this.fault('Pulled out without a signal')
        done()
      }
      return
    }

    if (t.kind === 'turn') {
      if (t.phase === 'ask' && gap < 14) { t.phase = 'do'; t.clock = 0 }
      if (t.phase !== 'do') return
      const round = Math.abs(Math.atan2(Math.sin(pose.yaw - t.yaw), Math.cos(pose.yaw - t.yaw)))
      // Done once the car is back on the street it came from
      const [dx, dz] = offset(pose.x, pose.z)
      if (round > 2.75 && laneOf(pose) > 0.8 && Math.max(Math.abs(dx), Math.abs(dz)) > 17) {
        this.praise.push('Turned the car around')
        done()
        this.reroute(pose)
        this.say('Well done. Carry on until I say otherwise.')
      } else if (gap < -48 || t.clock > 75) { this.fault('Didn’t turn around when asked'); this.say('Never mind. Follow the road.'); if (round > 0.8) this.reroute(pose); done() }
    } else if (t.kind === 'park') {
      const bay = t.space!
      if (t.phase === 'ask' && gap < 62) { t.phase = 'do'; t.clock = 0; this.space = bay; this.say('Park in the marked space on the right. Pull up beside the car in front of it, then reverse in.') }
      if (t.phase !== 'do') return
      const near = Math.hypot(pose.x - bay.x, pose.z - bay.z)
      this.careful = near < 13 && v < 3.4
      if (v < 0.1 && fits(pose, bay)) { t.seen += dt; if (t.seen > 0.6) { t.phase = 'back'; this.space = null; this.careful = false; this.praise.push('Parked in the space'); this.say('Nicely done. Signal and pull out again when it’s clear.', 6) } } else t.seen = 0
      if (gap < -30) { this.fault('Didn’t park where the examiner asked'); done() }
      if (t.clock > 95) { this.fault('Took too long to park'); this.say('Let’s leave it there. Drive on when it’s clear.'); done() }
    } else if (t.kind === 'pull') {
      if (t.phase === 'ask' && gap < 48) { t.phase = 'do'; t.clock = 0; this.curb = t.space!; this.say('Pull over to the right and stop at the marked curb, please.') }
      if (t.phase !== 'do') return
      const [, on] = seenFrom(t.space!, pose.x, pose.z), there = Math.abs(on) < t.space!.long
      if (v < 0.1 && laneOf(pose) > 7.3 && !there && on < 0 && t.clock > 2 && this.hush <= 0) this.say('A little further, please. Stop where the curb is marked.', 5)
      if (v < 0.1 && laneOf(pose) > 7.3 && there) {
        t.seen += dt
        if (t.seen > 0.7) {
          if (input.blink !== -1) this.fault('Pulled over without a signal')
          t.phase = 'back'; t.clock = 0; t.from = [pose.x, pose.z]
          this.careful = true
          this.curb = null
          this.say('Now reverse in a straight line along the curb for about three car lengths.', 6)
        }
      } else t.seen = 0
      if (gap < -34 || t.clock > 40) { this.fault('Didn’t pull over when asked'); done() }
    } else {
      if (t.phase === 'ask' && gap < 74) { t.phase = 'do'; t.clock = 0; this.say('In a moment I’ll say stop. When I do, stop the car as fast as you safely can.', 3) }
      if (t.phase !== 'do') return
      if (!t.seen && gap < 0 && v > 6 && t.clock > 3) { t.seen = 1; t.clock = 0; t.from = [pose.x, pose.z]; this.say('Stop!', 5) }
      if (!t.seen && gap < -26) done()
      // The stop was one too many for the examiner
      if (t.seen === 2) {
        const said = t.clock - dt
        if (t.clock > SICK.from && said <= SICK.from) this.say('Bleeeurgh!', 9)
        if (t.clock > SICK.to + 0.5 && said <= SICK.to + 0.5) this.say('Oh. Oh, that’s better.', 9)
        if (t.clock > SICK.end) { this.say('Sorry about that. It was the breakfast burrito, not your driving. Go on when it’s clear.', 6); done(); this.hush = 6 }
        return
      }
      if (t.seen && v < 0.2) {
        const metres = Math.hypot(pose.x - t.from[0], pose.z - t.from[1])
        if (metres > 24) this.fault('Too slow in the emergency stop')
        else this.praise.push(`Emergency stop in ${Math.round(metres * 3.28)} feet`)
        if (this.state.report) return
        this.say(metres > 24 ? 'You need to react faster than that. And I… oh no. One second.' : 'Good stop. Very… sudden. Oh no. One second.', 9)
        t.seen = 2
        t.clock = 0
        return
      }
      if (t.seen && t.clock > 4.5 && v > 3) { this.fault('Ignored the emergency stop'); done() }
    }
  }

  /** Busy with something that needs the lane to itself. */
  get maneuvering() { return this.state.active && !this.state.report && (this.task?.phase === 'do' || this.task?.phase === 'back') }
  /** Seconds since the examiner began to feel sick, while that lasts. The car stays where it is. */
  get ill() { const t = this.task; return this.maneuvering && t?.kind === 'stop' && t.seen === 2 ? t.clock : null }
  /** Turning around takes the whole width of the street. */
  get turning() { return this.task?.kind === 'turn' && this.task.phase === 'do' }
  /** The place to mark on the street. */
  get target(): Space | null { return this.stage === 'across' && !this.trip ? ARRIVE : this.space ?? this.curb }
  /** The line to show for a space, drawn from the lane into it. */
  get guide(): P2[] | null { return this.space ? parkPath(this.space) : null }
}

/** The crossings on a way that was found rather than planned. */
const crossingsOn = (path: P2[]): ExamRoute['crossings'] =>
  stopsOf(path).map((c) => {
    const a = along(path, c.at - 6), b = along(path, Math.min(path.length - 2, c.at + 42)), d = Math.sin(b.yaw - a.yaw)
    return { at: c.at, node: [Math.round(path[c.at][0] / BLOCK_X), c.row], ns: c.ns, lights: c.lights, turn: d > 0.5 ? 1 : d < -0.5 ? -1 : 0 }
  })
