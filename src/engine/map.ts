/**
 * The city plan, in metres. North is -Z and east is +X. Three avenues run north, four
 * streets cross them. Everything that drives, walks or gets drawn reads its place from here.
 */
export const BLOCK_X = 160
export const BLOCK_Z = 200
export const COLS = [-1, 0, 1]
export const ROWS = [0, -1, -2, -3]
export const NORTH = -600
/** Names and house numbers as in the real downtown, avenues from west to east and streets from south to north. */
export const AVENUES = [{ name: 'Hill St', block: '400 W' }, { name: 'Broadway', block: '300 W' }, { name: 'Spring St', block: '200 W' }]
export const CROSS_STREETS = [{ name: '8th St', block: '800 S' }, { name: '7th St', block: '700 S' }, { name: '6th St', block: '600 S' }, { name: '5th St', block: '500 S' }]
/** Half widths: painted street, street plus the part of the pavement a wheel can climb. */
export const STREET = 9.7
export const REACH = 11.3
export const LAMP_GAP = 40
export const LIMIT = 35
/** Fire hydrants. Nobody may park within 15 feet of one. */
export const HYDRANTS: P2[] = []
export const byHydrant = (x: number, z: number) => HYDRANTS.some((h) => Math.hypot(h[0] - x, h[1] - z) < 7.2)

export interface Rect { x0: number; x1: number; z0: number; z1: number }
export type P2 = [number, number]
const rect = (x0: number, x1: number, z0: number, z1: number): Rect => ({ x0, x1, z0, z1 })
export const inside = (r: Rect, x: number, z: number, m = 0) => x > r.x0 - m && x < r.x1 + m && z > r.z0 - m && z < r.z1 + m

/** The school faces the main avenue from the east. Its door is in the middle of the west wall. */
export const SCHOOL = {
  lot: rect(9, 44, -137, -83),
  hall: rect(46, 66, -126, -94),
  door: { x: 46, z: -110, half: 1.7 },
  stall: { x: 37, z: -103.5 },
}
export const CUSTOMS = {
  apron: rect(9, 30, -303, -287),
  hall: rect(30, 54, -305, -285),
  door: { x: 30, z: -295, half: 3.9 },
  spot: { x: 42.5, z: -295 },
}
export const PARK_Z = -500
export const START = { x: 1.85, z: -14, yaw: 0 }
/** The practice yard, across the avenue from the school. */
export const YARD = { lot: rect(-74, -15.5, -146, -62), gate: rect(-16, -9, -112, -98) }

/** Where the reviews stand, on the low roofs along the main avenue: x, z, and which way the board is turned. */
export const BOARDS: { x: number; z: number; yaw: number }[] = [
  { x: 19, z: -172, yaw: -0.5 }, { x: -19, z: -270, yaw: 0.5 }, { x: 19, z: -346, yaw: -0.5 }, { x: -19, z: -556, yaw: 0.5 },
]

/** Two places everybody knows: the round tower like a stack of records, and the shop with the big doughnut. */
export const RECORDS = { x: -34, z: -372, r: 13 }
export const DONUT = rect(18, 31, -432, -419)
/** The rocket behind LA Customs, and the sign on Broadway that says what it is for. */
export const PAD = { x: 84, z: -285, sign: { x: 12.4, z: -322 } }
/** Where a film is being made: a piece of the parking lane on Hill Street. */
export const SET = { x: -151.7, z0: -446, z1: -418 }

/** Two flat roofs on both sides of Broadway, with nothing in the way between them. `line` runs from one to the other. */
export const ROOFS = { west: { ...rect(-144, -15, -231, -215.8), y: 53.7 }, east: { ...rect(15, 70, -230.6, -215.6), y: 50.4 }, line: -223 }

/** Stretches of roadside with no trees, lamps or shops. */
export const CLEAR: { r: Rect; tall: boolean }[] = [
  { r: rect(8, 72, -142, -78), tall: true },
  { r: rect(8, 12.6, -78, -12), tall: false },
  { r: rect(-76, -8, -148, -60), tall: true },
  { r: rect(8, 60, -308, -282), tall: true },
  { r: rect(8, 14, -340, -262), tall: false },
  { r: rect(-50, -15, -384.8, -356), tall: true },
  { r: rect(8, 14, -386, -376), tall: false },
  { r: rect(12, 36, -437, -414), tall: true },
  ...BOARDS.map((b) => ({ r: rect(b.x - 8, b.x + 8, b.z - 2, b.z + 24), tall: false })),
]
export const isClear = (x: number, z: number, tall = false) => !CLEAR.some((c) => (c.tall || !tall) && inside(c.r, x, z))

const ROADS: Rect[] = [
  ...COLS.map((c) => rect(c * BLOCK_X - REACH, c * BLOCK_X + REACH, NORTH - REACH, REACH)),
  ...ROWS.map((r) => rect(-BLOCK_X - REACH, BLOCK_X + REACH, r * BLOCK_Z - REACH, r * BLOCK_Z + REACH)),
]
/** Level places next to the street where a car may go as well. */
export const LOTS: Rect[] = [SCHOOL.lot, CUSTOMS.apron, YARD.lot, YARD.gate]
export const DRIVABLE: Rect[] = [...ROADS, ...LOTS]
export const BAY_FLOOR = rect(26, 47, -298.6, -291.4)

export const onRoad = (x: number, z: number, m = 0) => {
  const [dx, dz] = offset(x, z)
  return (Math.abs(dx) < STREET + m && z < STREET + m && z > NORTH - STREET - m) || (Math.abs(dz) < STREET + m && Math.abs(x) < BLOCK_X + STREET + m)
}
export const clampRound = (v: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(v)))
/** Distance to the nearest avenue and the nearest street. */
export const offset = (x: number, z: number): P2 => [x - clampRound(x / BLOCK_X, -1, 1) * BLOCK_X, z - clampRound(z / BLOCK_Z, -3, 0) * BLOCK_Z]

/** Crossings for people halfway along every stretch of street, away from the corners. */
export const MID_AVENUE = [-60, -260, -460], MID_STREET = [-80, 80]
export interface Zebra { x: number; z: number; ns: boolean }
export const ZEBRAS: Zebra[] = [
  ...COLS.flatMap((c) => MID_AVENUE.map((z) => ({ x: c * BLOCK_X, z, ns: true }))),
  ...ROWS.flatMap((r) => MID_STREET.map((x) => ({ x, z: r * BLOCK_Z, ns: false }))),
]
/* ----------------------------------------------------------------- signals */

export type Lamp = 'go' | 'slow' | 'stop'
const CYCLE = 30
/** A crossing whose lights have failed blinks red on all sides, and works like a stop sign. */
export const broken = { row: 9 }
/** Lights stand along the main avenue. Every other crossing has stop signs. */
export function signal(row: number, northSouth: boolean, time: number): Lamp {
  const t = (((time + row * 7 + (northSouth ? 0 : 15)) % CYCLE) + CYCLE) % CYCLE
  // Yellow lasts 4.3 seconds, the California minimum for a street signed 35, then all sides are red for one
  return t < 9.7 ? 'go' : t < 14 ? 'slow' : 'stop'
}
/** People may set off across an avenue just after the lights along the street turn green, and the other way round. */
export const walkSign = (row: number, acrossAvenue: boolean, time: number) => {
  const t = (((time + row * 7 + (acrossAvenue ? 15 : 0)) % CYCLE) + CYCLE) % CYCLE
  return t < 2.5
}
/** How high the ground is for someone on foot. */
export const floorAt = (x: number, z: number) => (onRoad(x, z) || LOTS.some((r) => inside(r, x, z)) || inside(SCHOOL.hall, x, z, 0.4) || inside(CUSTOMS.hall, x, z, 0.4) || inside({ ...SCHOOL.hall, x0: 9 }, x, z) ? 0 : 0.14)

/* ------------------------------------------------------------------ routes */

export type Node = [col: number, row: number]
export const at = ([c, r]: Node): P2 => [c * BLOCK_X, r * BLOCK_Z]
export interface Leg { from: P2; to: P2; lane?: number; laneEnd?: number }

/** Joins straight legs in their lanes with rounded corners, sampled about every metre. */
export function layRoute(points: P2[], lanes: [number, number][]): P2[] {
  const legs = lanes.map(([a, b], i) => {
    const [x0, z0] = points[i], [x1, z1] = points[i + 1], l = Math.hypot(x1 - x0, z1 - z0) || 1
    const dx = (x1 - x0) / l, dz = (z1 - z0) / l
    return { x0, z0, dx, dz, l, a, b }
  })
  // Right of travel is (-dz, dx) when z points south.
  const lane = (g: (typeof legs)[0], s: number, o: number): P2 => [g.x0 + g.dx * s - g.dz * o, g.z0 + g.dz * s + g.dx * o]
  const out: P2[] = []
  const push = (p: P2) => { const q = out[out.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.4) out.push(p) }
  legs.forEach((g, i) => {
    const prev = legs[i - 1], next = legs[i + 1]
    const turn = (a: typeof g, b: typeof g) => a.dx * b.dz - a.dz * b.dx
    const cut = (t: number) => (Math.abs(t) < 0.5 ? 0 : t > 0 ? 7.5 : 12)
    const start = prev ? cut(turn(prev, g)) + Math.abs(turn(prev, g)) * prev.b * Math.sign(turn(prev, g)) * 1 : 0
    const end = next ? g.l - cut(turn(g, next)) - turn(g, next) * next.a : g.l
    for (let s = start; s <= end; s += 1) {
      const k = Math.min(1, Math.max(0, ((s - start) / Math.max(1, end - start) - 0.25) / 0.4))
      push(lane(g, s, g.a + (g.b - g.a) * k * k * (3 - 2 * k)))
    }
    if (next) {
      const t = turn(g, next)
      const a = lane(g, end, g.b), c = lane(next, cut(t) + t * g.b, next.a)
      // The corner is where the two lane lines cross.
      const m: P2 = Math.abs(g.dx) > 0.5 ? [c[0], a[1]] : [a[0], c[1]]
      if (Math.abs(t) > 0.5) for (let k = 1; k < 16; k++) {
        const u = k / 16, v = 1 - u
        push([v * v * a[0] + 2 * u * v * m[0] + u * u * c[0], v * v * a[1] + 2 * u * v * m[1] + u * u * c[1]])
      }
    }
  })
  return out
}

const INNER = 1.85
export const OUTER = 5.35

/** The spot on the street nearest to a point, in the lane that passes it. */
export function curbside(x: number, z: number): { x: number; z: number; ns: boolean; dir: number } {
  const [dx, dz] = offset(x, z), ns = Math.abs(dx) < Math.abs(dz) ? z < 16 && z > NORTH - 16 : !(Math.abs(x) < BLOCK_X + 16)
  const away = (v: number, size: number, lo: number, hi: number) => {
    const w = Math.min(hi - 20, Math.max(lo + 20, v)), o = w - Math.round(w / size) * size
    return Math.abs(o) < 20 ? w - o + (Math.sign(o) || 1) * 20 : w
  }
  if (ns) { const s = Math.sign(dx) || 1; return { x: x - dx + s * OUTER, z: away(z, BLOCK_Z, NORTH, 0), ns, dir: -s } }
  const s = Math.sign(dz) || 1
  return { x: away(x, BLOCK_X, -BLOCK_X, BLOCK_X), z: z - dz + s * OUTER, ns, dir: s }
}

/** The way along the streets from a car to a point beside a street, keeping right. */
export function findRoute(x: number, z: number, yaw: number, to: { x: number; z: number }): P2[] {
  const goal = curbside(to.x, to.z), [gx, gz] = offset(goal.x, goal.z)
  const [dx, dz] = offset(x, z), alongNS = Math.abs(dx) < Math.abs(dz), fx = -Math.sin(yaw), fz = -Math.cos(yaw)
  const col = clampRound(x / BLOCK_X, -1, 1), row = clampRound(z / BLOCK_Z, -3, 0)
  const goalCentre: P2 = goal.ns ? [goal.x - gx, goal.z] : [goal.x, goal.z - gz], way: P2 = goal.ns ? [0, goal.dir] : [goal.dir, 0]
  const heading: P2 = alongNS ? [0, Math.sign(fz) || -1] : [Math.sign(fx) || 1, 0]
  const start: P2 = alongNS ? [col * BLOCK_X, z] : [x, row * BLOCK_Z]
  const lane = clampLane(alongNS ? dx * -heading[1] : dz * heading[0])
  // Already on the right street, and it lies ahead
  const before = goal.ns ? alongNS && start[0] === goalCentre[0] && (goal.z - z) * goal.dir : !alongNS && start[1] === goalCentre[1] && (goal.x - x) * goal.dir
  if (typeof before === 'number' && before > 0 && heading[0] === way[0] && heading[1] === way[1]) {
    const step = goal.ns ? BLOCK_Z : BLOCK_X, a = goal.ns ? z : x, b = goal.ns ? goal.z : goal.x
    if (Math.floor(a / step) === Math.floor(b / step)) return layRoute([start, goalCentre], [[lane, OUTER]])
  }
  const next = (v: number, d: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, d < 0 ? Math.floor(v) : Math.ceil(v)))
  const ahead: Node = alongNS ? [col, next(z / BLOCK_Z, heading[1], -3, 0)] : [next(x / BLOCK_X, heading[0], -1, 1), row]
  // The last crossing is the one just before the goal, seen in the direction of travel
  const last: Node = goal.ns
    ? [Math.round(goalCentre[0] / BLOCK_X), next(goal.z / BLOCK_Z, -goal.dir, -3, 0)]
    : [next(goal.x / BLOCK_X, -goal.dir, -1, 1), Math.round(goalCentre[1] / BLOCK_Z)]

  // Shortest first over (crossing, heading). U-turns are not allowed.
  type State = { n: Node; h: P2; path: Node[]; d: number }
  const queue: State[] = [{ n: ahead, h: heading, path: [ahead], d: 0 }], seen = new Set<string>()
  let found: Node[] = [ahead]
  while (queue.length) {
    queue.sort((a, b) => a.d - b.d)
    const s = queue.shift()!, key = `${s.n}|${s.h}`
    if (seen.has(key)) continue
    seen.add(key)
    if (s.n[0] === last[0] && s.n[1] === last[1] && s.h[0] * way[0] + s.h[1] * way[1] >= 0) { found = s.path; break }
    for (const h of [s.h, [-s.h[1], s.h[0]], [s.h[1], -s.h[0]]] as P2[]) {
      const n: Node = [s.n[0] + h[0], s.n[1] + h[1]]
      if (Math.abs(n[0]) > 1 || n[1] > 0 || n[1] < -3) continue
      queue.push({ n, h, path: [...s.path, n], d: s.d + (h[0] ? BLOCK_X : BLOCK_Z) })
    }
  }
  return layLanes([start, ...found.map(at), goalCentre], OUTER, lane)
}
const clampLane = (v: number) => Math.min(5.6, Math.max(1.6, v))

/** Picks lanes: inner before a left turn, outer otherwise. Drops crossings that are passed straight. */
export function layLanes(points: P2[], endLane: number, startLane?: number): P2[] {
  const bends = points.filter((p, i) => {
    if (!i || i === points.length - 1) return true
    const a = points[i - 1], b = points[i + 1]
    return Math.abs((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])) > 1
  })
  const turnAfter = (i: number) => {
    const a = bends[i], b = bends[i + 1], c = bends[i + 2]
    return c ? Math.sign((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) : 0
  }
  const lanes = bends.slice(1).map((_, i): [number, number] => {
    const before = i ? turnAfter(i - 1) : 0, after = turnAfter(i)
    return [i === 0 && startLane !== undefined ? startLane : before < 0 ? INNER : OUTER, i === bends.length - 2 ? endLane : after < 0 ? INNER : OUTER]
  })
  return layRoute(bends, lanes)
}

/** Index of the nearest point, searching forward from `from`. */
export function nearest(path: P2[], x: number, z: number, from = 0, span = path.length): [index: number, distance: number] {
  let best = from, d = Infinity
  for (let i = Math.max(0, from); i < Math.min(path.length, from + span); i++) {
    const e = Math.hypot(path[i][0] - x, path[i][1] - z)
    if (e < d) { d = e; best = i }
  }
  return [best, d]
}
