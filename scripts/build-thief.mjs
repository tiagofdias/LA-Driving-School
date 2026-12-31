/**
 * The thief of the art heist.
 *
 *   npm run thief -- <rocketbox folder>
 *
 * The body and the movements are from Microsoft Rocketbox (MIT). Unlike everybody else in the city, this one keeps the fingers and
 * all triangles, because the camera comes close. The ski mask is knitted here: rays from the middle of the head find its shape,
 * which gets smooth, a little larger, and a hole for the eyes. The gloves are the hands again, a little larger. The strap of the
 * bag is laid around the chest in the same way as the mask.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder, weld } from '@gltf-transform/functions'
import { MeshoptEncoder } from 'meshoptimizer'
import sharp from 'sharp'
import { AnimationMixer, BufferAttribute, BufferGeometry, DoubleSide, Matrix4, Mesh, MeshBasicMaterial, Quaternion, Raycaster, Vector3 } from 'three'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'

const SRC = `${process.argv[2] ?? 'rocketbox'}/Assets`, DIR = `${SRC}/Avatars/Adults/Male_Adult_07`, OUT = 'public/models/people/thief.glb'
const CLIPS = {
  idle: 'static/m_idle_neutral_01', look: 'static/m_idle_look_around_02', walk: 'xy/m_walk_neutral_01', run: 'xy/m_run_neutral_01', sprint: 'xy/m_run_fast_01',
  nervous: 'static/m_idle_nervous_01', crouch: 'static/m_crouch_idle', rise: 'xy/m_crouch_out', kneel: 'xy/m_crouch_in', work: 'static/m_work_mid', door: 'static/m_try_door_outwards',
  listen: 'static/m_cell_phone_listen_01', call: 'static/m_cell_phone_talk_01',
}
/** Clips that play once, and how much of a long one is enough. */
const ONCE = new Set(['rise', 'kneel', 'door']), LONG = { idle: 7, look: 6, nervous: 7, work: 6, listen: 7, call: 7 }
const SIDE = (s) => [...['Clavicle', 'UpperArm', 'Forearm', 'Hand', 'Thigh', 'Calf', 'Foot', 'Toe0'], ...[0, 1, 2, 3, 4].flatMap((f) => [`Finger${f}`, `Finger${f}1`, `Finger${f}2`])].map((n) => `Bip01_${s}_${n}`)
const KEEP = ['Bip01', 'Bip01_Pelvis', 'Bip01_Spine', 'Bip01_Spine1', 'Bip01_Spine2', 'Bip01_Neck', 'Bip01_Head', ...SIDE('L'), ...SIDE('R')]

globalThis.window ??= {}
globalThis.document ??= { createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }) }
console.warn = () => {}
await MeshoptEncoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
const parse = (file) => { const b = readFileSync(file); return new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '') }
const doc = new Document(), buffer = doc.createBuffer(), scene = doc.createScene('thief'), acc = (type, array, norm = false) => doc.createAccessor().setType(type).setArray(array).setNormalized(norm).setBuffer(buffer)

/* ------------------------------------------------------------------- body */
const g = parse(`${DIR}/Export/Male_Adult_07.fbx`)
g.updateMatrixWorld(true)
let mesh
g.traverse((o) => { if (o.isSkinnedMesh) mesh = o })
const { bones, boneInverses } = mesh.skeleton, rest = KEEP.map((k) => g.getObjectByName(k))
const kept = (b) => { let p = b; while (p && !KEEP.includes(p.name)) p = p.parent; return p }
const joints = KEEP.map((k, i) => doc.createNode(k).setTranslation(rest[i].position.clone().multiplyScalar(0.01).toArray()).setRotation(rest[i].quaternion.toArray()))
joints.forEach((j, i) => { const p = KEEP.indexOf(rest[i].parent?.name); if (p >= 0) joints[p].addChild(j) })
const small = new Matrix4().makeScale(0.01, 0.01, 0.01), large = new Matrix4().makeScale(100, 100, 100)
const skin = doc.createSkin().setSkeleton(joints[0]).setInverseBindMatrices(acc('MAT4', new Float32Array(rest.flatMap((b) => new Matrix4().multiplyMatrices(small, b.matrixWorld).multiply(large).invert().toArray()))))
joints.forEach((j) => skin.addJoint(j))
scene.addChild(joints[0])

const A = mesh.geometry.attributes, n = A.position.count, to = bones.map((b) => KEEP.indexOf(kept(b)?.name ?? 'Bip01')), turnTo = bones.map((b, i) => new Matrix4().multiplyMatrices(b.matrixWorld, boneInverses[i]).multiply(mesh.bindMatrix))
const kind = new Uint8Array(n)
for (const r of mesh.geometry.groups) kind.fill(r.materialIndex, r.start, r.start + r.count)
const P = [], N = [], U = [], S = []
for (let i = 0; i < n; i++) {
  const sum = new Map(), p = new Vector3(), q = new Vector3(), v = new Vector3()
  for (let k = 0; k < 4; k++) {
    const w = A.skinWeight.getComponent(i, k), b = A.skinIndex.getComponent(i, k)
    if (!w) continue
    p.addScaledVector(v.fromBufferAttribute(A.position, i).applyMatrix4(turnTo[b]), w * 0.01)
    q.addScaledVector(v.fromBufferAttribute(A.normal, i).transformDirection(turnTo[b]), w)
    sum.set(to[b], (sum.get(to[b]) ?? 0) + w)
  }
  const wrap = (x) => (x === 1 ? 1 : x - Math.floor(x))
  P.push(p); N.push(q.normalize()); U.push([wrap(A.uv.getX(i)), 1 - wrap(A.uv.getY(i))]); S.push(sum)
}
const share = (i, ...names) => [...S[i]].reduce((s, [b, w]) => s + (names.some((x) => KEEP[b].includes(x)) ? w : 0), 0)
const at = (name) => new Vector3().setFromMatrixPosition(g.getObjectByName(name).matrixWorld).multiplyScalar(0.01)
const eye = at('Bip01_LEye').add(at('Bip01_REye')).multiplyScalar(0.5), neck = at('Bip01_Neck'), head = at('Bip01_Head')
console.log('eyes', eye.toArray(), 'neck', neck.toArray(), 'head', head.toArray())

/** Corners of triangles become a mesh with the same skeleton. */
function part(name, material, list) {
  const m = list.length, p = new Float32Array(m * 3), q = new Float32Array(m * 3), u = new Float32Array(m * 2), J = new Uint8Array(m * 4), W = new Uint8Array(m * 4)
  list.forEach((c, i) => {
    p.set(c.p.toArray(), i * 3); q.set(c.n.toArray(), i * 3); u.set(c.u, i * 2)
    const w4 = [...c.s].sort((a, b) => b[1] - a[1]).slice(0, 4), total = w4.reduce((s, x) => s + x[1], 0)
    let left = 255
    w4.forEach(([b, w], k) => { const v = k === w4.length - 1 ? left : Math.round((w / total) * 255); left -= v; J[i * 4 + k] = b; W[i * 4 + k] = v })
  })
  const prim = doc.createPrimitive().setMaterial(material).setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', q)).setAttribute('TEXCOORD_0', acc('VEC2', u)).setAttribute('JOINTS_0', acc('VEC4', J)).setAttribute('WEIGHTS_0', acc('VEC4', W, true))
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)).setSkin(skin))
  console.log(name.padEnd(8), m / 3, 'triangles')
}
const corner = (i) => ({ p: P[i], n: N[i], u: U[i], s: S[i] })
const faces = (test) => { const list = []; for (let i = 0; i < n; i += 3) if (test(i, i + 1, i + 2)) list.push(i, i + 1, i + 2); return list }

/* --------------------------------------------------------------- textures */
/** TGA files are uncompressed here, stored bottom row first as BGR(A). */
async function tga(file, size) {
  const b = readFileSync(`${DIR}/Textures/m013_${file}.tga`), w = b.readUInt16LE(12), h = b.readUInt16LE(14), c = b[16] / 8, px = b.subarray(18 + b[0], 18 + b[0] + w * h * c), out = Buffer.alloc(px.length)
  for (let i = 0; i < px.length; i += c) { out[i] = px[i + 2]; out[i + 1] = px[i + 1]; out[i + 2] = px[i]; if (c === 4) out[i + 3] = px[i + 3] }
  let img = sharp(out, { raw: { width: w, height: h, channels: c } })
  if (!(b[17] & 32)) img = sharp(await img.flip().png({ compressionLevel: 1 }).toBuffer())
  return img.resize(size, size)
}
doc.createExtension(EXTTextureWebP).setRequired(true)
const picture = async (name, img, quality = 84) => doc.createTexture(name).setMimeType('image/webp').setImage(new Uint8Array(await img.webp({ quality, alphaQuality: 80 }).toBuffer()))
const relief = await picture('folds', await tga('body_normal', 1024), 90)
// The same clothes, black
const dark = await (await tga('body_color', 1024)).removeAlpha().raw().toBuffer(), night = Buffer.alloc(dark.length)
for (let i = 0; i < dark.length; i += 3) { const l = Math.pow((dark[i] * 0.3 + dark[i + 1] * 0.55 + dark[i + 2] * 0.15) / 255, 0.8) * 0.36 * 255; night[i] = l * 1.02; night[i + 1] = l; night[i + 2] = l * 0.98 }
const T = 256
/** A small pattern that repeats, as a normal map made from heights. */
const weave = (high, deep) => {
  const px = Buffer.alloc(T * T * 3), h = (x, y) => high(((x + T) % T) / T, ((y + T) % T) / T)
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const v = new Vector3((h(x - 1, y) - h(x + 1, y)) * deep, (h(x, y - 1) - h(x, y + 1)) * -deep, 1).normalize(); px.set([v.x * 127.5 + 127.5, v.y * 127.5 + 127.5, v.z * 127.5 + 127.5].map(Math.round), (y * T + x) * 3) }
  return sharp(px, { raw: { width: T, height: T, channels: 3 } })
}
// Knitted: columns of small slanted stitches, eight by eight
const knit = weave((x, y) => { const c = (x * 8) % 1, side = c < 0.5 ? c * 2 : 2 - c * 2, r = (y * 10 + (c < 0.5 ? c : 1 - c) * 1.1) % 1; return Math.sqrt(Math.sin(side * Math.PI * 0.5)) * (0.55 + 0.45 * Math.sin(r * Math.PI)) }, 3.2)
const web = weave((x, y) => { const a = (x * 16) % 1, b = (y * 16) % 1, over = (Math.floor(x * 16) + Math.floor(y * 16)) % 2; return over ? Math.sin(a * Math.PI) * 0.6 + Math.sin(b * Math.PI) * 0.4 : Math.sin(b * Math.PI) * 0.6 + Math.sin(a * Math.PI) * 0.4 }, 2.4)
const mat = (name, rough) => doc.createMaterial(name).setRoughnessFactor(rough).setMetallicFactor(0)
const M = {
  day: mat('day', 0.8).setBaseColorTexture(await picture('day', await tga('body_color', 1024))).setNormalTexture(relief),
  night: mat('night', 0.82).setBaseColorTexture(await picture('night', sharp(night, { raw: { width: 1024, height: 1024, channels: 3 } }), 88)).setNormalTexture(relief),
  head: mat('head', 0.6).setBaseColorTexture(await picture('head', await tga('head_color', 1024))).setNormalTexture(await picture('skin', await tga('head_normal', 512), 88)),
  hair: mat('hair', 0.7).setAlphaMode('MASK').setAlphaCutoff(0.4).setDoubleSided(true).setBaseColorTexture(await picture('hair', (await tga('opacity_color', 1024)).ensureAlpha())),
  knit: mat('knit', 1).setBaseColorFactor([0.017, 0.0165, 0.016, 1]).setDoubleSided(true).setNormalTexture(await picture('knit', knit, 92)),
  leather: mat('leather', 0.55).setBaseColorFactor([0.011, 0.01, 0.01, 1]),
  web: mat('web', 0.7).setBaseColorFactor([0.026, 0.026, 0.026, 1]).setDoubleSided(true).setNormalTexture(await picture('web', web, 92)),
}

/* -------------------------------------------------------- body, head, gloves */
const body = faces((i) => kind[i] === 0)
part('body', M.night, body.map(corner))
part('casual', M.day, body.map(corner))
part('head', M.head, faces((i) => kind[i] === 1).map(corner))
part('hair', M.hair, faces((i) => kind[i] === 2).map(corner))
part('gloves', M.leather, faces((a, b, c) => [a, b, c].every((i) => kind[i] === 0 && share(i, 'Hand', 'Finger') > 0.35)).map((i) => ({ ...corner(i), p: P[i].clone().addScaledVector(N[i], 0.0014) })))

/* --------------------------------------------------------------- the mask */
const solid = (test) => { const list = faces(test), geo = new BufferGeometry(); geo.setAttribute('position', new BufferAttribute(new Float32Array(list.flatMap((i) => P[i].toArray())), 3)); const m = new Mesh(geo, new MeshBasicMaterial({ side: DoubleSide })); m.from = list; return m }
const skull = solid((a) => kind[a] === 1), ray = new Raycaster()
/** The last place where a ray leaves the body. */
const leaves = (m, from, dir) => { ray.set(from, dir); return ray.intersectObject(m).at(-1) }
const nearest = (list, p) => { let best = 0, d = Infinity; for (const i of list) { const e = P[i].distanceToSquared(p); if (e < d) { d = e; best = i } } return best }
{
  const COLS = 144, ROWS = 84, middle = new Vector3(0, eye.y + 0.012, eye.z - 0.085), low = neck.y - 0.012, r = [], axis = [], dirs = []
  // From the top of the head around to its middle, and from there straight down along the neck
  for (let j = 0; j <= ROWS; j++) {
    const k = j / ROWS, round = k < 0.5, a = round ? (k / 0.5) * Math.PI * 0.5 : Math.PI / 2, y = round ? middle.y : middle.y + (low - middle.y) * ((k - 0.5) / 0.5), f = (middle.y - y) / (middle.y - low), c = new Vector3(0, y, middle.z + (neck.z - middle.z) * f)
    axis.push(c); r.push([]); dirs.push([])
    for (let i = 0; i < COLS; i++) {
      const t = (i / COLS) * Math.PI * 2, d = new Vector3(Math.sin(t) * Math.sin(a), Math.cos(a), Math.cos(t) * Math.sin(a)), hit = leaves(skull, c, d)
      dirs[j].push(d); r[j].push(hit ? c.distanceTo(hit.point) : NaN)
    }
  }
  for (let j = 1; j <= ROWS; j++) for (let i = 0; i < COLS; i++) if (Number.isNaN(r[j][i])) r[j][i] = r[j - 1][i]
  const soft = (f, a, b) => f.map((_, j) => f[0].map((_, i) => { let s = 0, w = 0; for (let y = -b; y <= b; y++) for (let x = -a; x <= a; x++) { const q = Math.exp(-(x * x) / (a * a * 0.5 + 0.01) - (y * y) / (b * b * 0.5 + 0.01)), v = f[Math.min(ROWS, Math.max(0, j + y))][(i + x + COLS) % COLS]; s += v * q; w += q } return s / w }))
  // Ears lie flat under wool: no place sticks out more than what is further around it
  const flat = r.map((row, j) => row.map((v, i) => { const t = (i / COLS) * 360, ear = (t > 62 && t < 132) || (t > 228 && t < 298); if (!ear || j < ROWS * 0.4 || j > ROWS * 0.82) return v; const s = [-14, -11, -8, 8, 11, 14].map((x) => row[(i + x + COLS) % COLS]).sort((a, b) => a - b); return Math.min(v, s[2] + 0.004) }))
  const smooth = soft(flat, 3, 3), final = soft(flat.map((row, j) => row.map((v, i) => Math.max(smooth[j][i], v - 0.0015) + 0.0042)), 1, 1)
  /** Below 1 inside the hole for the eyes. */
  const hole = (x, y) => { const h = y - (eye.y + 0.004 - 5 * x * x); return Math.pow(Math.pow(Math.abs(x) / 0.058, 3) + Math.pow(Math.abs(h) / (h > 0 ? 0.021 : 0.019), 3), 1 / 3) }
  const spot = (j, i) => axis[j].clone().addScaledVector(dirs[j][i], final[j][i])
  const V = [], ok = []
  for (let j = 0; j <= ROWS; j++) for (let i = 0; i <= COLS; i++) {
    const p = spot(j, i % COLS), e = p.z > middle.z ? hole(p.x, p.y) : 9, hem = Math.exp(-(((e - 1.16) / 0.12) ** 2)) * 0.0016
    p.addScaledVector(dirs[j][i % COLS], hem + Math.sin((i / COLS) * Math.PI * 2 * 36) * 0.00035)
    V.push({ p, e, u: [(i / COLS) * 5, (j / ROWS) * 4.2] }); ok.push(e >= 1)
  }
  const id = (j, i) => j * (COLS + 1) + i, tri = [], edge = new Map()
  // Corners just inside the hole move to its edge
  const quads = []
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) { const q = [id(j, i), id(j + 1, i), id(j + 1, i + 1), id(j, i + 1)]; if (q.some((k) => ok[k])) quads.push(q) }
  for (const v of V) if (v.e < 1) { let k = 1; for (let s = 0; s < 40; s++) { k *= 1.02; if (hole(v.p.x * k, eye.y + 0.004 + (v.p.y - eye.y - 0.004) * k) >= 1) break } const x = v.p.x * k, y = eye.y + 0.004 + (v.p.y - eye.y - 0.004) * k; let best = V[0], d = 9; for (const o of V) if (o.e >= 1 && o.p.z > middle.z) { const c = (o.p.x - x) ** 2 + (o.p.y - y) ** 2; if (c < d) { d = c; best = o } } v.q = new Vector3(x, y, best.p.z) }
  for (const v of V) if (v.q) v.p = v.q
  for (const [a, b, c, d] of quads) for (const t of [[a, b, c], [a, c, d]]) { tri.push(t); t.forEach((x, k) => { const y = t[(k + 1) % 3], key = x < y ? `${x}|${y}` : `${y}|${x}`; edge.set(key, edge.has(key) ? null : [x, y]) }) }
  const nor = V.map(() => new Vector3()), flatN = new Vector3(), e1 = new Vector3()
  for (const [a, b, c] of tri) { flatN.subVectors(V[b].p, V[a].p).cross(e1.subVectors(V[c].p, V[a].p)); for (const k of [a, b, c]) nor[k].add(flatN) }
  for (let j = 0; j <= ROWS; j++) { const s = nor[id(j, 0)].add(nor[id(j, COLS)]); nor[id(j, COLS)].copy(s) }
  nor.forEach((q) => q.normalize())
  for (let i = 0; i <= COLS; i++) nor[id(0, i)].set(0, 1, 0)
  const cover = faces((i) => kind[i] === 1), weight = V.map((v) => S[nearest(cover, v.p)])
  const wool = tri.flat().map((k) => ({ p: V[k].p, n: nor[k], u: V[k].u, s: weight[k] }))
  // The hem turns inwards, so that the wool looks as thick as it is
  for (const e of edge.values()) {
    if (!e || Math.abs(V[e[0]].p.y - eye.y) > 0.05 || V[e[0]].p.z < middle.z + 0.03) continue
    const [a, b] = e, centre = new Vector3(0, eye.y, 0), inner = (k) => { const p = V[k].p.clone(); p.z -= 0.007; p.x *= 0.985; p.y += (eye.y - p.y) * 0.04; return p }, face = (k) => new Vector3().subVectors(centre, V[k].p).setZ(0.25).normalize()
    const [pa, pb] = [inner(a), inner(b)], c = (k, p, u) => ({ p, n: face(k), u: [V[k].u[0], V[k].u[1] + u], s: weight[k] })
    wool.push(c(b, V[b].p, 0), c(a, V[a].p, 0), c(a, pa, 0.1), c(b, V[b].p, 0), c(a, pa, 0.1), c(b, pb, 0.1))
  }
  part('mask', M.knit, wool)
  // What can still be seen of the head: around the eyes, and the neck below the mask
  const seen = (i) => (P[i].z > middle.z + 0.02 && Math.abs(P[i].x) < 0.068 && hole(P[i].x, P[i].y) < 1.75) || P[i].y < low + 0.02
  part('eyes', M.head, faces((a, b, c) => kind[a] === 1 && (seen(a) || seen(b) || seen(c)) && [a, b, c].every((i) => P[i].y < low + 0.02 || (Math.abs(P[i].y - eye.y) < 0.055 && Math.abs(P[i].x) < 0.074))).map(corner))
}

/* -------------------------------------------------------------- the strap */
{
  const trunk = solid((a, b, c) => kind[a] === 0 && [a, b, c].every((i) => share(i, 'UpperArm', 'Forearm', 'Hand', 'Finger', 'Calf', 'Thigh') < 0.35)), c = new Vector3(0, at('Bip01_Spine2').y - 0.04, at('Bip01_Spine2').z + 0.02), COUNT = 96, lean = 0.62
  // Over the left shoulder, across the chest, and past the right hip
  const up = new Vector3(Math.sin(lean), Math.cos(lean), 0), out = new Vector3(0, 0, 1), wide = new Vector3().crossVectors(up, out)
  const ring = (side) => { const o = c.clone().addScaledVector(wide, side); return Array.from({ length: COUNT }, (_, i) => { const a = (i / COUNT) * Math.PI * 2, d = up.clone().multiplyScalar(Math.cos(a)).addScaledVector(out, Math.sin(a)), hit = leaves(trunk, o, d); return { d, r: hit ? hit.distance : NaN, o, hit } }) }
  const rows = [-0.021, 0.021].map(ring)
  for (const row of rows) {
    for (let k = 0; k < COUNT * 2; k++) if (Number.isNaN(row[k % COUNT].r)) { const b = row[(k + COUNT - 1) % COUNT]; if (!Number.isNaN(b.r)) Object.assign(row[k % COUNT], { r: b.r, hit: b.hit }) }
  }
  // Webbing spans hollows, and bends in one piece: both edges move with the clothes under a stretch of it
  const turn = (i) => (i + COUNT) % COUNT, near = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6]
  for (const row of rows) {
    const top = row.map((_, i) => Math.max(...[-2, -1, 0, 1, 2].map((k) => row[turn(i + k)].r)))
    row.forEach((x, i) => { let s = 0, w = 0; for (const k of near) { const q = Math.exp(-k * k / 5); s += top[turn(i + k)] * q; w += q } x.r = s / w + 0.007 })
  }
  const pull = rows[0].map((_, i) => { const s = new Map(); for (const k of near) for (const row of rows) { const f = row[turn(i + k)].hit.faceIndex * 3; for (let c = 0; c < 3; c++) for (const [b, w] of S[trunk.from[f + c]]) s.set(b, (s.get(b) ?? 0) + w * Math.exp(-k * k / 12)) } return s })
  const list = [], thick = 0.0022
  const c4 = (row, i, lift, n) => { const x = rows[row][i % COUNT]; return { p: x.o.clone().addScaledVector(x.d, x.r + lift), n: n ?? x.d, u: [row * 0.55, i * 0.32], s: pull[i % COUNT] } }
  for (let i = 0; i < COUNT; i++) {
    const q = (a, b, c_, d) => list.push(a, b, c_, a, c_, d)
    q(c4(0, i, thick), c4(1, i, thick), c4(1, i + 1, thick), c4(0, i + 1, thick))
    for (const [row, s] of [[0, -1], [1, 1]]) { const m = wide.clone().multiplyScalar(s); q(c4(row, i, 0, m), c4(row, i, thick, m), c4(row, i + 1, thick, m), c4(row, i + 1, 0, m)) }
  }
  part('strap', M.web, list)
}

/* --------------------------------------------------------------- movements */
for (const [name, file] of Object.entries(CLIPS)) {
  const [folder, f] = file.split('/'), from = parse(`${SRC}/Animations/all_animations_max_motextr_${folder}/${f}.max.fbx`), clip = from.animations[0], mixer = new AnimationMixer(from), b = {}
  from.traverse((o) => { b[o.name] ??= o })
  mixer.clipAction(clip).play()
  const walks = /walk|run|sprint/.test(name), once = ONCE.has(name), length = Math.min(clip.duration, LONG[name] ?? 9), count = Math.max(2, Math.round(length * (walks || once ? 30 : 15))) + 1
  const times = new Float32Array(count), rot = Object.fromEntries(KEEP.map((k) => [k, []])), move = []
  for (let i = 0; i < count; i++) {
    times[i] = (i / (count - 1)) * length
    mixer.setTime(Math.min(times[i], clip.duration - 1e-4))
    for (const k of KEEP) { const q = b[k].quaternion.clone(), a = rot[k]; if (a.length && new Quaternion(...a.slice(-4)).dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w); a.push(q.x, q.y, q.z, q.w) }
    move.push(b.Bip01.position.clone().multiplyScalar(0.01))
  }
  const first = move[0].clone(), last = move[count - 1].clone(), stride = Math.hypot(last.x - first.x, last.z - first.z)
  move.forEach((p, i) => { const k = walks ? i / (count - 1) : 0; p.x -= first.x + (last.x - first.x) * k; p.z -= first.z + (last.z - first.z) * k })
  if (!walks && !once) for (let i = 0; i < 8; i++) {
    const k = (i + 1) / 8, j = count - 8 + i
    for (const x of KEEP) { const q = new Quaternion(...rot[x].slice(j * 4, j * 4 + 4)).slerp(new Quaternion(...rot[x].slice(0, 4)), k * k * (3 - 2 * k)); rot[x].splice(j * 4, 4, q.x, q.y, q.z, q.w) }
    move[j].lerp(move[0], k)
  }
  const input = acc('SCALAR', times), anim = doc.createAnimation(name).setExtras({ speed: walks ? +(stride / length).toFixed(3) : 0 })
  const track = (node, path, type, array, norm) => { const s = doc.createAnimationSampler().setInput(input).setOutput(acc(type, array, norm)); anim.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(joints[KEEP.indexOf(node)]).setTargetPath(path).setSampler(s)) }
  for (const k of KEEP) track(k, 'rotation', 'VEC4', new Int16Array(rot[k].map((v) => Math.round(v * 32767))), true)
  track('Bip01', 'translation', 'VEC3', new Float32Array(move.flatMap((p) => p.toArray())))
  console.log(name.padEnd(9), `${clip.duration.toFixed(1)} s`, walks ? `${(stride / length).toFixed(2)} m/s` : '')
}

Object.assign(doc.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-thief.mjs', copyright: 'Microsoft Rocketbox, MIT License', extras: { source: 'https://github.com/microsoft/Microsoft-Rocketbox/tree/master/Assets/Avatars/Adults/Male_Adult_07' } })
await doc.transform(weld(), reorder({ encoder: MeshoptEncoder }))
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const q = p.getAttribute('NORMAL'); if (!(q.getArray() instanceof Int8Array)) q.setArray(Int8Array.from(q.getArray(), (x) => Math.round(x * 127))).setNormalized(true) }
doc.createExtension(KHRMeshQuantization).setRequired(true)
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(doc)
writeFileSync(OUT, bin)
console.log('thief.glb', (bin.length / 1e3).toFixed(0), 'kB')
