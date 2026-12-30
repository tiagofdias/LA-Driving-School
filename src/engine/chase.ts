import { BoxGeometry, Color, CylinderGeometry, Group, Mesh, PlaneGeometry, SphereGeometry } from 'three'
import { Adventure, Air, ease, glide, type Host, type Now } from './adventure'
import { Blast } from './blast'
import { Builder, canvas, fitText, printed } from './build'
import { Chopper } from './chopper'
import { BLOCK_X, DONUT, layLanes, nearest, onRoad, OUTER, ROOFS, type P2, type Rect } from './map'
import { MPH, placeFrom, type Drive, type Pose, seenFrom } from './physics'
import type { Shot } from './quake'
import type { Other, Traffic } from './traffic'

/** The officer has coffee here, right after the doughnut shop, and listens to the engines go by. */
const PATROL: Pose = { x: 8.45, z: DONUT.z0 - 10, yaw: 0 }
const FAST = 48 / MPH
/** Seconds to change one's mind and stop. */
const PATIENCE = 11
const E = BLOCK_X, W = -BLOCK_X, TOP = -600
/** The way of the chase: up Spring Street, along 5th, and down Hill Street to a garage. */
const GARAGE = { x: W + 14.8, z: -259.5, half: 5 }
const WAY: P2[] = [...layLanes([[E, -8], [E, TOP], [W, TOP], [W, GARAGE.z - 16]], OUTER), [W - 3, GARAGE.z - 8], [W + 2, GARAGE.z - 1.5], [W + 9, GARAGE.z], [GARAGE.x, GARAGE.z]]
/** A tilted trailer, the row of cars behind it, and how wide it is. */
const RAMP = { x: E + 1.6, z: -282, long: 17, high: 2.7, half: 3.9 }
const ROW = RAMP.z - RAMP.long - 5.5
/** Where somebody starts again who got caught. */
const AGAIN: Pose[] = [{ x: E + 3, z: -70, yaw: 0 }, { x: E + 3, z: -352, yaw: 0 }, { x: E - 34, z: TOP - 3, yaw: Math.PI / 2 }, { x: W - 3, z: TOP + 34, yaw: Math.PI }]
const { west, east, line } = ROOFS
const LEAP = { x: west.x1 - 0.4, long: 12, high: 1.5, half: 3.6 }
const START: Pose = { x: west.x0 + 9, z: line, yaw: -Math.PI / 2 }
const PAINT = new Color('#ffffff')
/** Metres between two points of the trail. */
const STEP = 0.5

/** How high the wheels are: on the street, on the trailer, or on the roofs. */
const street = (x: number, z: number) => (Math.abs(x - RAMP.x) < RAMP.half && z <= RAMP.z && z > RAMP.z - RAMP.long ? ((RAMP.z - z) / RAMP.long) * RAMP.high : 0)
const roofs = (x: number, z: number) => {
  if (x > LEAP.x) return x > east.x0 ? east.y : 0
  return west.y + (x > LEAP.x - LEAP.long && Math.abs(z - line) < LEAP.half ? ((x - LEAP.x + LEAP.long) / LEAP.long) ** 1.25 * LEAP.high : 0)
}

/** A row of police cars, side by side across a street, nose to tail. */
const across = (x: number, z: number, ns: boolean, list: number[]): Pose[] => list.map((o, i) => (ns ? { x: x + o, z: z + (i % 2 ? 0.7 : -0.4), yaw: (i % 2 ? 1 : -1) * (Math.PI / 2 + 0.07 * (i % 3 - 1)) } : { x: x + (i % 2 ? 0.7 : -0.4), z: z + o, yaw: (i % 2 ? Math.PI : 0) + 0.07 * (i % 3 - 1) }))
const ALL = [-7.7, -2.6, 2.6, 7.7]
const BLOCKS: Pose[] = [
  // Side streets nobody needs today
  ...across(E - 17, -200, false, ALL), ...across(E - 17, -400, false, ALL), ...across(0, TOP + 17, true, ALL), ...across(W + 17, -400, false, ALL),
  ...across(E, ROW, true, ALL),
  // Two rows with one gap each, on different sides
  ...across(E, -452, true, [-7.7, -2.6]), ...across(E, -500, true, [7.7, 2.6]),
  // The end of the street
  ...across(W, GARAGE.z + 15, true, ALL), ...across(W, GARAGE.z + 20.5, true, [-5.2, 0, 5.2]),
]

/** What stands on the street for the chase. */
function course() {
  const g = new Group(), b = new Builder(), steel = { rough: 0.45, metal: 0.6 }, dark = '#24272c'
  // The trailer: ribbed steel, yellow edges, wheels at the low end and two legs at the high end
  const n = 14, tilt = Math.atan2(RAMP.high, RAMP.long), long = Math.hypot(RAMP.long, RAMP.high)
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n
    b.at(RAMP.x, k * RAMP.high, RAMP.z - k * RAMP.long)
    b.add(new BoxGeometry(RAMP.half * 2 - 0.3, 0.1, long / n - 0.04).rotateX(tilt).translate(0, -0.05, 0), i % 2 ? '#5d6269' : '#666c73', steel)
  }
  b.home()
  for (const s of [-1, 1]) {
    const x = RAMP.x + s * (RAMP.half - 0.12)
    for (let i = 0; i < 10; i++) { const k = (v: number): [number, number, number] => [x, 0.02 + v * RAMP.high, RAMP.z - v * RAMP.long]; b.beam(k(i / 10), k((i + 1) / 10), 0.11, i % 2 ? '#17191c' : '#f2c21a', { rough: 0.5 }, 8) }
    b.beam([x - s * 0.8, 0.15, RAMP.z - 4], [x - s * 0.8, RAMP.high - 0.35, RAMP.z - RAMP.long + 0.4], 0.13, dark, steel, 8)
    b.beam([x - s * 0.5, 0, RAMP.z - RAMP.long + 0.7], [x - s * 0.5, RAMP.high - 0.2, RAMP.z - RAMP.long + 0.7], 0.12, dark, steel, 10); b.box(x - s * 0.5 - 0.3, x - s * 0.5 + 0.3, 0, 0.06, RAMP.z - RAMP.long + 0.4, RAMP.z - RAMP.long + 1, dark, steel)
    b.beam([x - s * 0.5, 0.3, RAMP.z - RAMP.long + 0.7], [RAMP.x - s * 2.5, RAMP.high - 0.4, RAMP.z - RAMP.long + 0.7], 0.05, dark, steel)
    for (const z of [7.4, 8.5]) { b.add(new CylinderGeometry(0.46, 0.46, 0.32, 24).rotateZ(Math.PI / 2).translate(x + s * 0.32, 0.46, RAMP.z - z), '#121316', { rough: 0.9 }); b.add(new CylinderGeometry(0.25, 0.25, 0.34, 18).rotateZ(Math.PI / 2).translate(x + s * 0.32, 0.46, RAMP.z - z), '#b9bdc2', { rough: 0.3, metal: 0.8 }) }
    b.box(x + s * 0.02 - 0.05, x + s * 0.02 + 0.05, RAMP.high - 0.3, RAMP.high - 0.12, RAMP.z - RAMP.long - 0.02, RAMP.z - RAMP.long + 0.04, '#ff2a18', 3)
  }
  // The garage: a concrete mouth in the front of the building, with a floor that climbs into the dark
  const { x, z, half } = GARAGE, x0 = x - 3.2, concrete = '#a9a49a'
  for (const s of [-1, 1]) {
    b.box(x0, x + 0.4, 0, 4.9, Math.min(z + s * half, z + s * (half + 1.1)), Math.max(z + s * half, z + s * (half + 1.1)), concrete, { rough: 0.9 })
    for (let i = 0; i < 6; i++) b.box(x0 - 0.04, x0, i * 0.3, i * 0.3 + 0.3, z + s * (half + 0.55) - 0.55, z + s * (half + 0.55) + 0.55, i % 2 ? '#17191c' : '#f2c21a', { rough: 0.6 })
    b.box(x0 + 0.3, x + 0.3, 3.55, 3.65, z + s * 2.4 - 0.1, z + s * 2.4 + 0.1, '#fff1d0', 4)
  }
  b.box(x0, x + 0.4, 3.7, 4.9, z - half, z + half, concrete, { rough: 0.9 })
  b.box(x + 0.28, x + 0.32, 0, 3.7, z - half, z + half, '#0a0b0d', { rough: 0.95 })
  for (let i = 0; i < 5; i++) b.box(x + 0.25, x + 0.29, 0.5 + i * 0.62, 0.56 + i * 0.62, z - half + 0.6 + i * 0.55, z + half - 0.6 - i * 0.55, '#ffcf80', 1.6 - i * 0.24)
  b.box(x0 - 0.5, x0 + 0.5, 3.42, 3.56, z - half + 0.2, z + half - 0.2, '#f2c21a', { rough: 0.5 })
  b.box(x0 - 0.62, x0 - 0.1, 4.55, 7.65, z - 4.6, z + 4.6, '#14171c', { rough: 0.5 })
  g.add(b.mesh())
  const sign = new Mesh(new PlaneGeometry(9, 2.95), printed(canvas(1024, 336, (c) => {
    c.fillStyle = '#0f5fd0'; c.fillRect(0, 0, 1024, 336)
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(28, 28, 280, 280, 40); c.fill()
    c.fillStyle = '#0f5fd0'; c.textAlign = 'center'; fitText(c, 'P', 168, 262, 220, 270, 900)
    c.fillStyle = '#fff'; fitText(c, 'ROOF PARKING', 664, 150, 640, 110, 850)
    c.fillStyle = '#ffd34d'; fitText(c, 'Open. Great views.', 664, 262, 640, 80, 700)
  }), 1.4))
  sign.position.set(x0 - 0.64, 6.1, z)
  sign.rotation.y = -Math.PI / 2
  const beside = new Mesh(new PlaneGeometry(2.3, 2.3), printed(canvas(512, 512, (c) => {
    c.translate(256, 256); c.rotate(Math.PI / 4); c.fillStyle = '#141414'; c.fillRect(-178, -178, 356, 356); c.fillStyle = '#ff8a1c'; c.fillRect(-168, -168, 336, 336); c.rotate(-Math.PI / 4)
    c.fillStyle = '#141414'; c.textAlign = 'center'; fitText(c, 'NOT A', 0, -8, 300, 84, 850); fitText(c, 'RAMP', 0, 76, 300, 84, 850)
  }), 0.9))
  ;(beside.material as { alphaTest?: number }).alphaTest = 0
  beside.position.set(RAMP.x + 5.1, 1.9, RAMP.z + 1)
  g.add(sign)
  return { g, beside }
}

/** The two roofs: what was left up there, and the planks somebody forgot. */
function above() {
  const g = new Group(), b = new Builder(), y = west.y, steel = { rough: 0.4, metal: 0.7 }, wall = '#9c958a', rough = { rough: 0.9 }
  const parapet = (r: Rect, h: number, at: number, open: ('x0' | 'x1' | 'z0' | 'z1')[]) => {
    const t = 0.32
    if (!open.includes('z0')) b.box(r.x0, r.x1, at, at + h, r.z0 - t, r.z0, wall, rough)
    if (!open.includes('z1')) b.box(r.x0, r.x1, at, at + h, r.z1, r.z1 + t, wall, rough)
    if (!open.includes('x1')) b.box(r.x1, r.x1 + t, at, at + h, r.z0, r.z1, wall, rough)
  }
  parapet(west, 0.75, y, ['x1', 'z0'])
  parapet(east, 0.75, east.y, [])
  // Marks for parked cars, and a line of concrete stops
  for (let x = west.x0 + 14; x < west.x1 - 16; x += 3.1) { b.box(x - 0.06, x + 0.06, y + 0.012, y + 0.02, west.z0, west.z0 + 4.6, '#e9e6da', { rough: 0.8 }); b.box(x + 0.6, x + 2.5, y, y + 0.14, west.z0 - 0.1, west.z0 + 0.1, '#c9c4b6', rough) }
  for (let x = west.x0 + 12; x < LEAP.x - LEAP.long - 6; x += 9) { b.box(x, x + 3, y + 0.012, y + 0.02, line - 0.09, line + 0.09, '#f2c21a', { rough: 0.8 }) }
  // The house at the top of the ramp, where the car comes out
  const hx = west.x0, hz = line
  for (const s of [-1, 1]) b.box(hx - 1, hx + 5.2, y, y + 3.9, hz + s * 3.3 - 0.2, hz + s * 3.3 + 0.2, '#b7b0a3', rough)
  b.box(hx - 1.2, hx + 5.6, y + 3.7, y + 4.05, hz - 3.7, hz + 3.7, '#8f897e', rough); b.box(hx - 1, hx - 0.8, y, y + 3.8, hz - 3.2, hz + 3.2, '#0c0d10', rough)
  b.box(hx + 5.25, hx + 5.32, y + 3.05, y + 3.6, hz - 2.2, hz + 2.2, '#0f5fd0', 0.7); b.box(hx + 1, hx + 4.4, y + 3.6, y + 3.68, hz - 0.12, hz + 0.12, '#fff1d0', 4)
  // Water towers on legs, pipes, dishes and vents
  const tower = (x: number, z: number, at: number) => {
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.beam([x + dx * 1.35, at, z + dz * 1.35], [x + dx * 1.1, at + 3.4, z + dz * 1.1], 0.09, '#4c4239', steel)
    for (const s of [-1, 1]) { b.beam([x - 1.3, at + 0.5, z + s * 1.3], [x + 1.15, at + 3, z + s * 1.15], 0.035, '#4c4239', steel); b.beam([x + s * 1.3, at + 0.5, z + 1.3], [x + s * 1.15, at + 3, z - 1.15], 0.035, '#4c4239', steel) }
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; b.at(x + Math.sin(a) * 1.72, at + 3.4, z + Math.cos(a) * 1.72, a); b.box(-0.22, 0.22, 0, 3.4, -0.05, 0.05, ['#7a5a3c', '#86643f', '#6e5036'][i % 3], rough) }
    b.home()
    for (const h of [0.4, 1.3, 2.2, 3.1]) b.add(new CylinderGeometry(1.79, 1.79, 0.06, 32, 1, true).translate(x, at + 3.4 + h, z), '#3a3836', steel)
    b.add(new CylinderGeometry(1.7, 1.7, 0.1, 32).translate(x, at + 3.42, z), '#4c4239', rough); b.add(new CylinderGeometry(0.08, 1.95, 1.1, 32).translate(x, at + 7.3, z), '#5a4a3c', rough)
  }
  tower(-104, -252, y); tower(-38, -262, y); tower(-62, -243, y); tower(-124, -286, y)
  const fan = (x: number, z: number, at: number) => {
    b.box(x - 1.6, x + 1.6, at + 0.3, at + 2, z - 1.1, z + 1.1, '#a9adb0', { rough: 0.5, metal: 0.4 }); b.box(x - 1.5, x + 1.5, at, at + 0.3, z - 1, z + 1, '#3d4146', steel)
    for (const s of [-0.75, 0.75]) b.rod(x + s, at + 2, z, 0.58, 0.18, '#4c5054', { rough: 0.6, metal: 0.4 }, 20)
    for (let i = 0; i < 6; i++) b.box(x - 1.45, x + 1.45, at + 0.55 + i * 0.22, at + 0.62 + i * 0.22, z + 1.1, z + 1.13, '#6d7276', steel)
  }
  for (const [x, z] of [[-118, -244], [-92, -240], [-70, -258], [-48, -244], [-30, -247]]) fan(x, z, y)
  b.beam([-134, y + 0.35, -240], [-24, y + 0.35, -240], 0.13, '#c0bdb4', steel, 10)
  for (let x = -130; x < -26; x += 8) b.box(x - 0.1, x + 0.1, y, y + 0.35, -240.2, -239.8, '#6d6a63', rough)
  for (const [x, z] of [[-82, -246], [-56, -250]]) { b.rod(x, y, z, 0.06, 1.5, '#8c9095'); b.add(new SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, 0.9).rotateX(-2.2).translate(x, y + 1.9, z + 0.4), '#e3e5e6', { rough: 0.5 }) }
  // A bridge of steel plates between the two houses that share the block, and the ramp at the edge
  b.box(-90, -75, y + 0.02, y + 0.06, line - 4, line + 4, '#767b81', steel)
  const n = 10
  for (let i = 0; i < n; i++) {
    const h = (k: number) => k ** 1.25 * LEAP.high, k0 = i / n, k1 = (i + 1) / n, dx = LEAP.long / n
    b.at(LEAP.x - LEAP.long + (k0 + k1) * 0.5 * LEAP.long, y + (h(k0) + h(k1)) / 2, line)
    b.add(new BoxGeometry(Math.hypot(dx, h(k1) - h(k0)) + 0.02, 0.08, LEAP.half * 2).rotateZ(Math.atan2(h(k1) - h(k0), dx)).translate(0, -0.04, 0), i > n - 3 ? '#d8362c' : i % 2 ? '#b08a56' : '#a37e4c', { rough: 0.85 })
    b.home()
    if (i % 2) for (const s of [-3.2, 0, 3.2]) b.beam([LEAP.x - LEAP.long + k1 * LEAP.long, y, line + s], [LEAP.x - LEAP.long + k1 * LEAP.long, y + h(k1), line + s], 0.07, '#6f5a3a', 0)
  }
  // A drum with a lamp on each side of the ramp
  for (const s of [-1, 1]) { const z = line + s * (LEAP.half + 0.9); b.rod(LEAP.x - 1, y, z, 0.32, 0.95, '#ff7a1c', { rough: 0.5 }, 20, 0.27); b.add(new CylinderGeometry(0.31, 0.31, 0.16, 20).translate(LEAP.x - 1, y + 0.6, z), '#f3f1e8', { rough: 0.4 }); b.add(new SphereGeometry(0.12, 14, 10).translate(LEAP.x - 1, y + 1.06, z), '#ffb020', 5) }
  // The roof on the other side
  fan(east.x1 - 3.5, east.z0 + 2.4, east.y); b.box(east.x1 - 9, east.x1 - 5.8, east.y, east.y + 2.8, east.z1 - 2.6, east.z1, '#b7b0a3', rough); b.box(east.x1 - 7.9, east.x1 - 6.9, east.y, east.y + 2.1, east.z1 - 2.66, east.z1 - 2.6, '#3c4a57', { rough: 0.5 })
  g.add(b.mesh())
  return g
}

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

/** Speed past the patrol car at the doughnut shop, and do not stop. */
export class Chase extends Adventure {
  private phase: 'tail' | 'news' | 'run' | 'bust' | 'climb' | 'roof' | 'fall' | 'land' | 'end' | null = null
  private t = 0
  private still = 0
  private stars = 0
  private slow = 0
  private at = 0
  private tries = 0
  private clock = 0
  private readonly trail: Pose[] = []
  private readonly hunters: Hunter[] = []
  private readonly units: Other[] = []
  private patrol?: Other
  private readonly pair: { car: Other; v: number; side: number }[] = []
  private crashed = false
  /** Seconds since the two cars met. */
  private bang = 9
  private low = -1
  private readonly road = new Air(9.8, street)
  private readonly high = new Air(9.8, roofs)
  private readonly blast = new Blast(90)
  private readonly chopper = new Chopper()
  private readonly set = course()
  private readonly top = above()

  constructor(private readonly traffic: Traffic) {
    super()
    this.group.add(this.set.g, this.set.beside, this.top, this.chopper.group, this.blast.mesh)
    this.reset()
  }

  private unit(pose: Pose, siren = true) { return this.traffic.make({ model: 3, paint: PAINT, police: true, siren, pose: { ...pose } }) }

  override present(free: boolean, x: number, z: number) {
    const { parked } = this.traffic, near = free && !this.phase && Math.hypot(x - PATROL.x, z - PATROL.z) < 300
    if (near && !this.patrol) this.patrol = this.unit(PATROL, false)
    if (near && !parked.includes(this.patrol!)) parked.push(this.patrol!)
    else if (!near && this.patrol && !this.phase) { this.drop(parked, this.patrol); this.patrol = undefined }
  }
  private drop(list: Other[], c: Other) { const i = list.indexOf(c); if (i >= 0) list.splice(i, 1) }

  watch(_dt: number, drive: Drive, now: Now) {
    const c = this.patrol
    if (!c || now.timed || Math.hypot(drive.pose.x - c.pose.x, drive.pose.z - c.pose.z) > 24) return false
    return Math.abs(drive.speed) > FAST || (now.hit?.what === 'car' && now.hit.speed > 2 && Math.hypot(drive.pose.x - c.pose.x, drive.pose.z - c.pose.z) < 6)
  }
  begin(host: Host) {
    const c = this.patrol!, p = host.drive.pose, mph = Math.round(Math.abs(host.drive.speed) * MPH)
    this.phase = 'tail'
    this.t = this.still = this.tries = 0
    this.drop(this.traffic.parked, c)
    this.traffic.cars.push(c)
    c.siren = true
    this.trail.length = 0
    // The trail is the lane of the visitor. The car stands to the right of it, and pulls out on its way after them
    for (let z = Math.max(p.z, c.pose.z) + 12; z > p.z; z -= STEP) this.trail.push({ x: p.x, z, yaw: 0 })
    this.trail.push({ ...p })
    this.hunters.push({ car: c, at: 0, side: c.pose.x - p.x, clock: 0, turn: 0, fresh: false })
    host.wanted(1)
    host.tell('Pull over!', mph > 40 ? `You passed a patrol car at ${mph} miles per hour. The sign says 35.` : 'You drove into a patrol car. That is not how you ask for directions.', 6)
    host.hint('Stop now for a warning. Or keep driving, and see what happens')
  }

  /* ------------------------------------------------------------ the police */

  /** A place on the trail. Past its end the way goes straight on, from the visitor. */
  private spot(at: number, p: Pose): Pose {
    const { trail } = this, end = trail.length - 1, q = trail[end], rest = Math.hypot(p.x - q.x, p.z - q.z) / STEP
    if (at >= end + rest) { const d = (at - end - rest) * STEP; return { x: p.x - Math.sin(p.yaw) * d, z: p.z - Math.cos(p.yaw) * d, yaw: p.yaw } }
    const i = Math.max(0, Math.min(end, Math.floor(at))), a = trail[i], b = i < end ? trail[i + 1] : p, k = Math.max(0, Math.min(1, (at - i) / (i < end ? 1 : rest || 1)))
    return { x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k, yaw: a.yaw + Math.atan2(Math.sin(b.yaw - a.yaw), Math.cos(b.yaw - a.yaw)) * k }
  }
  /**
   * They really drive: each one looks at a point of the trail ahead of it, turns its front wheels towards that,
   * and speeds up or brakes to keep its distance. Nobody is ever just moved.
   */
  private follow(dt: number, p: Pose, speed: number, y = 0) {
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
      const bold = speed > 12 && bend < 0.3 && (hunters.length < 2 ? this.phase === 'tail' && h.clock > 3 && h.clock < 8 : this.phase === 'run' && wing(h) && i === 1 + (Math.floor(hunters[0].clock / 11) % 2) && beat > 6)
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
  private hunt(p: Pose, n: number, gap: number) {
    this.call()
    this.trail.length = 0
    for (let i = 130; i >= 0; i--) { const [x, z] = placeFrom(p, 0, -i * STEP); this.trail.push({ x, z, yaw: p.yaw }) }
    for (let i = 0; i < n; i++) {
      const d = gap + i * 8, [x, z] = placeFrom(p, 0, -d), car = this.unit({ x, z, yaw: p.yaw })
      this.hunters.push({ car, at: this.trail.length - 1 - d / STEP, side: 0, clock: i * 3, turn: 0, fresh: true })
      this.traffic.cars.push(car)
    }
  }
  /** All units off the road. */
  private call() {
    for (const h of this.hunters.splice(0)) this.drop(this.traffic.cars, h.car)
    for (const q of this.pair.splice(0)) this.drop(this.traffic.cars, q.car)
    if (this.patrol && this.phase) this.patrol = undefined
  }
  private star(host: Host, n: number, title: string, text: string) {
    if (this.stars >= n) return
    this.stars = n
    host.wanted(n)
    host.tell(title, text, 4.5)
  }

  /* ------------------------------------------------------------- the story */

  /** Puts everything on the street, and the car at one of the places to start again. */
  private ready(host: Host, i: number) {
    const p = AGAIN[i], d = host.drive
    if (!this.units.length) { this.units.push(...BLOCKS.map((b) => this.unit(b))); this.traffic.cars.push(...this.units) }
    this.traffic.clear(RAMP.x, RAMP.z - 14, 30, 0); this.traffic.clear(GARAGE.x - 6, GARAGE.z, 13, 0)
    for (const b of BLOCKS) this.traffic.clear(b.x, b.z, 5, 0)
    this.set.g.visible = this.set.beside.visible = true
    this.top.visible = false
    this.blast.clear()
    this.crashed = false
    this.bang = 9
    this.low = -1
    this.ground = [{ x0: W + 8, x1: GARAGE.x, z0: GARAGE.z - GARAGE.half, z1: GARAGE.z + GARAGE.half }]
    d.place(p)
    this.at = nearest(WAY, p.x, p.z)[0]
    this.road.start(p)
    this.y = this.pitch = this.slow = this.still = 0
    this.pace = 1
    this.hunt(p, 3, 11)
    this.chopper.put(p.x - Math.sin(p.yaw) * -30, 26, p.z + Math.cos(p.yaw) * 30, p.yaw)
    host.guide(WAY)
  }
  private go(host: Host, speed: number) {
    this.phase = 'run'
    this.t = this.still = 0
    this.holds = this.own = false
    host.drive.speed = speed
    host.film(false)
    host.hint('Do not stop. Follow the line')
  }

  update(dt: number, now: Now, host: Host) {
    this.t += dt
    this.clock += dt
    const d = host.drive
    this.blast.update(dt)
    this.rotor = this.chopper.group.visible ? 1 / (1 + (Math.hypot(this.chopper.at.x - d.pose.x, this.chopper.at.y - this.y, this.chopper.at.z - d.pose.z) / 22) ** 2) : 0
    const { t } = this
    if (this.phase === 'tail') {
      this.follow(dt, d.pose, Math.abs(d.speed))
      this.still = Math.abs(d.speed) < 0.6 ? this.still + dt : 0
      if (this.still > 1.6) {
        host.over()
        return host.tell('Only a warning', 'The officer had a doughnut in each hand and could not write the ticket. Slow down past the shop.', 7)
      }
      if (t > PATIENCE && !now.veil) {
        this.phase = 'news'
        this.t = -9
        host.fade(() => {
          host.evacuate()
          this.t = 0
          this.stars = 2
          this.ready(host, 0)
          d.place({ x: E + 3, z: -12, yaw: 0 })
          this.hunt(d.pose, 3, 10)
          this.own = this.holds = true
          this.chopper.hide()
          host.hint(null)
          host.film(true)
          host.wanted(2, 'Live from Sky 8')
          host.tell('We interrupt this program', 'A learner refuses to pull over in downtown Los Angeles. Three patrol cars follow, and the turn signal is still off.', 6)
        })
      }
    } else if (this.phase === 'news') {
      if (t < 0) return
      d.speed = 19
      glide(d, dt)
      this.follow(dt, d.pose, d.speed)
      if (t > 5.2) { this.chopper.put(E - 6, 30, d.pose.z + 34, 0); this.road.start(d.pose); host.wanted(2); this.go(host, 21) }
    } else if (this.phase === 'run') this.run(dt, now, host)
    else if (this.phase === 'bust') {
      this.follow(dt, d.pose, 0)
      this.y = Math.max(0, this.y - dt * 5)
      this.pitch *= Math.exp(-dt * 5)
      this.hover(dt, now.time, d.pose, 13, 17)
      if (t > 4 && !now.veil) {
        const i = AGAIN.reduce((best, a, k) => (nearest(WAY, a.x, a.z)[0] <= this.at + 4 ? k : best), 0)
        this.t = 0
        host.fade(() => { this.ready(host, i); this.go(host, 19) })
      }
    } else if (this.phase === 'climb') { d.speed = 11; if (d.pose.x < GARAGE.x + 3) glide(d, dt); this.follow(dt, d.pose, 4) }
    else if (this.phase) this.upstairs(dt, now, host)
  }

  /** The helicopter keeps in front of the car, between the houses. */
  private hover(dt: number, time: number, p: Pose, ahead: number, up: number, quick = 1.1) {
    const [x, z] = placeFrom(p, Math.sin(time * 0.4) * 6, ahead)
    this.chopper.update(dt, time, [x, this.y + up, z], [p.x, this.y, p.z], quick, this.own)
  }
  private bust(host: Host, text: string) {
    this.phase = 'bust'
    this.t = 0
    this.tries++
    this.pace = 1
    this.holds = true
    this.own = false
    host.hint(null)
    host.film(true)
    host.tell('Busted!', text, 5)
  }

  private run(dt: number, now: Now, host: Host) {
    const d = host.drive, air = this.road
    if (this.own) glide(d, dt)
    const p = d.pose, landed = air.update(dt, p, d.speed)
    this.y = air.y
    this.pitch = air.pitch
    this.own = air.time > 0.02
    if (landed > 0.5) { host.shake(Math.min(1, landed / 7)); host.bang(Math.min(9, landed + 1)) }
    this.follow(dt, p, Math.abs(d.speed), 0)
    const [i, off] = nearest(WAY, p.x, p.z, Math.max(0, this.at - 25), 110)
    this.at = Math.max(this.at, i)

    /* What happens on the way */
    const spring = Math.abs(p.x - E) < 14, hill = Math.abs(p.x - W) < 16
    if (spring && p.z < -128) this.star(host, 3, 'Air support', 'A voice from above: driver, please use your turn signals.')
    if (spring && p.z < -212) { this.star(host, 4, 'They closed the road', 'But somebody left a trailer in front of it. Foot down!'); if (p.z > RAMP.z) host.hint('Hit the ramp in the middle') }
    if (this.own && this.y > 1) host.hint('Do not stop. Follow the line')
    if (hill && p.z > TOP + 60) this.star(host, 5, 'Every car in the county', 'Even the parking officers are here. There is only one way left, and it goes up.')
    if (hill && p.z > -380) host.hint('Turn left into the garage')
    const jump = this.own && spring && p.z < RAMP.z - RAMP.long + 1 && this.y > 1.2
    let slow = jump ? 0.27 : 1

    // Two cars come the other way on 5th Street, and both want the same spot
    if (!spring && !hill && p.x < 118 && !this.pair.length && !this.crashed) for (const s of [-1, 1]) {
      const car = this.unit({ x: -62, z: TOP + s * 3.4, yaw: -Math.PI / 2 })
      this.pair.push({ car, v: 21, side: s })
      this.traffic.cars.push(car)
    }
    for (const q of this.pair) {
      const { pose } = q.car, gap = p.x - pose.x, wide = Math.max(TOP - 7, Math.min(TOP + 7, p.z + q.side * 2.95))
      pose.x += q.v * dt
      if (gap > 5) pose.z += (wide - pose.z) * Math.min(1, dt * 2.6)
      else if (!this.crashed) pose.z += (TOP + q.side * 0.9 - pose.z) * Math.min(1, dt * 2)
      q.car.roll -= (q.v * dt) / 0.34
      if (gap < 15 && gap > -8) slow = 0.3
      if (gap < -14 && !this.crashed) { this.crashed = true; this.bang = 0; this.blast.boom(pose.x, TOP, 9); host.bang(9); host.shake(0.8) }
      if (this.crashed) { q.v *= Math.exp(-dt * 5); pose.yaw += dt * q.v * 0.12 * q.side; q.car.brake = 1 }
    }
    this.bang += dt
    if (this.bang < 0.75) slow = 0.32
    // The helicopter comes down Hill Street, very low
    if (hill && p.z > -548 && p.z < -500 && this.low < 0) { this.low = 0; this.chopper.put(W + 1, 13, p.z + 125, 0) }
    if (this.low >= 0 && this.low < 5) {
      this.low += dt
      const c = this.chopper.at, past = c.z < p.z - 6
      if (Math.abs(c.z - p.z) < 16) { slow = 0.34; host.shake(0.35) }
      this.chopper.update(dt, now.time, [W + 1, past ? 22 : 4.4, past ? p.z - 60 : p.z - 40], [p.x, 0, p.z], 1.5)
      if (past) this.low = Math.max(this.low, 4)
    } else this.hover(dt, now.time, p, 24, 21)
    this.pace += (slow - this.pace) * Math.min(1, dt * (slow < 1 ? 14 : 6))
    this.slow = jump ? 1 : 0

    if (p.x > GARAGE.x - 4.6 && p.x < 0 && Math.abs(p.z - GARAGE.z) < GARAGE.half) {
      this.phase = 'climb'
      this.t = 0
      this.own = this.holds = true
      this.pace = 1
      host.hint(null)
      host.film(true)
      return host.fade(() => this.roof(host))
    }
    this.still = Math.abs(d.speed) < 1.6 && this.t > 2 ? this.still + dt : 0
    if (this.still > 2.4) return this.bust(host, spring && p.z < ROW + 12 && p.z > ROW - 4 ? 'Those cars were new. Take the ramp next time.' : hill && p.z > GARAGE.z - 8 ? 'You found the end of the street. The garage is on the left, just before it.' : 'You stopped. Parallel parking would have been more stylish.')
    if (off > 30 && this.t > 3) this.bust(host, 'You turned around and drove into every officer in town. Follow the line.')
  }

  /* -------------------------------------------------------------- the roofs */

  private roof(host: Host) {
    this.call()
    this.phase = 'roof'
    this.t = 0
    for (const c of this.units.splice(0)) this.drop(this.traffic.cars, c)
    this.set.g.visible = this.set.beside.visible = false
    this.top.visible = true
    this.ground = [{ x0: west.x0 - 4, x1: east.x1, z0: west.z0, z1: west.z1 }]
    host.guide(null)
    host.drive.place(START)
    this.high.start(START)
    this.y = west.y
    this.pitch = this.slow = 0
    this.own = this.holds = true
    host.drive.speed = 9
    this.chopper.put(-70, west.y + 12, line - 30, 0)
    host.film(true)
    host.wanted(5)
    host.tell('End of the road', 'Fifteen floors up, and the stairs are full of police. The next roof is across Broadway.', 5)
  }

  private upstairs(dt: number, now: Now, host: Host) {
    const d = host.drive, air = this.high, { t } = this
    if (this.phase === 'roof') {
      const film = this.holds
      if (this.own) glide(d, dt)
      const p = d.pose, landed = air.update(dt, p, d.speed)
      this.y = air.y
      this.pitch = air.pitch
      if (film) {
        this.chopper.update(dt, now.time, [-66, west.y + 9, line - 26], [p.x, this.y, p.z], 0.9)
        d.speed = Math.max(0, 9 - t * 2.4)
        if (t > 3.6) { this.own = this.holds = false; host.film(false); host.hint('Foot down, straight over the ramp. You need 55'); this.t = 0; this.hunt({ ...p, x: west.x0 + 2 }, 3, 1); for (const h of this.hunters) { h.at -= 14 / STEP; h.car.pose = { ...h.car.pose, x: h.car.pose.x - 14 } } }
        return
      }
      this.own = air.time > 0.02
      const over = p.x > LEAP.x + 0.5 && p.x < east.x0 + 2
      if (p.x < LEAP.x - 2) this.follow(dt, p, Math.abs(d.speed), west.y)
      else for (const h of this.hunters) if (h.car.v > 0) {
        // They think better of it, just in time
        h.car.v = Math.max(0, h.car.v - 17 * dt)
        h.car.brake = 1
        if (h.car.pose.x < LEAP.x - LEAP.long - 3) h.car.pose = { ...h.car.pose, x: h.car.pose.x + h.car.v * dt }
      }
      const slow = over && this.own ? 0.2 : 1
      this.pace += (slow - this.pace) * Math.min(1, dt * (slow < 1 ? 16 : 5))
      this.slow = over ? 1 : 0
      this.chopper.update(dt, now.time, over ? [p.x + 8, west.y + 7, line - 24] : [Math.min(p.x + 34, 30), west.y + 11, line - 24], [p.x, this.y, p.z], 1.2, this.own)
      if (over) host.hint(null)
      if (p.x + 2.2 > east.x0 && this.y < east.y - 0.5) { d.speed *= -0.12; host.bang(9); host.shake(1); this.fall(host, 'That was the wall of the next house. More speed on the ramp.') } else if (landed > 1 && p.x > east.x0) {
        host.shake(1); host.bang(9)
        this.phase = 'land'
        this.t = 0
        this.pace = 1
        this.own = false
        host.hint('Brake!')
      } else if (p.x > LEAP.x && this.y < west.y - 9) this.fall(host, 'Broadway is wider than it looks. More speed on the ramp.')
    } else if (this.phase === 'fall') {
      this.y = Math.max(6, this.y - (4 + t * 9.8) * dt)
      this.pitch -= dt * 0.5
      glide(d, dt)
      this.chopper.update(dt, now.time, [2, west.y + 8, line - 24], [d.pose.x, this.y, line], 1.1, true)
      if (t > 1.5 && !now.veil) { this.t = -9; host.fade(() => this.roof(host)) }
    } else {
      const p = d.pose
      this.y = air.update(dt, p, d.speed) * 0 + air.y
      this.pitch = air.pitch
      this.pace += (1 - this.pace) * Math.min(1, dt * 5)
      this.chopper.update(dt, now.time, [Math.min(east.x1 - 12, p.x + 14), east.y + 6.5, line - 17], [p.x, this.y, p.z], 0.9)
      if (this.phase === 'land' && (Math.abs(d.speed) < 0.7 || t > 7)) {
        this.phase = 'end'
        this.t = 0
        this.holds = true
        host.hint(null)
        host.film(true)
        host.tell('The helicopter has a loudspeaker', 'Driver! You left your learner’s permit at the doughnut shop. We only wanted to give it back.', 7)
      }
      if (this.phase === 'end' && t > 8 && !now.veil) {
        this.t = -99
        const { tries } = this
        host.fade(() => {
          d.place({ x: OUTER, z: DONUT.z1 + 24, yaw: 0 })
          host.over()
          host.tell('Five stars', tries ? `You got away, after ${tries === 1 ? 'one arrest' : `${tries} arrests`}. The permit is yours again. Please use it.` : 'You got away without a single arrest. The permit is yours again. Please use it.', 8)
        })
      }
    }
  }
  private fall(host: Host, text: string) {
    this.phase = 'fall'
    this.t = 0
    this.tries++
    this.pace = 0.8
    this.own = this.holds = true
    host.film(true)
    host.tell('So close', text, 4)
  }

  override floor = (x: number, z: number) => (this.top.visible && x > west.x0 - 3 && x < west.x1 && z > west.z0 - 20 && z < west.z1 + 1 ? west.y : this.top.visible && x > east.x0 && x < east.x1 + 1 && z > east.z0 && z < east.z1 ? east.y : 0)

  shot(p: Pose, tall: boolean): Shot | null {
    const k = ease(this.t / 5), wide = (fov: number) => (tall ? Math.min(88, fov * 1.4) : fov)
    if (this.phase === 'news' && this.t >= 0) return { eye: [E - 9 + k * 13, 33 - k * 6, p.z + 25 - k * 34], look: [p.x, 0, p.z + 5], fov: wide(43 - k * 5) }
    if (this.phase === 'run' && this.slow) return { eye: [E - 7.4, 0.8, ROW - 9], look: [p.x, this.y + 0.5, p.z], fov: wide(62) }
    // They meet behind the car, and nobody in the car looks back
    if (this.phase === 'run' && this.bang < 0.75) { const [x, z] = placeFrom(p, -2.3, 6.6 + this.bang); return { eye: [x, 0.85, z], look: [p.x + 5, 1.7, TOP], fov: wide(50) } }
    if (this.phase === 'bust') { const a = this.t * 0.25 + 0.7, [x, z] = placeFrom(p, Math.sin(a) * 6.5, Math.cos(a) * 6.5); return { eye: [x, 2 + this.t * 0.5, z], look: [p.x, 0.8 + this.y, p.z], fov: wide(52) } }
    if (this.phase === 'climb') return { eye: [W + 1, 1.6, GARAGE.z - 9], look: [GARAGE.x - 3, 2.2, GARAGE.z], fov: wide(58) }
    if (this.phase === 'roof' && this.holds) return { eye: [START.x + 27 - k * 3, west.y + 1.1 + k * 3.2, line + 5 - k * 10], look: [p.x + 1 + k * 3, west.y + 1 - k * 1.2, line], fov: wide(56) }
    if (this.phase === 'roof' && this.slow) {
      const at = (p.x - LEAP.x) / (east.x0 - LEAP.x)
      if (at < 0.36) return { eye: [LEAP.x + 3, west.y + 0.2, west.z1 + 5], look: [p.x, this.y + 0.6, p.z], fov: wide(58) }
      if (at < 0.72 || this.y < east.y - 0.2) return { eye: [5, west.y + 12, line + 27], look: [p.x * 0.7, west.y - 5, p.z], fov: wide(62) }
      return { eye: [east.x0 + 9, east.y + 0.7, east.z1 - 1.4], look: [p.x, this.y + 0.4, p.z], fov: wide(60) }
    }
    if (this.phase === 'fall') return { eye: [-9, this.y + 10, line + 12], look: [p.x, this.y, p.z], fov: wide(60) }
    if (this.phase === 'end') { const a = 2.3 + this.t * 0.06; return { eye: [p.x + Math.sin(a) * 7.5, east.y + 1.5, Math.min(east.z1 - 0.5, p.z + 6)], look: [p.x + 3, east.y + 2.6, p.z - 5], fov: wide(62) } }
    return null
  }

  override reset() {
    super.reset()
    this.call()
    this.phase = null
    this.patrol = undefined
    for (const c of this.units.splice(0)) this.drop(this.traffic.cars, c)
    this.stars = this.slow = this.still = 0
    this.trail.length = 0
    this.ground = []
    this.blast.clear()
    this.chopper.hide()
    this.set.g.visible = this.set.beside.visible = this.top.visible = false
  }
}
