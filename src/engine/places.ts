import {
  BoxGeometry, ConeGeometry, CylinderGeometry, DoubleSide, Group, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, TorusGeometry,
  type CanvasTexture,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { FAQ, INCLUDED, PLANS, SCHOOL as INFO, STEPS } from '../content'
import { Builder, canvas, fitText, FONT, wrapText } from './build'
import { CUSTOMS, SCHOOL, type Rect } from './map'
import { world } from './materials'
import { COMMON, END, shared } from './shared'

export type SpotId = 'prices' | 'book' | 'questions' | 'lessons'
/** Where a visitor on foot can stop and read. `face` is the way to look. */
export const SPOTS: { id: SpotId; x: number; z: number; r: number; face: number; prompt: string }[] = [
  { id: 'prices', x: 55.5, z: -120.6, r: 6.4, face: 0, prompt: 'Compare the prices' },
  { id: 'book', x: 58.2, z: -110, r: 4, face: -Math.PI / 2, prompt: 'Book at the desk' },
  { id: 'questions', x: 60.5, z: -98.6, r: 3.8, face: Math.PI, prompt: 'Read the questions' },
  { id: 'lessons', x: 51.4, z: -98.6, r: 4.2, face: Math.PI, prompt: 'See how lessons work' },
]
export const BIKES = [{ id: 'cb500x' as const, x: 49.2, z: -116.6, yaw: 0.7 }, { id: 'avenger' as const, x: 49.2, z: -103.2, yaw: 2.3 }]

/* ---------------------------------------------------------------- materials */

const LEATHER = '#8a5a2c'
const glass = world(new MeshStandardMaterial({ color: '#0b1210', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.12, depthWrite: false, side: DoubleSide }), 'shop-glass', {
  light: 'diffuseColor.a = 0.08 + 0.75 * pow(1.0 - abs(dot(N, normalize(cameraPosition - vW))), 4.0);',
})
/** A printed or lit panel. Keeps its own brightness indoors. */
function panel(map: CanvasTexture, w: number, h: number, light: number) {
  return new Mesh(new PlaneGeometry(w, h), new ShaderMaterial({
    uniforms: { ...shared, uMap: { value: map }, uLight: { value: light } },
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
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

const priceBoard = (i: number) => {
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

const lessonsBoard = () => signFace(1600, 660, (c) => {
  fitText(c, 'How you’ll learn', 70, 132, 1400, 92)
  STEPS.forEach((s, i) => {
    const x = 70 + (i % 2) * 750, y = 232 + Math.floor(i / 2) * 208
    fitText(c, `${i + 1}. ${s.title}`, x, y, 690, 50)
    paragraph(c, s.text, x, y + 48, 690, 32)
  })
})
const questionsBoard = () => signFace(1400, 660, (c) => {
  c.fillStyle = '#141a36'
  fitText(c, 'Questions before you go', 70, 132, 1240, 92)
  FAQ.forEach(([q], i) => { fitText(c, q, 70, 216 + i * 52, 1250, 38, 600) })
}, '#f4f7f2')
/** The whole back wall is a painted dusk, with a road that runs to the desk. */
const deskWall = () => canvas(4096, 552, (c) => {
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

/* ------------------------------------------------------------------- places */

export class Places {
  readonly group = new Group()
  readonly solids: Rect[] = []
  private readonly slides: Mesh[] = []
  private readonly roller: Mesh
  open = { customs: 0, school: 0 }

  constructor() {
    this.school()
    this.roller = this.customs()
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
    b.box(61, 61.06, 1.2, 1.62, dz + 0.9, dz + 1.6, DARK)
    b.box(61.02, 61.05, 1.08, 1.2, dz + 1.2, dz + 1.3, DARK)
    b.add(new CylinderGeometry(0.05, 0.07, 0.12, 12).translate(60.9, 1.14, dz - 1.6), '#ffc72c')
    // Seats by the window
    for (const [x, z] of [[53.4, -103.6], [54.3, -103.6], [55.2, -103.6], [53.4, -116.4], [54.3, -116.4], [55.2, -116.4]]) {
      const back = z > dz ? 0.3 : -0.3
      b.add(new RoundedBoxGeometry(0.76, 0.17, 0.7, 3, 0.06).translate(x, 0.4, z), LEATHER)
      b.add(new RoundedBoxGeometry(0.76, 0.56, 0.15, 3, 0.06).rotateX(Math.sign(back) * 0.16).translate(x, 0.76, z + back), LEATHER)
      for (const s of [-0.3, 0.3]) b.rod(x + s, 0, z - 0.24, 0.018, 0.34, '#b9bdc2')
      for (const s of [-0.3, 0.3]) b.rod(x + s, 0, z + 0.24, 0.018, 0.34, '#b9bdc2')
    }
    // Oak slats along the front of the desk
    for (let z = dz - 2.84; z < dz + 2.9; z += 0.12) b.box(60.55, 60.6, 0.24, 0.98, z, z + 0.07, '#a9794a')
    this.solids.push({ x0: 53, x1: 55.6, z0: -104, z1: -103.2 }, { x0: 53, x1: 55.6, z0: -116.8, z1: -116 })
    // Plants in the corners, cones by the door
    for (const [x, z] of [[64.8, z0 + 1.2], [64.8, z1 - 1.2], [47.2, z0 + 1.1], [47.2, z1 - 1.1]]) {
      b.add(new CylinderGeometry(0.34, 0.26, 0.6, 16).translate(x, 0.3, z), '#c8714e')
      for (let i = 0; i < 13; i++) b.add(new ConeGeometry(0.07, 1 + (i % 4) * 0.22, 4).translate(0, 0.6, 0).rotateX(0.1 + (i % 3) * 0.17).rotateY(i * 2.4).translate(x, 0.55, z), i % 2 ? '#2f6b45' : '#4a8a55')
      this.solids.push({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3 })
    }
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

  private customs(): Mesh {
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
    const wall = '#4b525c'
    b.box(x0, x1, 0, H, z0, z0 + 0.05, wall)
    b.box(x0, x1, 0, H, z1 - 0.05, z1, wall)
    b.box(x1 - 0.05, x1, 0, H, z0, z1, '#3b424b')
    b.box(x0, x0 + 0.05, 0, H, z0, dz - W, wall)
    b.box(x0, x0 + 0.05, 0, H, dz + W, z1, wall)
    b.box(x0, x0 + 0.05, D, H, dz - W, dz + W, wall)
    for (const z of [z0 + 0.06, z1 - 0.08]) { b.box(x0, x1, 1.2, 1.26, z, z + 0.02, '#ffc72c', 1.1); b.box(x0, x1, 0, 0.3, z, z + 0.02, '#15171a') }
    // Tool chests and a bench
    const chest = (x: number, z: number, s: number, n: number) => {
      b.box(x, x + n * 1.1, 0.1, 1.05, z, z + 0.7, '#b3261e')
      b.box(x - 0.03, x + n * 1.1 + 0.03, 1.05, 1.1, z - 0.03, z + 0.73, '#1b1d20')
      const f = s > 0 ? z + 0.7 : z - 0.02
      for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) {
        b.box(x + i * 1.1 + 0.05, x + i * 1.1 + 1.05, 0.16 + k * 0.22, 0.35 + k * 0.22, f, f + 0.02, '#d2352b')
        b.box(x + i * 1.1 + 0.2, x + i * 1.1 + 0.9, 0.3 + k * 0.22, 0.32 + k * 0.22, f - (s > 0 ? 0 : 0.03), f + (s > 0 ? 0.05 : 0.02), '#d9dde0')
      }
      b.box(x, x + n * 1.1, 1.5, 2.7, s > 0 ? z - 0.02 : z + 0.7, s > 0 ? z + 0.02 : z + 0.74, '#2a2f36')
      for (let i = 0; i < n * 4; i++) b.box(x + 0.14 + i * 0.27, x + 0.2 + i * 0.27, 1.7 + (i % 3) * 0.1, 2.3 + (i % 2) * 0.16, s > 0 ? z + 0.02 : z + 0.66, s > 0 ? z + 0.05 : z + 0.69, i % 3 ? '#c9ced3' : '#ffc72c')
    }
    chest(36, z0 + 0.15, 1, 5)
    chest(45, z1 - 0.85, -1, 4)
    // Tyres on racks, and stacked in a corner
    const tyre = (x: number, y: number, z: number, flat: boolean) => {
      const g = new TorusGeometry(0.27, 0.105, 10, 22)
      b.add((flat ? g.rotateX(Math.PI / 2) : g).translate(x, y, z), '#1c1d20')
      const h = new CylinderGeometry(0.19, 0.19, 0.13, 10)
      b.add((flat ? h : h.rotateX(Math.PI / 2)).translate(x, y, z), '#9aa1a8')
    }
    for (const y of [0.55, 1.45, 2.35]) {
      b.box(37, 43.4, y - 0.43, y - 0.38, z1 - 0.75, z1 - 0.1, '#ffc72c')
      for (let i = 0; i < 8; i++) tyre(37.5 + i * 0.77, y, z1 - 0.42, false)
    }
    for (const x of [37, 43.4]) b.box(x - 0.04, x + 0.04, 0, 2.8, z1 - 0.75, z1 - 0.1, '#ffc72c')
    for (let i = 0; i < 5; i++) { tyre(52.8, 0.12 + i * 0.22, z0 + 1, true); tyre(52, 0.12 + (i % 3) * 0.22, z0 + 1.1, true) }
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
      { x0: x0 - 0.5, x1: x0 + 0.1, z0: z0 - 0.4, z1: dz - W }, { x0: x0 - 0.5, x1: x0 + 0.1, z0: dz + W, z1: z1 + 0.4 },
      { x0: x0 - 0.4, x1: x1 + 0.4, z0: z0 - 0.4, z1: z0 + 0.9 }, { x0: x0 - 0.4, x1: x1 + 0.4, z0: z1 - 0.9, z1: z1 + 0.4 }, { x0: x1 - 0.1, x1: x1 + 0.4, z0, z1 },
    )
    return roller
  }

  update(dt: number, customs: boolean, school: boolean) {
    const o = this.open
    o.customs += Math.max(-dt / 1.3, Math.min(dt / 1.1, (customs ? 1 : 0) - o.customs))
    o.school += ((school ? 1 : 0) - o.school) * Math.min(1, dt * 5)
    shared.uDoors.value.set(o.customs, o.school)
    this.roller.scale.y = Math.max(0.03, 1 - o.customs)
    for (const d of this.slides) d.position.z = d.userData.shut + d.userData.side * o.school * 1.55
  }
}
