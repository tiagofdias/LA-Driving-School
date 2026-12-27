/** Ground-plane pose. Yaw 0 points down the road (-Z), positive turns left. */
export interface Pose { x: number; z: number; yaw: number }

export const WHEELBASE = 2.68
const REAR = 1.45
export const BAY = { x: 8.35, width: 2.6, length: 6.9 }
/** Neighbours in the bays in front and behind, relative to the bay centre. */
export const NEIGHBOURS: Pose[] = [{ x: 8.42, z: -7.3, yaw: 0.02 }, { x: 8.38, z: 7.0, yaw: -0.015 }]
const KERB = 9.72
const CAR = { half: 1.0, front: 2.42, back: 2.42 }

const TURN = 6.1
const SIDE = BAY.x - 5.35
const THETA = Math.acos(1 - SIDE / (2 * TURN))

/** The textbook manoeuvre: pull up alongside, one full lock, then the other. q runs 0 to 1. */
export function demoPose(q: number): Pose & { steer: number } {
  const start = { x: BAY.x - SIDE, z: REAR - 2 * TURN * Math.sin(THETA) + 0.05 }
  const a = Math.min(q * 2, 1) * THETA
  const b = Math.max(q * 2 - 1, 0) * THETA
  let x = start.x + TURN * (1 - Math.cos(a)), z = start.z + TURN * Math.sin(a), yaw = a
  if (b > 0) {
    const r = THETA - b
    x = start.x + SIDE - TURN * (1 - Math.cos(r))
    z = start.z + 2 * TURN * Math.sin(THETA) - TURN * Math.sin(r)
    yaw = r
  }
  // Ease the wheel over at the start, middle and end
  const lock = Math.atan(WHEELBASE / TURN)
  const steer = q <= 0 || q >= 1 ? 0 : lock * Math.max(-1, Math.min(1, (0.5 - q) * 14)) * Math.min(1, q * 12, (1 - q) * 12)
  return { x: x - Math.sin(yaw) * REAR, z: z - Math.cos(yaw) * REAR, yaw, steer: -steer }
}

const corners = (p: Pose, half = CAR.half, front = CAR.front, back = CAR.back) => {
  const s = Math.sin(p.yaw), c = Math.cos(p.yaw)
  return [[-half, -front], [half, -front], [half, back], [-half, back]].map(([x, z]) => [p.x + x * c + z * s, p.z - x * s + z * c])
}

/** Separating axis test for two rectangles. */
function overlap(a: number[][], b: number[][]) {
  for (const poly of [a, b]) for (let i = 0; i < 2; i++) {
    const nx = poly[i + 1][1] - poly[i][1], nz = poly[i][0] - poly[i + 1][0]
    const range = (p: number[][]) => p.map(([x, z]) => x * nx + z * nz)
    const ra = range(a), rb = range(b)
    if (Math.max(...ra) < Math.min(...rb) || Math.max(...rb) < Math.min(...ra)) return false
  }
  return true
}

export const hits = (p: Pose) => {
  const me = corners(p)
  return NEIGHBOURS.some((n) => overlap(me, corners(n, 0.95, 2.25, 2.25))) || me.some(([x]) => x > KERB || x < -3.2)
}

export const isParked = (p: Pose) =>
  Math.abs(p.yaw) < 0.16 && corners(p).every(([x, z]) => x > BAY.x - BAY.width / 2 - 0.3 && Math.abs(z) < BAY.length / 2 + 0.25)

export interface Controls { throttle: number; steer: number }
export interface ParkingState { time: number; bumps: number; done: boolean; started: boolean }

/** A bicycle-model car in a small world of two parked cars and a kerb. */
export class ParkingGame {
  pose: Pose = demoPose(0)
  speed = 0
  steer = 0
  shake = 0
  readonly controls: Controls = { throttle: 0, steer: 0 }
  state: ParkingState = { time: 0, bumps: 0, done: false, started: false }
  private still = 0

  reset() {
    this.pose = demoPose(0)
    this.speed = this.steer = this.shake = this.still = 0
    this.controls.steer = this.controls.throttle = 0
    this.state = { time: 0, bumps: 0, done: false, started: false }
  }

  step(dt: number) {
    const { throttle, steer } = this.controls
    if (throttle || steer) this.state.started = true
    if (this.state.started && !this.state.done) this.state.time += dt
    const want = this.state.done ? 0 : throttle * 2.6
    const rate = throttle ? 3.4 : 6
    this.speed += Math.max(-rate * dt, Math.min(rate * dt, want - this.speed))
    this.steer += (steer * 0.6 - this.steer) * Math.min(1, dt * 5)
    this.shake = Math.max(0, this.shake - dt * 3)

    // Move the rear axle, then place the body around it
    const p = this.pose
    const yaw = p.yaw + (this.speed / WHEELBASE) * Math.tan(this.steer) * dt
    const rx = p.x + Math.sin(p.yaw) * REAR - Math.sin(yaw) * this.speed * dt
    const rz = p.z + Math.cos(p.yaw) * REAR - Math.cos(yaw) * this.speed * dt
    const next = { x: rx - Math.sin(yaw) * REAR, z: rz - Math.cos(yaw) * REAR, yaw }
    next.z = Math.max(-22, Math.min(16, next.z))
    if (hits(next)) {
      if (Math.abs(this.speed) > 0.25) { this.state.bumps++; this.shake = 1 }
      this.speed *= -0.35
    } else this.pose = next

    this.still = Math.abs(this.speed) < 0.08 && isParked(this.pose) ? this.still + dt : 0
    if (this.still > 0.45) this.state.done = true
  }
}
