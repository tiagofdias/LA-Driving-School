import { BLOCK_X, BLOCK_Z, COLS, CUSTOMS, NORTH, PARK_Z, ROWS, SCHOOL, YARD, type P2, type Rect } from '../engine/map'

/** Places on the map. `to` is where the car should end up. */
export const PINS = [
  { id: 'school', name: 'Driving school', note: 'Prices, lessons and booking', x: 40, z: -110, to: { x: SCHOOL.stall.x, z: SCHOOL.stall.z }, color: '#35d69b' },
  { id: 'customs', name: 'LA Customs', note: 'Paint, wheels, neon and more', x: 42, z: -295, to: { ...CUSTOMS.spot }, color: '#ff9d4d' },
  { id: 'yard', name: 'Practice yard', note: 'A surprise maneuver with an instructor', x: -45, z: -104, to: { x: -6, z: (YARD.gate.z0 + YARD.gate.z1) / 2 }, color: '#ffc72c' },
  { id: 'parking', name: 'Parallel parking', note: 'One space, two parked cars', x: 8, z: PARK_Z, to: { x: 5.35, z: PARK_Z + 9 }, color: '#7db7ff' },
] as const
/** The part of the world the full map shows. */
export const BOUNDS: Rect = { x0: -BLOCK_X - 32, x1: BLOCK_X + 32, z0: NORTH - 32, z1: 32 }

const ICONS: Record<string, Path2D> = {}
/** Small drawings in a 20 by 20 box around 0. */
function icon(id: string) {
  return (ICONS[id] ??= new Path2D({
    school: 'M0-7 10-2.5 0 2-10-2.5zM-5.5 1.6 0 4.2l5.5-2.6v4C4 7.4 2 8 0 8s-4-.6-5.500-2.400zM8-1.200h1.500V5H8z',
    customs: 'M-8-7H6v5H-8zM6-5.500h3V1H1v2h1.500v6h-5V3H-1v-3.700h8.300V-4H6z',
    yard: 'M-1.600-8h3.200l1.400 4.500h-6zM-3.500-2h7L4.800 2h-9.600zM-5.200 3.500H5.200L6 6h3v2.500H-9V6h3z',
    parking: 'M-5-8h6a5 5 0 0 1 0 10.200h-2.700V8H-5zm3.300 3v4.300h2.400a2.150 2.150 0 0 0 0-4.300z',
  }[id]))
}

export interface MapScene { x: number; z: number; yaw: number; route: P2[] | null; at: number; waypoint: { x: number; z: number } | null }

/** Streets, places and the way there. The canvas is already moved so that one unit is one metre, `turn` is how far the picture is rotated. */
export function drawCity(c: CanvasRenderingContext2D, s: MapScene, px: number, turn: number) {
  const street = (width: number, color: string) => {
    c.strokeStyle = color
    c.lineWidth = width
    c.lineCap = 'round'
    c.beginPath()
    for (const col of COLS) { c.moveTo(col * BLOCK_X, NORTH); c.lineTo(col * BLOCK_X, 0) }
    for (const row of ROWS) { c.moveTo(-BLOCK_X, row * BLOCK_Z); c.lineTo(BLOCK_X, row * BLOCK_Z) }
    c.stroke()
  }
  const box = (r: Rect, color: string) => { c.fillStyle = color; c.fillRect(r.x0, r.z0, r.x1 - r.x0, r.z1 - r.z0) }
  // Blocks, with the built edge along the streets a little lighter
  street(74, '#2a3140')
  street(26, '#1a1f2b')
  street(19, '#8d97a8')
  box({ ...SCHOOL.lot, x0: 9 }, '#5f697b'); box(SCHOOL.hall, '#35d69b')
  box(CUSTOMS.apron, '#5f697b'); box(CUSTOMS.hall, '#ff9d4d')
  box(YARD.lot, '#5f697b'); box(YARD.gate, '#5f697b')
  c.strokeStyle = 'rgb(255 255 255 / 0.55)'
  c.lineWidth = 0.7
  c.setLineDash([5, 7])
  c.beginPath()
  for (const col of COLS) { c.moveTo(col * BLOCK_X, NORTH); c.lineTo(col * BLOCK_X, 0) }
  for (const row of ROWS) { c.moveTo(-BLOCK_X, row * BLOCK_Z); c.lineTo(BLOCK_X, row * BLOCK_Z) }
  c.stroke()
  c.setLineDash([])

  if (s.route) {
    c.lineJoin = 'round'
    for (const [w, color] of [[7.5 * px, '#0b3d2c'], [4.5 * px, '#3df5b0']] as const) {
      c.strokeStyle = color
      c.lineWidth = w
      c.beginPath()
      c.moveTo(s.x, s.z)
      for (let i = Math.min(s.at + 1, s.route.length - 1); i < s.route.length; i += 2) c.lineTo(...s.route[i])
      c.lineTo(...s.route[s.route.length - 1])
      c.stroke()
    }
  }
  /** Draws something upright and in screen size at a place on the map. */
  return (x: number, z: number, draw: () => void, scale = 1) => {
    c.save()
    c.translate(x, z)
    c.rotate(-turn)
    c.scale(px * scale, px * scale)
    draw()
    c.restore()
  }
}
export function drawPin(c: CanvasRenderingContext2D, pin: (typeof PINS)[number]) {
  c.beginPath(); c.arc(0, 0, 14, 0, 7)
  c.fillStyle = pin.color; c.fill()
  c.lineWidth = 2.5; c.strokeStyle = '#10141f'; c.stroke()
  c.fillStyle = '#10141f'
  c.save(); c.scale(0.82, 0.82); c.fill(icon(pin.id), 'evenodd'); c.restore()
}
export function drawFlag(c: CanvasRenderingContext2D) {
  c.beginPath(); c.moveTo(0, 2); c.bezierCurveTo(-3, -6, -11, -10, -11, -18); c.arc(0, -18, 11, Math.PI, 0); c.bezierCurveTo(11, -10, 3, -6, 0, 2)
  c.fillStyle = '#3df5b0'; c.fill()
  c.lineWidth = 2.5; c.strokeStyle = '#10141f'; c.stroke()
  c.beginPath(); c.arc(0, -18, 4, 0, 7); c.fillStyle = '#10141f'; c.fill()
}
export function drawMe(c: CanvasRenderingContext2D, heading: number) {
  c.rotate(heading)
  c.beginPath(); c.moveTo(0, -14); c.lineTo(10, 11); c.lineTo(0, 5.5); c.lineTo(-10, 11); c.closePath()
  c.fillStyle = '#fff'; c.fill()
  c.lineWidth = 2.5; c.lineJoin = 'round'; c.strokeStyle = '#10141f'; c.stroke()
}
/** Matches the drawing buffer to the size on the page. */
export function fit(el: HTMLCanvasElement) {
  const d = Math.min(2, window.devicePixelRatio), w = Math.round(el.clientWidth * d), h = Math.round(el.clientHeight * d)
  if (el.width !== w || el.height !== h) { el.width = w; el.height = h }
  return { d, w, h }
}
