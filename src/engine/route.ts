import { at, CUSTOMS, layLanes, offset, OUTER, SCHOOL, ZEBRAS, type Node, type P2, type Rect, inside, YARD } from './map'
import type { Pose } from './physics'
import { stopsOf } from './traffic'

export interface Crossing { at: number; node: Node; ns: boolean; lights: boolean; /** -1 right, 0 straight on, 1 left */ turn: number; /** A U-turn instead. */ back?: boolean }
/** A straight stretch between two crossings. */
export interface Leg { from: number; to: number; zebra: number | null }
export interface ExamRoute { /** Which of all the ways it is. */ way: number; path: P2[]; start: Pose; /** 1 leaves the yard to the left, -1 to the right. */ out: -1 | 1; crossings: Crossing[]; legs: Leg[] }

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

/** Where the car leaves the practice yard for the road. */
const GATE: Pose = { x: -23, z: (YARD.gate.z0 + YARD.gate.z1) / 2, yaw: -Math.PI / 2 }

/** Every way from the gate of the yard to the last crossing before LA Customs: never straight back, and with at least two real turns. */
const turnsOf = (all: Node[]) => all.slice(1, -1).map((b, i) => { const a = all[i], c = all[i + 2]; return -Math.sign((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) })
const WAYS = (() => {
  const found: { out: -1 | 1; nodes: Node[]; turns: number[] }[] = [], last: Node = [0, -1], north: Node = [0, -2]
  const walk = (out: -1 | 1, way: Node[]) => {
    const here = way[way.length - 1], before = way[way.length - 2]
    if (way.length > 3 && same(here, last) && !same(before, north)) {
      const turns = turnsOf([...way, north])
      if (turns.filter(Boolean).length > 1) found.push({ out, nodes: way.slice(1), turns })
      return
    }
    if (way.length > 7) return
    for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n: Node = [here[0] + x, here[1] + z]
      if (Math.abs(n[0]) > 1 || n[1] > 0 || n[1] < -3 || same(n, before) || (!same(n, last) && way.slice(1).some((m) => same(m, n)))) continue
      walk(out, [...way, n])
    }
  }
  // Right out of the gate goes south, left goes north
  walk(-1, [last, [0, 0]])
  walk(1, [[0, 0], last])
  return found
})()

/** A way through the city, from the practice yard to LA Customs. */
export function drawRoute(rand = Math.random, avoid = -1): ExamRoute {
  let way = Math.floor(rand() * WAYS.length)
  if (way === avoid) way = (way + 1) % WAYS.length
  const { out, nodes, turns } = WAYS[way], lane = out * OUTER, z = GATE.z - out * 11
  // Out of the gate and around the corner into the right lane
  const path: P2[] = [], from = -14
  for (let x = GATE.x; x < from; x++) path.push([x, GATE.z])
  for (let i = 0; i < 18; i++) { const u = i / 18, v = 1 - u; path.push([v * v * from + (2 * u * v + u * u) * lane, (v * v + 2 * u * v) * GATE.z + u * u * z]) }
  path.push(...turnIn(layLanes([[0, z], ...nodes.map(at), [0, CUSTOMS.door.z + 11]], OUTER, OUTER), CUSTOMS.spot))
  const crossings = stopsOf(path).map((c, i): Crossing => ({ at: c.at, node: nodes[i], ns: c.ns, lights: c.lights, turn: turns[i] }))
  const legs = [...crossings, { at: path.length - 42 }].map((c, i): Leg => {
    const from = i ? crossings[i - 1].at + 40 : 0, to = c.at
    let zebra: number | null = null
    for (let k = from; k < to && zebra === null; k++) {
      const [x, z] = path[k]
      if (ZEBRAS.some((q) => (q.ns ? Math.abs(z - q.z) < 0.6 && Math.abs(x - q.x) < 8 : Math.abs(x - q.x) < 0.6 && Math.abs(z - q.z) < 8))) zebra = k
    }
    return { from, to, zebra }
  })
  return { way, path, start: GATE, out, crossings, legs }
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
