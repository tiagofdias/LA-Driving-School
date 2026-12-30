import {
  BoxGeometry, ConeGeometry, CylinderGeometry, DoubleSide, Group, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, TorusGeometry,
  type CanvasTexture,
} from 'three'
import { FAQ, INCLUDED, PLANS, SCHOOL as INFO, STEPS } from '../content'
import { Builder, canvas, fitText, FONT, place, seeded, wrapText } from './build'
import { CUSTOMS, SCHOOL, type Rect } from './map'
import { world } from './materials'
import type { Props } from './props'
import { COMMON, END, FOLD_ALONE, shared } from './shared'

export type SpotId = 'prices' | 'book' | 'questions' | 'lessons' | 'written'
/** The free chair in the front row of the classroom, and where someone stands who gets up from it. */
const SLIDE = { x: 64.86, y: 1.3 }
export const SEAT = { x: 61.78, z: -120.8, up: 61.12 }
/** Where a visitor on foot can stop and read. `face` is the way to look. */
export const SPOTS: { id: SpotId; x: number; z: number; r: number; face: number; prompt: string }[] = [
  { id: 'prices', x: 55.5, z: -120.6, r: 6.4, face: 0, prompt: 'Compare the prices' },
  { id: 'book', x: 58.2, z: -110, r: 4, face: -Math.PI / 2, prompt: 'Book at the desk' },
  { id: 'questions', x: 60.5, z: -98.6, r: 3.8, face: Math.PI, prompt: 'Read the questions' },
  { id: 'lessons', x: 51.4, z: -98.6, r: 4.2, face: Math.PI, prompt: 'See how lessons work' },
  { id: 'written', x: 60, z: SEAT.z, r: 3.4, face: -Math.PI / 2, prompt: 'Take the written test' },
]
export const BIKES = [{ id: 'cb500x' as const, x: 49.2, z: -116.6, yaw: 0.7 }, { id: 'avenger' as const, x: 49.2, z: -103.2, yaw: 2.3 }]

/* ---------------------------------------------------------------- materials */

const glass = world(new MeshStandardMaterial({ color: '#0b1210', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.12, depthWrite: false, side: DoubleSide, forceSinglePass: true }), 'shop-glass', {
  light: 'diffuseColor.a = 0.08 + 0.75 * pow(1.0 - abs(dot(N, normalize(cameraPosition - vW))), 4.0);',
})
/** A printed or lit panel. Keeps its own brightness indoors. */
function panel(map: CanvasTexture, w: number, h: number, light: number) {
  return new Mesh(new PlaneGeometry(w, h), new ShaderMaterial({
    uniforms: { ...shared, uMap: { value: map }, uLight: { value: light } },
    vertexShader: `${FOLD_ALONE} varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * seen(vW); }`,
    fragmentShader: `${COMMON} uniform sampler2D uMap; uniform float uLight; varying vec2 vUv; varying vec3 vW; void main() { vec4 t = texture2D(uMap, vUv); if (t.a < 0.02) discard; gl_FragColor = vec4(haze(t.rgb * uLight, vW), 1.0); ${END} }`,
  }))
}

const WHITE = '#eceae4', GREEN = '#006b54', DARK = '#17191d'

/* -------------------------------------------------------------------- signs */

const signFace = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, color = GREEN) => canvas(w, h, (c) => {
  c.fillStyle = color
  c.fillRect(0, 0, w, h)
  c.strokeStyle = '#f4f7f2'
  c.lineWidth = 9
  c.beginPath()
  c.roundRect(16, 16, w - 32, h - 32, 36)
  c.stroke()
  c.fillStyle = '#f4f7f2'
  draw(c)
})
function paragraph(c: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, size: number, weight = 500, lead = 1.28) {
  c.font = `${weight} ${size}px ${FONT}`
  for (const l of wrapText(c, text, width)) { c.fillText(l, x, y); y += size * lead }
  return y
}

export const priceBoard = (i: number) => {
  const p = PLANS[i]
  return signFace(1024, 660, (c) => {
    fitText(c, p.name, 70, 138, 880, 92)
    c.font = `850 170px ${FONT}`
    const price = `$${p.price}`
    c.fillText(price, 66, 312)
    const used = c.measureText(price).width
    fitText(c, `or $${p.monthly} a month`, 96 + used, 308, 1024 - 170 - used, 56, 650)
    paragraph(c, p.text, 70, 402, 884, 41)
  })
}

export const lessonsBoard = () => signFace(1600, 660, (c) => {
  fitText(c, 'How you’ll learn', 70, 132, 1400, 92)
  STEPS.forEach((s, i) => {
    const x = 70 + (i % 2) * 750, y = 232 + Math.floor(i / 2) * 208
    fitText(c, `${i + 1}. ${s.title}`, x, y, 690, 50)
    paragraph(c, s.text, x, y + 48, 690, 32)
  })
})
export const questionsBoard = () => signFace(1400, 660, (c) => {
  c.fillStyle = '#141a36'
  fitText(c, 'Questions before you go', 70, 132, 1240, 92)
  FAQ.forEach(([q], i) => { fitText(c, q, 70, 216 + i * 52, 1250, 38, 600) })
}, '#f4f7f2')
/** The whole back wall is a painted dusk, with a road that runs to the desk. */
export const deskWall = () => canvas(4096, 552, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 552)
  for (const [k, v] of [[0, '#27336f'], [0.5, '#c9536f'], [1, '#ffae5c']] as const) g.addColorStop(k, v)
  c.fillStyle = g
  c.fillRect(0, 0, 4096, 552)
  c.fillStyle = '#ffdf9b'; c.beginPath(); c.arc(3000, 262, 96, 0, 7); c.fill()
  for (const [f, base, high, step] of [['#7a3a72', 360, 120, 0.0031], ['#552a63', 420, 80, 0.0052], ['#2c1a4a', 480, 48, 0.0083]] as const) {
    c.fillStyle = f
    c.beginPath(); c.moveTo(0, 552)
    for (let x = 0; x <= 4096; x += 16) c.lineTo(x, base - high * (0.5 + 0.32 * Math.sin(x * step) + 0.18 * Math.sin(x * step * 2.7 + 1)))
    c.lineTo(4096, 552); c.fill()
  }
  c.fillStyle = '#fff'
  c.textAlign = 'center'
  fitText(c, 'Book your first lesson', 2048, 178, 1100, 108)
  fitText(c, `${INFO.phone}. We pick you up at your front door.`, 2048, 246, 1000, 48, 600)
})

/** Spanners by size, hammers and screwdrivers on a pegboard. */
const toolBoard = (n: number) => canvas(n * 280, 304, (c) => {
  const W = n * 280, steel = '#c9ced3'
  c.fillStyle = '#23282e'; c.fillRect(0, 0, W, 304)
  c.fillStyle = '#14171b'; for (let x = 12; x < W; x += 24) for (let y = 12; y < 304; y += 24) c.fillRect(x, y, 4, 4)
  c.lineCap = 'round'
  let x = 50
  for (let i = 0; x < W * 0.46; i++) {
    const l = 226 - i * 13, r = 19 - i * 0.7
    c.strokeStyle = c.fillStyle = steel; c.lineWidth = 13 - i * 0.4
    c.beginPath(); c.moveTo(x, 34); c.lineTo(x, 34 + l); c.stroke()
    c.beginPath(); c.arc(x, 34, r, 0, 7); c.arc(x, 34 + l, r, 0, 7); c.fill()
    c.fillStyle = '#23282e'; c.beginPath(); c.arc(x, 34 + l, r * 0.5, 0, 7); c.fill(); c.fillRect(x - r * 0.42, 12, r * 0.84, 24)
    x += 50 - i
  }
  for (const color of ['#7a4a26', '#b3261e']) { c.fillStyle = color; c.fillRect(x + 22, 78, 15, 190); c.fillStyle = steel; c.beginPath(); c.roundRect(x - 8, 34, 76, 46, 8); c.fill(); x += 104 }
  for (let i = 0; x < W - 40; i++) { c.fillStyle = steel; c.fillRect(x - 4, 120, 8, 150 - (i % 3) * 28); c.fillStyle = ['#ffc72c', '#b3261e', '#2f6fb0'][i % 3]; c.beginPath(); c.roundRect(x - 13, 36, 26, 92, 9); c.fill(); x += 46 }
})

/** The long walls of the workshop: an evening in LA, painted straight on the blocks. */
const mural = (flip: boolean) => canvas(4096, 512, (c) => {
  if (flip) { c.translate(4096, 0); c.scale(-1, 1) }
  const g = c.createLinearGradient(0, 0, 0, 512)
  for (const [k, v] of [[0, '#2a2f6e'], [0.4, '#a2407c'], [0.72, '#f2683f'], [1, '#ffb347']] as const) g.addColorStop(k, v)
  c.fillStyle = g
  c.fillRect(0, 0, 4096, 512)
  // A striped sun
  c.fillStyle = '#ffe08a'
  for (let i = 0; i < 9; i++) { c.save(); c.beginPath(); c.rect(0, 90 + i * 44, 4096, 44 - i * 4); c.clip(); c.beginPath(); c.arc(2950, 290, 200, 0, 7); c.fill(); c.restore() }
  const rand = seeded(12)
  for (const [color, low, high, from] of [['#6d2f70', 60, 190, 3], ['#3b1c50', 30, 110, 9]] as const) {
    c.fillStyle = color
    for (let x = -20, i = from; x < 4096; i++) { const w = 40 + rand() * 70, far = Math.exp(-(((x - 1250) / 520) ** 2)), h = low + rand() * high * 0.6 + far * high * 1.1; c.fillRect(x, 512 - h, w, h); if (rand() < 0.2) c.fillRect(x + w / 2 - 2, 470 - h, 4, 50); x += w + (rand() < 0.3 ? 12 : 0) }
  }
  c.strokeStyle = c.fillStyle = '#170b26'
  c.lineCap = 'round'
  for (const [x, h, lean] of [[210, 400, 26], [330, 320, -18], [2130, 420, 30], [2250, 340, -20], [2350, 250, 14], [3640, 410, -28], [3780, 330, 18]] as const) {
    c.lineWidth = 13
    c.beginPath(); c.moveTo(x, 512); c.quadraticCurveTo(x + lean, 512 - h / 2, x + lean, 512 - h); c.stroke()
    for (let k = 0; k < 11; k++) { const a = -Math.PI * 1.12 + (k / 10) * Math.PI * 1.24, r = 74 + (k % 3) * 12; c.lineWidth = 9; c.beginPath(); c.moveTo(x + lean, 512 - h); c.quadraticCurveTo(x + lean + Math.cos(a) * r * 0.7, 512 - h + Math.sin(a) * r * 0.7 - 16, x + lean + Math.cos(a) * r, 512 - h + Math.sin(a) * r * 0.6 + 34); c.stroke() }
  }
})

/* ------------------------------------------------------------------- places */

export class Places {
  readonly group = new Group()
  readonly solids: Rect[] = []
  private readonly slides: Mesh[] = []
  open = { school: 0 }

  constructor(private readonly props: Props) {
    this.school()
    this.customs()
  }

  private put(mesh: Mesh, x: number, y: number, z: number, yaw = 0) {
    mesh.position.set(x, y, z)
    mesh.rotation.y = yaw
    this.group.add(mesh)
    return mesh
  }

  private school() {
    const b = new Builder(), { x0, x1, z0, z1 } = SCHOOL.hall, dz = SCHOOL.door.z, H = 4.3
    // Shell: pale stucco with a deep green band and a thin roof that reaches over the pavement
    b.box(x0, x1 + 0.3, 0, 5.1, z0 - 0.3, z0, '#e8d9c3')
    b.box(x0, x1 + 0.3, 0, 5.1, z1, z1 + 0.3, '#e8d9c3')
    b.box(x1, x1 + 0.3, 0, 5.1, z0, z1, '#e8d9c3')
    b.box(x0 - 2.6, x1 + 0.6, 5.1, 5.4, z0 - 1, z1 + 1, '#f3efe6')
    b.box(x0 - 0.3, x0, 3.6, 5.1, z0 - 0.3, z1 + 0.3, GREEN)
    for (const z of [z0 - 0.2, dz - 5.6, dz + 5.6, z1 + 0.2]) b.add(new CylinderGeometry(0.09, 0.09, 5.1, 10).translate(x0 - 2.3, 2.55, z), '#f3efe6')
    b.box(x0 - 2.5, x0 - 2.42, 5.02, 5.08, z0 - 0.9, z1 + 0.9, '#ffd9a0', 2.4)
    for (let z = z0; z <= z1 + 0.01; z += (z1 - z0) / 12) if (Math.abs(z - dz) > 1.5) b.box(x0 - 0.06, x0 + 0.06, 0, 3.6, z - 0.05, z + 0.05, DARK)
    for (const s of [-1, 1]) b.box(x0 - 0.06, x0 + 0.06, 0, 3.6, dz + s * 1.75 - 0.06, dz + s * 1.75 + 0.06, DARK)
    b.box(x0 - 0.05, x0 + 0.05, 2.9, 2.98, z0, z1, DARK)

    b.indoors = 1
    b.box(x0 + 0.05, x1, H, H + 0.1, z0, z1, '#d9d5cc')
    b.box(x0 + 0.1, x1 - 0.02, 0, H, z0, z0 + 0.06, WHITE)
    b.box(x0 + 0.1, x1 - 0.02, 0, H, z1 - 0.06, z1, WHITE)
    b.box(x1 - 0.06, x1, 0, H, z0, z1, '#d8c7ad')
    b.box(x0, x0 + 0.05, 3.6, H, z0, z1, WHITE)
    for (const [a, c] of [[z0 + 0.06, z0 + 0.1], [z1 - 0.1, z1 - 0.06]]) b.box(x0 + 0.1, x1, 0, 0.14, a, c, GREEN)
    // Ceiling: long lights that run from the door to the desk like lane markings
    for (const z of [-12.5, -7.5, -2.5, 2.5, 7.5, 12.5]) for (let x = x0 + 2; x < x1 - 3; x += 4.6) b.box(x, x + 3, H - 0.05, H - 0.01, dz + z - 0.11, dz + z + 0.11, '#fff6e6', 2.6)
    // Reception desk
    b.box(60.6, 61.6, 0, 1.02, dz - 2.9, dz + 2.9, GREEN)
    b.box(60.45, 61.8, 1.02, 1.08, dz - 3.05, dz + 3.05, WHITE)
    b.box(60.58, 60.6, 0.14, 0.2, dz - 2.9, dz + 2.9, '#ffc72c', 1.5)
    // Two corners to sit down in
    const P = this.props
    for (const s of [-1, 1]) {
      const z = dz + s * 6.4, yaw = s > 0 ? Math.PI : 0
      for (const x of [53.3, 55.3]) P.want('armchair', x, 0, z, yaw, 1, [0.4, 0.42])
      P.want('table', 54.3, 0, z - s * 1.35, Math.PI / 2, 1, [0.65, 0.32])
      P.want('succulent', 54.05, 0.4, z - s * 1.35, 1, 1)
    }
    // Oak slats along the front of the desk
    for (let z = dz - 2.84; z < dz + 2.9; z += 0.12) b.box(60.55, 60.6, 0.24, 0.98, z, z + 0.07, '#a9794a')
    // Plants in the corners, cones by the door
    P.want('plant', 64.9, 0, z1 - 1, 0.4, 1, [0.35, 0.35], 1.25)
    P.want('monstera', 47.3, 0, z0 + 1.1, 1, 1, [0.4, 0.4], 1.3)
    P.want('plant', 47.2, 0, z1 - 1.1, 2, 1, [0.35, 0.35], 1.25)
    P.want('monstera', 56.6, 0, dz - 6.4, 3, 1, [0.4, 0.4], 1.1)
    // On the desk
    P.want('laptop', 61.05, 1.08, dz + 1.25, Math.PI / 2, 1)
    P.want('lamp', 61.15, 1.08, dz - 1.5, Math.PI * 0.6, 1)
    P.want('succulent', 60.85, 1.08, dz - 2.4, 2, 1, undefined, 1.2)
    // The coffee cart, and a shelf with handbooks
    P.want('coffee', 65.2, 0, -100.8, -Math.PI / 2, 1, [0.55, 1.05])
    P.want('display', 65.4, 0, -104.2, Math.PI, 1, [0.3, 0.6])
    // A small classroom beside the prices, for the theory part
    P.want('screen', 65.1, 0, -120.8, -Math.PI / 2, 1, [0.5, 0.6])
    for (const x of [60.4, 62.4]) for (const z of [-122.3, -120.8, -119.3]) { P.want('desk', x, 0, z, Math.PI / 2, 1, [0.3, 0.35]); P.want('chair', x - 0.62, 0, z, Math.PI / 2, 1, [0.25, 0.25]) }
    this.put(panel(canvas(1024, 1024, (c) => {
      c.fillStyle = '#f7f7f2'; c.fillRect(0, 0, 1024, 1024)
      c.fillStyle = '#ffc20e'; c.beginPath(); c.moveTo(512, 90); c.lineTo(792, 370); c.lineTo(512, 650); c.lineTo(232, 370); c.fill()
      c.strokeStyle = '#17171a'; c.lineWidth = 12; c.beginPath(); c.moveTo(512, 122); c.lineTo(760, 370); c.lineTo(512, 618); c.lineTo(264, 370); c.closePath(); c.stroke()
      c.fillStyle = '#17171a'; c.fillRect(462, 230, 100, 280)
      ;['#e0232c', '#ffc20e', '#1fa35b'].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(512, 282 + i * 88, 34, 0, 7); c.fill() })
      c.fillStyle = '#141a36'; c.textAlign = 'center'
      fitText(c, 'Written test', 512, 800, 860, 130, 850)
      fitText(c, 'What does this sign mean?', 512, 900, 860, 64, 650)
    }), 1.2, 1.2, 0.95), SLIDE.x, SLIDE.y, -120.8, -Math.PI / 2)
    P.want('camera', x0 + 0.3, 3.5, z0 + 0.5, Math.PI * 0.75, 1)
    for (const [x, z] of [[46.9, dz - 2.6], [46.9, dz + 2.6]]) {
      b.add(new ConeGeometry(0.17, 0.62, 16).translate(x, 0.33, z), '#ff5a1f')
      b.add(new CylinderGeometry(0.085, 0.115, 0.13, 16).translate(x, 0.4, z), '#f6f6f2')
      b.box(x - 0.2, x + 0.2, 0, 0.04, z - 0.2, z + 0.2, '#ff5a1f')
    }
    for (const k of BIKES) {
      b.add(new CylinderGeometry(1.45, 1.5, 0.12, 40).translate(k.x, 0.06, k.z), DARK)
      b.add(new TorusGeometry(1.47, 0.02, 6, 48).rotateX(Math.PI / 2).translate(k.x, 0.12, k.z), '#ffc72c', 1.8)
      this.solids.push({ x0: k.x - 1.3, x1: k.x + 1.3, z0: k.z - 1.3, z1: k.z + 1.3 })
    }
    this.group.add(b.mesh())

    this.put(panel(canvas(1600, 128, (c) => {
      c.fillStyle = GREEN; c.fillRect(0, 0, 1600, 128)
      c.fillStyle = '#ffffff'; c.textAlign = 'center'
      fitText(c, INFO.name, 800, 100, 1500, 112, 850)
    }), 17.5, 1.4, 1.5), x0 - 0.32, 4.36, dz, -Math.PI / 2)
    PLANS.forEach((_, i) => this.put(panel(priceBoard(i), 4.9, 3.16, 0.95), 50.5 + i * 5.25, 1.95, z0 + 0.09))
    this.put(panel(lessonsBoard(), 7.8, 3.22, 0.95), 51.4, 2.2, z1 - 0.09, Math.PI)
    this.put(panel(questionsBoard(), 6.8, 3.2, 0.85), 60.5, 2.2, z1 - 0.09, Math.PI)
    this.put(panel(deskWall(), 31.8, 4.28, 0.95), x1 - 0.09, 2.15, dz, -Math.PI / 2)
    this.put(panel(canvas(2048, 68, (c) => {
      c.fillStyle = '#ffc72c'; c.fillRect(0, 0, 2048, 68)
      c.fillStyle = '#141a36'
      fitText(c, `Every plan includes: ${INCLUDED.join(', ').toLowerCase().replaceAll('dmv', 'DMV')}`, 28, 48, 1990, 44, 700)
    }), 15.4, 0.51, 0.95), 55.75, 3.86, z0 + 0.09)

    const pane = (a: number, c: number) => new Mesh(new PlaneGeometry(c - a, 3.6).rotateY(-Math.PI / 2).translate(0, 1.8, (a + c) / 2), glass)
    this.put(pane(z0, dz - 1.75), x0, 0, 0)
    this.put(pane(dz + 1.75, z1), x0, 0, 0)
    for (const s of [-1, 1]) {
      const d = pane(-0.86, 0.86)
      d.userData.shut = dz + s * 0.87
      d.userData.side = s
      this.slides.push(this.put(d, x0 + 0.1, 0, dz + s * 0.87))
    }

    // Roadside totem
    const t = new Builder()
    t.box(15.4, 18.6, 0, 6.2, -80.8, -80.3, GREEN)
    t.box(15.3, 18.7, 6.2, 6.35, -80.9, -80.2, '#ffc72c', 1.2)
    this.group.add(t.mesh())
    const face = canvas(520, 960, (c) => {
      c.fillStyle = GREEN; c.fillRect(0, 0, 520, 960)
      c.fillStyle = '#fff'
      fitText(c, 'LA', 50, 210, 420, 190, 850)
      fitText(c, 'Driving', 50, 330, 420, 110)
      fitText(c, 'School', 50, 440, 420, 110)
      fitText(c, 'Prices and booking', 50, 560, 420, 60, 650)
      fitText(c, 'Turn in here', 50, 640, 420, 60, 650)
      c.strokeStyle = '#ffc72c'; c.lineWidth = 34; c.lineCap = c.lineJoin = 'round'
      c.beginPath(); c.moveTo(80, 800); c.lineTo(420, 800); c.moveTo(320, 710); c.lineTo(420, 800); c.lineTo(320, 890); c.stroke()
    })
    this.put(panel(face, 3.1, 5.72, 1.05), 17, 3.2, -80.28)
    this.solids.push(
      { x0: 15.4, x1: 18.6, z0: -80.8, z1: -80.3 },
      { x0: x0 - 0.1, x1: x0 + 0.1, z0, z1: dz - 1.75 }, { x0: x0 - 0.1, x1: x0 + 0.1, z0: dz + 1.75, z1 },
      { x0, x1: x1 + 0.3, z0: z0 - 0.3, z1: z0 + 0.1 }, { x0, x1: x1 + 0.3, z0: z1 - 0.1, z1: z1 + 0.3 }, { x0: x1 - 0.1, x1: x1 + 0.3, z0, z1 },
      { x0: 60.4, x1: 61.8, z0: dz - 3.05, z1: dz + 3.05 },
    )
  }

  private customs() {
    const b = new Builder(), { x0, x1, z0, z1 } = CUSTOMS.hall, dz = CUSTOMS.door.z, W = CUSTOMS.door.half, H = 6
    const steelBlue = '#2b3440', D = 4.4
    b.box(x0 - 0.4, x1 + 0.4, 0, 7.6, z0 - 0.4, z0, steelBlue)
    b.box(x0 - 0.4, x1 + 0.4, 0, 7.6, z1, z1 + 0.4, steelBlue)
    b.box(x1, x1 + 0.4, 0, 7.6, z0, z1, steelBlue)
    b.box(x0 - 0.4, x0, 0, 7.6, z0, dz - W, steelBlue)
    b.box(x0 - 0.4, x0, 0, 7.6, dz + W, z1, steelBlue)
    b.box(x0 - 0.4, x0, D, 7.6, dz - W, dz + W, steelBlue)
    b.box(x0, x1, 6.6, 6.8, z0, z1, '#1a2028')
    // Ribs, a brick-red base and a lit frame around the door
    for (let z = z0; z <= z1; z += 0.8) if (Math.abs(z - dz) > W + 0.2) b.box(x0 - 0.5, x0 - 0.4, 1.3, 7.6, z - 0.06, z + 0.06, '#36414f')
    for (const [a, c] of [[z0 - 0.4, dz - W], [dz + W, z1 + 0.4]]) b.box(x0 - 0.55, x0 - 0.4, 0, 1.3, a, c, '#7a2a22')
    b.box(x0 - 0.6, x0 - 0.42, 0, D + 0.12, dz - W - 0.14, dz - W, '#ff3b6b', 2.2)
    b.box(x0 - 0.6, x0 - 0.42, 0, D + 0.12, dz + W, dz + W + 0.14, '#ff3b6b', 2.2)
    b.box(x0 - 0.6, x0 - 0.42, D, D + 0.14, dz - W, dz + W, '#ff3b6b', 2.2)

    b.indoors = 1
    const wall = '#8d9298'
    b.box(x0, x1, 0, H, z0, z0 + 0.05, wall)
    b.box(x0, x1, 0, H, z1 - 0.05, z1, wall)
    b.box(x1 - 0.05, x1, 0, H, z0, z1, '#6b7177')
    b.box(x0, x0 + 0.05, 0, H, z0, dz - W, wall)
    b.box(x0, x0 + 0.05, 0, H, dz + W, z1, wall)
    b.box(x0, x0 + 0.05, D, H, dz - W, dz + W, wall)
    for (const z of [z0 + 0.06, z1 - 0.08]) { b.box(x0, x1, 1.2, 1.26, z, z + 0.02, '#ffc72c', 1.1); b.box(x0, x1, 0, 0.3, z, z + 0.02, '#15171a') }
    this.put(panel(mural(false), 23.8, 2.95, 0.8), 42, 4.45, z0 + 0.07)
    this.put(panel(mural(true), 23.8, 2.95, 0.8), 42, 4.45, z1 - 0.07, Math.PI)
    // Tool chests and a bench
    const chest = (x: number, z: number, s: number, n: number) => {
      b.box(x, x + n * 1.1, 0.1, 1.05, z, z + 0.7, '#b3261e')
      b.box(x - 0.03, x + n * 1.1 + 0.03, 1.05, 1.1, z - 0.03, z + 0.73, '#1b1d20')
      const f = s > 0 ? z + 0.7 : z - 0.02
      for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) {
        b.box(x + i * 1.1 + 0.05, x + i * 1.1 + 1.05, 0.16 + k * 0.22, 0.35 + k * 0.22, f, f + 0.02, '#d2352b')
        b.box(x + i * 1.1 + 0.2, x + i * 1.1 + 0.9, 0.3 + k * 0.22, 0.32 + k * 0.22, f - (s > 0 ? 0 : 0.03), f + (s > 0 ? 0.05 : 0.02), '#d9dde0')
      }
      this.put(panel(toolBoard(n), n * 1.1, 1.2, 0.9), x + n * 0.55, 2.1, s > 0 ? z - 0.08 : z + 0.78, s > 0 ? 0 : Math.PI)
    }
    chest(36, z0 + 0.15, 1, 5)
    chest(45, z1 - 0.85, -1, 4)
    // Tyres on racks, and stacked in a corner
    const P = this.props, spin = new Matrix4(), flat = new Matrix4().makeRotationX(Math.PI / 2).setPosition(0, 0.09, 0)
    for (const y of [0.55, 1.45, 2.35]) {
      b.box(37, 43.4, y - 0.43, y - 0.38, z1 - 0.75, z1 - 0.1, '#ffc72c')
      for (let i = 0; i < 8; i++) P.set('tyre', place(37.5 + i * 0.77, y - 0.38, z1 - 0.42).multiply(spin.makeRotationY(i % 2 * Math.PI)), 1)
    }
    for (const x of [37, 43.4]) b.box(x - 0.04, x + 0.04, 0, 2.8, z1 - 0.75, z1 - 0.1, '#ffc72c')
    for (let i = 0; i < 5; i++) for (const [x, z, n] of [[53, z0 + 1, 5], [52.2, z0 + 1.15, 3]]) if (i < n) P.set('tyre', place(x + Math.sin(i * 7) * 0.03, i * 0.18, z, i).multiply(flat), 1)
    P.set('rim', place(51.6, 0, z0 + 1.2, 1).multiply(flat), 1)
    // Workbenches
    P.want('vice', 36.5, 1.1, z0 + 0.5, 0, 1)
    P.want('toolbox', 38.1, 1.1, z0 + 0.45, 0.2, 1)
    P.want('boombox', 39.4, 1.1, z0 + 0.42, -0.15, 1)
    P.want('lamp', 40.9, 1.1, z0 + 0.4, 0, 1)
    P.want('press', 48.7, 1.1, z1 - 0.5, Math.PI, 1)
    P.want('toolbox', 47.3, 1.1, z1 - 0.48, Math.PI, 1)
    for (const [x, z] of [[37.2, z0 + 0.4], [37.35, z0 + 0.55], [40.2, z0 + 0.6]]) P.want('can', x, 1.1, z, x, 1)
    for (const x of [45.5, 45.65, 46.3]) P.want('can', x, 1.1, z1 - 0.5, x, 1)
    // Machines and stores along the walls
    P.want('chest', 34.6, 0, z0 + 0.5, 0, 1)
    P.want('cart', 33, 0, z0 + 0.7, 0.1, 1)
    P.want('welder', 43.2, 0, z0 + 0.6, 0, 1)
    P.want('compressor', 45, 0, z0 + 0.75, Math.PI / 2, 1)
    P.want('ladder', 46.6, 0, z0 + 0.3, 0, 1)
    P.want('shelves', 48, 0, z0 + 0.42, 0, 1); P.want('shelves', 49.15, 0, z0 + 0.42, 0, 1)
    for (const [x, y, n] of [[47.8, 0.1, 'crate'], [48.25, 0.1, 'box'], [49, 0.1, 'jerrycan'], [49.35, 0.1, 'jerrycan'], [47.85, 0.78, 'box'], [48.95, 0.78, 'crate'], [49.35, 0.78, 'crate'], [48.1, 1.42, 'crate'], [49.1, 1.42, 'box']] as const) P.want(n, x, y, z0 + 0.42, 0, 1)
    P.want('barrel', 50.6, 0, z1 - 0.6, 0, 1); P.want('barrel', 51.35, 0, z1 - 0.7, 2, 1); P.want('barrel', 51, 0.93, z1 - 0.62, 4, 1)
    P.want('jerrycan', 50, 0, z1 - 0.6, 0.4, 1)
    P.want('trash', 35.9, 0, z1 - 0.6, Math.PI, 1)
    P.want('wetfloor', 33.2, 0, z1 - 1.6, 0.6, 1)
    P.want('aircon', x0 - 0.75, 2.4, dz + W + 2.6, -Math.PI / 2)
    P.want('camera', x0 - 0.75, 4.6, dz - W - 0.7, -Math.PI / 2)
    // Someone lives behind the tyres
    P.want('rat', 50.9, 0, z0 + 1.35, 2.2, 1)
    // Whose car is that?
    P.want('covered', 51.2, 0, dz - 4.8, 0.12, 1, [1.1, 2.3])
    P.want('crane', 51.4, H - 2.3, dz + 1.5, Math.PI / 2, 1)
    // The ceiling: a honeycomb of light tubes, made to be seen in the bonnet
    b.box(x0, x1, H, H + 0.1, z0, z1, '#101317')
    const R = 1.42, seen = new Set<string>()
    for (let q = -3; q <= 3; q++) for (let r = -2; r <= 2; r++) {
      const cx = CUSTOMS.spot.x - 0.5 + q * R * 1.5, cz = dz + (r + (q & 1) / 2) * R * Math.sqrt(3)
      if (Math.abs(cz - dz) > 5.4) continue
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2, e = a + Math.PI / 3
        const mx = cx + (Math.cos(a) + Math.cos(e)) * R / 2, mz = cz + (Math.sin(a) + Math.sin(e)) * R / 2, key = `${mx.toFixed(1)}|${mz.toFixed(1)}`
        if (seen.has(key)) continue
        seen.add(key)
        const yaw = -Math.atan2(Math.sin(e) - Math.sin(a), Math.cos(e) - Math.cos(a))
        b.add(new BoxGeometry(R * 0.93, 0.07, 0.09).applyMatrix4(new Matrix4().makeRotationY(yaw)).translate(mx, H - 0.42, mz), '#f2f8ff', 3)
      }
    }
    this.group.add(b.mesh())

    const neon = (w: number, h: number, sub: boolean) => canvas(w, h, (c) => {
      c.textAlign = 'center'
      c.fillStyle = '#0c0f16'
      if (!sub) c.fillRect(0, 0, w, h)
      for (const [blur, color] of [[60, '#ff2f6a'], [24, '#ff5c8a'], [0, '#fff0f4']] as const) {
        c.shadowColor = '#ff2f6a'; c.shadowBlur = blur
        c.fillStyle = color
        fitText(c, 'LA Customs', w / 2, h * 0.68, w - 160, Math.round(h * 0.62), 850)
      }
    })
    this.put(panel(neon(1400, 300, false), 11.2, 2.4, 1.7), x0 - 0.52, 6.05, dz, -Math.PI / 2)
    this.put(panel(neon(1400, 300, false), 8.4, 1.8, 1.5), x1 - 0.08, 3.6, dz, -Math.PI / 2)

    // Roller door, hung from the top
    const d = new Builder()
    for (let i = 0; i < 11; i++) d.box(x0 - 0.3, x0 - 0.22, -(i + 1) * 0.4 + 0.02, -i * 0.4, dz - W, dz + W, i % 2 ? '#aeb6bf' : '#98a1ab')
    const roller = d.mesh()
    roller.position.y = D
    this.group.add(roller)
    this.solids.push(
      { x0: x0 - 0.5, x1: x0 + 0.1, z0: z0 - 0.4, z1: z1 + 0.4 },
      { x0: x0 - 0.4, x1: x1 + 0.4, z0: z0 - 0.4, z1: z0 + 0.9 }, { x0: x0 - 0.4, x1: x1 + 0.4, z0: z1 - 0.9, z1: z1 + 0.4 }, { x0: x1 - 0.1, x1: x1 + 0.4, z0, z1 },
    )
  }

  update(dt: number, school: boolean) {
    const o = this.open
    o.school += ((school ? 1 : 0) - o.school) * Math.min(1, dt * 5)
    for (const d of this.slides) d.position.z = d.userData.shut + d.userData.side * o.school * 1.55
  }
}
