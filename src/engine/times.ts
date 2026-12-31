import type { Object3D } from 'three'
import { loadPerson, type Assets } from './assets'
import type { Era } from './era'
import { JumpFx } from './jump'
import type { People, Person } from './people'
import { MPH, placeFrom, type Pose } from './physics'

export type Where = 'past' | 'now' | 'future' | 'moon' | 'river' | 'small' | 'palace' | 'dino'
/** What the last sign in the tunnel calls a time, and the color of its light. */
const PLACE: Record<Where, [name: string, tint: string]> = { past: ['OLD WEST', '#ffa13d'], now: ['TODAY', '#ffd9a0'], future: ['TOMORROW', '#ff3fa4'], moon: ['THE MOON', '#ffffff'], river: ['THE RIVER', '#9fdcff'], small: ['THE FRONT DESK', '#ffd9a0'], palace: ['THE MANSION', '#9fb4ff'], dino: ['DINOSAURS', '#a8e05f'] }

/** Where cars come back to in the city of today: the main avenue, with all of it ahead. */
const HOME: Pose = { x: 5.35, z: -22, yaw: 0 }
export const JUMP = 88
export const PAST = 1879, FUTURE = 2085, DINOS = -66e6
type Trips = 'past' | 'future' | 'dino'
const YEAR: Record<Trips, number> = { past: PAST, future: FUTURE, dino: DINOS }
/** Seconds: the run-up in slow motion, and the arrival. */
const RUN = 2.4, LAND = 3.1
/** How much slower the film runs than the car. */
const SLOW = 0.34

type Phase = 'run' | 'tunnel' | 'land'
interface Trip { phase: Phase; t: number; from: Pose; at: Pose; v: number; to: Where; end: number; ready: boolean; asked: boolean }
export type Shot = { eye: [number, number, number]; look: [number, number, number]; fov: number; shake?: number }

interface Host {
  assets: Assets
  people: People
  /** Sends something to the graphics card before anyone sees it. */
  show(thing: Object3D, world?: boolean): Promise<void>
  /** Changes the world while the screen is dark. */
  swap(era: Era | null, start: Pose): void
  emit(change: { era?: Where }): void
  /** The film is over and the wheel belongs to the visitor again. */
  done(speed: number): void
}

/** The time machine: what happens at 88 miles per hour, and the three worlds it leads to. */
export class Times {
  readonly fx = new JumpFx()
  marty: Person | null = null
  doc: Person | null = null
  era: Era | null = null
  trip: Trip | null = null
  /** 0 to 1, how close the car is to the jump. */
  charge = 0
  private readonly eras = new Map<Where, Promise<Era>>()
  private armed = true

  constructor(private readonly base: string, private readonly host: Host) {}

  get where(): Where { return this.era?.id ?? 'now' }
  /** The car is between two times, and nothing of either can be seen. */
  get between() { return this.trip?.phase === 'tunnel' }

  /** Fetches the two who ride along and all worlds, as soon as somebody picks the car. */
  private ready?: Promise<void>
  prepare() {
    this.ready ??= (async () => {
      const [marty, doc] = await Promise.all((['marty', 'doc'] as const).map((r) => loadPerson(this.base, r)))
      for (const [role, scene] of [['marty', marty], ['doc', doc]] as const) {
        const who = this.host.people.guest(role, scene)
        await this.host.show(who.object)
        who.object.visible = false
        this[role] = who
      }
      this.host.people.join(this.marty!, this.doc!)
      await this.load('past')
      await this.load('future')
      await this.load('dino')
    })().catch((error) => { this.ready = undefined; console.warn('The time machine is not complete.', error) })
    return this.ready
  }
  private load(id: Trips) {
    let job = this.eras.get(id)
    if (!job) {
      job = (async () => {
        const era = id === 'past' ? await (await import('./west')).createWest(this.base, this.host.people) : id === 'dino' ? await (await import('./dino')).createDino(this.base) : await (await import('./future')).createFuture(this.host.assets, this.host.people)
        await this.host.show(era.group, true)
        return era
      })()
      job.catch(() => this.eras.delete(id))
      this.eras.set(id, job)
    }
    return job
  }

  /** While somebody drives. `able` says that nothing else is going on. */
  drive(dt: number, car: Pose, speed: number, able: boolean) {
    const mph = speed * MPH, near = able && this.armed ? Math.min(1, Math.max(0, (mph - 62) / 26)) : 0
    this.charge += (near - this.charge) * Math.min(1, dt * 5)
    if (this.charge < 0.004) this.charge = 0
    if (mph < 50) this.armed = true
    if (able && this.armed && mph >= JUMP) this.leave(car, speed)
  }
  /** The next place out of the hat. All three have had their turn before one comes again. */
  private chance(): Trips {
    if (!this.hat.length) this.hat = ['past', 'future', 'dino']
    return this.hat.splice(Math.floor(Math.random() * this.hat.length), 1)[0]
  }
  private hat: Trips[] = []
  /** Starts the film. Where it leads is up to chance, and from anywhere else it leads back home. */
  leave(car: Pose, speed: number, to: Where = this.era ? 'now' : this.chance()) {
    if (this.trip) return
    this.armed = false
    this.trip = { phase: 'run', t: 0, from: { ...car }, at: { ...car }, v: speed, to, end: 0, ready: false, asked: false }
    this.fx.letter(this.era?.year ?? new Date().getFullYear(), to === 'now' ? new Date().getFullYear() : YEAR[to as Trips], PLACE[to][0], [PLACE[this.where][1], PLACE[to][1]])
    if (to !== 'now') void this.load(to as Trips).catch(() => {})
  }
  /** Any other world, without the film. */
  visit(era: Era | null, start: Pose) {
    this.era = era
    this.host.swap(era, start)
    this.host.emit({ era: this.where })
  }
  /** Back to today at once, without the film. */
  home() {
    this.trip = null
    this.charge = 0
    this.fx.clear()
    this.fx.out()
    if (!this.era) return
    this.era = null
    this.host.emit({ era: 'now' })
    this.host.swap(null, HOME)
  }

  /** Moves the film on. Returns where the car is. */
  step(dt: number, time: number): Pose | null {
    const { fx, trip: j } = this
    fx.update(dt, time)
    if (!j) return null
    j.t += dt
    const ahead = (from: Pose, d: number): Pose => { const [x, z] = placeFrom(from, 0, d); return { x, z, yaw: from.yaw } }
    if (j.phase === 'run') {
      // The last moment runs a little faster again
      const k = j.t < RUN - 0.45 ? SLOW : SLOW + ((j.t - RUN + 0.45) / 0.45) * 0.5
      j.end += j.v * k * dt
      j.at = ahead(j.from, j.end)
      this.charge = Math.min(1, this.charge + dt)
      if (!j.asked && j.t > RUN - 0.9) { j.asked = true; fx.streak(j.at, time, j.v * SLOW) }
      if (j.t >= RUN) { Object.assign(j, { phase: 'tunnel', t: 0, asked: false }); fx.bang(1.25) }
    } else if (j.phase === 'tunnel') {
      this.charge = Math.max(0.35, this.charge - dt)
      // Behind the walls of the tunnel the world changes. If it is still on its way, more years go by.
      if (!j.asked && j.t > 0.5) {
        j.asked = true
        const enter = (era: Era | null) => {
          if (this.trip !== j) return
          this.era = era
          fx.clear()
          j.from = { ...(era?.start ?? HOME) }
          j.at = { ...j.from }
          this.host.swap(era, j.from)
          this.host.emit({ era: this.where })
          j.ready = true
        }
        if (j.to === 'now') enter(null)
        else void this.load(j.to as Trips).then(enter, () => { fx.letter(new Date().getFullYear(), new Date().getFullYear(), PLACE.now[0], [PLACE.now[1], PLACE.now[1]]); enter(null) })
      }
      if (fx.pass(j.t, j.ready)) { fx.out(); fx.bang(1.3); fx.streak(j.from, time, j.v * 0.42); Object.assign(j, { phase: 'land', t: 0, end: 0 }) }
    } else {
      this.charge = Math.max(0, this.charge - dt * 0.4)
      j.end += j.v * (0.42 + 0.03 * Math.min(1, j.t / LAND)) * dt
      j.at = ahead(j.from, j.end)
      if (j.t >= LAND) { this.trip = null; this.host.done(j.v * 0.45) }
    }
    return j.at
  }

  /** The camera during the film. */
  shot(tall: boolean): Shot | null {
    const j = this.trip
    if (!j) return null
    const by = (p: Pose, r: number, u: number, a: number): [number, number, number] => { const [x, z] = placeFrom(p, r, a); return [x, u, z] }, wide = tall ? 1.35 : 1
    if (j.phase === 'run') {
      const { t } = j
      if (t < 1.1) { const k = t / 1.1; return { eye: by(j.at, (2.5 - k * 0.7) * wide, 0.42 + k * 0.1, (5 - k * 0.5) * wide), look: by(j.at, -0.1, 0.66, 0.5), fov: 40, shake: 0.5 } }
      // The car goes right past the camera, which turns after it
      const end = this.finish(j)
      return { eye: by(end, 2.6, 0.6, -9), look: by(j.at, 0, 0.62, 0.4), fov: tall ? 58 : 48, shake: 0.9 }
    }
    if (j.phase === 'tunnel') {
      // Once around the car, from the faces behind the windscreen to the view ahead
      const k = Math.min(1, j.t / 2.6), e = k * k * (3 - 2 * k), a = 0.35 + e * 2.79, r = (4.2 + e * 2.4) * wide
      return { eye: by(j.at, Math.sin(a) * r, 0.95 + e * 0.95, Math.cos(a) * r), look: by(j.at, 0, 0.75 + e * 0.75, e * 6), fov: tall ? 66 : 50 + e * 14, shake: 0.25 }
    }
    const p = j.from
    if (j.t < 1.7) return { eye: by(p, 3.1, 0.55, 30), look: by(j.at, 0, 0.75, 0), fov: tall ? 50 : 34 }
    const k = (j.t - 1.7) / (LAND - 1.7), e = k * k * (3 - 2 * k)
    return { eye: by(j.at, 2.9 * Math.cos(e * 1.57) + Math.sin(e * 3.14) * 1.6, 0.8 + 1.3 * e, 4.6 - 11.4 * e), look: by(j.at, 0, 0.8 + 0.3 * e, 3.5 * e), fov: 44 + 14 * e }
  }
  /** Where the car will be when the film's first part ends. */
  private finish(j: Trip): Pose {
    const left = Math.max(0, RUN - j.t), s = Math.min(left, 0.45), slow = Math.max(0, left - 0.45), k0 = left < 0.45 ? SLOW + ((0.45 - left) / 0.45) * 0.5 : SLOW
    const [x, z] = placeFrom(j.at, 0, j.v * (slow * SLOW + (s * (k0 + SLOW + 0.5)) / 2))
    return { x, z, yaw: j.at.yaw }
  }
}
