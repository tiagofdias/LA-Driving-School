import { CylinderGeometry, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SphereGeometry, TorusGeometry, type BufferGeometry, type Material } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Builder, canvas, fitText, place, printed, seeded } from './build'
import { FLOOR, T, tile, Walls, type Facades, facadeMaterial } from './buildings'
import { KERB } from './ground'
import { DONUT, RECORDS, type Rect } from './map'
import { world } from './materials'

/* ---------------------------------------------------------------- downtown */

export function block(walls: Walls, x: number, z: number, w: number, d: number, y0: number, y1: number, layer: number, tint: number[], id: number) {
  const c = [[x - w, z + d], [x + w, z + d], [x + w, z - d], [x - w, z - d]], [wide, storeys] = tile(layer)
  c.forEach((a, i) => { const b = c[(i + 1) % 4]; walls.quad(a[0], a[1], b[0], b[1], y0, y1, ((i % 2 ? d : w) * 2) / wide, (y1 - y0) / FLOOR / storeys, layer, tint, id) })
}

/** A few that the model of downtown does not have, or not in this detail. `slope` is the height of the hills. */
export function skyline(facades: Facades, slope: (x: number, z: number) => number) {
  const walls = new Walls(), b = new Builder(), pale = '#d9d2c4', stone = [2, 1.9, 1.7]
  const roof = (x: number, z: number, r: number, y: number, sides: number, color = '#8b8780') => b.add(new CylinderGeometry(r, r, 0.6, sides).translate(x, y, z), color)

  // City Hall: white stone, a tower on wide shoulders, a pyramid for a hat
  {
    const x = 330, z = -1010
    block(walls, x, z, 44, 20, -6, 30, T.slab, stone, 903); block(walls, x, z, 24, 18, 30, 46, T.slab, stone, 903)
    block(walls, x, z, 13, 13, 46, 122, T.slab, [2.3, 2.2, 2], 903)
    roof(x, z, 44, 30.2, 4, pale)
    b.box(x - 44, x + 44, 29.6, 31, z - 20, z + 20, pale); b.box(x - 24, x + 24, 45.6, 47, z - 18, z + 18, pale); b.box(x - 13.6, x + 13.6, 121, 124, z - 13.6, z + 13.6, pale)
    // A temple of columns under the pyramid
    for (const s of [-1, 1]) for (let i = -3; i <= 3; i++) { b.box(x + i * 3.4 - 0.7, x + i * 3.4 + 0.7, 124, 136, z + s * 11 - 0.7, z + s * 11 + 0.7, pale); b.box(x + s * 11 - 0.7, x + s * 11 + 0.7, 124, 136, z + i * 3.4 - 0.7, z + i * 3.4 + 0.7, pale) }
    b.box(x - 9, x + 9, 124, 136, z - 9, z + 9, '#b9b2a4'); b.box(x - 12.4, x + 12.4, 136, 139, z - 12.4, z + 12.4, pale)
    for (let i = 0; i < 7; i++) b.box(x - 11 + i * 1.45, x + 11 - i * 1.45, 139 + i * 2.6, 141.6 + i * 2.6, z - 11 + i * 1.45, z + 11 - i * 1.45, pale)
    b.rod(x, 157, z, 0.7, 7, '#ffdf9b', { glow: 1.2 }, 8, 0.3)
  }
  // The observatory looks down on all of it from its ledge
  const g = new Group()
  {
    const o = new Builder(), copper = { rough: 0.45, metal: 0.55 }, white = '#efe9dc'
    o.box(-34, 34, -30, 9, -9, 9, white); o.box(-13, 13, -30, 13, -12, 14, white); o.box(-42, 42, -46, -2, -14, 18, '#8d7a58')
    for (const [x, r, y] of [[0, 11, 13], [-30, 6.4, 9], [30, 6.4, 9]]) {
      o.add(new CylinderGeometry(r * 1.04, r * 1.04, 4, 24).translate(x, y + 1.6, 0), white)
      o.add(new SphereGeometry(r, 24, 10, 0, 6.2832, 0, Math.PI / 2).translate(x, y + 3.6, 0), '#4f8f7c', copper)
    }
    for (let i = -8; i <= 8; i++) if (Math.abs(i) > 3) o.box(i * 3.8 - 0.8, i * 3.8 + 0.8, 1.5, 7, 9, 9.3, '#ffe3a8', 0.35)
    const m = o.mesh(far)
    m.scale.setScalar(1.9)
    m.rotation.y = -0.16
    m.position.set(335, slope(335, -1390) + 9, -1390)
    g.add(m)
  }
  g.add(walls.mesh(facadeMaterial(facades, 0.42)), b.mesh(far))
  return g
}
/** The glass crown on the tallest tower, which glows at night. */
export function crown(x: number, y: number, z: number, r: number) {
  const b = new Builder(), pale = '#d9d2c4'
  b.add(new CylinderGeometry(r + 1.6, r + 1.6, 4, 28).translate(x, y + 2, z), pale)
  b.add(new CylinderGeometry(r - 1, r, 13, 28, 1, true).translate(x, y + 9, z), '#cfe4ee', { rough: 0.12, metal: 0.5, glow: 0.16 })
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; b.beam([x + Math.sin(a) * (r + 0.1), y + 3, z + Math.cos(a) * (r + 0.1)], [x + Math.sin(a) * (r - 0.9), y + 17, z + Math.cos(a) * (r - 0.9)], 0.5, pale) }
  return b.mesh(far)
}
/** Plain shapes far away: the same paint as nearby, seen through less haze. */
const far: Material = world(new MeshStandardMaterial({ roughness: 0.8 }), 'far-built', {
  air: 0.42, dry: true, both: 'varying vec3 vC; varying vec4 vFx;', vertexHead: 'attribute vec3 aColor; attribute vec4 aFx;', vertex: 'vC = aColor; vFx = aFx;',
  albedo: 'diffuseColor.rgb = vC;', surface: 'roughnessFactor = vFx.z; metalnessFactor = vFx.w;', light: 'totalEmissiveRadiance += vC * vFx.x * (0.2 + 2.0 * uNight);',
})

/* ------------------------------------------------------------- on the street */

const STARS = ['Full Stop', 'Mirror Checker', 'Smooth Braker', 'Parallel Parker', 'Shoulder Check', 'Seat Belt', 'Zipper Merger', 'Three-Point Turner', 'Both Hands', 'First Try', 'Patient Yielder', 'Your Name Here']

/** Pink stars in the pavement, for the things that make a driver famous. */
function walkOfFame() {
  const W = 512, map = canvas(W * 4, W * 3, (c) => STARS.forEach((name, i) => {
    const x = (i % 4) * W, y = Math.floor(i / 4) * W, rand = seeded(40 + i)
    c.fillStyle = '#2b2c30'; c.fillRect(x, y, W, W)
    for (let k = 0; k < 900; k++) { c.fillStyle = ['#3d3e43', '#1d1e21', '#55565c'][k % 3]; c.fillRect(x + rand() * W, y + rand() * W, 2 + rand() * 3, 2 + rand() * 3) }
    const star = (r: number) => { c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, s = k % 2 ? r * 0.44 : r; c.lineTo(x + W / 2 + Math.cos(a) * s, y + W * 0.53 + Math.sin(a) * s) } c.closePath(); c.fill() }
    c.fillStyle = '#c89b4a'; star(246)
    c.fillStyle = '#d98a86'; star(232)
    c.fillStyle = '#f0c878'; c.textAlign = 'center'
    fitText(c, name, x + W / 2, y + W * 0.5, 236, 54, 800)
    // A little steering wheel, where others have a film camera
    c.strokeStyle = '#f0c878'; c.lineWidth = 9
    c.beginPath(); c.arc(x + W / 2, y + W * 0.63, 34, 0, 7); c.moveTo(x + W / 2 - 34, y + W * 0.63); c.lineTo(x + W / 2 + 34, y + W * 0.63); c.moveTo(x + W / 2, y + W * 0.63); c.lineTo(x + W / 2, y + W * 0.63 + 34); c.stroke()
  }))
  const parts: BufferGeometry[] = []
  let n = 0
  for (const s of [-1, 1]) for (let z = -222; z > -388; z -= 6.5) {
    if (Math.abs(z + 260) < 6 || (s > 0 && z < -280 && z > -312)) continue
    const i = n++ % STARS.length, g = new PlaneGeometry(1.7, 1.7), uv = g.getAttribute('uv')
    for (let k = 0; k < 4; k++) uv.setXY(k, ((i % 4) + uv.getX(k)) / 4, 1 - (Math.floor(i / 4) + 1 - uv.getY(k)) / 3)
    parts.push(g.rotateX(-Math.PI / 2).applyMatrix4(place(s * 13.1, KERB + 0.012, z, s > 0 ? -Math.PI / 2 : Math.PI / 2)))
  }
  const m = new Mesh(mergeGeometries(parts), printed(map, 0.05))
  m.receiveShadow = true
  return m
}

/** Thirteen round floors stacked like records on a player, with a needle on top. */
function records(solids: Rect[]) {
  const { x, z, r } = RECORDS, b = new Builder(), white = '#efece4'
  solids.push({ x0: x - r, x1: x + r, z0: z - r, z1: z + r })
  b.add(new CylinderGeometry(r * 1.02, r * 1.06, 4.4, 48).translate(x, 2.2, z), '#d8d2c4')
  b.add(new CylinderGeometry(r * 0.93, r * 0.93, 44, 48).translate(x, 24, z), '#33434d', { rough: 0.08, metal: 0.6 })
  for (let i = 0; i < 12; i++) {
    const y = 4.6 + i * 3.35
    b.add(new CylinderGeometry(r * 1.07, r * 1.07, 0.42, 48).translate(x, y, z), white)
    b.add(new CylinderGeometry(r * 0.96, r * 0.96, 0.9, 48).translate(x, y + 0.55, z), '#cfcabd')
    // Fins that keep the sun out, one row per floor
    for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; b.at(x + Math.sin(a) * r * 1.01, y, z + Math.cos(a) * r * 1.01, a); b.box(-0.05, 0.05, 0.2, 3.2, -0.5, 0.5, white) }
    b.home()
  }
  b.add(new CylinderGeometry(r * 1.07, r * 1.07, 0.5, 48).translate(x, 44.9, z), white)
  b.add(new CylinderGeometry(r * 0.5, r * 0.55, 3, 32).translate(x, 46.6, z), white)
  for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; b.beam([x + Math.sin(a) * 2.6, 48, z + Math.cos(a) * 2.6], [x, 66, z], 0.11, '#c9ccd0') }
  b.rod(x, 48, z, 0.12, 22, '#c9ccd0'); b.add(new SphereGeometry(0.4, 12, 8).translate(x, 70, z), '#ff3a2a', 3)
  return b.mesh()
}

/** A drive-in with a doughnut nobody can miss. */
function donuts(solids: Rect[]) {
  const { x0, x1, z0, z1 } = DONUT, g = new Group(), b = new Builder(), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, H = 3.7
  solids.push(DONUT)
  b.box(x0, x1, 0, 0.9, z0, z1, '#8c4a34'); b.box(x0 + 0.1, x1 - 0.1, 0.9, 2.9, z0 + 0.1, z1 - 0.1, '#2a2521', { rough: 0.08, metal: 0.3 })
  for (let i = 0; i <= 6; i++) { const x = x0 + ((x1 - x0) * i) / 6; for (const z of [z0, z1]) b.box(x - 0.07, x + 0.07, 0.9, 2.9, z - 0.07, z + 0.07, '#a9a18f') }
  for (let i = 0; i <= 6; i++) { const z = z0 + ((z1 - z0) * i) / 6; for (const x of [x0, x1]) b.box(x - 0.07, x + 0.07, 0.9, 2.9, z - 0.07, z + 0.07, '#a9a18f') }
  b.box(x0 - 1.1, x1 + 1.1, 2.9, H, z0 - 1.1, z1 + 1.1, '#cfc3a8'); b.box(x0 - 1.14, x1 + 1.14, 2.94, 3.02, z0 - 1.14, z1 + 1.14, '#7d3527')
  for (const s of [-1.6, 1.6]) b.beam([cx + s, H, cz], [cx + s * 1.5, H + 2.2, cz], 0.2, '#8d9298')
  const ring = new Builder(), R = 3.9, r = 1.75, mid = H + 5.7
  // Plywood and plaster over a steel frame, painted like dough, and out in the weather since 1953
  const dough = new TorusGeometry(R, r, 40, 120), p = dough.getAttribute('position')
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], a = Math.atan2(y, x), d = Math.hypot(x, y), k = 1 + 0.012 * Math.sin(a * 7 + z * 2) + 0.01 * Math.sin(a * 19 + d * 5)
    p.setXYZ(i, x * k, y * k, z * (0.94 + 0.02 * Math.sin(a * 11)))
  }
  dough.computeVertexNormals()
  ring.add(dough, '#9a5f30', { rough: 0.72 })
  // The pale line where it rose above the oil, and the posts that hold it
  const line = new TorusGeometry(R + r * 0.985, 0.13, 8, 120); line.scale(1, 1, 3.2)
  ring.add(line, '#c79a63', { rough: 0.8 })
  const inner = new TorusGeometry(R - r * 0.985, 0.1, 8, 90); inner.scale(1, 1, 3.2)
  ring.add(inner, '#b98a55', { rough: 0.8 })
  // On its own, because it may come off
  const loose = ring.mesh()
  loose.name = 'donut'
  loose.position.set(cx, mid, cz)
  loose.rotation.y = -Math.PI / 5
  g.add(b.mesh(), loose)
  const sign = printed(canvas(1024, 150, (c) => { c.fillStyle = '#d6cbb0'; c.fillRect(0, 0, 1024, 150); c.fillStyle = '#8a2b1f'; c.textAlign = 'center'; fitText(c, 'Angel Donuts', 512, 116, 960, 122, 850) }), 1)
  for (const [x, z, yaw] of [[x0 - 1.12, cz, -Math.PI / 2], [cx, z1 + 1.12, 0]]) { const m = new Mesh(new PlaneGeometry(5.2, 0.76), sign); m.position.set(x, 3.32, z); m.rotation.y = yaw; g.add(m) }
  return g
}

/** Paint on the bare walls beside the school and LA Customs, as on half the car parks downtown. */
function murals() {
  const W = 1024, H = 512, rand = seeded(31), g = new Group()
  /** Thin the paint out, so the wall looks as old as its neighbors. */
  const wear = (c: CanvasRenderingContext2D) => {
    // Decades of sun have bleached it
    c.fillStyle = 'rgba(158,132,112,0.36)'; c.fillRect(0, 0, W, H)
    for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rand() < 0.5 ? '40,28,30' : '205,190,170'},${0.02 + rand() * 0.07})`; const w = 4 + rand() * 26; c.fillRect(rand() * W, Math.floor(rand() * 52) * 10, w, 9) }
    // Where the paint came off, the bricks show
    for (let i = 0; i < 46; i++) { const x = rand() * W, y = rand() < 0.6 ? H - rand() ** 2 * 200 : rand() * H; for (let k = 0; k < 10; k++) { c.fillStyle = `rgba(${rand() < 0.5 ? '122,92,76' : '140,112,94'},${0.3 + rand() * 0.4})`; c.fillRect(x + (rand() - 0.5) * 70, Math.floor((y + (rand() - 0.5) * 50) / 10) * 10, 8 + rand() * 22, 9) } }
    // Rain runs down from the edge of the roof
    for (let i = 0; i < 60; i++) { const x = rand() * W, h = 40 + rand() * 260, run = c.createLinearGradient(0, 0, 0, h); run.addColorStop(0, 'rgba(38,30,28,0.22)'); run.addColorStop(1, 'rgba(38,30,28,0)'); c.fillStyle = run; c.fillRect(x, 0, 2 + rand() * 12, h) }
  }
  const palm = (c: CanvasRenderingContext2D, x: number, y: number, h: number, lean: number) => {
    c.strokeStyle = c.fillStyle = '#1d1233'; c.lineWidth = h * 0.035; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * 0.2, y - h * 0.6, x + lean, y - h); c.stroke()
    for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.02 + (i / 8) * 0.96), r = h * 0.34, ex = x + lean + Math.cos(a) * r, ey = y - h + Math.sin(a) * r * 0.55 + r * 0.42; c.beginPath(); c.moveTo(x + lean, y - h); c.quadraticCurveTo(x + lean + Math.cos(a) * r * 0.6, y - h + Math.sin(a) * r * 0.9 - r * 0.12, ex, ey); c.quadraticCurveTo(x + lean + Math.cos(a) * r * 0.5, y - h + Math.sin(a) * r * 0.5, x + lean, y - h); c.fill() }
  }
  const drive = canvas(W, H, (c) => {
    const sky = c.createLinearGradient(0, 0, 0, 330)
    for (const [k, color] of [[0, '#2b2a73'], [0.45, '#c2407f'], [0.8, '#ff8a4c'], [1, '#ffc65a']] as const) sky.addColorStop(k, color)
    c.fillStyle = sky; c.fillRect(0, 0, W, H)
    // The sun, cut into bands towards the horizon
    c.save(); c.beginPath(); c.arc(512, 300, 150, 0, 7); c.clip(); c.fillStyle = '#ffe27a'; c.fillRect(300, 100, 424, 400); c.fillStyle = '#f2694f'; for (let i = 0; i < 7; i++) c.fillRect(300, 222 + i * 17, 424, 2 + i * 1.6); c.restore()
    c.fillStyle = '#4b2466'; c.beginPath(); c.moveTo(0, 330); for (let x = 0; x <= W; x += 16) c.lineTo(x, 300 - 26 * Math.sin(x / 90) - 14 * Math.sin(x / 37 + 1) - Math.abs(x - 512) * 0.07); c.lineTo(W, 330); c.fill()
    c.fillStyle = '#2a1746'; c.fillRect(0, 326, W, 190)
    // A road to the horizon
    c.fillStyle = '#3a3546'; c.beginPath(); c.moveTo(500, 326); c.lineTo(524, 326); c.lineTo(880, H); c.lineTo(144, H); c.fill()
    c.fillStyle = '#ffcf3f'; for (const [u, v] of [[-1, -0.35], [0.35, 1]]) { c.beginPath(); c.moveTo(512 + u, 326); c.lineTo(512 + v, 326); c.lineTo(512 + v * 17, H); c.lineTo(512 + u * 17, H); c.fill() }
    for (const [x, y, h, lean] of [[70, 420, 300, 24], [170, 380, 210, -10], [872, 380, 220, 12], [962, 430, 320, -26]]) palm(c, x, y, h, lean)
    c.textAlign = 'center'; c.fillStyle = '#1d1233'; fitText(c, 'Learn to drive in LA', 516, 116, 620, 92, 850); c.fillStyle = '#fff3da'; fitText(c, 'Learn to drive in LA', 512, 111, 620, 92, 850)
    wear(c)
  })
  const built = canvas(W, H, (c) => {
    c.fillStyle = '#14131c'; c.fillRect(0, 0, W, H)
    ;['#ff4f8b', '#ff8a3d', '#ffd23f', '#2ec4b6', '#3a86ff'].forEach((color, i) => { c.fillStyle = color; c.beginPath(); c.moveTo(0, 470 - i * 34); c.lineTo(360, 470 - i * 34); c.lineTo(620, 210 - i * 34); c.lineTo(W, 210 - i * 34); c.lineTo(W, 236 - i * 34); c.lineTo(632, 236 - i * 34); c.lineTo(372, 496 - i * 34); c.lineTo(0, 496 - i * 34); c.fill() })
    c.fillStyle = '#fff3da'; c.textAlign = 'left'; fitText(c, 'Built', 50, 170, 420, 180, 850); c.textAlign = 'right'; fitText(c, 'in LA', 984, 440, 420, 190, 850)
    wear(c)
  })
  // The whole wall next to the school, the first thing everybody sees: the city at dusk, without a word on it
  const dusk = canvas(2048, 896, (c) => {
    const sky = c.createLinearGradient(0, 0, 0, 720)
    for (const [k, color] of [[0, '#231f63'], [0.3, '#6a2f83'], [0.58, '#d0487c'], [0.82, '#ff8a4c'], [1, '#ffc65a']] as const) sky.addColorStop(k, color)
    c.fillStyle = sky; c.fillRect(0, 0, 2048, 896)
    c.save(); c.beginPath(); c.arc(940, 560, 210, 0, 7); c.clip(); c.fillStyle = '#ffe58a'; c.fillRect(700, 300, 480, 520); c.fillStyle = '#f0705a'; for (let i = 0; i < 9; i++) c.fillRect(700, 500 + i * 25, 480, 3 + i * 1.9); c.restore()
    const hills = (color: string, y: number, high: number, k: number) => { c.fillStyle = color; c.beginPath(); c.moveTo(0, 896); for (let x = 0; x <= 2048; x += 16) c.lineTo(x, y - high * (0.6 + 0.4 * Math.sin(x / 210 + k) + 0.22 * Math.sin(x / 74 + k * 3))); c.lineTo(2048, 896); c.fill() }
    hills('#8f3a78', 680, 90, 1)
    hills('#5b2a6e', 720, 60, 4)
    // Downtown, with a few lights on
    const tower = (x: number, w: number, h: number) => {
      c.fillStyle = '#2f1a52'; c.fillRect(x, 760 - h, w, h)
      c.fillStyle = '#ffcf6a'; for (let wy = 772 - h; wy < 744; wy += 15) for (let wx = x + 7; wx < x + w - 8; wx += 13) if (rand() < 0.3) c.fillRect(wx, wy, 6, 8)
    }
    for (const [x, w, h] of [[1180, 60, 150], [1232, 74, 250], [1300, 58, 330], [1352, 80, 220], [1424, 66, 390], [1484, 72, 270], [1550, 60, 340], [1606, 90, 190], [1690, 70, 130], [610, 70, 90], [690, 56, 130]]) tower(x, w, h)
    c.fillStyle = '#1d1233'; c.fillRect(0, 752, 2048, 144)
    for (const [x, h, lean] of [[90, 560, 30], [215, 430, -18], [372, 640, 26], [520, 470, 22], [770, 400, -16], [1130, 520, 20], [1800, 620, -30], [1930, 480, 22]]) palm(c, x, 762, h, lean)
    c.save(); c.scale(2, 1.75); wear(c); c.restore()
  })
  // Lamps on the edge of the roof light them at night
  for (const [map, x, y, z, w, yaw] of [[drive, 45, 7.3, -78.05, 24, Math.PI], [built, 33, 16.6, -307.95, 24, 0], [dusk, 41.5, 11.4, -141.94, 50, 0]] as const) {
    const m = new Mesh(new PlaneGeometry(w, (w * map.image.height) / map.image.width), printed(map, 0.35))
    m.position.set(x, y, z); m.rotation.y = yaw; m.receiveShadow = true
    g.add(m)
  }
  return g
}

export function landmarks(solids: Rect[]) {
  const g = new Group()
  g.add(walkOfFame(), records(solids), donuts(solids), murals())
  return g
}
