import { at, CUSTOMS, layLanes, offset, OUTER, SCHOOL, ZEBRAS, type Node, type P2, type Rect, inside } from './map'
import type { Pose } from './physics'
import { stopsOf } from './traffic'

export interface Crossing { at: number; node: Node; ns: boolean; lights: boolean; /** -1 right, 0 straight on, 1 left */ turn: number; /** A U-turn instead. */ back?: boolean }
/** A straight stretch between two crossings. */
export interface Leg { from: number; to: number; zebra: number | null }
export interface ExamRoute { path: P2[]; start: Pose; crossings: Crossing[]; legs: Leg[] }

const same = (a: Node, b: Node) => a[0] === b[0] && a[1] === b[1]
/** Adds the way off the avenue to a parking spot inside a lot on its right. */
export function turnIn(path: P2[], end: { x: number; z: number }) {
  const [ax, az] = path[path.length - 1], R = 9
  for (let i = 1; i <= 14; i++) {
    const u = i / 14, v = 1 - u
    path.push([v * v * ax + 2 * u * v * ax + u * u * (ax + R + 2), v * v * az + 2 * u * v * end.z + u * u * end.z])
  }
  for (let x = ax + R + 3; x < end.x; x += 1) path.push([x, end.z])
  return path
}
export const LOT_ENDS: { r: Rect; end: { x: number; z: number } }[] = [
  { r: { ...CUSTOMS.hall, x0: 9 }, end: CUSTOMS.spot }, { r: { ...SCHOOL.hall, x0: 9 }, end: SCHOOL.stall },
]
export const lotAt = (x: number, z: number) => LOT_ENDS.find((l) => inside(l.r, x, z, 6))

/** A new way through the city that always ends at LA Customs. */
export function drawRoute(rand = Math.random): ExamRoute {
  // Backwards from the last crossing, never straight back and never twice through the same crossing
  const last: Node = [0, -1], nodes: Node[] = [last]
  let behind: Node = [0, -2]
  const count = 3 + Math.floor(rand() * 2)
  while (nodes.length <= count) {
    const [c, r] = nodes[0], ways = ([[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]] as Node[])
      .filter((n) => Math.abs(n[0]) <= 1 && n[1] <= 0 && n[1] >= -3 && !same(n, behind) && !nodes.some((m) => same(m, n)) && !(same(n, [0, -2]) && nodes.length === 1))
    if (!ways.length) return drawRoute(rand)
    behind = nodes[0]
    nodes.unshift(ways[Math.floor(rand() * ways.length)])
  }
  // Long straight roads teach nothing: at least two real turns
  const all: Node[] = [...nodes, [0, -2]]
  const turn = (i: number) => { const [a, b, c] = [all[i - 1], all[i], all[i + 1]]; return -Math.sign((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) }
  const turns = nodes.slice(1).map((_, i) => turn(i + 1))
  if (turns.filter(Boolean).length < 2) return drawRoute(rand)

  const [ax, az] = at(nodes[0]), [bx, bz] = at(nodes[1]), l = Math.hypot(bx - ax, bz - az), fx = (bx - ax) / l, fz = (bz - az) / l
  // The car waits at the curb, before the middle of the first block
  const s = 38 + rand() * 8, sx = ax + fx * s, sz = az + fz * s
  const path = turnIn(layLanes([[sx, sz], ...nodes.slice(1).map(at), [0, CUSTOMS.door.z + 11]], OUTER, OUTER), CUSTOMS.spot)
  const crossings = stopsOf(path).map((c, i): Crossing => ({ at: c.at, node: nodes[i + 1], ns: c.ns, lights: c.lights, turn: turns[i] }))
  const legs = [...crossings, { at: path.length - 42 }].map((c, i): Leg => {
    const from = i ? crossings[i - 1].at + 40 : 0, to = c.at
    let zebra: number | null = null
    for (let k = from; k < to && zebra === null; k++) {
      const [x, z] = path[k]
      if (ZEBRAS.some((q) => (q.ns ? Math.abs(z - q.z) < 0.6 && Math.abs(x - q.x) < 8 : Math.abs(x - q.x) < 0.6 && Math.abs(z - q.z) < 8))) zebra = k
    }
    return { from, to, zebra }
  })
  // Right of travel is (-fz, fx)
  return { path, start: { x: sx - fz * 8.35, z: sz + fx * 8.35, yaw: Math.atan2(-fx, -fz) }, crossings, legs }
}

/** The pose of a car on a path, moved to its right by `aside`. */
export function along(path: P2[], i: number, aside = 0): Pose {
  const a = path[Math.max(0, Math.floor(i))], b = path[Math.min(path.length - 1, Math.floor(i) + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  const fx = (b[0] - a[0]) / l, fz = (b[1] - a[1]) / l
  return { x: a[0] - fz * aside, z: a[1] + fx * aside, yaw: Math.atan2(-fx, -fz) }
}
/** How far to the right of the middle of the street a car drives, whatever its direction. */
export function laneOf(p: Pose): number {
  const [dx, dz] = offset(p.x, p.z), ns = Math.abs(dx) < Math.abs(dz), fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw)
  return ns ? dx * -Math.sign(fz) : dz * Math.sign(fx)
}
