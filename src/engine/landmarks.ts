import { CylinderGeometry, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SphereGeometry, TorusGeometry, type BufferGeometry, type Material } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Builder, canvas, fitText, place, printed, seeded } from './build'
import { FLOOR, T, tile, Walls, type Facades, facadeMaterial } from './buildings'
import { KERB } from './ground'
import { DONUT, RECORDS, type Rect } from './map'
import { world } from './materials'

/* ---------------------------------------------------------------- downtown */

/** Walls that run around a point. `flat` turns the first corner, so four sides make a box. */
function ring(walls: Walls, x: number, z: number, r: number, sides: number, y0: number, y1: number, layer: number, tint: number[], id: number, flat = 0) {
  const at = (i: number) => { const a = flat - (i / sides) * Math.PI * 2; return [x + Math.sin(a) * r, z + Math.cos(a) * r] }
  const [wide, storeys] = tile(layer), step = (2 * r * Math.sin(Math.PI / sides)) / wide
  for (let i = 0; i < sides; i++) { const a = at(i + 1), b = at(i); walls.quad(a[0], a[1], b[0], b[1], y0, y1, step, (y1 - y0) / FLOOR / storeys, layer, tint, id, i * step) }
}
function block(walls: Walls, x: number, z: number, w: number, d: number, y0: number, y1: number, layer: number, tint: number[], id: number) {
  const c = [[x - w, z + d], [x + w, z + d], [x + w, z - d], [x - w, z - d]], [wide, storeys] = tile(layer)
  c.forEach((a, i) => { const b = c[(i + 1) % 4]; walls.quad(a[0], a[1], b[0], b[1], y0, y1, ((i % 2 ? d : w) * 2) / wide, (y1 - y0) / FLOOR / storeys, layer, tint, id) })
}

/** The towers everybody knows from postcards, a little simplified, between the plain ones. `slope` is the height of the hills. */
export function skyline(facades: Facades, slope: (x: number, z: number) => number) {
  const walls = new Walls(), b = new Builder(), pale = '#d9d2c4', glassy = [1.5, 1.7, 1.85], stone = [2, 1.9, 1.7]
  const roof = (x: number, z: number, r: number, y: number, sides: number, color = '#8b8780') => b.add(new CylinderGeometry(r, r, 0.6, sides).translate(x, y, z), color)

  // A round tower that steps back three times and ends in a glass crown
  {
    const x = -470, z = -1010, steps = [[27, 0, 150], [24, 150, 205], [20.5, 205, 240], [16.5, 240, 262]]
    steps.forEach(([r, y0, y1], i) => { ring(walls, x, z, r, 28, y0 - 6, y1, T.office, [3.6, 3.35, 2.95], 901, i * 0.1); roof(x, z, r, y1, 28, pale) })
    b.add(new CylinderGeometry(14.5, 15.5, 13, 28, 1, true).translate(x, 268, z), '#cfe4ee', { rough: 0.12, metal: 0.5, glow: 0.16 })
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; b.beam([x + Math.sin(a) * 15.6, 262, z + Math.cos(a) * 15.6], [x + Math.sin(a) * 14.6, 276, z + Math.cos(a) * 14.6], 0.5, pale) }
  }
  // A glass slab whose roof swings up like a sail, with a needle
  {
    const x = -590, z = -1040, w = 17, d = 30, H = 236
    block(walls, x, z, w, d, -6, H, T.glass, glassy, 902)
    const n = 14, curve = (t: number) => H + 34 * Math.sin((t * Math.PI) / 2) ** 1.4
    for (let i = 0; i < n; i++) {
      const z0 = z + d - (i / n) * 2 * d, z1 = z + d - ((i + 1) / n) * 2 * d, y = curve((i + 0.5) / n)
      b.box(x - w, x + w, H, y, Math.min(z0, z1), Math.max(z0, z1), '#5d7f93', { rough: 0.1, metal: 0.6 })
    }
    b.rod(x, H + 30, z - d + 3, 0.9, 54, '#dfe5e8', undefined, 8, 0.2)
  }
  // City Hall: white stone, a tower on wide shoulders, a pyramid for a hat
  {
    const x = -330, z = -900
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
  // Five mirrored tubes around a hotel lobby
  {
    const x = -415, z = -880
    for (const [dx, dz, r, y] of [[0, 0, 13, 108], [-19, -17, 10, 92], [19, -17, 10, 92], [-19, 17, 10, 92], [19, 17, 10, 92]]) { ring(walls, x + dx, z + dz, r, 20, -6, y, T.glass, [1.25, 1.35, 1.5], 904); roof(x + dx, z + dz, r, y, 20) }
    b.box(x - 32, x + 32, -6, 17, z - 30, z + 30, '#a29a8c')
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
  b.box(x0, x1, 0, 0.9, z0, z1, '#e9536f'); b.box(x0 + 0.1, x1 - 0.1, 0.9, 2.9, z0 + 0.1, z1 - 0.1, '#6b4a35', { rough: 0.08, metal: 0.3, glow: 0.22 })
  for (let i = 0; i <= 6; i++) { const x = x0 + ((x1 - x0) * i) / 6; for (const z of [z0, z1]) b.box(x - 0.07, x + 0.07, 0.9, 2.9, z - 0.07, z + 0.07, '#f7efe0') }
  for (let i = 0; i <= 6; i++) { const z = z0 + ((z1 - z0) * i) / 6; for (const x of [x0, x1]) b.box(x - 0.07, x + 0.07, 0.9, 2.9, z - 0.07, z + 0.07, '#f7efe0') }
  b.box(x0 - 1.1, x1 + 1.1, 2.9, H, z0 - 1.1, z1 + 1.1, '#f7efe0'); b.box(x0 - 1.14, x1 + 1.14, 3.02, 3.12, z0 - 1.14, z1 + 1.14, '#ff5f86', 1.6)
  for (const s of [-1.6, 1.6]) b.beam([cx + s, H, cz], [cx + s * 1.5, H + 2.2, cz], 0.2, '#8d9298')
  const ring = new Builder(), R = 3.9, r = 1.75, mid = H + 5.7
  ring.at(cx, mid, cz, -Math.PI / 5)
  ring.add(new TorusGeometry(R, r, 20, 48), '#c98a4b', { rough: 0.7 })
  // Icing: the front half of a slightly fatter ring, with a wavy hem
  const icing = new TorusGeometry(R, r * 1.05, 36, 110), p = icing.getAttribute('position')
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)), hem = 0.25 + 0.28 * Math.sin(a * 9) + 0.12 * Math.sin(a * 5); if (p.getZ(i) < hem) { const d = Math.hypot(p.getX(i), p.getY(i)), k = (R + (d - R) * 0.86) / d; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * 0.8) } }
  icing.computeVertexNormals()
  ring.add(icing, '#f58ab0', { rough: 0.22, glow: 0.07 })
  const rand = seeded(9)
  for (let i = 0; i < 90; i++) {
    const a = rand() * 6.283, t = 0.5 + rand() * 2.1, d = R + Math.cos(t) * r * 1.07
    ring.add(new CylinderGeometry(0.06, 0.06, 0.42, 6).rotateX(rand() * 3).rotateZ(rand() * 6).translate(Math.cos(a) * d, Math.sin(a) * d, Math.sin(t) * r * 1.07), ['#ffd447', '#fff', '#4bc3d8', '#7ed16a', '#ff5a3c'][i % 5], { rough: 0.4 })
  }
  g.add(b.mesh(), ring.mesh())
  const sign = printed(canvas(1024, 150, (c) => { c.fillStyle = '#f7efe0'; c.fillRect(0, 0, 1024, 150); c.fillStyle = '#d8315f'; c.textAlign = 'center'; fitText(c, 'Angel Donuts', 512, 116, 960, 122, 850) }), 1)
  for (const [x, z, yaw] of [[x0 - 1.12, cz, -Math.PI / 2], [cx, z1 + 1.12, 0]]) { const m = new Mesh(new PlaneGeometry(5.2, 0.76), sign); m.position.set(x, 3.32, z); m.rotation.y = yaw; g.add(m) }
  return g
}

export function landmarks(solids: Rect[]) {
  const g = new Group()
  g.add(walkOfFame(), records(solids), donuts(solids))
  return g
}
