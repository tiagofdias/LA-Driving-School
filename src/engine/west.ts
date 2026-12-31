import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry, Float32BufferAttribute, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, Quaternion, SphereGeometry, TorusGeometry, TubeGeometry, Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import rye from '@fontsource/rye/files/rye-latin-400-normal.woff2?url'
import { gltf, loadPerson, type Traveler } from './assets'
import { breathe, canvas, instanced, pick, place, seeded, type Rand } from './build'
import { late } from './buildings'
import type { Era } from './era'
import { Horse, loadHorses, type Stable } from './horses'
import type { P2, Rect } from './map'
import { built, world } from './materials'
import type { People, Person } from './people'
import { corners, type Pose } from './physics'
import { Props, type PropName } from './props'
import { BUMP, Timber, timber, W, type Wood } from './timber'

/** The town stands so far from the city that neither can see the other. Everything in here is built around x = 0 and moved there. */
const X = 3000
/** Half the open street, and where the fronts of the houses are. The boardwalk lies between them. */
const STREET = 11, FRONT = 14.4, DECK = 0.36

/* ------------------------------------------------------------------ the houses */

type Top = 'flat' | 'step' | 'arch' | 'gable'
interface House { side: -1 | 1; z: number; w: number; d: number; floors: 1 | 2; wall: Wood; tint?: string; trim: string; top: Top; name?: number; balcony?: boolean; swing?: boolean; barn?: boolean }
const SIGNS: [text: string, back: string, ink: string, small?: string][] = [
  ['Saloon', '#6d1f16', '#f0d9a0', 'Whiskey · Beer · Billiards'], ['Sheriff', '#e4d6b4', '#2a1a10'], ['Bank of Los Angeles', '#1f3a30', '#e8cf8c'], ['Grand Hotel', '#efe2c4', '#5a1d14', 'Rooms and baths'],
  ['General Store', '#22384a', '#f1dfb2', 'Dry goods · Hardware · Boots'], ['LA Riding School', '#f2c230', '#20140c', 'Since 1879 · Your horse has two reins too'], ['Blacksmith', '#2b2522', '#e0a95a'], ['Livery Stable', '#7a2c1b', '#f0dcae', 'Horses for hire'],
  ['Barber', '#eadfca', '#1d4664', 'Teeth pulled, no waiting'], ['Undertaker', '#1c1a19', '#d8cfb8'], ['Assay Office', '#dcc79a', '#3a2413'], ['Telegraph', '#273d2c', '#ecdca8', 'Your message in a day'],
]
const TOWN: House[] = [
  { side: -1, z: 118, w: 13, d: 15, floors: 1, wall: W.painted, tint: '#f7efe0', trim: '#5b2a1a', top: 'step', name: 5 },
  { side: -1, z: 100, w: 11, d: 14, floors: 1, wall: W.grey, trim: '#4a3a2c', top: 'flat', name: 10 },
  { side: -1, z: 81, w: 17, d: 18, floors: 2, wall: W.red, tint: '#ffd9c4', trim: '#e6d3a8', top: 'arch', name: 0, balcony: true, swing: true },
  { side: -1, z: 61, w: 10, d: 13, floors: 1, wall: W.clap, tint: '#fff6e6', trim: '#2f4a5c', top: 'step', name: 8 },
  { side: -1, z: 44, w: 12, d: 15, floors: 1, wall: W.slate, tint: '#e8d8c8', trim: '#d8c59c', top: 'flat', name: 1 },
  { side: -1, z: 12, w: 15, d: 17, floors: 2, wall: W.clap, tint: '#f3e2bd', trim: '#5a1d14', top: 'step', name: 3, balcony: true },
  { side: -1, z: -8, w: 11, d: 14, floors: 1, wall: W.worn, trim: '#33261c', top: 'flat', name: 9 },
  { side: -1, z: -32, w: 18, d: 22, floors: 2, wall: W.red, tint: '#e0a890', trim: '#e9dcc0', top: 'gable', name: 7, barn: true },
  { side: 1, z: 114, w: 14, d: 16, floors: 2, wall: W.blue, tint: '#fff2dd', trim: '#ece0c6', top: 'step', name: 4, balcony: true },
  { side: 1, z: 95, w: 11, d: 13, floors: 1, wall: W.logs, tint: '#ffe6cc', trim: '#cbb288', top: 'flat' },
  { side: 1, z: 77, w: 13, d: 16, floors: 1, wall: W.clap, tint: '#cfd8c6', trim: '#28392f', top: 'arch', name: 2 },
  { side: 1, z: 58, w: 12, d: 14, floors: 1, wall: W.grey, tint: '#ffe9d0', trim: '#3b2c20', top: 'step', name: 6 },
  { side: 1, z: 30, w: 13, d: 15, floors: 2, wall: W.green, tint: '#fff2e0', trim: '#eee2c4', top: 'flat', name: 11, balcony: true },
  { side: 1, z: 11, w: 10, d: 13, floors: 1, wall: W.raw, tint: '#c9a584', trim: '#4b3322', top: 'step' },
  { side: 1, z: -7, w: 12, d: 15, floors: 1, wall: W.painted, tint: '#e9c9a6', trim: '#3f2a1c', top: 'arch' },
  { side: 1, z: -27, w: 14, d: 16, floors: 2, wall: W.slate, tint: '#f0dcc6', trim: '#c9b48a', top: 'flat', balcony: true },
]
const STOREY = 3.5, GLASS = { tint: '#141a1f', rough: 0.07, metal: 0 }

/** Builds a house with its front at z = 0, looking towards +z, and its floor on the boardwalk. */
function house(b: Timber, h: House, rand: Rand) {
  const { w, d, floors, wall, tint, trim, top } = h, x0 = -w / 2, x1 = w / 2, eaves = DECK + floors * STOREY + 0.25, T = 0.2
  const plank = { tint }, edge = { tint: trim, rough: 0.7 }
  const hole = (cx: number, y0: number, y1: number, half: number, x: number, X1: number, y: number, Y1: number) => {
    // One piece of wall with an opening in it
    b.box(x, cx - half, y, Y1, -T, 0, wall, plank)
    b.box(cx + half, X1, y, Y1, -T, 0, wall, plank)
    if (y0 > y) b.box(cx - half, cx + half, y, y0, -T, 0, wall, plank)
    if (Y1 > y1) b.box(cx - half, cx + half, y1, Y1, -T, 0, wall, plank)
  }
  const frame = (cx: number, y0: number, y1: number, half: number, sill: boolean) => {
    b.box(cx - half - 0.12, cx - half, y0, y1, -T, 0.05, W.none, edge)
    b.box(cx + half, cx + half + 0.12, y0, y1, -T, 0.05, W.none, edge)
    b.box(cx - half - 0.2, cx + half + 0.2, y1, y1 + 0.16, -T, 0.09, W.none, edge)
    if (sill) b.box(cx - half - 0.18, cx + half + 0.18, y0 - 0.09, y0, -T, 0.13, W.none, edge)
  }
  const pane = (cx: number, y0: number, y1: number, half: number) => {
    b.box(cx - half, cx + half, y0, y1, -0.16, -0.14, W.none, GLASS)
    b.box(cx - half, cx + half, (y0 + y1) / 2 - 0.03, (y0 + y1) / 2 + 0.03, -0.14, -0.08, W.none, edge)
    b.box(cx - 0.025, cx + 0.025, y0, y1, -0.14, -0.09, W.none, edge)
    // Curtains behind some of them
    if (rand() < 0.5) for (const s of [-1, 1]) b.box(cx + s * half - (s > 0 ? half * 0.5 : 0), cx + s * half + (s < 0 ? half * 0.5 : 0), y0 + 0.1, y1, -0.139, -0.13, W.none, { tint: '#c9b79a', rough: 0.95 })
  }
  for (let f = 0; f < floors; f++) {
    const base = DECK + f * STOREY + (f ? 0.25 : 0), roof = f === floors - 1 ? eaves : base + STOREY + (f ? 0 : 0.25), n = h.barn ? 3 : Math.max(3, Math.round(w / 3.1)) | 1, bay = w / n
    for (let i = 0; i < n; i++) {
      const cx = x0 + (i + 0.5) * bay, X0 = x0 + i * bay, middle = i === (n - 1) / 2
      if (middle && (f === 0 || h.balcony)) {
        const half = h.barn ? Math.min(2, bay / 2 - 0.3) : f === 0 ? 0.8 : 0.55, up = h.barn ? 3.1 : 2.55
        hole(cx, base, base + up, half, X0, X0 + bay, base, roof)
        frame(cx, base, base + up, half, false)
        b.box(cx - half - 0.1, cx + half + 0.1, base, base + up, -1.3, -1.25, W.dark, { tint: '#2a211b' })
        if (f || (!h.swing && !h.barn)) {
          for (const s of [-1, 1]) if (f === 0 || s > 0) {
            const a = f ? cx - half : s < 0 ? cx - half : cx, z = f ? cx + half : s < 0 ? cx : cx + half
            b.box(a + 0.02, z - 0.02, base, base + up, -0.17, -0.1, W.grey, { tint: trim })
            b.box(a + 0.16, z - 0.16, base + 1.2, base + up - 0.2, -0.1, -0.085, W.none, GLASS)
          }
        } else if (h.swing) for (const s of [-1, 1]) for (let k = 0; k < 9; k++) b.box(Math.min(cx + s * half, cx + s * 0.05), Math.max(cx + s * half, cx + s * 0.05), base + 0.55 + k * 0.13, base + 0.64 + k * 0.13, -0.13, -0.07, W.red, { tint: '#ffd0a0', turn: false })
      } else if (h.barn) {
        b.box(X0, X0 + bay, base, roof, -T, 0, wall, { tint, turn: true })
      } else {
        const half = Math.min(0.62, bay * 0.26) * (f ? 0.9 : 1), y0 = base + 0.75, y1 = y0 + (f ? 1.55 : 1.75)
        hole(cx, y0, y1, half, X0, X0 + bay, base, roof)
        frame(cx, y0, y1, half, true)
        pane(cx, y0, y1, half)
      }
    }
  }
  // Sides, back and roof
  const rise = Math.min(2.2, w * 0.17), slope = Math.atan2(rise, w / 2), len = Math.hypot(rise, w / 2) + 0.35
  for (const s of [-1, 1]) {
    b.box(s < 0 ? x0 : x1 - T, s < 0 ? x0 + T : x1, 0, eaves, -d, -T, wall, plank)
    for (const z of [-d * 0.3, -d * 0.68]) {
      const x = s * w / 2
      b.box(Math.min(x, x + s * 0.03), Math.max(x, x + s * 0.03), DECK + 0.95, DECK + 2.5, z - 0.5, z + 0.5, W.none, GLASS)
      for (const [a, c, e, g] of [[0.85, 0.97, -0.62, 0.62], [2.48, 2.62, -0.62, 0.62], [0.97, 2.48, -0.62, -0.5], [0.97, 2.48, 0.5, 0.62], [1.7, 1.75, -0.5, 0.5]]) b.box(Math.min(x, x + s * 0.07), Math.max(x, x + s * 0.07), DECK + a, DECK + c, z + e, z + g, W.none, edge)
    }
    const m = new Matrix4().compose(new Vector3(s * (w / 4 + 0.12), eaves + rise / 2 - 0.02, -d / 2 - 0.1), new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -s * slope), new Vector3(1, 1, 1))
    b.tilted(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2).scale(len, 1, d + 0.3), m, W.dark, { tint: '#d9c4ae', turn: true })
    b.tilted(new PlaneGeometry(1, 1).rotateX(Math.PI / 2).scale(len, 1, d + 0.3).translate(0, -0.08, 0), m, W.dark, { tint: '#6d5f52' })
  }
  b.box(x0, x1, 0, eaves, -d, -d + T, wall, plank)
  for (const z of [-d, -T / 2]) {
    const g = new BufferGeometry().setAttribute('position', new Float32BufferAttribute([x0, eaves, z, x1, eaves, z, 0, eaves + rise, z, x1, eaves, z, x0, eaves, z, 0, eaves + rise, z], 3))
    g.computeVertexNormals()
    b.add(g, wall, plank)
  }
  // The false front: everybody wants to look one storey taller
  const f0 = eaves, up = h.barn ? 0 : 1.75, cap = (a: number, c: number, y: number) => { b.box(a - 0.16, c + 0.16, y, y + 0.13, -T - 0.06, 0.24, W.none, edge); b.box(a - 0.08, c + 0.08, y - 0.14, y, -T, 0.13, W.none, edge) }
  if (!h.barn) {
    b.box(x0, x1, f0, f0 + up, -T, 0, wall, plank)
    if (top === 'flat' || top === 'gable') { cap(x0, x1, f0 + up); for (let x = x0 + 0.3; x < x1; x += 0.72) b.box(x, x + 0.12, f0 + up - 0.42, f0 + up - 0.1, 0, 0.17, W.none, edge) }
    if (top === 'step') {
      cap(x0, x0 + w * 0.2, f0 + up); cap(x1 - w * 0.2, x1, f0 + up)
      b.box(x0 + w * 0.2, x1 - w * 0.2, f0 + up, f0 + up + 0.8, -T, 0, wall, plank)
      cap(x0 + w * 0.2, x1 - w * 0.2, f0 + up + 0.8)
    }
    if (top === 'arch') {
      cap(x0, x1, f0 + up)
      const n = 14, half = w * 0.27, pts: number[] = []
      const at = (i: number) => { const a = Math.PI * (i / n); return [-Math.cos(a) * half, f0 + up + 0.1 + Math.sin(a) * 1.05] }
      for (let i = 0; i < n; i++) { const [ax, ay] = at(i), [bx, by] = at(i + 1); pts.push(0, f0 + up + 0.1, 0, bx, by, 0, ax, ay, 0, 0, f0 + up + 0.1, -T, ax, ay, -T, bx, by, -T); b.beam([ax, ay, 0], [bx, by, 0], 0.16, W.none, edge, 0.3) }
      const g = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pts, 3))
      g.computeVertexNormals()
      b.add(g, wall, plank)
    }
  } else {
    // Hay door and hoist in the gable
    b.box(-0.9, 0.9, eaves - 2.2, eaves - 0.4, 0, 0.06, W.dark, { tint: trim })
    for (const s of [-1, 1]) b.beam([s * 0.8, eaves - 2.1, 0.08], [-s * 0.8, eaves - 0.5, 0.08], 0.14, W.none, edge, 0.05)
    b.beam([0, eaves + 0.5, -0.4], [0, eaves + 0.5, 1.5], 0.16, W.grey)
    for (const s of [-1, 1]) b.beam([s * (w / 2 + 0.3), eaves - 0.12, 0.05], [0, eaves + rise + 0.06, 0.05], 0.2, W.none, edge, 0.12)
  }
  for (const s of [-1, 1]) b.box(s < 0 ? x0 - 0.03 : x1 - 0.17, s < 0 ? x0 + 0.17 : x1 + 0.03, DECK, h.barn ? eaves : f0 + up, -0.05, 0.05, W.none, edge)

  // Porch or balcony over the boardwalk
  if (h.barn) return
  const out = FRONT - STREET - 0.35, y = h.balcony ? DECK + STOREY + 0.12 : DECK + 3.15, posts = Math.max(2, Math.round(w / 3.4)), fall = h.balcony ? 0 : 0.42
  const m = new Matrix4().compose(new Vector3(0, y - fall / 2, out / 2), new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), Math.atan2(fall, out)), new Vector3(1, 1, 1))
  b.tilted(new CylinderGeometry(1, 1, 0.09, 4, 1).rotateY(Math.PI / 4).scale((w - 0.3) / Math.SQRT2, 1, (out + 0.3) / Math.SQRT2), m, W.dark, { tint: '#dccab4', turn: !h.balcony })
  b.box(x0 + 0.15, x1 - 0.15, y - fall - 0.26, y - fall - 0.06, out - 0.08, out + 0.08, W.none, edge)
  for (let i = 0; i <= posts; i++) {
    const x = x0 + 0.25 + ((w - 0.5) * i) / posts
    b.box(x - 0.075, x + 0.075, DECK, y - fall - 0.2, out - 0.075, out + 0.075, W.none, edge)
    if (i < posts) for (const s of [0, 1]) { const px = x + (s ? (w - 0.5) / posts : 0), dir = s ? -1 : 1; b.beam([px, y - fall - 0.85, out], [px + dir * 0.55, y - fall - 0.24, out], 0.07, W.none, edge) }
  }
  const rail = (yy: number, gap: boolean) => {
    for (let i = 0; i < posts; i++) {
      const a = x0 + 0.25 + ((w - 0.5) * i) / posts, c = a + (w - 0.5) / posts
      if (gap && Math.abs((a + c) / 2) < w * 0.2) continue
      b.box(a, c, yy + 0.92, yy + 0.99, out - 0.05, out + 0.05, W.none, edge)
      b.box(a, c, yy + 0.14, yy + 0.2, out - 0.03, out + 0.03, W.none, edge)
      for (let x = a + 0.2; x < c - 0.05; x += 0.21) b.box(x - 0.018, x + 0.018, yy + 0.2, yy + 0.92, out - 0.018, out + 0.018, W.none, edge)
    }
  }
  if (h.balcony) {
    rail(y, false)
    for (let i = 0; i <= posts; i++) { const x = x0 + 0.25 + ((w - 0.5) * i) / posts; b.box(x - 0.06, x + 0.06, y, y + 1.08, out - 0.06, out + 0.06, W.none, edge) }
    for (const x of [x0 + 0.25, x1 - 0.25]) { b.box(x - 0.035, x + 0.035, y + 0.92, y + 0.99, 0, out, W.none, edge); for (let z = 0.2; z < out; z += 0.21) b.box(x - 0.018, x + 0.018, y, y + 0.92, z - 0.018, z + 0.018, W.none, edge) }
  }
}

/** All painted boards share one picture. */
const ROW = 128, ACROSS = 1024
async function boards(rand: Rand) {
  const font = new FontFace('Rye', `url(${rye})`)
  await font.load().then((f) => document.fonts.add(f)).catch(() => {})
  return canvas(ACROSS, ROW * 16, (c) => {
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    SIGNS.forEach(([text, back, ink, small], i) => {
      const y = i * ROW
      c.fillStyle = back
      c.fillRect(0, y, ACROSS, ROW)
      c.strokeStyle = ink
      c.lineWidth = 4
      c.strokeRect(12, y + 12, ACROSS - 24, ROW - 24)
      c.fillStyle = ink
      let size = small ? 62 : 80
      do c.font = `${size}px Rye, serif`
      while (c.measureText(text).width > ACROSS - 90 && (size -= 2) > 10)
      c.fillText(text, ACROSS / 2, y + (small ? 50 : 68))
      if (small) { c.font = '27px Rye, serif'; c.fillText(small, ACROSS / 2, y + 95) }
      // Boards and scratches
      for (let k = 1; k < 4; k++) { c.fillStyle = 'rgba(20,10,4,.35)'; c.fillRect(0, y + k * 32, ACROSS, 1.5) }
      c.fillStyle = 'rgba(150,110,70,.5)'
      for (let k = 0; k < 170; k++) c.fillRect(rand() * ACROSS, y + rand() * ROW, 4 + rand() * 34, 1 + rand() * 1.6)
    })
    const y = 12 * ROW
    c.fillStyle = '#d9b98a'
    c.fillRect(0, y, ACROSS, ROW * 4)
    c.fillStyle = '#2b1a0f'
    c.font = '84px Rye, serif'
    c.fillText('Welcome to', ACROSS / 2, y + 78)
    c.font = '128px Rye, serif'
    c.fillText('Los Angeles', ACROSS / 2, y + 208)
    c.font = '58px Rye, serif'
    c.fillText('Population 11,183. Now 11,185.', ACROSS / 2, y + 330)
    c.fillText('No horseless carriages', ACROSS / 2, y + 420)
    c.fillStyle = 'rgba(90,55,25,.45)'
    for (let k = 0; k < 900; k++) c.fillRect(rand() * ACROSS, y + rand() * 512, 6 + rand() * 60, 1 + rand() * 2)
  })
}
function board(row: number, rows: number, w: number, h: number) {
  const g = new PlaneGeometry(w, h), uv = g.getAttribute('uv') as BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - (row + (1 - uv.getY(i)) * rows) / 16)
  return g
}

/* --------------------------------------------------------------- the land */

const noise1 = (seed: number) => { const r = Array.from({ length: 64 }, seeded(seed)); return (t: number) => { const i = Math.floor(t), f = t - i, k = f * f * (3 - 2 * f), a = r[((i % 64) + 64) % 64], b = r[(((i + 1) % 64) + 64) % 64]; return a + (b - a) * k } }

/** Table mountains: loose rock at the foot, a steep wall, and a flat top. */
function mesa(x: number, z: number, r: number, h: number, seed: number, stretch = 1) {
  const n = 112, out: [number, number][] = [[2.5, 0], [2, 0.1], [1.62, 0.24], [1.34, 0.4], [1.16, 0.5], [1.08, 0.53], [1.05, 0.7], [1.0, 0.74], [0.985, 0.93], [0.94, 0.975], [0.86, 1], [0, 1.02]]
  const a = noise1(seed), b = noise1(seed + 1), c = noise1(seed + 2), pos: number[] = [], index: number[] = []
  out.forEach(([k, y], j) => {
    for (let i = 0; i <= n; i++) {
      const t = (i % n) / n, turn = t * Math.PI * 2, steep = Math.max(0, Math.min(1, (y - 0.3) * 3))
      // The number of bays has to come round to where it started
      const wide = 0.62 + 0.55 * a(t * 8 % 8 + (t > 0.875 ? (t - 0.875) * 0 : 0)) * 1 + 0.2 * b(t * 24) + (0.09 + 0.05 * steep) * c(t * 56) - (t > 0.94 ? ((t - 0.94) / 0.06) * (0.55 * (a(t * 8) - a(0)) + 0.2 * (b(t * 24) - b(0)) + (0.09 + 0.05 * steep) * (c(t * 56) - c(0))) : 0)
      const R = r * k * wide, wob = j > 0 && j < 10 ? (c(t * 41 + j * 3.7) - 0.5) * 0.03 : 0
      pos.push(x + Math.cos(turn) * R * stretch, (y + wob * (t > 0.98 || t < 0.02 ? 0 : 1)) * h - 0.5, z + Math.sin(turn) * R)
    }
  })
  for (let j = 0; j < out.length - 1; j++) for (let i = 0; i < n; i++) { const p = j * (n + 1) + i, q = p + n + 1; index.push(p, q, p + 1, p + 1, q, q + 1) }
  const g = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pos, 3)).setIndex(index)
  g.computeVertexNormals()
  return g
}

/** A saguaro: a ribbed column with arms that turn up. */
function saguaro(h: number, arms: [y: number, turn: number, up: number][], fine: boolean) {
  const parts: BufferGeometry[] = []
  const limb = (pts: Vector3[], r: number) => {
    const curve = new CatmullRomCurve3(pts), n = fine ? 14 : 5, m = fine ? 30 : 8, f = curve.computeFrenetFrames(n), pos: number[] = [], shade: number[] = [], index: number[] = [], p = new Vector3()
    for (let i = 0; i <= n; i++) {
      const t = i / n, end = Math.min(1, (1 - t) * curve.getLength() / r), round = Math.sqrt(Math.max(0, 1 - (1 - end) ** 2)) * (0.82 + 0.18 * Math.min(1, t * 5))
      curve.getPoint(t, p)
      for (let k = 0; k <= m; k++) {
        const a = (k / m) * Math.PI * 2, ridge = fine ? Math.cos(a * 15) : 0, R = r * round * (1 + ridge * 0.085)
        pos.push(p.x + (f.normals[i].x * Math.cos(a) + f.binormals[i].x * Math.sin(a)) * R, p.y + (f.normals[i].y * Math.cos(a) + f.binormals[i].y * Math.sin(a)) * R, p.z + (f.normals[i].z * Math.cos(a) + f.binormals[i].z * Math.sin(a)) * R)
        const s = 0.55 + 0.45 * ridge
        shade.push(0.10 + 0.17 * s, 0.17 + 0.19 * s, 0.07 + 0.1 * s)
      }
    }
    for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const q = i * (m + 1) + k, u = q + m + 1; index.push(q, q + 1, u, q + 1, u + 1, u) }
    const g = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pos, 3)).setAttribute('aColor', new Float32BufferAttribute(shade, 3)).setAttribute('aFx', new Float32BufferAttribute(new Float32Array((pos.length / 3) * 4).map((_, i) => (i % 4 === 2 ? 0.8 : 0)), 4)).setIndex(index)
    g.computeVertexNormals()
    parts.push(g)
  }
  limb([new Vector3(0, -0.2, 0), new Vector3(0.02, h * 0.4, 0.03), new Vector3(0, h * 0.8, 0), new Vector3(0, h, 0)], h * 0.052)
  for (const [y, turn, up] of arms) {
    const dx = Math.cos(turn), dz = Math.sin(turn), o = h * 0.13
    limb([new Vector3(0, y, 0), new Vector3(dx * o * 0.7, y + 0.04, dz * o * 0.7), new Vector3(dx * o * 1.05, y + o * 0.45, dz * o * 1.05), new Vector3(dx * o * 1.1, y + up * 0.6, dz * o * 1.1), new Vector3(dx * o * 1.08, y + up, dz * o * 1.08)], h * 0.036)
  }
  return mergeGeometries(parts)
}

/** A ball of dry twigs. */
function tumbleweed(rand: Rand) {
  const parts: BufferGeometry[] = []
  for (let i = 0; i < 46; i++) {
    const dir = new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(), side = new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).cross(dir).normalize()
    const p = (a: number, r: number) => dir.clone().multiplyScalar(Math.cos(a) * r).addScaledVector(side, Math.sin(a) * r)
    parts.push(new TubeGeometry(new CatmullRomCurve3([p(0, 0.05), p(0.4, 0.28), p(1, 0.42), p(1.8, 0.46), p(2.4, 0.4)]), 7, 0.005 + rand() * 0.004, 3))
  }
  const g = mergeGeometries(parts.map((q) => { q.deleteAttribute('uv'); return q })), n = g.getAttribute('position').count
  g.setAttribute('aColor', new BufferAttribute(new Float32Array(n * 3).map((_, i) => [0.36, 0.24, 0.12][i % 3]), 3))
  g.setAttribute('aFx', new BufferAttribute(new Float32Array(n * 4).map((_, i) => (i % 4 === 2 ? 0.95 : 0)), 4))
  return g
}

/** A cowboy hat, placed on the head with its middle at the origin. */
function hat(color: string, wide = 1) {
  const n = 40, rings: [r: number, y: number][] = [[0.105, 0.0], [0.19 * wide, 0.0], [0.188 * wide, 0.007], [0.107, 0.008], [0.104, 0.05], [0.096, 0.1], [0.082, 0.125], [0.045, 0.118], [0, 0.1]]
  const pos: number[] = [], index: number[] = []
  for (const [r, y] of rings) for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), rim = Math.max(0, (r - 0.107) / 0.083)
    // The brim curls up at the sides, the crown has a crease and two dents
    const curl = rim * (0.075 * c * c - 0.018 * s * s), dent = y > 0.09 ? -0.028 * Math.exp(-((c * r) ** 2) / 0.0012) : 0, pinch = y > 0.08 && s < 0 ? 1 - 0.16 * s * s : 1
    pos.push(c * r * pinch, y + curl + dent, s * r * 1.2)
  }
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) { const p = j * (n + 1) + i, q = p + n + 1; index.push(p, p + 1, q, p + 1, q + 1, q) }
  const g = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pos, 3)).setIndex(index)
  g.computeVertexNormals()
  const m = new Mesh(g, world(new MeshStandardMaterial({ color, roughness: 0.92, side: 2 }), 'hat'))
  m.castShadow = true
  return m
}

/* ----------------------------------------------------------- wagons and co. */

function wheel(b: Timber, x: number, y: number, z: number, r: number, spokes = 12) {
  b.add(new TorusGeometry(r - 0.05, 0.045, 6, 30).rotateY(Math.PI / 2).translate(x, y, z), W.none, { tint: '#6b4427' })
  b.add(new CylinderGeometry(r, r, 0.07, 30, 1, true).rotateZ(Math.PI / 2).translate(x, y, z), W.none, { tint: '#3b3a3a', metal: 0.6, rough: 0.5 })
  b.add(new CylinderGeometry(0.09, 0.09, 0.26, 10).rotateZ(Math.PI / 2).translate(x, y, z), W.none, { tint: '#4c3019' })
  for (let i = 0; i < spokes; i++) { const a = (i / spokes) * Math.PI * 2; b.beam([x, y + Math.cos(a) * 0.08, z + Math.sin(a) * 0.08], [x, y + Math.cos(a) * (r - 0.05), z + Math.sin(a) * (r - 0.05)], 0.042, W.none, { tint: '#7a5030' }) }
}
/** A covered wagon, front towards -z. */
function wagon(b: Timber, cover: boolean) {
  for (const s of [-1, 1]) { wheel(b, s * 0.86, 0.56, -1.15, 0.56); wheel(b, s * 0.86, 0.72, 1.05, 0.72, 14) }
  for (const z of [-1.15, 1.05]) b.beam([-0.86, z < 0 ? 0.56 : 0.72, z], [0.86, z < 0 ? 0.56 : 0.72, z], 0.1, W.grey)
  b.box(-0.68, 0.68, 0.92, 1.0, -1.85, 1.75, W.pale, { turn: true })
  for (const s of [-1, 1]) { b.box(s * 0.7 - 0.03, s * 0.7 + 0.03, 1, 1.52, -1.85, 1.75, W.blue, { tint: '#d9c9b4' }); b.box(-0.7, 0.7, 1, 1.52, s < 0 ? -1.88 : 1.72, s < 0 ? -1.82 : 1.78, W.blue, { tint: '#d9c9b4' }) }
  b.box(-0.6, 0.6, 1.62, 1.68, -1.75, -1.35, W.pale)
  b.beam([0, 0.72, -1.2], [0, 0.95, -4.4], 0.09, W.grey)
  if (!cover) return
  // The canvas sags between its hoops
  const n = 18, m = 20, pos: number[] = [], index: number[] = []
  for (let i = 0; i <= n; i++) for (let k = 0; k <= m; k++) {
    const t = i / n, a = (k / m) * Math.PI, sag = 0.05 * Math.abs(Math.sin(t * Math.PI * 4)), r = 0.86 - sag, flare = 0.3 * (2 * t - 1) ** 2
    pos.push(-Math.cos(a) * r, 1.45 + Math.sin(a) * (1.28 - sag + flare * 0.3), -1.7 + t * 3.35 + (2 * t - 1) * flare * Math.sin(a))
  }
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const p = i * (m + 1) + k, q = p + m + 1; index.push(p, p + 1, q, p + 1, q + 1, q, p, q, p + 1, p + 1, q, q + 1) }
  const g = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pos, 3)).setIndex(index).toNonIndexed()
  g.computeVertexNormals()
  b.add(g, W.none, { tint: '#d8ccb2', rough: 0.95 })
}

function waterTower(b: Timber) {
  for (const x of [-1.9, 1.9]) for (const z of [-1.9, 1.9]) b.beam([x * 1.25, 0, z * 1.25], [x, 7, z], 0.24, W.grey)
  for (const y of [0, 3.5]) for (const [a, c] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) {
    const k0 = 1.9 * (1.25 - 0.25 * (y / 7)), k1 = 1.9 * (1.25 - 0.25 * ((y + 3.4) / 7))
    b.beam([a[0] * k0, y + 0.2, a[1] * k0], [c[0] * k1, y + 3.4, c[1] * k1], 0.12, W.grey)
    b.beam([c[0] * k0, y + 0.2, c[1] * k0], [a[0] * k1, y + 3.4, a[1] * k1], 0.12, W.grey)
  }
  b.box(-2.5, 2.5, 7, 7.16, -2.5, 2.5, W.dark)
  b.rod(0, 7.16, 0, 2.15, 3.6, W.grey, { tint: '#ffe8cc' }, 28, 2.02)
  for (const y of [7.5, 8.6, 9.7, 10.5]) b.add(new TorusGeometry(2.12, 0.035, 5, 32).rotateX(Math.PI / 2).translate(0, y, 0), W.none, { tint: '#2f2b28', metal: 0.7, rough: 0.5 })
  b.rod(0, 10.76, 0, 2.45, 1.2, W.dark, { tint: '#cdb79f' }, 20, 0.05)
  b.beam([2, 7.6, 0], [3.4, 5.4, 0], 0.16, W.none, { tint: '#3a3532', metal: 0.6 })
}

/** The part of a wind pump that turns. */
function fan() {
  const b = new Timber()
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, m = new Matrix4().makeRotationZ(a).multiply(new Matrix4().makeTranslation(0, 1.05, 0)).multiply(new Matrix4().makeRotationY(0.55))
    b.tilted(new PlaneGeometry(0.34, 1.05), m, W.grey, { tint: '#ffe9d0' })
    b.tilted(new PlaneGeometry(0.34, 1.05).rotateY(Math.PI), m, W.grey, { tint: '#ffe9d0' })
  }
  b.add(new TorusGeometry(1.45, 0.02, 4, 32), W.none, { tint: '#4a4038', metal: 0.5 })
  b.add(new CylinderGeometry(0.12, 0.12, 0.3, 10).rotateX(Math.PI / 2), W.none, { tint: '#3a3532', metal: 0.6 })
  return b
}

/* ------------------------------------------------------------------- the era */

interface Rider { horse: Horse; lane: number; way: 1 | -1; pace: number; hurry: number; cart?: Group; mate?: Horse }

export async function createWest(base: string, people: People): Promise<Era> {
  const rand = seeded(1879), group = new Group(), still = new Group()
  group.position.x = X
  const roles: Traveler[] = ['c2', 'c3', 'c5', 'c6']
  const [sheet, props, stable, signs, ...cast] = await Promise.all([late(`${base}textures/west.webp`, 4), gltf.loadAsync(`${base}models/west.glb`), loadHorses(base), boards(seeded(7)), ...roles.map((r) => loadPerson(base, r))])
  const wood = timber(sheet), solids: Rect[] = [], furniture = new Props([])
  const block = (x: number, z: number, w: number, d: number) => solids.push({ x0: X + x - w / 2, x1: X + x + w / 2, z0: z - d / 2, z1: z + d / 2 })
  const want = (name: PropName, x: number, y: number, z: number, yaw = rand() * 6.3, size = 1) => furniture.want(name, X + x, y, z, yaw, 0, undefined, size)

  /* The town, in pieces of about 60 m, so that what is behind the camera costs nothing */
  const pieces = new Map<string, Timber>()
  const near = (x: number, z: number) => { const key = `${Math.sign(x)}|${Math.floor(z / 60)}`; if (!pieces.has(key)) pieces.set(key, new Timber()); return pieces.get(key)! }
  const plates: BufferGeometry[] = []
  for (const h of TOWN) {
    const x = h.side * FRONT, yaw = -h.side * Math.PI / 2, b = near(x, h.z).at(x, 0, h.z, yaw)
    await breathe()
    house(b, h, rand)
    // The boardwalk in front, with its edge towards the street
    const out = FRONT - STREET, half = h.w / 2 + 0.6
    b.box(-half, half, DECK - 0.08, DECK, 0, out, W.pale, { tint: '#c9b197', turn: true })
    b.box(-half, half, 0, DECK - 0.08, out - 0.14, out - 0.05, W.dark, { tint: '#a08a76', turn: true })
    if (!h.barn) block(h.side * (STREET + 0.2), h.z, 0.7, h.w + 1.2)
    block(h.side * (FRONT + h.d / 2), h.z, h.d + 0.4, h.w)
    if (h.name !== undefined) {
      const eaves = DECK + h.floors * STOREY + 0.25, w = Math.min(h.w * 0.78, 9.5), y = h.barn ? eaves - 2.95 : eaves + 0.92 + (h.top === 'step' ? 0.35 : 0)
      const at = new Matrix4().copy(place(x, y, h.z, yaw)).multiply(new Matrix4().makeTranslation(0, 0, 0.14))
      plates.push(board(h.name, 1, w, w / 8 * 1.12).applyMatrix4(at))
      b.box(-w / 2 - 0.05, w / 2 + 0.05, y - w * 0.072, y + w * 0.072, 0, 0.13, W.none, { tint: h.trim })
    }
    // Life on the boardwalk
    const spot = (u: number) => h.z + u * h.w, along = h.side * (FRONT - 0.75)
    if (!h.barn) {
      const n = rand()
      if (n < 0.5) { want('barrel', along, DECK, spot(0.4)); want('barrel', along + h.side * -0.2, DECK, spot(0.33)); want('crate', along, DECK, spot(-0.36)); want('box', along, DECK, spot(-0.42), 1.5) }
      else { want('bench', along + h.side * 0.35, DECK, spot(0.3), -h.side * Math.PI / 2); want('barrel', along, DECK, spot(-0.42)); want('bucket', along - h.side * 0.5, DECK, spot(-0.34)) }
      if (h.floors === 2) want('rocker', along + h.side * 0.1, DECK, spot(-0.22), -h.side * Math.PI / 2 + 0.3)
      want('lantern', h.side * (FRONT - 0.18), DECK + 2.15, spot(0.5 - 1.2 / h.w), 0, 1.1)
    }
    // Hitching rails
    if (h.floors === 2 || h.name === 1) {
      const rail = near(x, h.z).at(h.side * (STREET - 0.6), 0, h.z, Math.PI / 2)
      for (const s of [-1.6, 1.6]) rail.rod(s, 0, 0, 0.07, 1.05, W.grey)
      rail.beam([-2, 0.95, 0], [2, 0.95, 0], 0.09, W.grey)
      block(h.side * (STREET - 0.6), h.z, 0.4, 4)
    }
  }
  await breathe()
  /* Outside the town */
  const land = new Timber()
  land.at(27, 0, 158); waterTower(land); block(27, 158, 5.4, 5.4)
  // The wind pump and its ranch
  const pump = { x: -33, z: 196 }
  land.at(pump.x, 0, pump.z)
  for (const x of [-1, 1]) for (const z of [-1, 1]) land.beam([x * 1.3, 0, z * 1.3], [x * 0.25, 9.6, z * 0.25], 0.13, W.grey)
  for (const y of [2.4, 4.8, 7.2]) { const k = 1.3 - (y / 9.6) * 1.05; for (const [a, c] of [[[-k, -k], [k, -k]], [[k, -k], [k, k]], [[k, k], [-k, k]], [[-k, k], [-k, -k]]]) land.beam([a[0], y, a[1]], [c[0], y, c[1]], 0.08, W.grey) }
  land.beam([0, 9.8, 0.2], [0, 9.9, -2.6], 0.08, W.none, { tint: '#3a3532', metal: 0.5 })
  land.box(-0.03, 0.03, 9.4, 10.5, -3.6, -2.4, W.painted, { tint: '#d98e6a' })
  block(pump.x, pump.z, 3, 3)
  const mill = fan().mesh(wood)
  mill.position.set(pump.x, 9.8, pump.z + 0.45)
  // Water trough and a corral
  for (const [x, z] of [[-26, 190], [9.6, 72], [-9.6, 22]]) {
    land.at(x, 0, z, x === -26 ? 0 : Math.PI / 2)
    for (const s of [-1, 1]) { land.box(-1.2, 1.2, 0.12, 0.62, s * 0.34 - 0.035, s * 0.34 + 0.035, W.grey, { turn: true }); land.box(s * 1.2 - 0.04, s * 1.2 + 0.04, 0, 0.66, -0.4, 0.4, W.grey) }
    land.box(-1.16, 1.16, 0.44, 0.5, -0.32, 0.32, W.none, { tint: '#26343a', rough: 0.05 })
    block(x, z, x === -26 ? 2.5 : 0.9, x === -26 ? 0.9 : 2.5)
  }
  await breathe()
  const fence = (ax: number, az: number, bx: number, bz: number) => {
    const l = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(l / 2.8))
    land.at(0, 0, 0)
    for (let i = 0; i <= n; i++) land.rod(ax + ((bx - ax) * i) / n, 0, az + ((bz - az) * i) / n, 0.085, 1.42, W.grey, {}, 7)
    for (let i = 0; i < n; i++) for (const y of [0.5, 0.88, 1.24]) { const p = (k: number, dy: number): [number, number, number] => [ax + ((bx - ax) * k) / n, y + dy, az + ((bz - az) * k) / n]; land.beam(p(i, (rand() - 0.5) * 0.07), p(i + 1, (rand() - 0.5) * 0.07), 0.05, W.grey, {}, 0.12) }
    block((ax + bx) / 2, (az + bz) / 2, Math.abs(bx - ax) + 0.4, Math.abs(bz - az) + 0.4)
  }
  fence(-50, 214, -22, 214); fence(-22, 214, -22, 240); fence(-22, 240, -50, 240); fence(-50, 240, -50, 214)
  // A gate over the road
  land.at(0, 0, 146)
  for (const s of [-1, 1]) { land.rod(s * 10.2, 0, 0, 0.24, 7.4, W.logs, { tint: '#e8c9a8' }, 12, 0.19); land.beam([s * 10.2, 5, 0], [s * 8.4, 6.6, 0], 0.18, W.logs); block(s * 10.2, 146, 0.7, 0.7) }
  land.beam([-11.2, 6.75, 0], [11.2, 6.75, 0], 0.32, W.logs, { tint: '#e8c9a8' })
  // Telegraph line
  await breathe()
  const wires: BufferGeometry[] = []
  const poles = [500, 455, 410, 365, 320, 275, 230, 185, -60, -105, -150, -195, -240, -285, -340, -385, -430, -475, -520, -565, -610, -655, -700]
  poles.forEach((z, i) => {
    land.at(19, 0, z)
    land.rod(0, 0, 0, 0.13, 7, W.grey, {}, 8, 0.09)
    land.beam([-0.9, 6.5, 0], [0.9, 6.5, 0], 0.1, W.grey)
    for (const x of [-0.8, 0.8]) land.rod(x, 6.55, 0, 0.035, 0.12, W.none, { tint: '#9fc4b0', rough: 0.1 }, 6)
    block(19, z, 0.4, 0.4)
    const to = poles[i + 1]
    if (to === undefined || z - to > 60) return
    for (const x of [-0.8, 0.8]) wires.push(new TubeGeometry(new CatmullRomCurve3([0, 0.25, 0.5, 0.75, 1].map((t) => new Vector3(19 + x, 6.66 - 3 * t * (1 - t), z + (to - z) * t))), 10, 0.012, 3))
  })
  await breathe()
  // The graveyard on the way out of town
  for (let i = 0; i < 14; i++) {
    const x = -24 - (i % 5) * 3.1 + rand(), z = -84 - Math.floor(i / 5) * 4.4 + rand()
    land.at(x, 0, z, (rand() - 0.5) * 0.4)
    land.box(-0.06, 0.06, 0, 1.15, -0.03, 0.03, W.slate); land.box(-0.36, 0.36, 0.72, 0.86, -0.035, 0.035, W.slate)
    land.add(new SphereGeometry(1, 12, 6).scale(0.5, 0.16, 1).translate(0, 0, 1.1), W.dirt, { tint: '#c9a27c' })
  }
  fence(-42, -76, -20, -76); fence(-20, -76, -20, -98)
  // Rails across the road
  for (let x = -640; x < 640; x += 0.72) { if (Math.abs(x) > 200 && x % 1.5 > 0.8) continue; await breathe(); land.at(x, 0, -312, (rand() - 0.5) * 0.05); land.box(-0.12, 0.12, 0, 0.13, -1.35, 1.35, W.dark, { turn: true }) }
  land.at(0, 0, -312)
  for (const s of [-1, 1]) land.box(-640, 640, 0.1, 0.2, s * 0.74 - 0.04, s * 0.74 + 0.04, W.none, { tint: '#6d5a4c', metal: 0.85, rough: 0.42 })
  land.box(-6, 6, 0.02, 0.17, -0.62, 0.62, W.pale, { tint: '#c9b197' })
  for (const [x, z] of [[7.6, -306.5], [-7.6, -317.5]]) {
    land.at(x, 0, z)
    land.rod(0, 0, 0, 0.08, 3.4, W.painted)
    for (const s of [-1, 1]) land.beam([-0.8, 3.1 - s * 0.5, 0.06 + s * 0.03], [0.8, 3.1 + s * 0.5, 0.06 + s * 0.03], 0.2, W.painted, { tint: '#ffffff' }, 0.04)
    block(x, z, 0.3, 0.3)
  }
  // Wagons that nobody is using
  land.at(-16.5, 0, 28, 0.5); wagon(land, true); block(-16.5, 28, 3.6, 4.6)
  land.at(17, 0, 45, -2.5); wagon(land, false); block(17, 45, 3.6, 4.4)
  land.at(24, 0, 214, 2.1); wagon(land, true); block(24, 214, 4.4, 4)

  for (const b of [...pieces.values(), land]) { await breathe(); still.add(b.mesh(wood)) }
  await breathe()
  const wire = new Mesh(mergeGeometries(wires), world(new MeshStandardMaterial({ color: '#241d18', roughness: 0.6 }), 'wire'))
  still.add(wire)

  const painted = world(new MeshStandardMaterial({ map: signs, roughness: 0.85 }), 'oldsign', { albedo: 'float worn = texture2D(tNoise, vW.zy * 0.16).r; diffuseColor.rgb *= 0.66 + 0.55 * worn;', light: 'reflectedLight.indirectDiffuse *= 0.8;' })
  plates.push(board(12, 4, 6.6, 3.3).applyMatrix4(place(-15.5, 2.9, 168, 0.35)))
  land.at(0, 0, 0)
  const names = new Mesh(mergeGeometries(plates), painted)
  names.receiveShadow = true
  still.add(names)
  const stand = new Timber().at(-15.5, 0, 168, 0.35)
  for (const s of [-1, 1]) stand.box(s * 2.7 - 0.12, s * 2.7 + 0.12, 0, 4.7, -0.3, -0.06, W.grey)
  stand.box(-3.4, 3.4, 1.18, 4.62, -0.07, -0.015, W.pale)
  still.add(stand.mesh(wood))
  block(-15.5, 168, 6.4, 1.6)

  await breathe()
  /* Plants and rocks. The street and the way in stay free. */
  const free = (x: number, z: number, r: number) => Math.abs(x) > 15.5 + r && !(Math.abs(x) < 42 && z > -60 && z < 136) && !solids.some((s) => X + x > s.x0 - r && X + x < s.x1 + r && z > s.z0 - r && z < s.z1 + r) && !(x < -18 && x > -54 && z > 184 && z < 244) && Math.abs(z + 312) > 6
  const scatter = (n: number, r: number, reach: number, put: (x: number, z: number) => void) => { for (let i = 0, k = 0; i < n && k < n * 6; k++) { const x = (rand() - 0.5) * 2 * reach, z = 560 - rand() * 1460; if (!free(x, z, r)) continue; put(x, z); i++ } }
  scatter(260, 0.6, 110, (x, z) => want(pick(['bush', 'rooibos', 'rooibos', 'scrub', 'scrub', 'grass', 'grass'] as const, rand), x, -0.02, z, undefined, 0.8 + rand() * 0.8))
  for (let i = 0; i < 90; i++) { const s = i % 2 ? 1 : -1, z = 560 - rand() * 1460; if (z < 140 && z > -50) continue; want(pick(['grass', 'scrub', 'grass'] as const, rand), s * (9.5 + rand() * 6), 0, z, undefined, 0.6 + rand() * 0.6) }
  await breathe()
  scatter(46, 1.8, 90, (x, z) => { const s = 0.7 + rand() * 1.1; want(pick(['boulder', 'rock'] as const, rand), x, -0.15, z, undefined, s); block(x, z, 2 * s, 2 * s) })
  scatter(90, 0.6, 120, (x, z) => want('stone', x, -0.06, z, undefined, 0.5 + rand() * 1.2))
  scatter(9, 2, 80, (x, z) => { want('log', x, -0.05, z); block(x, z, 1.4, 1.4) })
  await breathe()
  // A line of rocks says where the land ends
  for (let z = 560; z > -900; z -= 7.5) for (const s of [-1, 1]) want(rand() < 0.6 ? 'boulder' : 'rock', s * (98 + rand() * 7), -0.3, z + rand() * 5, undefined, 1.1 + rand() * 1.5)
  const kinds: [number, [number, number, number][]][] = [[5.4, [[1.9, 0.2, 2.1], [2.4, 3.3, 1.5]]], [4.2, [[1.7, 1.9, 1.3]]], [6.6, [[2.2, 0.8, 2.6], [2.7, 3.7, 2.2], [3.3, 2.1, 1.3]]], [2.4, []]], cacti = [true, false].flatMap((fine) => kinds.map(([h, arms]) => saguaro(h, arms, fine)))
  const grown: Matrix4[][] = cacti.map(() => [])
  scatter(120, 1, 330, (x, z) => { const s = 0.8 + rand() * 0.45; grown[Math.floor(rand() * 4) + (Math.abs(x) > 60 ? 4 : 0)].push(place(x, 0, z, rand() * 6.3, s)); if (Math.abs(x) < 95) block(x, z, 0.8, 0.8) })
  for (const [x, z] of [[14, 300], [-15.5, 262], [16.5, 236], [-14.5, 345], [-18, -130], [17, -170]]) { grown[Math.abs(z) % 3].push(place(x, 0, z, z, 1.1)); block(x, z, 0.8, 0.8) }
  cacti.forEach((g, i) => { const m = instanced(g, built, grown[i]); m.castShadow = i < 4; m.receiveShadow = true; m.frustumCulled = false; still.add(m) })

  await breathe()
  /* Ground and mountains */
  const dirt = new Mesh(new PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), world(new MeshStandardMaterial({ roughness: 0.95 }), 'desert', {
    uniforms: { tWest: sheet },
    head: `precision highp sampler2DArray; uniform sampler2DArray tWest; vec2 slope; ${BUMP}
      vec4 soil(vec2 p, float layer) { vec4 a = texture(tWest, vec3(p * 0.45, layer)), b = texture(tWest, vec3(p.yx * 0.131 + 0.3, layer)); return mix(a, b, 0.42); }`,
    albedo: /* glsl */ `
      vec2 p = vW.xz - vec2(${X.toFixed(1)}, 0.0);
      float broad = texture2D(tNoise, p * 0.0037).r, mid = texture2D(tNoise, p * 0.021 + 0.4).r, fine = texture2D(tNoise, p * 0.17).r;
      float town = smoothstep(18.0, 10.0, abs(p.x) + (mid - 0.5) * 6.0) ;
      vec4 packed_ = soil(p, 12.0), rough_ = soil(p, 13.0), sand = soil(p, 14.0);
      vec4 open = mix(rough_, sand, smoothstep(0.4, 0.62, broad + (mid - 0.5) * 0.35));
      vec4 c = mix(open, packed_, town * 0.85);
      float layer = town > 0.5 ? 12.0 : 13.0; const float E = 0.02;
      slope = (vec2(soil(p + vec2(E, 0.0), layer).a, soil(p + vec2(0.0, E), layer).a) - (town > 0.5 ? packed_.a : rough_.a)) / E * 0.045;
      diffuseColor.rgb = c.rgb * mix(vec3(0.93, 0.87, 0.82), vec3(0.8, 0.8, 0.8), town) * (0.68 + 0.5 * mid) * mix(vec3(1.08, 0.93, 0.84), vec3(0.96, 1.0, 1.0), broad);
      // Wagon wheels have cut their lines into the street
      float bend = (texture2D(tNoise, vec2(0.13, p.y * 0.0021)).r - 0.5) * 4.0, ruts = 0.0;
      for (int i = 0; i < 4; i++) {
        float x = p.x - bend * (i < 2 ? 1.0 : 0.6) - (float(i) * 2.9 - 4.35) - (texture2D(tNoise, vec2(float(i) * 0.21, p.y * 0.0034)).r - 0.5) * 2.2;
        ruts += smoothstep(0.15, 0.02, abs(abs(x) - 0.76) + (fine - 0.5) * 0.09) * smoothstep(0.25, 0.6, texture2D(tNoise, vec2(float(i) * 0.37 + 0.1, p.y * 0.013)).r + 0.12);
      }
      ruts = min(ruts, 1.0) * town;
      diffuseColor.rgb *= 1.0 - 0.3 * ruts;
      // Hoof prints and scuffs
      float scuff = smoothstep(0.56, 0.7, fine) * town;
      diffuseColor.rgb *= 1.0 - 0.13 * scuff;`,
    normal: 'float away = length(vViewPosition); normal = bumped(normal, -vViewPosition, slope * smoothstep(70.0, 10.0, away), vW.xz - vec2(3000.0, 0.0)); N = inverseTransformDirection(normal, viewMatrix);',
    light: 'float dry = clamp(dot(N, normalize(vec3(0.0, 1.0, 0.0))), 0.0, 1.0); reflectedLight.indirectDiffuse *= 0.75 + 0.25 * dry; reflectedLight.directSpecular *= 0.3; reflectedLight.indirectSpecular *= 0.3;',
  }))
  dirt.receiveShadow = true
  still.add(dirt)
  await breathe()
  const rocks: BufferGeometry[] = [], around: Parameters<typeof mesa>[] = [
    [-420, -1250, 190, 210, 3], [330, -1500, 150, 260, 11], [40, -2100, 260, 230, 23, 1.6], [-900, -700, 210, 190, 31], [820, -620, 170, 240, 41], [700, 260, 200, 180, 53, 1.3], [-760, 330, 180, 230, 61],
    [-1500, -1900, 420, 300, 71, 1.5], [1500, -2000, 380, 330, 83, 1.4], [-300, 1500, 260, 220, 97, 1.5], [620, 1700, 200, 260, 101], [-1700, 500, 360, 280, 113], [1800, 300, 340, 300, 127],
    // Needles next to the big ones
    [-205, -1080, 26, 150, 131], [520, -1290, 32, 190, 137], [560, -520, 24, 130, 149], [-620, 70, 30, 150, 151],
  ]
  for (const m of around) { await breathe(); rocks.push(mesa(...m)) }
  await breathe()
  const stone = new Mesh(mergeGeometries(rocks), world(new MeshStandardMaterial({ roughness: 0.95 }), 'mesa', {
    uniforms: { tWest: sheet }, air: 0.4,
    head: `precision highp sampler2DArray; uniform sampler2DArray tWest; vec2 slope, face; ${BUMP}
      float cut(vec2 w) { return texture2D(tNoise, vec2(w.x * 0.012, w.y * 0.0016)).r * 13.0 + texture2D(tNoise, vec2(w.x * 0.043, w.y * 0.006)).g * 3.4 + texture2D(tNoise, vec2(0.71, w.y * 0.05)).g * 2.2; }`,
    albedo: /* glsl */ `
      vec3 flat_ = normalize(cross(dFdx(vW), dFdy(vW)));
      float steep = 1.0 - smoothstep(0.35, 0.75, abs(flat_.y));
      vec2 wall = abs(flat_.x) > abs(flat_.z) ? vW.zy : vW.xy;
      float warp = texture2D(tNoise, wall * 0.0016).r * 26.0, y = vW.y + warp;
      float band = texture2D(tNoise, vec2(0.37, y * 0.011)).r, thin = texture2D(tNoise, vec2(0.71, y * 0.052)).g, crack = texture2D(tNoise, vec2(wall.x * 0.03, wall.y * 0.0035)).r;
      float grit = texture(tWest, vec3(wall * 0.05, 15.0)).g, loose = texture(tWest, vec3(vW.xz * 0.04, 13.0)).g;
      vec3 rock = mix(vec3(0.47, 0.19, 0.1), vec3(0.72, 0.4, 0.23), band) * (0.62 + 0.55 * thin);
      rock = mix(rock, vec3(0.78, 0.6, 0.44), smoothstep(0.62, 0.7, band) * 0.55);
      rock *= (0.5 + 0.75 * smoothstep(0.25, 0.6, crack)) * (0.6 + 1.1 * grit);
      float gully = texture2D(tNoise, vec2(atan(flat_.x, flat_.z) * 1.7 + vW.y * 0.0012, vW.y * 0.0012)).r, patches = texture2D(tNoise, vW.xz * 0.006).r;
      vec3 scree = mix(vec3(0.56, 0.3, 0.17), vec3(0.62, 0.42, 0.27), patches) * (0.5 + 1.2 * loose) * (0.55 + 0.8 * gully);
      scree = mix(scree, vec3(0.2, 0.17, 0.08), 0.55 * smoothstep(0.62, 0.7, texture2D(tNoise, vW.xz * 0.021).g) * smoothstep(120.0, 20.0, vW.y));
      diffuseColor.rgb = mix(scree, rock, steep);
      face = wall;
      slope = steep * (vec2(cut(wall + vec2(1.2, 0.0)), cut(wall + vec2(0.0, 1.2))) - cut(wall)) / 1.2;`,
    normal: 'normal = bumped(normal, -vViewPosition, slope, face); N = inverseTransformDirection(normal, viewMatrix);',
    light: 'reflectedLight.directSpecular *= 0.2; reflectedLight.indirectSpecular *= 0.2;',
  }))
  stone.frustumCulled = false
  still.add(stone)
  await breathe()

  // Every model that stands around is placed with its real position already
  const things = furniture.fill(props.scene)
  things.position.x = -X
  still.add(things)
  await breathe()
  group.add(still, mill)

  /* ---------------------------------------------------------- who lives here */
  const life = new Group()
  life.position.x = -X
  group.add(life)
  const HATS = ['#3a2a1e', '#c9ae84', '#1f1b19', '#8a6a48', '#d8c9a8']
  const cowboy = (i: number) => {
    const p = people.guest(roles[i % roles.length], cast[i % roles.length])
    p.wear('Head', hat(HATS[i % HATS.length], 0.95 + (i % 3) * 0.05), 0.125, 0.015)
    p.y = 0
    life.add(p.object)
    return p
  }
  let n = 0
  const folk: { who: Person; doing: string }[] = []
  const post = async (x: number, z: number, yaw: number, doing: string, y = DECK) => { await breathe(); const who = cowboy(n++); who.y = y; who.place(X + x, z, yaw); who.play(doing); folk.push({ who, doing }) }
  await post(-12.3, 84.5, -0.4, 'talk'); await post(-12.7, 86, 2.6, 'idle'); await post(-12.6, 76.6, -1.4, 'look'); await post(12.4, 111, 1.4, 'idle'); await post(12.6, 74.6, 1.6, 'look'); await post(-12.6, 43, -1.6, 'idle')
  await post(12.2, 27.6, 0.5, 'talk'); await post(12.8, 26.2, 3.3, 'idle'); await post(-12.4, 14.6, -1.2, 'look'); await post(-19, 206, -2, 'idle', 0); await post(21.6, 211, 1.2, 'look', 0); await post(12.4, -25, 1.6, 'idle'); await post(-12.5, 116.5, -1.7, 'talk')

  const herd: { horse: Horse; still: 'idle' | 'graze' }[] = [], add = (stable: Stable, coat: 'brown' | 'light', size = 1) => { const h = new Horse(coat, stable, size); life.add(h.object); return h }
  for (const [x, z, yaw, coat, still] of [
    [-9.0, 81, Math.PI / 2 - 0.1, 'brown', 'idle'], [-9.0, 78.9, Math.PI / 2 + 0.12, 'light', 'idle'], [9.0, 113, -Math.PI / 2 + 0.1, 'brown', 'idle'], [-9.0, 13, Math.PI / 2, 'light', 'idle'], [9.0, 31, -Math.PI / 2 - 0.1, 'brown', 'idle'],
    [-34, 222, 2.2, 'brown', 'graze'], [-41, 231, 0.4, 'light', 'graze'], [-29, 233, -1.2, 'brown', 'idle'], [-46, 220, 1.7, 'light', 'graze'],
  ] as const) { await breathe(); const h = add(stable, coat, 0.97 + rand() * 0.06); h.place(X + x, z, yaw); h.speed = 0; herd.push({ horse: h, still }); if (Math.abs(x) < 20) block(x, z, 2.4, 0.9) }

  const riders: Rider[] = []
  for (const [lane, z, way, pace, coat] of [[4.2, 60, -1, 1.5, 'brown'], [-4.4, -20, 1, 1.4, 'light'], [6.6, -130, -1, 3.2, 'light'], [-6.4, 250, 1, 3.4, 'brown'], [-3.8, 130, 1, 1.5, 'brown']] as const) {
    await breathe()
    const horse = add(stable, coat)
    horse.place(X + lane, z, way < 0 ? 0 : Math.PI)
    horse.rider = cowboy(n++)
    riders.push({ horse, lane, way, pace, hurry: 0 })
  }
  await breathe()
  // Two horses and a covered wagon
  {
    const cart = new Group(), b = new Timber(), horse = add(stable, 'brown'), mate = add(stable, 'light')
    wagon(b, true)
    cart.add(b.mesh(wood))
    life.add(cart)
    horse.place(X + 5.4, -190, 0)
    const who = cowboy(n++)
    cart.userData.who = who
    riders.push({ horse, mate, cart, lane: 5.4, way: 1, pace: 1.3, hurry: 0 })
  }

  const weeds = new InstancedMesh(tumbleweed(rand), built, 7), roll = Array.from({ length: 7 }, (_, i) => ({ x: -40 + i * 13, z: 180 - i * 55, a: i, v: 2 + rand() * 2.4, s: 0.7 + rand() * 0.6 }))
  weeds.frustumCulled = false
  weeds.castShadow = true
  group.add(weeds)

  const boxes = solids.map((s): P2[] => [[s.x0, s.z0], [s.x1, s.z0], [s.x1, s.z1], [s.x0, s.z1]]), close: P2[][] = []
  const spin = new Quaternion(), m = new Matrix4(), axis = new Vector3(0, 0, 1), scale = new Vector3(), at = new Vector3(), body: Pose = { x: 0, z: 0, yaw: 0 }
  const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
  return {
    id: 'past', year: 1879, look: 6, group, still,
    ground: [{ x0: X - 96, x1: X + 96, z0: -880, z1: 548 }],
    box: { x0: X - 330, x1: X + 330, z0: -560, z1: 420, top: 40 },
    start: { x: X + 1, z: 392, yaw: 0 }, stop: { x: X + 1, z: -330, yaw: 0 },
    solids, close,
    update(dt, time, car, speed, eye) {
      close.length = 0
      for (let i = 0; i < solids.length; i++) { const s = solids[i]; if (car.x > s.x0 - 8 && car.x < s.x1 + 8 && car.z > s.z0 - 8 && car.z < s.z1 + 8) close.push(boxes[i]) }
      furniture.update(eye)
      mill.rotation.z = time * 1.1
      for (const { who } of folk) {
        const d = Math.hypot(who.x - eye.x, who.z - eye.z)
        who.object.visible = d < 170
        if (d < 170) who.update(dt)
      }
      for (const { horse, still } of herd) { const d = Math.hypot(horse.x - eye.x, horse.z - eye.z); horse.object.visible = d < 240; if (d < 240) horse.update(dt, still) }
      for (const r of riders) {
        const { horse } = r, dx = car.x - horse.x, dz = car.z - horse.z, gap = Math.hypot(dx, dz), ahead = -Math.sin(car.yaw) * -dx + -Math.cos(car.yaw) * -dz
        // A loud steel box with no horse in front of it: everybody makes room
        const scared = gap < 34 && ahead > -4 && Math.abs(speed) > 5
        r.hurry = scared ? 1 : Math.max(0, r.hurry - dt * 0.35)
        if (horse.z > 330) r.way = -1
        if (horse.z < -290) r.way = 1
        const side = r.cart ? r.lane : r.lane + Math.sign(horse.x - X || 1) * r.hurry * 3.2, off = (X + side) - horse.x, want = (r.way < 0 ? 0 : Math.PI) + Math.max(-0.6, Math.min(0.6, off * 0.25)) * r.way
        horse.yaw += Math.max(-1.4 * dt, Math.min(1.4 * dt, turnTo(horse.yaw, want)))
        const blockd = gap < 7 && ahead < 0 && Math.abs(speed) < 3 && Math.sign(dz) === r.way && Math.abs(dx) < 2.6
        const go = blockd ? 0 : r.pace + r.hurry * (r.cart ? 1.6 : 6.5)
        horse.speed += Math.max(-5 * dt, Math.min(4 * dt, go - horse.speed))
        const seen = Math.hypot(horse.x - eye.x, horse.z - eye.z) < 260
        horse.object.visible = seen
        if (horse.rider) horse.rider.object.visible = seen
        horse.update(dt)
        body.x = horse.x; body.z = horse.z; body.yaw = horse.yaw
        if (r.cart && r.mate) {
          const c = Math.cos(horse.yaw), s = Math.sin(horse.yaw), who = r.cart.userData.who as Person
          r.mate.place(horse.x + c * 1.35, horse.z - s * 1.35, horse.yaw)
          r.mate.speed = horse.speed
          r.mate.update(dt)
          r.cart.position.set(horse.x + c * 0.68 + s * 4.3, 0, horse.z - s * 0.68 + c * 4.3)
          r.cart.rotation.y = horse.yaw
          r.cart.visible = r.mate.object.visible = who.object.visible = seen
          who.y = 1.68 - 0.55
          who.play('sit')
          who.place(r.cart.position.x - s * 1.6, r.cart.position.z - c * 1.6, horse.yaw)
          who.update(dt)
          if (gap < 14) close.push(corners({ x: r.cart.position.x, z: r.cart.position.z, yaw: horse.yaw }, 0.95, 5.4, 1.9))
        } else if (gap < 14) close.push(corners(body, 0.34, 1.35, 1.0))
      }
      roll.forEach((w, i) => {
        const gust = 0.6 + 0.6 * Math.sin(time * 0.35 + i * 2)
        w.x += w.v * gust * dt
        w.a -= (w.v * gust * dt) / (0.46 * w.s)
        if (w.x > 70) { w.x = -70; w.z = eye.z - 20 - (i * 37) % 160 }
        const hop = Math.abs(Math.sin(w.a * 0.5 + i)) * 0.16 * gust
        weeds.setMatrixAt(i, m.compose(at.set(w.x, 0.44 * w.s + hop, w.z), spin.setFromAxisAngle(axis, w.a), scale.setScalar(w.s)))
      })
      weeds.instanceMatrix.needsUpdate = true
    },
  }
}

export const DUST = new Color('#c79a6b')
