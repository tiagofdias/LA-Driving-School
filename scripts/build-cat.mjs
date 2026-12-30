/**
 * The cat of the driving school.
 *
 *   npm run cat -- <bicolor_cat.glb>
 *
 * "Bicolor Cat" by kenchoo (CC BY 4.0, https://sketchfab.com/3d-models/bicolor-cat-e623a618ca344a8393d7ba4d63ec23cf).
 * It only came with one clip in which it stands about, so that stays behind. `cat.ts` moves its bones.
 */
import { writeFileSync } from 'node:fs'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions'
import { prune, quantize, reorder, weld } from '@gltf-transform/functions'
import { MeshoptEncoder } from 'meshoptimizer'
import sharp from 'sharp'

await MeshoptEncoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
const doc = await io.read(process.argv[2]), root = doc.getRoot()
root.listAnimations().forEach((a) => a.dispose())
for (const e of root.listExtensionsUsed()) if (e.extensionName === 'KHR_materials_specular') e.dispose()
for (const n of root.listNodes()) n.setName(n.getName().replace(/^Wolf_/, '').replace(/SHJnt_\d+$/, '').replace(/_01_/, '_'))
for (const m of root.listMeshes()) for (const p of m.listPrimitives()) for (const s of p.listSemantics()) if (/TANGENT|TEXCOORD_[1-9]/.test(s)) p.setAttribute(s, null)

/**
 * Seen by a car as small as a toy, painted fur looks like plastic. So hairs are drawn over it: noise, smeared along the way
 * that hair grows there. From the nose backwards, down the legs, and towards the tail.
 */
async function fur(image, prims) {
  const N = 2048, { data } = await sharp(Buffer.from(image)).resize(N, N).removeAlpha().raw().toBuffer({ resolveWithObject: true }), way = new Float32Array(N * N * 2), seen = new Uint8Array(N * N)
  for (const p of prims) {
    const pos = p.getAttribute('POSITION'), uv = p.getAttribute('TEXCOORD_0'), idx = p.getIndices()
    for (let i = 0; i < idx.getCount(); i += 3) {
      const t = [0, 1, 2].map((k) => idx.getScalar(i + k)), P = t.map((v) => pos.getElement(v, [])), U = t.map((v) => uv.getElement(v, []).map((x) => x * N)), m = [0, 1, 2].map((k) => (P[0][k] + P[1][k] + P[2][k]) / 3)
      const head = m[2] > 0.19 && m[1] > 0.24, d = head ? [m[0] * 0.8, (m[1] - 0.285) * 0.7, m[2] - 0.325] : m[1] < 0.15 && m[2] > -0.24 ? [0, -1, -0.15] : [0, -0.35, -1]
      // The same direction, told along the two sides of this triangle, is the direction in the picture
      const a = [0, 1, 2].map((k) => P[1][k] - P[0][k]), b = [0, 1, 2].map((k) => P[2][k] - P[0][k]), dot = (x, y) => x[0] * y[0] + x[1] * y[1] + x[2] * y[2], aa = dot(a, a), ab = dot(a, b), bb = dot(b, b), da = dot(d, a), db = dot(d, b), det = aa * bb - ab * ab || 1e-12, u = (da * bb - db * ab) / det, v = (db * aa - da * ab) / det
      const wx = u * (U[1][0] - U[0][0]) + v * (U[2][0] - U[0][0]), wy = u * (U[1][1] - U[0][1]) + v * (U[2][1] - U[0][1]), l = Math.hypot(wx, wy) || 1
      const x0 = Math.floor(Math.min(...U.map((q) => q[0]))) - 1, x1 = Math.ceil(Math.max(...U.map((q) => q[0]))) + 1, y0 = Math.floor(Math.min(...U.map((q) => q[1]))) - 1, y1 = Math.ceil(Math.max(...U.map((q) => q[1]))) + 1, area = (U[1][0] - U[0][0]) * (U[2][1] - U[0][1]) - (U[2][0] - U[0][0]) * (U[1][1] - U[0][1])
      if (!area || x1 - x0 > N) continue
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const s = ((x - U[0][0]) * (U[2][1] - U[0][1]) - (U[2][0] - U[0][0]) * (y - U[0][1])) / area, r = ((U[1][0] - U[0][0]) * (y - U[0][1]) - (x - U[0][0]) * (U[1][1] - U[0][1])) / area
        if (s < -0.06 || r < -0.06 || s + r > 1.06) continue
        const o = (((y % N) + N) % N) * N + (((x % N) + N) % N)
        way[o * 2] = wx / l; way[o * 2 + 1] = wy / l; seen[o] = 1
      }
    }
  }
  let seed = 7
  const noise = Float32Array.from({ length: N * N }, () => (seed = (seed * 16807) % 2147483647) / 2147483647), out = Buffer.from(data), at = (x, y) => (((y | 0) + N) % N) * N + (((x | 0) + N) % N)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const o = y * N + x
    if (!seen[o]) continue
    let sum = 0, n = 0
    for (const e of [-1, 1]) { let px = x + 0.5, py = y + 0.5; for (let k = 0; k < 11; k++) { const q = at(px, py); if (!seen[q]) break; sum += noise[q]; n++; px += way[q * 2] * e; py += way[q * 2 + 1] * e } }
    const hair = 1 + Math.max(-0.42, Math.min(0.42, (sum / n - 0.5) * 3.1))
    for (let c = 0; c < 3; c++) out[o * 3 + c] = Math.min(255, data[o * 3 + c] * hair)
  }
  return sharp(out, { raw: { width: N, height: N, channels: 3 } }).webp({ quality: 84 }).toBuffer()
}
const coat = root.listMaterials().find((m) => m.getName() === 'cat_diffuse'), skins = root.listNodes().filter((n) => n.getSkin()).flatMap((n) => n.getMesh().listPrimitives()).filter((p) => p.getMaterial() === coat)
for (const m of root.listMaterials()) m.setMetallicRoughnessTexture(null).setNormalTexture(null)
for (const t of new Set(root.listMaterials().map((m) => m.getBaseColorTexture()))) t.setImage(new Uint8Array(await fur(t.getImage(), skins))).setMimeType('image/webp')

/* The file hangs the whole back on one bone that never moves, so the body gets new weights from where its bones are. */
const step = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k) }
/** Shares a point out along a chain of bones: [name, where its part starts]. */
const chain = (list, at, soft, out, much) => {
  let left = much
  for (let i = list.length - 1; i > 0 && left > 0; i--) { const k = step(list[i][1] - soft, list[i][1] + soft, at) * left; if (k > 0) out[list[i][0]] = (out[list[i][0]] ?? 0) + k; left -= k }
  out[list[0][0]] = (out[list[0][0]] ?? 0) + left
}
const BACK = [['ROOT', -9], ['Spine_01', -0.071], ['Spine_02', -0.019], ['Spine_03', 0.033], ['Spine_04', 0.085], ['Spine_Top', 0.125]], NECK = [['Spine_Top', -9], ['Neck_01', 0.045], ['Neck_02', 0.072], ['Neck_Top', 0.096]], TAIL = [['Tail_02', -9], ['Tail_03', 0.255], ['Tail_04', 0.317], ['Tail_05', 0.362]]
const line = [[-0.185, 0.244], [-0.255, 0.203], [-0.317, 0.174], [-0.362, 0.162], [-0.45, 0.14]], tailAt = (z) => { for (let i = 0; i < 4; i++) if (z >= line[i + 1][0]) { const k = (z - line[i][0]) / (line[i + 1][0] - line[i][0]); return line[i][1] + k * (line[i + 1][1] - line[i][1]) } return 0.14 }
function weights([x, y, z]) {
  const out = {}, s = x > 0 ? 'l' : 'r', wide = Math.abs(x), low = 1 - step(0.09, 0.13, y)
  if (z < -0.24 || (z < -0.19 && Math.abs(y - tailAt(z)) < 0.045)) { const k = 1 - step(-0.215, -0.19, z); chain(TAIL, -z, 0.02, out, k); if (k < 1) out.ROOT = 1 - k; return out }
  const front = z > 0.02 ? (1 - step(0.135, 0.205, y)) * Math.max(low, step(0.05, 0.11, z) * step(0, 0.03, wide)) : 0
  const hind = z < -0.02 ? (1 - step(0.15, 0.238, y)) * Math.max(low, (1 - step(-0.09, -0.02, z)) * step(0, 0.035, wide)) : 0
  const much = Math.max(front, hind), body = 1 - much
  if (front > 0) chain([['Hip', -9], ['Knee', -0.156], ['Ankle', -0.052], ['Ball', -0.02]].map(([n, v]) => [`${s}_FrontLeg_${n}`, v]), -y, 0.014, out, front)
  // The hind foot is told by how far along the leg a point is, first down and back, then down and ahead
  if (hind > 0) chain([['Hip', -9], ['Knee1', -0.165], ['Knee2', -0.078], ['Ankle', -0.022]].map(([n, v]) => [`${s}_HindLeg_${n}`, v]), -y, 0.014, out, hind)
  if (body > 0) { const up = (z - 0.137) * 0.75 + (y - 0.228) * 0.66; if (z > 0.13 && up > 0.015) chain(NECK, up, 0.02, out, body); else chain(BACK, z, 0.026, out, body) }
  // Toes
  for (const [leg, at] of [['Front', 0.166], ['Hind', -0.092]]) { const b = `${s}_${leg}Leg_${leg === 'Front' ? 'Ball' : 'Ankle'}`, k = out[b] ? out[b] * step(at - 0.012, at + 0.012, z) * (1 - step(0.015, 0.03, y)) : 0; if (k) { out[b] -= k; out[`${s}_${leg}Leg_Toe`] = k } }
  return out
}
for (const n of root.listNodes()) {
  if (!n.getSkin()) continue
  const names = n.getSkin().listJoints().map((j) => j.getName()), p = n.getMesh().listPrimitives()[0], pos = p.getAttribute('POSITION'), count = pos.getCount(), J = new Uint8Array(count * 4), W = new Uint8Array(count * 4), body = p.getMaterial().getName() !== 'material'
  for (let i = 0; i < count; i++) {
    const list = Object.entries(body ? weights(pos.getElement(i, [])) : { Neck_Top: 1 }).sort((a, b) => b[1] - a[1]).slice(0, 4), sum = list.reduce((t, l) => t + l[1], 0)
    list.forEach(([name, w], k) => { if (!names.includes(name)) throw new Error(name); J[i * 4 + k] = names.indexOf(name); W[i * 4 + k] = Math.round((w / sum) * 255) })
    W[i * 4] += 255 - (W[i * 4] + W[i * 4 + 1] + W[i * 4 + 2] + W[i * 4 + 3])
  }
  const acc = (a, norm) => doc.createAccessor().setType('VEC4').setArray(a).setNormalized(norm).setBuffer(root.listBuffers()[0])
  p.setAttribute('JOINTS_0', acc(J, false)).setAttribute('WEIGHTS_0', acc(W, true))
  // The body came inside out, which only shows without two-sided materials
  if (body) {
    const idx = p.getIndices(), turned = new Uint16Array(idx.getCount()), n = p.getAttribute('NORMAL'), out = new Float32Array(n.getCount() * 3)
    for (let i = 0; i < idx.getCount(); i += 3) { turned[i] = idx.getScalar(i); turned[i + 1] = idx.getScalar(i + 2); turned[i + 2] = idx.getScalar(i + 1) }
    for (let i = 0; i < n.getCount(); i++) out.set(n.getElement(i, []).map((v) => -v), i * 3)
    p.setIndices(doc.createAccessor().setType('SCALAR').setArray(turned).setBuffer(root.listBuffers()[0]))
    p.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(out).setBuffer(root.listBuffers()[0]))
  }
  // Something flat was left behind between the paws, together with the eyes
  if (!body) { const idx = p.getIndices(), keep = []; for (let i = 0; i < idx.getCount(); i += 3) { const t = [0, 1, 2].map((k) => idx.getScalar(i + k)); if (t.every((v) => pos.getElement(v, [])[1] > 0.1)) keep.push(...t) } p.setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint16Array(keep)).setBuffer(root.listBuffers()[0])) }
}
await doc.transform(prune({ keepAttributes: true }), weld(), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 }))
doc.createExtension(EXTTextureWebP).setRequired(true)
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
Object.assign(root.getAsset(), { generator: 'la-driving-school/scripts/build-cat.mjs', copyright: 'Bicolor Cat by kenchoo, CC BY 4.0', extras: { source: 'https://sketchfab.com/3d-models/bicolor-cat-e623a618ca344a8393d7ba4d63ec23cf' } })
const bin = await io.writeBinary(doc)
writeFileSync('public/models/cat.glb', bin)
console.log('cat.glb', (bin.length / 1e3).toFixed(0), 'kB')
