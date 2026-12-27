/**
 * The city plan, in metres. North is -Z and east is +X. Three avenues run north, four
 * streets cross them. Everything that drives, walks or gets drawn reads its place from here.
 */
export const BLOCK_X = 160
export const BLOCK_Z = 200
export const COLS = [-1, 0, 1]
export const ROWS = [0, -1, -2, -3]
export const NORTH = -600
/** Half widths: painted street, street plus the part of the pavement a wheel can climb. */
export const STREET = 9.7
export const REACH = 11.3
export const LAMP_GAP = 40
export const LIMIT = 35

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
export const EXAM_START = { x: 5.35, z: -152, yaw: 0 }
export const START = { x: 1.85, z: -14, yaw: 0 }

/** Where the reviews stand: x, z, and which way the board is turned. */
export const BOARDS: { x: number; z: number; yaw: number }[] = [
  { x: 11.6, z: -176, yaw: -0.42 }, { x: -11.2, z: -262, yaw: 0.42 }, { x: 11.6, z: -346, yaw: -0.42 }, { x: -11.2, z: -556, yaw: 0.42 },
]

/** Stretches of roadside with no palms, lamps or shops. */
export const CLEAR: { r: Rect; tall: boolean }[] = [
  { r: rect(8, 72, -142, -78), tall: true },
  { r: rect(8, 20, -78, -12), tall: false },
  { r: rect(8, 60, -312, -278), tall: true },
  ...BOARDS.map((b) => ({ r: rect(b.x - 7, b.x + 7, b.z - 5, b.z + 25), tall: false })),
]
export const isClear = (x: number, z: number, tall = false) => !CLEAR.some((c) => (c.tall || !tall) && inside(c.r, x, z))

const ROADS: Rect[] = [
  ...COLS.map((c) => rect(c * BLOCK_X - REACH, c * BLOCK_X + REACH, NORTH - REACH, REACH)),
  ...ROWS.map((r) => rect(-BLOCK_X - REACH, BLOCK_X + REACH, r * BLOCK_Z - REACH, r * BLOCK_Z + REACH)),
]
export const DRIVABLE: Rect[] = [...ROADS, SCHOOL.lot, CUSTOMS.apron]
export const BAY_FLOOR = rect(26, 47, -298.6, -291.4)

export const onRoad = (x: number, z: number, m = 0) => {
  const [dx, dz] = offset(x, z)
  return (Math.abs(dx) < STREET + m && z < STREET + m && z > NORTH - STREET - m) || (Math.abs(dz) < STREET + m && Math.abs(x) < BLOCK_X + STREET + m)
}
const clampRound = (v: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(v)))
/** Distance to the nearest avenue and the nearest street. */
export const offset = (x: number, z: number): P2 => [x - clampRound(x / BLOCK_X, -1, 1) * BLOCK_X, z - clampRound(z / BLOCK_Z, -3, 0) * BLOCK_Z]

/* ----------------------------------------------------------------- signals */

export type Lamp = 'go' | 'slow' | 'stop'
const CYCLE = 26
/** Lights stand along the main avenue. Every other crossing has stop signs. */
export function signal(row: number, northSouth: boolean, time: number): Lamp {
  const t = (((time + row * 7 + (northSouth ? 0 : 13)) % CYCLE) + CYCLE) % CYCLE
  return t < 9.5 ? 'go' : t < 12 ? 'slow' : 'stop'
}

/* ------------------------------------------------------------------ routes */

export type Node = [col: number, row: number]
const at = ([c, r]: Node): P2 => [c * BLOCK_X, r * BLOCK_Z]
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

const INNER = 1.85, OUTER = 5.35

/** The way along the streets from a car to a point beside a street, keeping right. */
export function findRoute(x: number, z: number, yaw: number, goal: { x: number; z: number }): P2[] {
  const [dx, dz] = offset(x, z)
  const alongNS = Math.abs(dx) < Math.abs(dz)
  const fx = -Math.sin(yaw), fz = -Math.cos(yaw)
  const col = clampRound(x / BLOCK_X, -1, 1), row = clampRound(z / BLOCK_Z, -3, 0)
  // All goals stand on the main avenue.
  const goalCentre: P2 = [0, goal.z]
  if (alongNS && col === 0 && (goal.z - z) * fz > 0 && Math.abs(fz) > 0.3) return layRoute([[0, z], goalCentre], [[clampLane(dx * -Math.sign(fz)), goal.x]])
  const ahead: Node = alongNS
    ? [col, Math.min(0, Math.max(-3, fz < 0 ? Math.floor(z / BLOCK_Z) : Math.ceil(z / BLOCK_Z)))]
    : [Math.min(1, Math.max(-1, fx < 0 ? Math.floor(x / BLOCK_X) : Math.ceil(x / BLOCK_X))), row]
  const start: P2 = alongNS ? [col * BLOCK_X, z] : [x, row * BLOCK_Z]
  // The goal is on the northbound side, so arrive from the crossing south of it.
  const last: Node = [0, Math.min(0, Math.ceil(goal.z / BLOCK_Z))]
  const heading: P2 = alongNS ? [0, Math.sign(fz) || -1] : [Math.sign(fx) || 1, 0]

  // Breadth first over (crossing, heading). U-turns are not allowed.
  type State = { n: Node; h: P2; path: Node[] }
  const queue: State[] = [{ n: ahead, h: heading, path: [ahead] }], seen = new Set<string>()
  let found: Node[] = [ahead]
  while (queue.length) {
    const s = queue.shift()!
    if (s.n[0] === last[0] && s.n[1] === last[1] && s.h[1] <= 0) { found = s.path; break }
    for (const h of [s.h, [-s.h[1], s.h[0]], [s.h[1], -s.h[0]]] as P2[]) {
      const n: Node = [s.n[0] + h[0], s.n[1] + h[1]], key = `${n}|${h}`
      if (Math.abs(n[0]) > 1 || n[1] > 0 || n[1] < -3 || seen.has(key)) continue
      seen.add(key)
      queue.push({ n, h, path: [...s.path, n] })
    }
  }
  const points: P2[] = [start, ...found.map(at), goalCentre]
  return layLanes(points, goal.x)
}
const clampLane = (v: number) => Math.min(5.6, Math.max(1.6, v))

/** Picks lanes: inner before a left turn, outer otherwise. Drops crossings that are passed straight. */
export function layLanes(points: P2[], endLane: number): P2[] {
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
    return [before < 0 ? INNER : OUTER, i === bends.length - 2 ? endLane : after < 0 ? INNER : OUTER]
  })
  return layRoute(bends, lanes)
}

export const EXAM_ROUTE = () => layLanes([[0, EXAM_START.z], at([0, -1]), at([1, -1]), at([1, -2]), at([0, -2]), [0, PARK_Z - 8]], 5.35)

/** Index of the nearest point, searching forward from `from`. */
export function nearest(path: P2[], x: number, z: number, from = 0, span = path.length): [index: number, distance: number] {
  let best = from, d = Infinity
  for (let i = Math.max(0, from); i < Math.min(path.length, from + span); i++) {
    const e = Math.hypot(path[i][0] - x, path[i][1] - z)
    if (e < d) { d = e; best = i }
  }
  return [best, d]
}
