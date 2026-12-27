import { corners, REAR, WHEELBASE, type Pose } from './physics'
import { PARK_Z, type P2 } from './map'

export const BAY = { x: 8.35, width: 2.6, length: 6.9 }
/** The cars in the bays in front and behind. */
export const NEIGHBOURS: Pose[] = [{ x: 8.42, z: PARK_Z - 7.3, yaw: 0.02 }, { x: 8.38, z: PARK_Z + 7, yaw: -0.015 }]

const TURN = 6.1
const SIDE = BAY.x - 5.35
const THETA = Math.acos(1 - SIDE / (2 * TURN))

/** The textbook manoeuvre: pull up alongside, one full lock, then the other. q runs 0 to 1. */
export function demoPose(q: number): Pose & { steer: number } {
  const start = { x: BAY.x - SIDE, z: PARK_Z + REAR - 2 * TURN * Math.sin(THETA) + 0.05 }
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
/** The same manoeuvre as a line for the guide light. */
export const PARK_PATH: P2[] = Array.from({ length: 80 }, (_, i) => { const p = demoPose(i / 79); return [p.x, p.z] })

export const isParked = (p: Pose) =>
  Math.abs(Math.sin(p.yaw)) < 0.16 && Math.cos(p.yaw) > 0
  && corners(p).every(([x, z]) => x > BAY.x - BAY.width / 2 - 0.3 && Math.abs(z - PARK_Z) < BAY.length / 2 + 0.25)

export interface ParkingState { playing: boolean; time: number; bumps: number; done: boolean; started: boolean }

/** Watches a parking attempt. The driving itself is the same as everywhere else, in a slow gear. */
export class ParkingLesson {
  state: ParkingState = { playing: false, time: 0, bumps: 0, done: false, started: false }
  private still = 0

  start() { this.state = { playing: true, time: 0, bumps: 0, done: false, started: false }; this.still = 0 }
  stop() { this.state.playing = false }

  /** Returns true when something worth showing has changed. */
  step(dt: number, pose: Pose, speed: number, moving: boolean, bumped: boolean) {
    const s = this.state, before = `${Math.floor(s.time * 10)}${s.bumps}${s.done}${s.started}`
    if (moving) s.started = true
    if (s.started && !s.done) { s.time += dt; if (bumped) s.bumps++ }
    this.still = Math.abs(speed) < 0.08 && isParked(pose) ? this.still + dt : 0
    if (this.still > 0.45) s.done = true
    return before !== `${Math.floor(s.time * 10)}${s.bumps}${s.done}${s.started}`
  }
}
