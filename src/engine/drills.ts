import { PARK_Z, type P2 } from './map'
import { corners, REAR, WHEELBASE, type Pose } from './physics'

export type DrillId = 'parallel' | 'left' | 'nose' | 'angled' | 'garage' | 'turn' | 'uturn' | 'side' | 'slalom' | 'reverse' | 'eight' | 'stop' | 'spin'
export type Kind = 'Parking' | 'Turning around' | 'Car control'
export type Medal = 'gold' | 'silver' | 'bronze'
/** A place to stop in: middle, direction of the nose, half width and half length. */
export interface Space extends Pose { half: number; long: number }
interface Gate { x: number; z: number; /** Direction of travel through it. */ dx: number; dz: number; half: number }

export interface Drill {
  id: DrillId
  kind: Kind
  name: string
  /** What the instructor says at the start. */
  brief: string
  keys: string
  start: Pose
  cones: P2[]
  /** Parked cars to stay clear of. */
  cars?: Pose[]
  gates: Gate[]
  space: Space
  /** The way to do it, drawn on the ground. */
  path: P2[]
  /** Slow gear and a view from above. */
  careful: boolean
  /** Seconds for gold and for silver. */
  par: [number, number]
  /** The nose may point the other way as well. */
  either?: boolean
  /** A speed in mph that has to be reached first. */
  fast?: number
}

const between = (a: P2, b: P2, n: number): P2[] => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / (n - 1), a[1] + ((b[1] - a[1]) * i) / (n - 1)])
/** A smooth line through points, sampled about every metre. */
function smooth(points: P2[]): P2[] {
  const out: P2[] = []
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]]
    const n = Math.max(2, Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1])))
    for (let k = 0; k < n; k++) {
      const t = k / n
      out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t * t * t)) as P2)
    }
  }
  out.push(points[points.length - 1])
  return out
}

/* -------------------------------------------------------- parallel parking */

/** The space between two parked cars on the right curb of the main avenue. */
export const BAY = { x: 8.35, width: 2.6, length: 6.9 }
const TURN = 6.1, LANE = 5.35, SIDE = BAY.x - LANE, THETA = Math.acos(1 - SIDE / (2 * TURN))
/** The textbook manoeuvre, seen from the middle of the space: pull up alongside, one full lock, then the other. q runs 0 to 1. */
export function parkPose(q: number, space: Pose = { x: BAY.x, z: PARK_Z, yaw: 0 }): Pose {
  const sz = REAR - 2 * TURN * Math.sin(THETA) + 0.05
  const a = Math.min(q * 2, 1) * THETA, b = Math.max(q * 2 - 1, 0) * THETA
  let x = -SIDE + TURN * (1 - Math.cos(a)), z = sz + TURN * Math.sin(a), yaw = a
  if (b > 0) {
    const r = THETA - b
    x = -TURN * (1 - Math.cos(r))
    z = sz + 2 * TURN * Math.sin(THETA) - TURN * Math.sin(r)
    yaw = r
  }
  x -= Math.sin(yaw) * REAR
  z -= Math.cos(yaw) * REAR
  const c = Math.cos(space.yaw), s = Math.sin(space.yaw)
  return { x: space.x + x * c + z * s, z: space.z - x * s + z * c, yaw: yaw + space.yaw }
}
export const parkPath = (space?: Pose): P2[] => Array.from({ length: 80 }, (_, i) => { const p = parkPose(i / 79, space); return [p.x, p.z] })
export const LOCK = Math.atan(WHEELBASE / TURN)

/* ---------------------------------------------------------- the whole list */

const GARAGE: Space = { x: -24.6, z: -112, yaw: Math.PI / 2, half: 1.55, long: 2.9 }
const TURNING = { x: -45, half: 5.2 }
const BACK = [-85, -98, -111]
const EIGHT = { x: -45, a: -86, b: -112, r: 9.5 }
const SLALOM = { x: -30, first: -80, gap: 10.5, n: 5 }
const LEFT = { x: -52, z: -100 }
/** The same maneuver on the other side of the street. */
const mirrored = (q: number): Pose => { const p = parkPose(q, { x: 0, z: 0, yaw: 0 }); return { x: LEFT.x - p.x, z: LEFT.z + p.z, yaw: -p.yaw } }
/** A row of parked cars with a gap in the middle. */
const row = (x: number, z: number, yaw: number, step: number): Pose[] => [-2, -1, 1, 2].map((i) => ({ x: x + (i % 2 ? 0.1 : -0.08), z: z + i * step, yaw: yaw + (i % 2 ? 0.015 : -0.02) }))
const ONE_WAY = { x: -44, half: 8 }
/** Where the straight line through the middle of the eight touches its circles. */
const LEAVE = Math.acos((EIGHT.r * 2) / (EIGHT.a - EIGHT.b))
const circle = (z: number, from: number, to: number, r: number): P2[] => Array.from({ length: 14 }, (_, i) => { const a = from + ((to - from) * i) / 13; return [EIGHT.x + Math.sin(a) * r, z + Math.cos(a) * r] })

export const DRILLS: Drill[] = [
  {
    id: 'parallel', kind: 'Parking', name: 'Parallel parking', careful: true, par: [14, 26],
    brief: 'Reverse into the space between the two cars. Turn the wheel to the right as you start to roll back.', keys: 'S to reverse, A and D to steer',
    start: parkPose(0), cones: [], gates: [], space: { x: BAY.x, z: PARK_Z, yaw: 0, half: BAY.width / 2, long: BAY.length / 2 }, path: parkPath(),
  },
  {
    id: 'left', kind: 'Parking', name: 'Parallel parking on the left', careful: true, par: [14, 26],
    brief: 'In a one-way street you can park on the left as well. The same maneuver, but everything is the other way round.', keys: 'S to reverse, A and D to steer',
    start: mirrored(0), cones: between([LEFT.x - 1.7, LEFT.z - 12], [LEFT.x - 1.7, LEFT.z + 12], 9), cars: [{ x: LEFT.x, z: LEFT.z - 7.2, yaw: -0.02 }, { x: LEFT.x + 0.04, z: LEFT.z + 7.1, yaw: 0.015 }],
    gates: [], space: { ...LEFT, yaw: 0, half: BAY.width / 2, long: BAY.length / 2 }, path: Array.from({ length: 80 }, (_, i): P2 => { const p = mirrored(i / 79); return [p.x, p.z] }),
  },
  {
    id: 'nose', kind: 'Parking', name: 'Nose-in parking', careful: true, par: [10, 18],
    brief: 'Drive forward into the gap between the cars on your right. Stay wide, and turn late.', keys: 'W and S to move, A and D to steer',
    start: { x: -35, z: -95, yaw: 0 }, cones: [], cars: row(-24.6, -112, -Math.PI / 2, 3.05), gates: [],
    space: { x: -24.6, z: -112, yaw: -Math.PI / 2, half: 1.5, long: 2.9 }, path: smooth([[-35, -97], [-35, -103], [-33.8, -108], [-30.4, -111.4], [-26, -112], [-24.4, -112]]),
  },
  {
    id: 'angled', kind: 'Parking', name: 'Angled parking', careful: true, par: [9, 16],
    brief: 'These spaces lean towards you, as they do along the shops. Swing out a little, then drive straight in.', keys: 'W and S to move, A and D to steer',
    start: { x: -33.5, z: -92, yaw: 0 }, cones: [], cars: row(-25, -112, -Math.PI / 4, 4.3), gates: [],
    space: { x: -25, z: -112, yaw: -Math.PI / 4, half: 1.5, long: 2.9 }, path: smooth([[-33.5, -94], [-33.7, -99], [-32.8, -103.2], [-30.2, -106.8], [-27, -110], [-24.9, -112.1]]),
  },
  {
    id: 'garage', kind: 'Parking', name: 'Reverse into a garage', careful: true, par: [13, 24],
    brief: 'Back into the space on your right, nose facing out. Look over your shoulder and take it slowly.', keys: 'S to reverse, A and D to steer',
    start: { x: -33.5, z: -120, yaw: 0 },
    cones: [...between([-21.5, -110.1], [-27.8, -110.1], 5), ...between([-21.5, -113.9], [-27.8, -113.9], 5), [-21.2, -111.4], [-21.2, -112.6], ...between([-39.4, -104], [-39.4, -124], 6)],
    gates: [], space: GARAGE, path: smooth([[-33.5, -118.5], [-33.4, -116], [-32.2, -113.4], [-29.5, -112.1], [-26, -112], [-23.2, -112]]),
  },
  {
    id: 'turn', kind: 'Turning around', name: 'Three-point turn', careful: true, par: [17, 30],
    brief: 'Turn the car around between the cones and stop facing the other way. Forward left, back right, forward again.', keys: 'W and S to move, A and D to steer',
    start: { x: TURNING.x + 2.6, z: -112, yaw: 0 },
    cones: [...between([TURNING.x - TURNING.half, -96], [TURNING.x - TURNING.half, -128], 11), ...between([TURNING.x + TURNING.half, -96], [TURNING.x + TURNING.half, -128], 11)],
    gates: [], space: { x: TURNING.x, z: -110, yaw: Math.PI, half: 4.8, long: 7 },
    path: smooth([[TURNING.x + 2.6, -114], [TURNING.x + 1.6, -118.4], [TURNING.x - 1.8, -120.4]]),
  },
  {
    id: 'uturn', kind: 'Turning around', name: 'U-turn', careful: false, par: [9, 14],
    brief: 'Turn the car around in one go. Start from the right, slow down, and turn the wheel all the way to the left.', keys: 'W and S to move, A and D to steer',
    start: { x: ONE_WAY.x + 5.8, z: -92, yaw: 0 },
    cones: [...between([ONE_WAY.x - ONE_WAY.half, -88], [ONE_WAY.x - ONE_WAY.half, -128], 13), ...between([ONE_WAY.x + ONE_WAY.half, -88], [ONE_WAY.x + ONE_WAY.half, -128], 13)],
    gates: [], space: { x: ONE_WAY.x - 5, z: -100, yaw: Math.PI, half: 2.4, long: 5 },
    path: smooth([[-38.2, -94], [-38.2, -106], [-38.6, -110], [-41, -113.6], [-44, -114.6], [-47, -113.4], [-49, -110], [-49.2, -106], [-49, -100]]),
  },
  {
    id: 'side', kind: 'Turning around', name: 'Turn around in a side road', careful: true, par: [17, 30],
    brief: 'You have just passed a side road on your right. Reverse into it, then drive out to the left, back the way you came.', keys: 'W and S to move, A and D to steer',
    start: { x: -33.5, z: -120.5, yaw: 0 },
    cones: [...between([-20.5, -109.4], [-28, -109.4], 5), ...between([-20.5, -114.6], [-28, -114.6], 5), ...between([-28, -94], [-28, -106.5], 5), ...between([-44, -94], [-44, -126], 10)],
    gates: [{ x: -27.6, z: -112, dx: 1, dz: 0, half: 2.4 }], space: { x: -39.5, z: -99, yaw: Math.PI, half: 2.4, long: 4.6 },
    path: smooth([[-33.5, -119], [-33.4, -116.4], [-32.2, -113.6], [-29.5, -112.2], [-26, -112], [-30, -112], [-34.6, -110.6], [-38, -107], [-39.4, -102.6], [-39.5, -99]]),
  },
  {
    id: 'slalom', kind: 'Car control', name: 'Slalom', careful: false, par: [12.5, 18],
    brief: 'Weave through the cones, first one on your left. Slow in, smooth out, then stop in the box.', keys: 'W to go, A and D to steer, S to brake',
    start: { x: SLALOM.x + 1, z: -67, yaw: 0 },
    cones: Array.from({ length: SLALOM.n }, (_, i): P2 => [SLALOM.x, SLALOM.first - i * SLALOM.gap]),
    gates: Array.from({ length: SLALOM.n }, (_, i): Gate => ({ x: SLALOM.x + (i % 2 ? -3.6 : 3.6), z: SLALOM.first - i * SLALOM.gap, dx: 0, dz: -1, half: 3.6 })),
    space: { x: SLALOM.x, z: -138.5, yaw: 0, half: 2, long: 4 },
    path: smooth([[SLALOM.x + 1, -69], ...Array.from({ length: SLALOM.n }, (_, i): P2 => [SLALOM.x + (i % 2 ? -2.6 : 2.6), SLALOM.first - i * SLALOM.gap]), [SLALOM.x, -131.5], [SLALOM.x, -138]]),
  },
  {
    id: 'reverse', kind: 'Car control', name: 'Reverse slalom', careful: true, par: [24, 36],
    brief: 'The slalom again, but backwards. Look where the back of the car is going, and make small corrections.', keys: 'S to reverse, A and D to steer',
    start: { x: SLALOM.x, z: -72, yaw: Math.PI },
    cones: BACK.map((z): P2 => [SLALOM.x, z]),
    gates: BACK.map((z, i): Gate => ({ x: SLALOM.x + (i % 2 ? -3.4 : 3.4), z, dx: 0, dz: -1, half: 3.4 })),
    space: { x: SLALOM.x, z: -127, yaw: Math.PI, half: 2.1, long: 4.2 },
    path: smooth([[SLALOM.x, -74], ...BACK.map((z, i): P2 => [SLALOM.x + (i % 2 ? -2.6 : 2.6), z]), [SLALOM.x, -122], [SLALOM.x, -127]]),
  },
  {
    id: 'eight', kind: 'Car control', name: 'Figure eight', careful: false, par: [20, 29],
    brief: 'Drive an eight around the two rings of cones, right around the first and left around the second, and stop where you started.', keys: 'W to go, A and D to steer',
    start: { x: EIGHT.x - EIGHT.r, z: (EIGHT.a + EIGHT.b) / 2 + 9, yaw: 0 },
    cones: [EIGHT.a, EIGHT.b].flatMap((z) => Array.from({ length: 10 }, (_, i): P2 => [EIGHT.x + Math.sin(i * 0.628) * 4.6, z + Math.cos(i * 0.628) * 4.6])),
    gates: [
      { x: EIGHT.x, z: EIGHT.b - EIGHT.r, dx: 1, dz: 0, half: 4.8 }, { x: EIGHT.x + EIGHT.r, z: EIGHT.b, dx: 0, dz: 1, half: 4.8 },
      { x: EIGHT.x - EIGHT.r, z: EIGHT.a, dx: 0, dz: 1, half: 4.8 }, { x: EIGHT.x, z: EIGHT.a + EIGHT.r, dx: 1, dz: 0, half: 4.8 }, { x: EIGHT.x + EIGHT.r, z: EIGHT.a, dx: 0, dz: -1, half: 4.8 },
    ],
    space: { x: EIGHT.x - EIGHT.r + 0.6, z: EIGHT.b + 2, yaw: 0, half: 2.2, long: 4.4 },
    path: smooth([[EIGHT.x - EIGHT.r, -92], [EIGHT.x - EIGHT.r, -104], ...circle(EIGHT.b, -Math.PI / 2, -Math.PI * 2 + LEAVE, EIGHT.r), [EIGHT.x, -99], ...circle(EIGHT.a, LEAVE - Math.PI, Math.PI - LEAVE, EIGHT.r), [EIGHT.x, -99], [EIGHT.x - EIGHT.r + 0.6, -109]]),
  },
  {
    id: 'stop', kind: 'Car control', name: 'Emergency stop', careful: false, par: [6.5, 9], fast: 30,
    brief: 'Get up to 30, then brake hard and stop with the whole car inside the box.', keys: 'W to go, S to brake',
    start: { x: -56, z: -67, yaw: 0 }, cones: [...between([-59, -74], [-59, -134], 9), ...between([-53, -74], [-53, -134], 9)],
    gates: [], space: { x: -56, z: -126, yaw: 0, half: 2.1, long: 4.6 }, path: between([-56, -69], [-56, -126], 58),
  },
  {
    id: 'spin', kind: 'Turning around', name: 'Handbrake turn', careful: false, par: [7, 11], fast: 25,
    brief: 'The one your real instructor won’t teach you. Get up to 25, turn, pull the handbrake, and stop facing back the way you came.', keys: 'W to go, Space for the handbrake, A or D to turn',
    start: { x: -45, z: -67, yaw: 0 }, cones: [...between([-57, -106], [-57, -140], 7), ...between([-33, -106], [-33, -140], 7), ...between([-54, -143], [-36, -143], 5)],
    gates: [], space: { x: -45, z: -124, yaw: Math.PI, half: 8, long: 11 }, path: between([-45, -69], [-45, -114], 46),
  },
]
export const KINDS: Kind[] = ['Parking', 'Turning around', 'Car control']
export const drill = (id: DrillId) => DRILLS.find((d) => d.id === id)!

const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
/** Is the whole car inside a space, and pointing the right way? */
export function fits(p: Pose, s: Space, slack = 0.28, angle = 0.17) {
  if (Math.abs(turnTo(p.yaw, s.yaw)) > angle) return false
  const c = Math.cos(s.yaw), n = Math.sin(s.yaw)
  return corners(p, 0.9, 2.2, 2.2).every(([x, z]) => Math.abs((x - s.x) * c - (z - s.z) * n) < s.half + slack && Math.abs((x - s.x) * n + (z - s.z) * c) < s.long + slack)
}

export interface DrillState { id: DrillId | null; time: number; hits: number; started: boolean; done: boolean; medal: Medal | null; say: string; gate: number; gates: number }
export const IDLE: DrillState = { id: null, time: 0, hits: 0, started: false, done: false, medal: null, say: '', gate: 0, gates: 0 }

/** Watches one attempt at a manoeuvre. The driving itself is the same as everywhere else. */
export class DrillRun {
  state: DrillState = { ...IDLE }
  drill: Drill = DRILLS[0]
  private still = 0
  private quickest = 0
  private last: P2 = [0, 0]

  start(id: DrillId) {
    this.drill = drill(id)
    this.still = this.quickest = 0
    this.last = [this.drill.start.x, this.drill.start.z]
    this.state = { ...IDLE, id, say: this.drill.brief, gates: this.drill.gates.length }
  }
  stop() { this.state = { ...IDLE } }

  /** Returns true when something worth showing has changed. */
  step(dt: number, pose: Pose, mph: number, moving: boolean, hits: number) {
    const s = this.state, d = this.drill
    if (!s.id || s.done) return false
    const before = `${Math.floor(s.time * 10)}${s.hits}${s.started}${s.gate}${s.say}`
    if (moving) s.started = true
    if (s.started) s.time += dt
    s.hits += hits
    this.quickest = Math.max(this.quickest, mph)
    const g = d.gates[s.gate]
    if (g) {
      // The gate is passed when the car crosses its line in the right direction
      const side = (x: number, z: number) => (x - g.x) * g.dx + (z - g.z) * g.dz
      if (side(...this.last) < 0 && side(pose.x, pose.z) >= 0 && Math.abs((pose.x - g.x) * g.dz - (pose.z - g.z) * g.dx) < g.half) s.gate++
    }
    this.last = [pose.x, pose.z]
    const parked = mph < 0.3 && s.gate === d.gates.length && fits(pose, d.space, 0.28, d.careful ? 0.17 : 0.6)
    if (parked && d.fast && this.quickest < d.fast) s.say = `You only reached ${Math.round(this.quickest)} mph. Go back and get up to ${d.fast} first.`
    this.still = parked && !(d.fast && this.quickest < d.fast) ? this.still + dt : 0
    if (this.still > 0.45) {
      const total = s.time + s.hits * 2
      s.done = true
      s.medal = total <= d.par[0] ? 'gold' : total <= d.par[1] ? 'silver' : 'bronze'
      return true
    }
    return before !== `${Math.floor(s.time * 10)}${s.hits}${s.started}${s.gate}${s.say}`
  }
}
