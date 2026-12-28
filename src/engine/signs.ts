import { BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, Group, Matrix4, Mesh, Vector3 } from 'three'
import { canvas, Chunks, fitText, FONT, place, printed } from './build'
import { KERB } from './ground'
import { AVENUES, BLOCK_X, BLOCK_Z, COLS, CROSS_STREETS, isClear, LIMIT, MID_AVENUE, MID_STREET, NORTH, ROWS } from './map'

/**
 * Road signs after the California sign manual: real sizes in inches, real colours, and the lowest edge 7 feet
 * above the pavement. All faces share one picture and one mesh.
 */
const INCH = 0.0254
const WHITE = '#f3f4ef', BLACK = '#141414', RED = '#b3121f', GREEN = '#0a6b3c', BLUE = '#124a97', LIME = '#cbe21a'
const STEEL = '#8d9398', PLATE = '#9a9fa3', SHEET = { rough: 0.42, metal: 0.75 }

type Shape = 'rect' | 'diamond' | 'octagon'
interface Sign { w: number; h: number; shape: Shape; draw: (c: CanvasRenderingContext2D) => void; u: number; v: number; du: number; dv: number; ppi: number }
/** `w` and `h` are inches, and so are the units inside `draw`. */
const sign = (w: number, h: number, ppi: number, draw: Sign['draw'], shape: Shape = 'rect'): Sign => ({ w, h, ppi, draw, shape, u: 0, v: 0, du: 0, dv: 0 })

/** Letters of the sign alphabet are narrower on some signs. `narrow` 1 is the normal width. */
function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, width: number, size: number, narrow = 1, weight = 700) {
  c.save()
  c.translate(x, y)
  c.scale(narrow / 10, 0.1)
  fitText(c, s, 0, 0, (width / narrow) * 10, size * 10, weight)
  c.restore()
}
function panel(c: CanvasRenderingContext2D, w: number, h: number, back: string, line: string, edge = 0.45, thick = 0.6, radius = 1.5) {
  c.fillStyle = back
  c.fillRect(0, 0, w, h)
  c.strokeStyle = c.fillStyle = line
  c.lineWidth = thick
  c.beginPath()
  c.roundRect(edge + thick / 2, edge + thick / 2, w - 2 * edge - thick, h - 2 * edge - thick, radius)
  c.stroke()
  c.textAlign = 'center'
}
/** A person walking to the left, about 20 units tall, around 0. */
function walker(c: CanvasRenderingContext2D) {
  c.lineCap = c.lineJoin = 'round'
  c.beginPath(); c.arc(-0.4, -8.6, 1.75, 0, 7); c.fill()
  c.fill(new Path2D('M-1.7-6.300Q.4-7.2 1.9-5.900L2.3.6Q.3 1.5-1.5.7z'))
  c.lineWidth = 2.1
  c.stroke(new Path2D('M-.4.5-2.3 5-5 9.6'))
  c.stroke(new Path2D('M1.2.500 2.7 4.7 5.4 9.2'))
  c.lineWidth = 1.5
  c.stroke(new Path2D('M-1-5.2-4.1-2.2-5.9-2.600M1.3-5 3.9-1.9 3.9.8'))
}
/** An arrow that points left, `l` long, from its middle. */
function arrow(c: CanvasRenderingContext2D, x: number, y: number, l: number, thick: number, both = false) {
  c.save(); c.translate(x, y); c.lineWidth = thick; c.lineCap = 'butt'
  c.beginPath(); c.moveTo(-l / 2 + thick, 0); c.lineTo(both ? l / 2 - thick : l / 2, 0); c.stroke()
  for (const s of both ? [1, -1] : [1]) { c.beginPath(); c.moveTo((-l / 2) * s, 0); c.lineTo((-l / 2 + thick * 2.2) * s, -thick * 1.5); c.lineTo((-l / 2 + thick * 2.2) * s, thick * 1.5); c.fill() }
  c.restore()
}

const octagon = (c: CanvasRenderingContext2D, r: number) => { c.beginPath(); for (let i = 0; i < 8; i++) c.lineTo(18 + r * Math.cos(((i + 0.5) * Math.PI) / 4), 18 + r * Math.sin(((i + 0.5) * Math.PI) / 4)); c.closePath(); c.fill() }

const STOP = sign(36, 36, 11, (c) => {
  c.fillStyle = WHITE; c.fillRect(0, 0, 36, 36)
  c.fillStyle = RED; octagon(c, 18.6)
  c.fillStyle = WHITE; c.textAlign = 'center'
  text(c, 'STOP', 18, 23.2, 29, 16.8, 0.8)
}, 'octagon')
const ALL_WAY = sign(18, 6, 12, (c) => { panel(c, 18, 6, RED, WHITE, 0.3, 0.35, 0.8); text(c, 'ALL WAY', 9, 4.4, 15.5, 4, 0.9) })
const SPEED = sign(30, 36, 11, (c) => {
  panel(c, 30, 36, WHITE, BLACK, 0.5, 0.75, 1.6)
  text(c, 'SPEED', 15, 9.6, 23, 7.2, 0.92); text(c, 'LIMIT', 15, 16.6, 21, 7.2, 0.92); text(c, String(LIMIT), 15, 31.6, 24, 18.5, 0.95)
})
const WALK = sign(30, 30, 11, (c) => {
  panel(c, 30, 30, LIME, BLACK, 0.5, 0.7, 1.5)
  c.translate(15, 15); c.rotate(Math.PI / 4); c.scale(1.22, 1.22); walker(c)
}, 'diamond')
/** Points down at the crossing, to the left of the post. */
const HERE = sign(24, 12, 11, (c) => { panel(c, 24, 12, LIME, BLACK, 0.4, 0.5, 1); c.translate(12, 6); c.rotate(-0.62); arrow(c, 0, 0, 13, 2.2) })
const LEFT_TURN = sign(30, 36, 11, (c) => {
  panel(c, 30, 36, WHITE, BLACK, 0.5, 0.6, 1.5)
  text(c, 'LEFT TURN', 15, 8, 25, 5.6, 0.8); text(c, 'YIELD', 15, 14.8, 24, 5.6, 0.88); text(c, 'ON GREEN', 15, 21.6, 25, 5.6, 0.82)
  c.fillStyle = '#0a8a4a'; c.beginPath(); c.arc(15, 28.6, 4.2, 0, 7); c.fill()
})
/** The red and green signs that everybody in Los Angeles reads twice. */
const SWEEP = sign(12, 18, 20, (c) => {
  panel(c, 12, 18, WHITE, RED, 0.25, 0.25, 0.7)
  text(c, 'NO', 6, 3.3, 10, 2.9, 0.85); text(c, 'PARKING', 6, 6.1, 10.6, 2.8, 0.75)
  text(c, '8 AM TO 10 AM', 6, 8.7, 10.4, 1.95, 0.75); text(c, 'TUESDAY', 6, 11.1, 10.2, 2.1, 0.8)
  c.fillRect(0.9, 11.9, 10.2, 3); c.fillStyle = WHITE; text(c, 'STREET CLEANING', 6, 14, 9.6, 1.8, 0.68)
  arrow(c, 6, 16.3, 8, 0.65, true)
  c.fillStyle = c.strokeStyle = RED; arrow(c, 6, 16.3, 8, 0.65, true)
})
const TWO_HOURS = sign(12, 18, 20, (c) => {
  panel(c, 12, 18, WHITE, GREEN, 0.25, 0.25, 0.7)
  text(c, '2', 3.7, 6.8, 5, 7.2, 0.85); text(c, 'HOUR', 8.2, 4.3, 5, 2.2, 0.7); text(c, 'PARKING', 8.2, 6.8, 5.2, 1.9, 0.62)
  text(c, '8 AM TO 6 PM', 6, 9.8, 10.4, 2.1, 0.75); text(c, 'EXCEPT', 6, 12.1, 10, 1.9, 0.8); text(c, 'SUNDAY', 6, 14.3, 10, 1.9, 0.8)
  arrow(c, 6, 16.3, 8, 0.65, true)
})
const NO_STOPPING = sign(12, 18, 20, (c) => {
  panel(c, 12, 18, RED, WHITE, 0.25, 0.25, 0.7)
  text(c, 'TOW-AWAY', 6, 3.2, 10.4, 2.3, 0.7)
  c.fillRect(0.9, 4.1, 10.2, 0.2)
  text(c, 'NO', 6, 7.2, 10, 3, 0.85); text(c, 'STOPPING', 6, 10.2, 10.6, 2.9, 0.7); text(c, 'ANY TIME', 6, 13.2, 10.4, 2.6, 0.75)
  arrow(c, 6, 16, 8, 0.7, true)
})
const HOLLYWOOD = sign(48, 18, 10, (c) => { panel(c, 48, 18, BLUE, WHITE, 0.6, 0.5, 1.6); text(c, 'Hollywood', 24, 11.9, 41, 9, 0.95) })

/** "Sunset Bl" in white on blue, with the house numbers of the block in the corner. */
function streetName(name: string, block: string, w: number, h: number, ppi: number) {
  const cut = name.lastIndexOf(' '), main = name.slice(0, cut), kind = name.slice(cut + 1)
  return sign(w, h, ppi, (c) => {
    panel(c, w, h, BLUE, WHITE, h * 0.045, h * 0.03, h * 0.1)
    const big = h * 0.68, small = h * 0.34, gap = h * 0.16, room = w - h * 0.6
    c.font = `700 ${big * 10}px ${FONT}`
    const long = c.measureText(main).width / 10
    c.font = `700 ${small * 10}px ${FONT}`
    const side = Math.max(c.measureText(block).width, c.measureText(kind).width) / 10
    const narrow = Math.min(1, (room - gap - side) / long), start = (w - long * narrow - gap - side) / 2
    c.textAlign = 'left'
    text(c, main, start, h * 0.72, 999, big, narrow)
    text(c, kind, start + long * narrow + gap, h * 0.44, 999, small)
    text(c, block, start + long * narrow + gap, h * 0.8, 999, small * 0.86)
  })
}

const at = (x: number, z: number, q: number) => new Matrix4().makeTranslation(x, 0, z).multiply(new Matrix4().makeRotationY((q * Math.PI) / 2))
/** Where a street ends, nobody arrives from beyond. */
export const arrives = (col: number, r: number, q: number) => !((q === 0 && r === 0) || (q === 2 && r === -3) || (q === 1 && col === 1) || (q === 3 && col === -1))
export const fromCrossing = at

class Faces {
  private readonly used: { s: Sign; at: Matrix4 }[] = []
  readonly metal = new Chunks()

  /** Puts the middle of a sign at x, y, z of `base`, with an aluminium plate behind it. */
  hang(s: Sign, base: Matrix4, x: number, y: number, z: number, both = false) {
    const m = base.clone().multiply(new Matrix4().makeTranslation(x, y, z)), W = s.w * INCH, H = s.h * INCH, e = m.elements
    const b = this.metal.at(e[12], e[14], Math.atan2(e[8], e[10]), e[13])
    if (s.shape === 'octagon') b.add(new CylinderGeometry(W / 2 / Math.cos(Math.PI / 8), W / 2 / Math.cos(Math.PI / 8), 0.008, 8).rotateY(Math.PI / 8).rotateX(Math.PI / 2), PLATE, SHEET)
    else b.add(new BoxGeometry(W, H, 0.008).rotateZ(s.shape === 'diamond' ? Math.PI / 4 : 0), PLATE, SHEET)
    this.used.push({ s, at: m.clone().multiply(new Matrix4().makeTranslation(0, 0, 0.008)) })
    if (both) this.used.push({ s, at: m.clone().multiply(new Matrix4().makeRotationY(Math.PI)).multiply(new Matrix4().makeTranslation(0, 0, 0.008)) })
  }
  /** A galvanized pipe with a cap. */
  post(base: Matrix4, top: number) {
    const e = base.elements
    this.metal.at(e[12], e[14]).rod(0, 0, 0, 0.03, top - KERB, STEEL, SHEET, 8)
  }

  build() {
    // Every different sign gets its own spot in one picture, tall ones first
    const all = [...new Set(this.used.map((f) => f.s))].sort((a, b) => b.h * b.ppi - a.h * a.ppi), SIZE = 2048, pad = 6
    let x = 0, y = 0, row = 0
    for (const s of all) {
      const w = Math.ceil(s.w * s.ppi), h = Math.ceil(s.h * s.ppi)
      if (x + w + pad > SIZE) { x = 0; y += row; row = 0 }
      Object.assign(s, { u: x, v: y, du: w, dv: h })
      x += w + pad
      row = Math.max(row, h + pad)
    }
    const map = canvas(SIZE, SIZE, (c) => {
      c.fillStyle = '#80848a'; c.fillRect(0, 0, SIZE, SIZE)
      for (const s of all) { c.save(); c.beginPath(); c.rect(s.u, s.v, s.du, s.dv); c.clip(); c.translate(s.u, s.v); c.scale(s.ppi, s.ppi); s.draw(c); c.restore() }
    })
    map.anisotropy = 16
    const pos: number[] = [], nor: number[] = [], uv: number[] = [], v = new Vector3(), n = new Vector3()
    for (const { s, at: m } of this.used) {
      const W = s.w * INCH / 2, H = s.h * INCH / 2, r = 1 / Math.cos(Math.PI / 8), k = Math.SQRT1_2
      const rim: [number, number][] = s.shape === 'octagon' ? Array.from({ length: 8 }, (_, i) => [r * Math.cos(((i + 0.5) * Math.PI) / 4), r * Math.sin(((i + 0.5) * Math.PI) / 4)]) : [[-1, -1], [1, -1], [1, 1], [-1, 1]]
      n.set(0, 0, 1).transformDirection(m)
      for (let i = 1; i < rim.length - 1; i++) for (const [a, b] of [rim[0], rim[i], rim[i + 1]]) {
        const px = a * W, py = b * H
        if (s.shape === 'diamond') v.set((px - py) * k, (px + py) * k, 0); else v.set(px, py, 0)
        v.applyMatrix4(m)
        pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z)
        uv.push((s.u + 1 + ((a + 1) / 2) * (s.du - 2)) / SIZE, 1 - (s.v + 1 + ((1 - b) / 2) * (s.dv - 2)) / SIZE)
      }
    }
    const g = new BufferGeometry()
    for (const [name, data, size] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2]] as const) g.setAttribute(name, new BufferAttribute(new Float32Array(data), size))
    // Signs throw the light of the headlamps back at the driver
    const faces = new Mesh(g, printed(map, 0.42))
    faces.receiveShadow = true
    return new Group().add(faces, this.metal.group())
  }
}

export function roadSigns() {
  const f = new Faces(), LOW = KERB + 2.13
  // Four-way stops, with the names of both streets on top of the post
  for (const col of [-1, 1]) for (const r of ROWS) {
    const cross = streetName(CROSS_STREETS[-r].name, `${AVENUES[col + 1].block} W`, 36, 9, 14), avenue = streetName(AVENUES[col + 1].name, `${CROSS_STREETS[-r].block} N`, 36, 9, 14)
    for (let q = 0; q < 4; q++) {
      if (!arrives(col, r, q)) continue
      const p = at(col * BLOCK_X, r * BLOCK_Z, q).multiply(new Matrix4().makeTranslation(10.4, 0, 14.6)), turned = p.clone().multiply(new Matrix4().makeRotationY(Math.PI / 2))
      f.post(p, 3.4)
      f.hang(ALL_WAY, p, 0, LOW + 0.08, 0.036)
      f.hang(STOP, p, 0, LOW + 0.63, 0.036)
      f.hang(q % 2 ? avenue : cross, p, 0, 3.51, 0, true)
      f.hang(q % 2 ? cross : avenue, turned, 0, 3.77, 0, true)
    }
  }
  // Over the crossings with lights: the street ahead, and the rule for turning left
  const vine = AVENUES[1]
  for (const r of ROWS) {
    const cross = streetName(CROSS_STREETS[-r].name, `${vine.block} W`, 96, 22, 9.5), avenue = streetName(vine.name, `${CROSS_STREETS[-r].block} N`, 72, 22, 9.5)
    for (let q = 0; q < 4; q++) {
      if (!arrives(0, r, q)) continue
      const p = at(0, r * BLOCK_Z, q), s = q % 2 ? avenue : cross
      f.hang(s, p, 7.4, 6.48, -11.66)
      // Nobody turns left where the street on the left is missing
      if (!(q === 1 && r === 0) && !(q === 3 && r === -3)) f.hang(LEFT_TURN, p, 4.5, 6.32, -11.66)
    }
  }
  for (const c of COLS) for (const k of [0, 1, 2]) for (const p of [place(c * BLOCK_X + 10.4, 0, -BLOCK_Z * k - 33), place(c * BLOCK_X - 10.4, 0, -BLOCK_Z * (k + 1) + 33, Math.PI)]) {
    f.post(p, LOW + 0.9)
    f.hang(SPEED, p, 0, LOW + 0.457, 0.036)
  }
  // At each crossing halfway, seen from both ways
  const walks = [
    ...COLS.flatMap((c) => MID_AVENUE.flatMap((z) => [place(c * BLOCK_X + 10.4, 0, z + 3.4), place(c * BLOCK_X - 10.4, 0, z - 3.4, Math.PI)])),
    ...ROWS.flatMap((r) => MID_STREET.flatMap((x) => [place(x - 3.4, 0, r * BLOCK_Z + 10.4, -Math.PI / 2), place(x + 3.4, 0, r * BLOCK_Z - 10.4, Math.PI / 2)])),
  ]
  for (const p of walks) {
    f.post(p, LOW + 1.4)
    f.hang(HERE, p, 0, LOW + 0.152, 0.036)
    f.hang(WALK, p, 0, LOW + 0.88, 0.036)
  }
  // Parking signs, turned halfway towards the traffic
  const curb = (x: number, z: number, yaw: number, signs: Sign[]) => {
    if (!isClear(x, z)) return
    const p = place(x, 0, z, yaw + Math.PI / 4)
    f.post(p, LOW + signs.length * 0.48)
    signs.forEach((s, i) => f.hang(s, p, 0, LOW + 0.23 + (signs.length - 1 - i) * 0.475, 0.036))
  }
  const row = (length: number, put: (t: number, signs: Sign[]) => void) => {
    // Where the red curb ends, and between the meters
    for (const t of [23, length - 23]) put(t, [NO_STOPPING])
    for (const t of length > BLOCK_X ? [44, 100, 164] : [44, 102]) put(t, [SWEEP, TWO_HOURS])
  }
  for (const c of COLS) for (const side of [-1, 1]) for (let z = NORTH; z < 0; z += BLOCK_Z) row(BLOCK_Z, (t, s) => curb(c * BLOCK_X + side * 10.45, z + t, side > 0 ? -Math.PI / 2 : Math.PI / 2, s))
  for (const r of ROWS) for (const side of [-1, 1]) for (let x = -BLOCK_X; x < BLOCK_X; x += BLOCK_X) row(BLOCK_X, (t, s) => curb(x + t, r * BLOCK_Z + side * 10.45, side > 0 ? Math.PI : 0, s))
  // Welcome to the neighborhood
  const p = place(10.6, 0, -26)
  for (const x of [-0.45, 0.45]) f.post(p.clone().multiply(new Matrix4().makeTranslation(x, 0, 0)), LOW + 0.46)
  f.hang(HOLLYWOOD, p, 0, LOW + 0.23, 0.036)
  return f.build()
}
