import { DRIVABLE, inside, LOTS, STREET, onRoad, type P2, type Rect } from './map'

/** Ground-plane pose. Yaw 0 points north (-Z), positive turns left. */
export interface Pose { x: number; z: number; yaw: number }
export interface Controls { throttle: number; steer: number; hand: boolean }
export interface Impact { speed: number; what: 'curb' | 'car' | 'person' }

export const WHEELBASE = 2.68
/** Distance from the middle of the car to its back axle, which is what it turns around. */
export const REAR = 1.45
export const CAR = { half: 0.98, front: 2.36, back: 2.36 }
export const MPH = 2.237

export const corners = (p: Pose, half = CAR.half, front = CAR.front, back = CAR.back): P2[] => {
  const s = Math.sin(p.yaw), c = Math.cos(p.yaw)
  return ([[-half, -front], [half, -front], [half, back], [-half, back]] as P2[]).map(([x, z]) => [p.x + x * c + z * s, p.z - x * s + z * c])
}

/** How far to move rectangle a so that it no longer touches b, or null if they are apart. */
export function separate(a: P2[], b: P2[]): P2 | null {
  let best = Infinity, out: P2 = [0, 0]
  for (const poly of [a, b]) for (let i = 0; i < 2; i++) {
    let nx = poly[i + 1][1] - poly[i][1], nz = poly[i][0] - poly[i + 1][0]
    const l = Math.hypot(nx, nz)
    nx /= l; nz /= l
    let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity
    for (const [x, z] of a) { const d = x * nx + z * nz; a0 = Math.min(a0, d); a1 = Math.max(a1, d) }
    for (const [x, z] of b) { const d = x * nx + z * nz; b0 = Math.min(b0, d); b1 = Math.max(b1, d) }
    const left = a1 - b0, right = b1 - a0
    if (left <= 0 || right <= 0) return null
    if (Math.min(left, right) < best) { best = Math.min(left, right); out = left < right ? [-nx * left, -nz * left] : [nx * right, nz * right] }
  }
  return out
}

/** A point seen from a car: metres to the right, and metres ahead. */
export const seenFrom = (p: Pose, x: number, z: number): P2 => {
  const s = Math.sin(p.yaw), c = Math.cos(p.yaw), dx = x - p.x, dz = z - p.z
  return [dx * c - dz * s, -(dx * s + dz * c)]
}
/** The other way round: a place described from a car, on the map. */
export const placeFrom = (p: Pose, right: number, ahead: number): P2 => {
  const s = Math.sin(p.yaw), c = Math.cos(p.yaw)
  return [p.x + right * c - ahead * s, p.z - right * s - ahead * c]
}

const damp = (a: number, b: number, k: number, dt: number) => b + (a - b) * Math.exp(-k * dt)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

/**
 * A bicycle model with tyres that can let go. The back axle carries a velocity in the
 * world; turning the car away from it is what makes the car slide.
 */
export class Drive {
  pose: Pose = { x: 0, z: 0, yaw: 0 }
  steer = 0
  /** Metres per second along the car, and across it. */
  speed = 0
  slide = 0
  /** Forward acceleration as felt, for the nose dive and squat. */
  pull = 0
  /** Rate of turn, for the lean. */
  turning = 0
  onCurb = false
  private vx = 0
  private vz = 0
  /** Extra turn while the handbrake has the back wheels locked. */
  private spin = 0

  place(pose: Pose) {
    this.pose = { ...pose }
    this.speed = this.slide = this.steer = this.vx = this.vz = this.pull = this.turning = this.spin = 0
  }

  /** Something big hits the car: how much faster it goes to the right, and how fast ahead at least. */
  shove(side: number, ahead: number) {
    const fx = -Math.sin(this.pose.yaw), fz = -Math.cos(this.pose.yaw)
    this.speed = Math.max(this.speed, ahead)
    this.vx = fx * this.speed - fz * side
    this.vz = fz * this.speed + fx * side
  }

  /** `crawl` is the careful gear for the parking lesson. */
  step(dt: number, input: Controls, extra: Rect[], cars: P2[][], folk: P2[][] = [], crawl = false): Impact | null {
    const { throttle, steer, hand } = input
    let v = this.speed
    const was = v

    /* Engine, brakes, drag */
    if (crawl) {
      const want = throttle * 2.6, rate = throttle ? 3.6 : 6
      v += clamp(want - v, -rate * dt, rate * dt)
    } else {
      if (throttle > 0) v += (v < -0.2 ? 13 : 8.6 * Math.max(0, 1 - Math.max(v, 0) / 44) * (v < 9 ? 0.72 + v * 0.031 : 1)) * throttle * dt
      else if (throttle < 0) v += (v > 0.4 ? -14 : -4.2 * Math.max(0, 1 + v / 8)) * -throttle * dt
      else v -= Math.sign(v) * Math.min(Math.abs(v), (1.5 + Math.abs(v) * 0.05) * dt)
      if (hand && Math.abs(this.spin) < 0.4) v -= Math.sign(v) * Math.min(Math.abs(v), 7.5 * dt)
      if (this.onCurb && Math.abs(v) > 7) v -= Math.sign(v) * 6 * dt
    }
    this.pull = damp(this.pull, dt ? (v - was) / dt : 0, 8, dt)

    /* Steering gets lighter and narrower with speed */
    const lock = crawl ? 0.6 : 0.6 / (1 + Math.pow(Math.abs(v) / 11, 1.55))
    this.steer = damp(this.steer, steer * lock, steer ? (crawl ? 5 : 4.6) : 8, dt)

    /* Turn around the back axle */
    let rate = (v / WHEELBASE) * Math.tan(this.steer)
    const grip = 12.5
    if (Math.abs(rate * v) > grip) rate = (Math.sign(rate) * grip) / Math.abs(v)
    this.turning = damp(this.turning, rate * v, 9, dt)
    const p = this.pose
    // With the back wheels locked the car swings round and keeps sliding the way it was going
    const going = Math.hypot(this.vx, this.vz), loose = hand && !crawl && going > 3.5
    this.spin = damp(this.spin, loose ? steer * Math.min(2.9, going * 0.42) : 0, loose ? 4.5 : 5, dt)
    if (Math.abs(this.spin) < 0.02) this.spin = 0
    if (loose && Math.abs(this.spin) > 0.4) rate *= 0.25
    const yaw = p.yaw + (rate + this.spin) * dt
    let rx = p.x + Math.sin(p.yaw) * REAR, rz = p.z + Math.cos(p.yaw) * REAR
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw)
    // The old velocity seen from the new heading gives the sideways slide
    let side = this.vx * -fz + this.vz * fx
    if (loose && Math.abs(this.spin) > 0.4) {
      const slow = Math.max(0, 1 - (6.2 * dt) / going)
      v = (this.vx * fx + this.vz * fz) * slow
      side *= slow
    } else side = damp(side, 0, hand ? 1.5 : Math.abs(side) > 4 ? 3.4 : 10, dt)
    if (Math.abs(v) < 1.5 && !(loose && this.spin)) side = 0
    this.slide = side
    this.vx = fx * v - fz * side
    this.vz = fz * v + fx * side
    rx += this.vx * dt
    rz += this.vz * dt
    this.speed = v
    const next: Pose = { x: rx - Math.sin(yaw) * REAR, z: rz - Math.cos(yaw) * REAR, yaw }

    const hit = this.collide(next, extra, cars, folk)
    this.pose = next
    this.onCurb = corners(next).some(([x, z]) => !onRoad(x, z, 0.1) && Math.abs(x) < 400 && !LOTS.some((r) => inside(r, x, z)) && !extra.some((r) => inside(r, x, z)))
    return hit
  }

  private collide(p: Pose, extra: Rect[], cars: P2[][], folk: P2[][]): Impact | null {
    let hit: Impact | null = null
    const push = (nx: number, nz: number, depth: number, twist: number, what: Impact['what']) => {
      p.x += nx * depth
      p.z += nz * depth
      const into = -(this.vx * nx + this.vz * nz)
      if (into <= 0) return
      const bounce = what === 'car' ? 1.35 : 1.1
      this.vx += nx * into * bounce
      this.vz += nz * into * bounce
      // Scraping along something also turns the car along it
      p.yaw += clamp(twist * into * 0.012, -0.03, 0.03)
      const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw)
      this.speed = this.vx * fx + this.vz * fz
      this.slide = 0
      if (into > 1 && (!hit || into > hit.speed)) hit = { speed: into, what }
    }
    for (let pass = 0; pass < 2; pass++) {
      let worst = 0, n: P2 = [0, 0], arm = 0
      for (const [x, z] of corners(p)) {
        let d = Infinity, m: P2 = [0, 0]
        for (const r of [DRIVABLE, extra]) for (const q of r) {
          const cx = clamp(x, q.x0, q.x1) - x, cz = clamp(z, q.z0, q.z1) - z, l = Math.hypot(cx, cz)
          if (l < d) { d = l; m = [cx, cz] }
        }
        if (d > worst) { worst = d; n = [m[0] / d, m[1] / d]; arm = (z - p.z) * n[0] - (x - p.x) * n[1] }
      }
      if (worst > 0.001) push(n[0], n[1], worst, Math.sign(arm), 'curb')
      for (const c of cars) {
        const m = separate(corners(p), c)
        if (!m) continue
        const l = Math.hypot(m[0], m[1]) || 1
        push(m[0] / l, m[1] / l, l, 0, 'car')
      }
      for (const c of folk) {
        const m = separate(corners(p), c)
        if (!m) continue
        const l = Math.hypot(m[0], m[1]) || 1
        push(m[0] / l, m[1] / l, l, 0, 'person')
      }
    }
    return hit
  }
}

/** Keeps a walker of radius r out of a list of boxes. */
export function walkClear(x: number, z: number, r: number, solids: Rect[], cars: P2[][]): P2 {
  for (const s of solids) {
    if (!inside(s, x, z, r)) continue
    const sides = [x - (s.x0 - r), s.x1 + r - x, z - (s.z0 - r), s.z1 + r - z], m = Math.min(...sides)
    if (m === sides[0]) x = s.x0 - r
    else if (m === sides[1]) x = s.x1 + r
    else if (m === sides[2]) z = s.z0 - r
    else z = s.z1 + r
  }
  for (const c of cars) {
    const m = separate([[x - r, z - r], [x + r, z - r], [x + r, z + r], [x - r, z + r]], c)
    if (m) { x += m[0]; z += m[1] }
  }
  return [x, z]
}
export { STREET }
