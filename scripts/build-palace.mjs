/**
 * The rooms of the palace, for the art heist.
 *
 *   npm run palace -- <folder with the scans as the_*.glb> [room ...]
 *
 * Each room is a 3D scan of a million triangles with one photo of 8192 pixels, turned any way and in any scale. Here each
 * one becomes a light room in metres with its walls along the axes, its floor at 0 and its middle at the origin. The shell
 * that closes the scan from outside goes away. A map of the floor says where somebody can walk and what blocks the view.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'

const [, , SRC, ...ONLY] = process.argv, OUT = 'public/models/palace', DRAFT = process.env.DRAFT === '1'
/** Degrees to turn, metres per unit, the height of the floor in the scan, and the part to keep: x0, x1, z0, z1, top, in metres. */
const ROOMS = {
  stables: { turn: 2.2, scale: 1, floor: 0.16 },
  armoury: { turn: 49.8, scale: 2.8, floor: 0.125 },
  billiards_room: { turn: 16.8, scale: 0.355, floor: 0.89 },
  smoking_room: { turn: 88.6, scale: 1, floor: 0.257 },
  great_drawing_room: { turn: 48.1, scale: 1, floor: 0.476 },
  // The painting with its frame: which wall it hangs on, where, and how wide and high it is
  picture_gallery: { turn: 0.5, scale: 28, floor: 0.0185, prize: { x: 3.2, z: -1.408, y: 1.885, w: 1.68, h: 1.66 } },
  dining_room: { turn: 27.1, scale: 1, floor: 0.38 },
  morning_room: { turn: 68.7, scale: 1, floor: 0.257 },
}
const KEEP = 75000, CELL = 0.1
await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
mkdirSync(OUT, { recursive: true })

for (const [id, room] of Object.entries(ROOMS)) {
  if (ONLY.length && !ONLY.includes(id)) continue
  const from = await io.read(`${SRC}/the_${id}.glb`), a = (room.turn * Math.PI) / 180, s = room.scale, cos = Math.cos(a) * s, sin = Math.sin(a) * s
  /* 1. One mesh, turned and in metres. Corners at the same place with the same spot on the photo become one */
  const P = [], N = [], U = [], I = [], seen = new Map()
  for (const node of from.getRoot().listNodes()) for (const p of node.getMesh()?.listPrimitives() ?? []) {
    const M = node.getWorldMatrix(), pos = p.getAttribute('POSITION').getArray(), nor = p.getAttribute('NORMAL').getArray(), uv = p.getAttribute('TEXCOORD_0').getArray(), own = new Int32Array(pos.length / 3)
    const size = Math.hypot(M[0], M[1], M[2])
    for (let i = 0; i < own.length; i++) {
      const at = (A, k, w) => M[k] * A[i * 3] + M[4 + k] * A[i * 3 + 1] + M[8 + k] * A[i * 3 + 2] + M[12 + k] * w
      const x = at(pos, 0, 1), y = at(pos, 1, 1), z = at(pos, 2, 1), q = [x * cos + z * sin, (y - room.floor) * s, z * cos - x * sin], key = `${q.map((v) => Math.round(v * 2000))},${Math.round(uv[i * 2] * 16384)},${Math.round(uv[i * 2 + 1] * 16384)}`
      let k = seen.get(key)
      if (k === undefined) {
        seen.set(key, (k = P.length / 3))
        const nx = at(nor, 0, 0) / size, ny = at(nor, 1, 0) / size, nz = at(nor, 2, 0) / size
        P.push(...q); N.push((nx * cos + nz * sin) / s, ny, (nz * cos - nx * sin) / s); U.push(uv[i * 2], uv[i * 2 + 1])
      }
      own[i] = k
    }
    for (const i of p.getIndices().getArray()) I.push(own[i])
  }
  /* 2. The shell has long triangles, the scan itself only short ones. Loose scraps in the air go as well */
  const far = (i, j) => Math.hypot(P[i * 3] - P[j * 3], P[i * 3 + 1] - P[j * 3 + 1], P[i * 3 + 2] - P[j * 3 + 2]), box = room.box ?? [-99, 99, -99, 99, 99]
  const tri = []
  for (let i = 0; i < I.length; i += 3) {
    const [p, q, r] = [I[i], I[i + 1], I[i + 2]]
    if (p === q || q === r || p === r || Math.max(far(p, q), far(q, r), far(r, p)) > (room.long ?? 0.3)) continue
    const x = P[p * 3], y = P[p * 3 + 1], z = P[p * 3 + 2]
    if (x < box[0] || x > box[1] || z < box[2] || z > box[3] || y > box[4] || y < -0.4) continue
    tri.push(p, q, r)
  }
  const root = new Int32Array(P.length / 3).map((_, i) => i), find = (i) => { while (root[i] !== i) i = root[i] = root[root[i]]; return i }
  // By place alone, so that a seam in the photo does not cut anything
  const spot = new Map()
  for (let i = 0; i < root.length; i++) { const k = `${Math.round(P[i * 3] * 500)},${Math.round(P[i * 3 + 1] * 500)},${Math.round(P[i * 3 + 2] * 500)}`; if (spot.has(k)) root[i] = spot.get(k); else spot.set(k, i) }
  for (let i = 0; i < tri.length; i += 3) { const p = find(tri[i]); root[find(tri[i + 1])] = p; root[find(tri[i + 2])] = p }
  const count = new Map()
  for (let i = 0; i < tri.length; i += 3) { const k = find(tri[i]); count.set(k, (count.get(k) ?? 0) + 1) }
  const kept = []
  for (let i = 0; i < tri.length; i += 3) if (count.get(find(tri[i])) > 700) kept.push(tri[i], tri[i + 1], tri[i + 2])
  /* 3. A floor that leans a little becomes flat: a plane through most of it, found in a few rounds */
  let lean = [0, 0, 0]
  for (const slack of [0.4, 0.25, 0.15, 0.1, 0.08, 0.08]) {
    const S = [0, 0, 0, 0, 0, 0, 0, 0, 0]
    for (let i = 0; i < kept.length; i += 7) {
      const k = kept[i], x = P[k * 3], y = P[k * 3 + 1], z = P[k * 3 + 2]
      if (N[k * 3 + 1] < 0.9 || Math.abs(y - lean[0] - lean[1] * x - lean[2] * z) > slack) continue
      ;[1, x, z, x * x, x * z, z * z, y, x * y, z * y].forEach((v, j) => { S[j] += v })
    }
    const [n, sx, sz, xx, xz, zz, sy, xy, zy] = S, det = (a, b, c, d, e, f, g, h, i) => a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g), D = det(n, sx, sz, sx, xx, xz, sz, xz, zz)
    lean = [det(sy, sx, sz, xy, xx, xz, zy, xz, zz) / D, det(n, sy, sz, sx, xy, xz, sz, zy, zz) / D, det(n, sx, sy, sx, xx, xy, sz, xz, zy) / D]
  }
  for (let i = 0; i < P.length; i += 3) P[i + 1] -= lean[0] + lean[1] * P[i] + lean[2] * P[i + 2]
  /* The middle, and the map of the floor */
  let [x0, x1, z0, z1, top] = [1e9, -1e9, 1e9, -1e9, 0]
  const fx = [], fz = []
  for (const i of kept) { if (Math.abs(P[i * 3 + 1]) < 0.06 && N[i * 3 + 1] > 0.9) { fx.push(P[i * 3]); fz.push(P[i * 3 + 2]) } top = Math.max(top, P[i * 3 + 1]) }
  fx.sort((p, q) => p - q); fz.sort((p, q) => p - q)
  const cut = (l, k) => l[Math.floor((l.length - 1) * k)]
  x0 = cut(fx, 0.002) - 0.4; x1 = cut(fx, 0.998) + 0.4; z0 = cut(fz, 0.002) - 0.4; z1 = cut(fz, 0.998) + 0.4
  const mx = room.box ? 0 : (x0 + x1) / 2, mz = room.box ? 0 : (z0 + z1) / 2, w = Math.ceil((x1 - x0) / CELL), h = Math.ceil((z1 - z0) / CELL)
  const ground = new Uint16Array(w * h), low = new Uint16Array(w * h), high = new Uint16Array(w * h)
  for (let i = 0; i < kept.length; i += 3) {
    const [p, q, r] = [kept[i], kept[i + 1], kept[i + 2]], n = Math.max(1, Math.ceil(Math.max(far(p, q), far(q, r)) / 0.05))
    for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) {
      const at = (k) => (P[p * 3 + k] * u + P[q * 3 + k] * v + P[r * 3 + k] * (n - u - v)) / n, x = at(0), y = at(1), z = at(2), cx = Math.floor((x - x0) / CELL), cz = Math.floor((z - z0) / CELL)
      if (cx < 0 || cz < 0 || cx >= w || cz >= h) continue
      const c = cz * w + cx
      if (y < 0.12) ground[c] = Math.min(9999, ground[c] + 1); else if (y > 0.22 && y < 1.5) low[c] = Math.min(9999, low[c] + 1)
      if (y > 1.05 && y < 1.6) high[c] = Math.min(9999, high[c] + 1)
    }
  }
  const map = Array.from({ length: w * h }, (_, c) => (high[c] > 3 ? 2 : low[c] > 3 || !ground[c] ? 1 : 0))
  /* The painting alone, seen straight from the front, from the full photo */
  if (room.prize) {
    const { data, info } = await sharp(from.getRoot().listTextures()[0].getImage(), { limitInputPixels: false }).removeAlpha().raw().toBuffer({ resolveWithObject: true }), { prize: q } = room, size = 1024, near = new Float32Array(size * size).fill(1e9), out = Buffer.alloc(size * size * 3)
    for (let i = 0; i < kept.length; i += 3) {
      const v = [kept[i], kept[i + 1], kept[i + 2]].map((k) => [((P[k * 3 + 2] - mz - q.z) / q.w + 0.5) * size, (0.5 - (P[k * 3 + 1] - q.y) / q.h) * size, P[k * 3] - mx, U[k * 2], U[k * 2 + 1]]), [a, b, c] = v
      if (Math.min(a[2], b[2], c[2]) < q.x) continue
      const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]), lo = (k) => Math.max(0, Math.floor(Math.min(a[k], b[k], c[k]))), hi = (k) => Math.min(size - 1, Math.ceil(Math.max(a[k], b[k], c[k])))
      if (Math.abs(area) < 1e-6) continue
      for (let y = lo(1); y <= hi(1); y++) for (let x = lo(0); x <= hi(0); x++) {
        const px = x + 0.5, py = y + 0.5, k1 = ((px - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (py - a[1])) / area, k2 = ((b[0] - a[0]) * (py - a[1]) - (px - a[0]) * (b[1] - a[1])) / area, k0 = 1 - k1 - k2
        if (Math.min(k0, k1, k2) < -0.01) continue
        const at = (n) => a[n] * k0 + b[n] * k1 + c[n] * k2, d = at(2)
        if (d >= near[y * size + x]) continue
        near[y * size + x] = d
        const tx = Math.min(info.width - 1, Math.max(0, Math.round(at(3) * info.width))), ty = Math.min(info.height - 1, Math.max(0, Math.round(at(4) * info.height)))
        data.copy(out, (y * size + x) * 3, (ty * info.width + tx) * 3, (ty * info.width + tx) * 3 + 3)
      }
    }
    await sharp(out, { raw: { width: size, height: size, channels: 3 } }).webp({ quality: 84 }).toFile('public/textures/painting.webp')
  }
  /* 4. Fewer triangles */
  const [index, error] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(kept), new Float32Array(P), 3, new Float32Array(N), 3, [0.15, 0.15, 0.15], null, (room.keep ?? KEEP) * 3, 0.02, ['Prune'])
  const all = new Document(), buffer = all.createBuffer(), scene = all.createScene(id), acc = (type, array) => all.createAccessor().setType(type).setArray(array).setBuffer(buffer), ids = new Map(), out = { P: [], N: [], U: [], I: [] }
  for (const i of index) {
    if (!ids.has(i)) { ids.set(i, ids.size); out.P.push(P[i * 3] - mx, P[i * 3 + 1], P[i * 3 + 2] - mz); out.N.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); out.U.push(U[i * 2], U[i * 2 + 1]) }
    out.I.push(ids.get(i))
  }
  all.createExtension(EXTTextureWebP).setRequired(true)
  const size = DRAFT ? 2048 : room.size ?? 4096, photo = await sharp(from.getRoot().listTextures()[0].getImage(), { limitInputPixels: false }).removeAlpha().resize(size, size).webp({ quality: 78 }).toBuffer()
  const prim = all.createPrimitive().setIndices(acc('SCALAR', ids.size > 65535 ? new Uint32Array(out.I) : new Uint16Array(out.I))).setAttribute('POSITION', acc('VEC3', new Float32Array(out.P))).setAttribute('NORMAL', acc('VEC3', new Float32Array(out.N))).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(out.U)))
    .setMaterial(all.createMaterial(id).setBaseColorTexture(all.createTexture(id).setMimeType('image/webp').setImage(new Uint8Array(photo))).setRoughnessFactor(1).setMetallicFactor(0))
  const bits = new Uint8Array(Math.ceil(map.length / 4))
  map.forEach((v, i) => { bits[i >> 2] |= v << ((i & 3) * 2) })
  scene.addChild(all.createNode(id).setMesh(all.createMesh(id).addPrimitive(prim)).setExtras({ x: +(x0 - mx).toFixed(3), z: +(z0 - mz).toFixed(3), w, h, cell: CELL, map: Buffer.from(bits).toString('base64') }))
  const { title, author, license } = from.getRoot().getAsset().extras
  all.getRoot().setDefaultScene(scene)
  Object.assign(all.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-palace.mjs', copyright: `"${title}" by ${author}, ${license}` })
  await all.transform(reorder({ encoder: MeshoptEncoder }))
  all.createExtension(KHRMeshQuantization).setRequired(true)
  const n = prim.getAttribute('NORMAL'); n.setArray(Int8Array.from(n.getArray(), (x) => Math.round(Math.max(-1, Math.min(1, x)) * 127))).setNormalized(true)
  all.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
  const bin = await io.writeBinary(all)
  writeFileSync(`${OUT}/${id}.glb`, bin)
  console.log(id, `floor off by ${lean.map((v) => v.toFixed(3))}, ${I.length / 3} > ${tri.length / 3} > ${kept.length / 3} > ${index.length / 3} triangles, ${ids.size} corners, off by ${error.toFixed(4)}, floor ${(x1 - x0).toFixed(1)} x ${(z1 - z0).toFixed(1)} m, ${top.toFixed(1)} high, middle ${mx.toFixed(2)} ${mz.toFixed(2)}, photo ${(photo.length / 1e6).toFixed(1)} MB, all ${(bin.length / 1e6).toFixed(1)} MB`)
}
