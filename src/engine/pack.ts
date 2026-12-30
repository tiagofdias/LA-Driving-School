import { Color } from 'three'
import { onRoad, type P2 } from './map'
import { placeFrom, seenFrom, type Pose } from './physics'
import type { Other, Traffic } from './traffic'

const PAINT = new Color('#ffffff')
/** Metres between two points of the trail. */
export const STEP = 0.5

/** A police car that follows the trail of the visitor. */
interface Hunter {
  car: Other
  /** Where it is on the trail, in points from its start, and how far to the right of it it wants to be. */
  at: number
  side: number
  clock: number
  /** How sharply it turns, in radians per metre. */
  turn: number
  /** It has only just joined, and drives as fast as everybody else. */
  fresh: boolean
}
/** From the middle of a patrol car to its rear axle, which follows where the car points. */
const AXLE = 1.35

/** Police cars that go after the visitor. */
export class Pack {
  readonly trail: Pose[] = []
  readonly hunters: Hunter[] = []
  constructor(private readonly traffic: Traffic) {}

  unit(pose: Pose, siren = true) { return this.traffic.make({ model: 3, paint: PAINT, police: true, siren, pose: { ...pose } }) }

  /** A place on the trail. Past its end the way goes straight on, from the visitor. */
  spot(at: number, p: Pose): Pose {
    const { trail } = this, end = trail.length - 1, q = trail[end], rest = Math.hypot(p.x - q.x, p.z - q.z) / STEP
    if (at >= end + rest) { const d = (at - end - rest) * STEP; return { x: p.x - Math.sin(p.yaw) * d, z: p.z - Math.cos(p.yaw) * d, yaw: p.yaw } }
    const i = Math.max(0, Math.min(end, Math.floor(at))), a = trail[i], b = i < end ? trail[i + 1] : p, k = Math.max(0, Math.min(1, (at - i) / (i < end ? 1 : rest || 1)))
    return { x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k, yaw: a.yaw + Math.atan2(Math.sin(b.yaw - a.yaw), Math.cos(b.yaw - a.yaw)) * k }
  }
  /**
   * They really drive: each one looks at a point of the trail ahead of it, turns its front wheels towards that,
   * and speeds up or brakes to keep its distance. Nobody is ever just moved.
   */
  follow(dt: number, p: Pose, speed: number, mode: 'tail' | 'run' | null, y = 0) {
    const { trail, hunters } = this
    if (!trail.length) trail.push({ ...p })
    for (let last = trail[trail.length - 1], run = Math.hypot(p.x - last.x, p.z - last.z); run >= STEP; run -= STEP) {
      last = { x: last.x + ((p.x - last.x) / run) * STEP, z: last.z + ((p.z - last.z) / run) * STEP, yaw: p.yaw }
      trail.push(last)
    }
    const old = trail.length - 460
    if (old > 0) { trail.splice(0, old); for (const h of hunters) h.at = Math.max(0, h.at - old) }
    const end = trail.length - 1 + Math.hypot(p.x - trail[trail.length - 1].x, p.z - trail[trail.length - 1].z) / STEP
    hunters.forEach((h, i) => {
      const { car } = h, { pose } = car
      h.clock += dt
      if (h.fresh) { h.fresh = false; car.v = speed }
      // How far along it has come
      const off = (at: number) => { const q = this.spot(at, p); return (q.x - pose.x) ** 2 + (q.z - pose.z) ** 2 }
      let near = off(h.at) - 1e-6
      for (let n = 1, from = h.at; n <= 80; n++) { const next = off(from + n * 0.25); if (next < near) { near = next; h.at = from + n * 0.25 } }
      if (near > 144) car.pose = this.spot(h.at, p)
      const gap = (end - h.at) * STEP, bend = Math.abs(Math.atan2(Math.sin(p.yaw - pose.yaw), Math.cos(p.yaw - pose.yaw)))
      // Two of them flank the visitor where the street is wide enough. The others stay in line, behind the camera
      const beat = hunters[0].clock % 11, wing = (o: Hunter) => Math.abs(o.side) > 2, line = hunters.filter((o) => o !== h && !wing(o) && o.at > h.at).length
      // Now and then one of them comes alongside
      const bold = speed > 12 && bend < 0.3 && (hunters.length < 2 ? mode === 'tail' && h.clock > 3 && h.clock < 8 : mode === 'run' && wing(h) && i === 1 + (Math.floor(hunters[0].clock / 11) % 2) && beat > 6)
      const want = bold ? 0.2 : (wing(h) ? 5.6 + i * 1.7 : 12.5 + line * 7) + Math.sin(h.clock * 0.8 + i) * 0.9
      let go = Math.max(0, speed + Math.max(-9, Math.min(gap > 45 ? 18 : 11, (gap - want) * 0.8)))
      // Nobody drives into the one in front, or into the visitor
      const mind = (o: Pose, v: number, apart = 9) => { const [right, front] = seenFrom(pose, o.x, o.z); if (front > 0 && Math.min(Math.abs(right), Math.abs(apart)) < 2.1) go = Math.min(go, v + Math.sign(front - 5.6) * Math.sqrt(18 * Math.abs(front - 5.6))) }
      // Of two that are side by side, the one behind gives way
      for (const o of hunters) if (o !== h && o.at > h.at) mind(o.car.pose, o.car.v, o.side - h.side)
      mind(p, speed)
      if (!bold && gap < 4) go = car.v < 3 ? 0 : Math.min(go, speed * 0.78)
      const push = Math.max(-13, Math.min(10, (Math.max(0, go) - car.v) * 3.5))
      car.v = Math.max(0, car.v + push * dt)
      car.brake = car.v < 0.4 || push < -3 ? 1 : 0

      const ahead = 4.5 + car.v * 0.32, to = this.spot(h.at + ahead / STEP, p), beside = (s: number): P2 => [to.x + Math.cos(to.yaw) * s, to.z - Math.sin(to.yaw) * s]
      let side = hunters.length < 2 ? (bold ? -3 : 0.4) : i ? (i % 2 ? -1 : 1) * (bold && beat > 9 ? 2.2 : 3.3) : 0.3
      if (!y && !onRoad(...beside(side), -1.4)) side = 0
      h.side += Math.max(-2.2 * dt, Math.min(2.2 * dt, side - h.side))
      const [tx, tz] = beside(h.side), rx = pose.x + Math.sin(pose.yaw) * AXLE, rz = pose.z + Math.cos(pose.yaw) * AXLE
      const turn = Math.sin(Math.atan2(rx - tx, rz - tz) - pose.yaw), curve = Math.max(-0.19, Math.min(0.19, (2 * turn) / Math.max(4, Math.hypot(tx - rx, tz - rz))))
      h.turn += (curve - h.turn) * Math.min(1, dt * 9)
      const yaw = pose.yaw + car.v * h.turn * dt, run = car.v * dt
      car.pose = { x: rx - Math.sin(yaw) * (run + AXLE), z: rz - Math.cos(yaw) * (run + AXLE), yaw }
      car.y = y
      car.roll = (car.roll - run / 0.34) % (Math.PI * 2)
    })
  }
  /** Fresh cars right behind the visitor. */
  hunt(p: Pose, n: number, gap: number) {
    this.call()
    this.trail.length = 0
    for (let i = 130; i >= 0; i--) { const [x, z] = placeFrom(p, 0, -i * STEP); this.trail.push({ x, z, yaw: p.yaw }) }
    for (let i = 0; i < n; i++) {
      const d = gap + i * 8, [x, z] = placeFrom(p, 0, -d), car = this.unit({ x, z, yaw: p.yaw })
      this.hunters.push({ car, at: this.trail.length - 1 - d / STEP, side: 0, clock: i * 3, turn: 0, fresh: true })
      this.traffic.cars.push(car)
    }
  }
  /** All of them off the road. */
  call() { for (const h of this.hunters.splice(0)) this.traffic.drop(h.car) }
}
