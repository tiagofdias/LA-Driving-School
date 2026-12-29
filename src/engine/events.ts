import { Color, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SphereGeometry } from 'three'
import type { Role } from './assets'
import { Builder, canvas, fitText, pick, printed } from './build'
import type { Cones } from './cones'
import type { Dog } from './dog'
import { broken, type P2 } from './map'
import { world } from './materials'
import type { People, Person } from './people'
import { placeFrom, seenFrom, type Pose } from './physics'
import { along, laneOf, type ExamRoute } from './route'
import { surpriseProps } from './surprises'
import { stopsOf, type Other, type Traffic } from './traffic'

/** What an event may use, and what it can tell the examiner. */
export interface Scene {
  route: ExamRoute
  traffic: Traffic
  people: People
  cones: Cones
  props: Group
  pose: Pose
  /** Metres per second. */
  speed: number
  /** Place on the route. */
  index: number
  time: number
  blink: number
  /** The examiner has given the direction for the crossing at this place. */
  told(at: number): boolean
  /** The horn, since the last frame. */
  honked: boolean
  /** Things in the way that are not cars, for one frame. */
  solid: { box: P2[]; name: string }[]
  /** On the other seat: which side it is on, and where somebody on its lap is. */
  side: number
  lap(): Pose & { y: number }
  dog: Dog | null
  adopted: boolean
  adopt(): void
  phone(on: boolean, ring?: boolean): void
  music(level: number): void
  thump(force: number): void
  say(text: string, hold?: number, who?: 'mom'): void
  fault(text: string, critical?: boolean): void
  praise(text: string): void
}
export interface Happening {
  name: string
  /** Where on the route it takes place, and how far before that it is set up. */
  at: number
  early: number
  begin(s: Scene): void
  /** Returns true when it is over. */
  update(dt: number, s: Scene): boolean
  end(s: Scene): void
}

const WALKERS: Role[] = ['w1', 'w2', 'w3', 'w4', 'm1', 'm3', 'm4', 'm5', 'm6', 'm7']
const facing = (from: P2, to: P2) => Math.atan2(-(to[0] - from[0]), -(to[1] - from[1]))
/** Half the way across a street, with a little pavement on each side. */
const EDGE = 11.2

/** Someone waits at the crosswalk halfway down the block and sets off when the car comes near. */
export function crosswalk(at: number, rand: () => number): Happening {
  const group: { who: Person; delay: number; from: P2; to: P2 }[] = [], fromRight = rand() < 0.6, size = rand() < 0.35 ? 2 : 1
  let went = false, clock = 0, judged = false
  return {
    name: 'crosswalk', at, early: 95,
    begin(s) {
      const base = along(s.route.path, at), lane = laneOf(base), roles = [...WALKERS].sort(() => rand() - 0.5)
      for (let i = 0; i < size; i++) {
        const who = s.people.actor(roles[i]), a = placeFrom(base, (fromRight ? EDGE : -EDGE) - lane, i * 0.9 - 0.3), b = placeFrom(base, (fromRight ? -EDGE - 1 : EDGE + 1) - lane, i * 0.9 - 0.3)
        who.place(...a, facing(a, b))
        who.play(rand() < 0.4 ? 'phone' : 'idle')
        group.push({ who, delay: i * 0.5, from: a, to: b })
      }
      const [x, z] = s.route.path[at]
      s.traffic.clear(x, z, 13, 0)
    },
    update(dt, s) {
      const left = at - (s.index + 2.3)
      if (!went) { if (left < Math.max(30, s.speed * 2.6)) went = true; return left < -20 }
      clock += dt
      let busy = false
      for (const g of group) {
        if (clock < g.delay) { busy = true; continue }
        const [right, ahead] = seenFrom(s.pose, g.who.x, g.who.z)
        // Nobody walks in front of a car that is not going to stop
        const danger = s.speed > 3 && ahead > -1 && ahead < 2.4 + s.speed * 0.62 && Math.abs(right) < 4.4 && Math.abs(right) > 1.2
        const rest = Math.hypot(g.to[0] - g.who.x, g.to[1] - g.who.z)
        if (rest < 0.3) { g.who.play('idle'); continue }
        busy = true
        if (danger) { g.who.play('idle'); continue }
        g.who.step(dt, ...g.to, 1.55)
        s.traffic.obstacles.push({ x: g.who.x, z: g.who.z, r: 0.5 })
      }
      if (!judged && left < -1.5) {
        judged = true
        // Still on this half of the street, or on the way to it
        const inTheWay = group.some((g) => { const lane = laneOf({ x: g.who.x, z: g.who.z, yaw: along(s.route.path, at).yaw }); return fromRight ? lane > -1 && lane < 9.6 : lane > -4 && lane < 9 })
        if (inTheWay) s.fault('Didn’t stop for a person on the crosswalk', true)
        else s.praise('Gave way at the crosswalk')
      }
      return !busy && left < -12 || left < -60
    },
    end(s) { for (const g of group) s.people.dismiss(g.who) },
  }
}

const ball = () => {
  const m = new Mesh(new SphereGeometry(0.14, 20, 14), world(new MeshStandardMaterial({ roughness: 0.5 }), 'ball', { both: 'varying vec3 vB;', vertex: 'vB = position;', albedo: 'diffuseColor.rgb = abs(vB.x) < 0.028 || abs(vB.z) < 0.028 ? vec3(0.02) : vec3(0.75, 0.2, 0.04);' }))
  m.castShadow = true
  return m
}
/** Someone runs into the street between parked cars, sometimes after a ball. */
export function runner(at: number, rand: () => number): Happening {
  const withBall = rand() < 0.65, toy = ball()
  let who: Person | null = null, clock = -1, from: P2 = [0, 0], to: P2 = [0, 0], judged = false, reach = 3, first = 0, slowest = 99
  return {
    name: 'runner', at, early: 110,
    begin(s) {
      const base = along(s.route.path, at), lane = laneOf(base)
      from = placeFrom(base, 12.4 - lane, 0)
      to = placeFrom(base, -12 - lane, -1)
      // Seconds until they are right in front of the car
      reach = (withBall ? 0.85 : 0) + (12.4 - lane) / 2.7
      who = s.people.actor(pick(['m3', 'w2', 'm1', 'w4'] as Role[], rand))
      who.place(...from, facing(from, to))
      who.play('idle')
      const [x, z] = placeFrom(base, 8.4 - lane, 0)
      s.traffic.clear(x, z, 3.6, 0)
      // A parked car hides them until late
      const [hx, hz] = placeFrom(base, 8.4 - lane, -4.4)
      s.traffic.clear(hx, hz, 4, 0)
      s.traffic.parked.push(s.traffic.make({ model: 1, pose: { x: hx, z: hz, yaw: base.yaw } }))
    },
    update(dt, s) {
      const left = at - (s.index + 2.3)
      if (clock < 0) { if (left < Math.max(16, s.speed * reach) && left > 4) { clock = 0; first = s.speed } else return left < -10 }
      clock += dt
      slowest = Math.min(slowest, s.speed)
      const w = who!
      if (withBall) {
        const k = Math.min(1, clock / 2.8), e = 1 - (1 - k) * (1 - k), way = Math.hypot(to[0] - from[0], to[1] - from[1]) - 3
        const [bx, bz] = [from[0] + (to[0] - from[0]) * e * 0.86, from[1] + (to[1] - from[1]) * e * 0.86]
        s.props.add(toy)
        toy.position.set(bx, 0.14 + Math.abs(Math.sin(clock * 7)) * 0.5 * (1 - k), bz)
        toy.rotation.x = (e * way) / 0.14
      }
      if (clock < (withBall ? 0.85 : 0)) return false
      const [right, ahead] = seenFrom(s.pose, w.x, w.z), rest = Math.hypot(to[0] - w.x, to[1] - w.z)
      const danger = s.speed > 3 && ahead > 0 && ahead < 2.4 + s.speed * 0.5 && Math.abs(right) < 4.2 && Math.abs(right) > 1.2
      if (rest > 0.3) {
        if (danger) w.play('idle'); else w.step(dt, ...to, 2.7)
        s.traffic.obstacles.push({ x: w.x, z: w.z, r: 0.5 })
      } else w.play('idle')
      if (!judged && left < -1.5) {
        judged = true
        if (Math.abs(right) < 3.2 && slowest > 2) s.fault('Didn’t stop for someone running into the street', true)
        else if (slowest < first * 0.6) s.praise('Reacted in time to someone in the street')
      }
      return (rest <= 0.3 && left < -10) || left < -60
    },
    end(s) { if (who) s.people.dismiss(who); s.props.remove(toy) },
  }
}

/** The car in front stops dead for no reason you can see. */
export function braker(at: number, rand: () => number): Happening {
  let car: Other | null = null, clock = -1
  return {
    name: 'braker', at, early: 75,
    begin(s) {
      const { path } = s.route
      const s0 = Math.min(at - 8, s.index + 30), [x, z] = path[Math.floor(s0)]
      s.traffic.clear(x, z, 0, 16)
      const open = path.slice(0, path.length - 40)
      car = s.traffic.make({ model: rand() < 0.5 ? 0 : 1, loop: { path: open, stops: stopsOf(open), closed: false }, s: s0, v: Math.max(7, s.speed), cruise: 11 })
      s.traffic.cars.push(car)
    },
    update(dt, s) {
      if (!car || car.gone) return true
      const gap = car.s - s.index
      if (clock < 0) {
        if (car.s > at && gap < 30 && car.v > 6) clock = 0
        else if (gap > 45) car.cruise = 6.5
        else car.cruise = 11
        return s.index > at + 60
      }
      clock += dt
      car.hold = clock < 2.4
      if (car.hold && car.v > 0) car.v = Math.max(0, car.v - 5 * dt)
      if (clock > 3) { car.cruise = 14.5; if (clock > 3.2 && clock - dt <= 3.2) s.praise('Kept a safe distance') }
      return clock > 5
    },
    end() { if (car) car.hold = false },
  }
}

/** A parked car pulls out right in front of you. */
export function puller(at: number): Happening {
  let car: Other | null = null, clock = -1
  return {
    name: 'puller', at, early: 120,
    begin(s) {
      const { path } = s.route, base = along(path, at), lane = laneOf(base), out: P2[] = []
      for (let i = 0; i < 16; i++) { const k = i / 15, e = k * k * (3 - 2 * k), p = along(path, at + i * 0.95, (8.4 - lane) * (1 - e)); out.push([p.x, p.z]) }
      out.push(...path.slice(at + 15, path.length - 40))
      const [x, z] = placeFrom(base, 8.4 - lane, 2)
      s.traffic.clear(x, z, 9.5, 0)
      car = s.traffic.make({ model: 1, paint: new Color('#e9e6df'), loop: { path: out, stops: stopsOf(out), closed: false }, s: 1.5, v: 0, cruise: 8, hold: true })
      s.traffic.cars.push(car)
    },
    update(dt, s) {
      if (!car || car.gone) return true
      const left = at - s.index
      if (clock < 0) { if (left < 48) car.blink = 1; if (left < Math.max(24, s.speed * 2.1)) clock = 0; return left < -5 }
      clock += dt
      car.hold = false
      // They look, a little late, and go
      if (left > 6 && clock < 1.6) car.v = Math.max(car.v, 2.6 + clock * 1.4)
      if (clock > 3) car.blink = 0
      if (clock > 5) { car.cruise = 13; s.praise('Made room for a car that pulled out') }
      return clock > 5
    },
    end() { if (car) car.hold = false },
  }
}

const sheet = (w: number, h: number, bg: string, draw: (c: CanvasRenderingContext2D) => void) => canvas(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = '#141414'; c.textAlign = 'center'; draw(c) })
let worksFace: Group | null = null
/** Signs and barriers of a small building site, facing the traffic that arrives. */
function barriers() {
  if (worksFace) return worksFace
  const g = new Group(), b = new Builder()
  for (const [x, z] of [[-0.9, 0], [0.9, 0]]) b.rod(x, 0, z, 0.03, 1.15, '#c9ccc9', undefined, 6)
  for (const y of [0.55, 0.95]) for (let i = 0; i < 8; i++) b.box(-1.2 + i * 0.3, -0.9 + i * 0.3, y, y + 0.2, -0.03, 0.03, i % 2 ? '#f3f3ee' : '#ff5a1a', { rough: 0.4, glow: 0.1 })
  // A pile of sand, a compressor and an open trench
  b.add(new SphereGeometry(1.1, 14, 8).scale(1, 0.55, 1.3).translate(0.1, 0, -7), '#b59a6d', { rough: 1 })
  b.box(-0.75, 0.75, 0.35, 1.35, -14.6, -12.4, '#e0a21b', { rough: 0.45 }); b.box(-0.6, 0.6, 1.35, 1.45, -14.4, -12.6, '#33363a')
  for (const x of [-0.75, 0.75]) b.add(new SphereGeometry(0.3, 12, 8).scale(0.4, 1, 1).translate(x, 0.3, -13.5), '#17181a')
  b.box(-0.9, 0.9, 0.006, 0.012, -11.6, -8.8, '#14110e'); b.box(-1.05, 1.05, 0.004, 0.02, -11.8, -11.6, '#7a6a52'); b.box(-1.05, 1.05, 0.004, 0.02, -8.8, -8.6, '#7a6a52')
  b.rod(-0.55, 0, 15, 0.03, 2.1, '#c9ccc9', undefined, 6)
  g.add(b.mesh())
  const face = new Mesh(new PlaneGeometry(0.95, 0.95).rotateZ(Math.PI / 4).translate(-0.55, 2, 15.05), printed(sheet(512, 512, '#ff6b12', (c) => {
    c.lineWidth = 11; c.beginPath(); c.roundRect(14, 14, 484, 484, 26); c.stroke(); c.translate(256, 256); c.rotate(Math.PI / 4)
    fitText(c, 'ROAD', 0, -62, 300, 104, 700); fitText(c, 'WORK', 0, 42, 400, 104, 700); fitText(c, 'AHEAD', 0, 146, 330, 104, 700)
  }), 0.4))
  const arrow = new Mesh(new PlaneGeometry(1.7, 0.8).translate(0, 1.65, 0.05), printed(sheet(512, 240, '#17181a', (c) => {
    // An arrow of amber lamps
    const lamps: [number, number][] = [...Array.from({ length: 9 }, (_, i): [number, number] => [92 + i * 41, 120]), [130, 82], [130, 158], [168, 44], [168, 196]]
    for (const [x, y] of lamps) { c.fillStyle = '#4a3208'; c.beginPath(); c.arc(x, y, 19, 0, 7); c.fill(); c.fillStyle = '#ffb21e'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill() }
  }), 1.4))
  g.add(face, arrow)
  return (worksFace = g)
}
/** The right lane is closed: cones, a barrier and a worker who waves you around. */
export function works(at: number): Happening {
  let man: Person | null = null
  return {
    name: 'works', at, early: 150,
    begin(s) {
      const base = along(s.route.path, at), lane = laneOf(base), P = (right: number, ahead: number) => placeFrom(base, right - lane, ahead)
      const [x, z] = P(6, 6)
      s.traffic.clear(x, z, 26, 0)
      const set = barriers()
      set.position.set(P(5.6, 0)[0], 0, P(5.6, 0)[1])
      set.rotation.y = base.yaw
      s.props.add(set)
      s.cones.set([...Array.from({ length: 6 }, (_, i) => P(7.2 - i * 0.68, -11 + i * 2)), ...Array.from({ length: 7 }, (_, i) => P(3.75, 2 + i * 2.7)), P(5, 20.5), P(6.6, 21.5)])
      man = s.people.actor('worker')
      const spot = P(5.4, 3.2)
      man.place(...spot, base.yaw + Math.PI)
      man.play('wave')
      const c = Math.cos(base.yaw), n = Math.abs(c) > 0.5
      s.traffic.works = { x, z, ns: n, dir: n ? -Math.sign(c) : -Math.sign(Math.sin(base.yaw)) }
    },
    update(_, s) {
      if (at - s.index < 60 && s.traffic.works && s.index < at - 58) s.say('Roadworks ahead. Move over when it’s clear.')
      if (s.index > at + 24 && s.index < at + 26) s.praise('Passed the roadworks')
      return s.index > at + 45
    },
    end(s) { if (man) s.people.dismiss(man); s.props.remove(barriers()); s.traffic.works = null; s.cones.set([]) },
  }
}

/** A police car with its siren on comes up from behind. */
export function siren(at: number): Happening {
  let car: Other | null = null, clock = 0, judged = false, stopped = false, moved = false
  return {
    name: 'siren', at, early: 0,
    begin(s) {
      const { path } = s.route, open = path.slice(0, path.length - 40), s0 = Math.max(1, s.index - 62)
      car = s.traffic.make({ model: 0, paint: new Color('#ffffff'), siren: true, loop: { path: open, stops: [], closed: false }, s: s0, v: 15, cruise: 17, shift: 3.5, shiftTo: 3.5 })
      s.traffic.cars.push(car)
    },
    update(dt, s) {
      if (!car || car.gone) return true
      clock += dt
      const gap = car.s - s.index
      // The law: drive to the right edge of the road, and stop until it has passed. Parked cars leave little room
      if (!judged) {
        const right = laneOf(s.pose) > 5.7
        if (right && s.speed < 0.6) stopped = true
        if (right || s.speed < 2) moved = true
        if (gap > 4 || clock > 14) {
          judged = true
          if (stopped) s.praise('Pulled over for the police car')
          else if (moved) s.fault('Didn’t pull over and stop for the police car')
          else s.fault('Ignored a police car with its siren on', true)
        }
      }
      // Whoever refuses to move gets overtaken on the wrong side
      if (clock > 13) car.shiftTo = 7
      return gap > 90 || clock > 26
    },
    end() { if (car) car.shiftTo = 3.5 },
  }
}

/** The lights at a crossing have failed. They blink red, and that means stop. */
export function blackout(at: number, row: number): Happening {
  return { name: 'blackout', at, early: 170, begin() { broken.row = row }, update: (_, s) => s.index > at + 40, end() { broken.row = 9 } }
}

/** One of each prop, so the graphics card has seen them before they are needed. */
export const allProps = () => { const g = new Group(); g.add(ball(), barriers(), surpriseProps()); return g }
