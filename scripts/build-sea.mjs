/**
 * The animals and the diver of sunken Los Angeles, and those of the LA River.
 *
 *   npm run sea -- <folder with the models>
 *   npm run river -- <folder with the models>
 *
 * Every body becomes one light mesh with one picture for its color, at most one for its bumps, and one movement.
 * Two of them are scans with more than a million triangles. Those get a new picture, painted from the scan.
 */
import { writeFileSync } from 'node:fs'
import { Document, NodeIO, PropertyType } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { dedup, flatten, joinPrimitives, mergeDocuments, metalRough, prune, reorder, resample, simplifyPrimitive, unpartition, weld, weldPrimitive } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
import { Euler, Matrix4, Quaternion, Vector3 } from 'three'

const [, , SET, DIR, ONLY] = process.argv
/** `long` is its length in metres, `was` that in the file, and `mid` its middle there. All of them end up looking north. */
const BODIES = { sea: {
  whale: { long: 24, was: 1457, mid: [-17, 10, -93], turn: Math.PI, map: 1024, bump: 1024, clip: 'Swimming' },
  orca: { long: 7, was: 882, mid: [-3, 64, -437], turn: Math.PI, map: 1024, bump: 512 },
  shark: { long: 4.6, was: 12.5, mid: [0, 0, 1], turn: 0, keep: 0.7, map: 1024, bump: 512 },
  sailfish: { long: 2.8, was: 952, mid: [0, 257, -23], turn: Math.PI, map: 512, bump: 512, clip: 'Armature|Swim' },
  dolphin: { long: 2.7, was: 3.15, mid: [0.08, -1.6, -0.17], turn: Math.PI, keep: 0.22, map: 512, skip: /Cube/ },
  seahorse: { long: 0.6, was: 1.81, mid: [0, 0.905, 0.087], turn: Math.PI, keep: 0.2, map: 512, bump: 256 },
  crab: { long: 0.5, was: 3.19, mid: [-0.5, -0.5, 0], turn: Math.PI, keep: 0.7, map: 512, bump: 256 },
  squid: { long: 1.1, was: 0.455, mid: [0, -0.01, -0.017], turn: Math.PI, keep: 0.22, map: 1024 },
  diver: { long: 2.1, was: 2.06, mid: [0, 0.855, -0.144], turn: Math.PI, map: 1024, bump: 1024 },
  turtle: { long: 1.7, was: 53.8, mid: [0, -0.7, -0.7], turn: 0, scan: 9000, map: 1024, rig: true },
  balloonfish: { long: 0.6, was: 15.5, mid: [0.33, -0.2, -0.13], turn: -Math.PI / 2, scan: 13000, map: 1024, round: 0.75 },
}, river: {
  rainbow: { long: 1.5, was: 0.68, mid: [0, 0, 0.047], turn: 0, map: 1024, bump: 512, clip: 'Casual_Swim', skip: /Young/ },
  cutthroat: { long: 1.3, was: 0.246, mid: [0, 0.007, -0.045], turn: Math.PI, keep: 0.7, map: 1024, bump: 512, rate: 10 },
  carp: { long: 1.6, was: 0.296, mid: [-0.004, 0.003, 0.002], turn: -Math.PI / 2, keep: 0.16, map: 1024, rate: 10 },
  prawn: { long: 17, was: 3.4, mid: [2.12, -9.6, -7.17], turn: 0, keep: 0.75, map: 2048, bump: 1024 },
} }[SET]
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })

/** Paints a light copy of a scan: charts by the side they face, each texel with the color of the closest point of the scan. */
async function scan(from, { scan: goal, map: size, round = 0, rig }) {
  const P = [], C = [], F = []
  for (const node of from.getRoot().listNodes()) {
    if (!node.getMesh()) continue
    const m = new Matrix4().fromArray(node.getWorldMatrix())
    for (const p of node.getMesh().listPrimitives()) {
      const mat = p.getMaterial(), pos = p.getAttribute('POSITION'), col = p.getAttribute('COLOR_0'), uv = p.getAttribute('TEXCOORD_0'), tex = mat?.getBaseColorTexture()
      if (pos.getCount() < 100 || /Material.001/.test(mat?.getName() ?? '')) continue
      const pic = tex && !col ? await sharp(tex.getImage()).resize(2048, 2048).removeAlpha().raw().toBuffer() : null, f = mat.getBaseColorFactor(), at = P.length / 3, e = [], v = new Vector3()
      for (let i = 0; i < pos.getCount(); i++) {
        v.fromArray(pos.getElement(i, e)).applyMatrix4(m); P.push(v.x, v.y, v.z)
        if (pic) { uv.getElement(i, e); const x = Math.min(2047, Math.max(0, Math.floor(e[0] * 2048))), y = Math.min(2047, Math.max(0, Math.floor(e[1] * 2048))), k = (y * 2048 + x) * 3; C.push(pic[k], pic[k + 1], pic[k + 2]) }
        else { col.getElement(i, e); for (let k = 0; k < 3; k++) { const l = e[k] * (tex ? 1 : f[k]); C.push(255 * (l < 0.0031 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055)) } }
      }
      const ix = p.getIndices()
      if (ix) for (const i of ix.getArray()) F.push(at + i); else for (let i = 0; i < pos.getCount(); i++) F.push(at + i)
    }
  }
  const pos = new Float32Array(P), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
  for (let i = 0; i < pos.length; i++) { const k = i % 3; lo[k] = Math.min(lo[k], pos[i]); hi[k] = Math.max(hi[k], pos[i]) }
  const span = Math.max(...hi.map((h, k) => h - lo[k]))
  // One vertex per place, whatever the pictures of the scan were cut into
  const seen = new Map(), to = new Uint32Array(pos.length / 3)
  for (let i = 0; i < to.length; i++) { const key = [0, 1, 2].map((k) => Math.round(((pos[i * 3 + k] - lo[k]) / span) * 20000)).join(); if (!seen.has(key)) seen.set(key, i); to[i] = seen.get(key) }
  const whole = new Uint32Array(F.length); let w = 0
  for (let i = 0; i < F.length; i += 3) { const a = to[F[i]], b = to[F[i + 1]], c = to[F[i + 2]]; if (a !== b && b !== c && a !== c) { whole[w++] = a; whole[w++] = b; whole[w++] = c } }
  let [ix, off] = MeshoptSimplifier.simplify(whole.slice(0, w), pos, 3, goal * 3, 0.05, ['LockBorder'].slice(1))
  if (ix.length > goal * 4) [ix, off] = MeshoptSimplifier.simplifySloppy(ix, pos, 3, null, goal * 3, 0.05)
  console.log('  scan', F.length / 3, 'triangles, now', ix.length / 3, 'off by', off.toFixed(4))
  const n = ix.length / 3, at = (i) => new Vector3().fromArray(pos, i * 3), side = [], face = []
  const soft = new Map()
  for (let t = 0; t < n; t++) {
    const [a, b, c] = [0, 1, 2].map((k) => at(ix[t * 3 + k])), f = b.clone().sub(a).cross(c.clone().sub(a)); face.push(f)
    for (let k = 0; k < 3; k++) { const i = ix[t * 3 + k]; soft.set(i, (soft.get(i) ?? new Vector3()).add(f)) }
  }
  const mid = lo.map((l, k) => (l + hi[k]) / 2)
  for (const [i, v] of soft) {
    if (v.length() < 1e-9) v.fromArray(pos, i * 3).sub(new Vector3(...mid))
    v.normalize()
    // Hundreds of spines would only be noise. The light falls on the body as if it were round
    if (round) v.multiplyScalar(1 - round).addScaledVector(at(i).sub(new Vector3(...mid)).normalize(), round).normalize()
  }
  for (let t = 0; t < n; t++) { const f = [0, 1, 2].reduce((s, k) => s.add(soft.get(ix[t * 3 + k])), new Vector3()).add(face[t].clone().normalize()), a = [f.x, f.y, f.z], k = a.reduce((m, v, i) => (Math.abs(v) > Math.abs(a[m]) ? i : m), 0); side.push(k * 2 + (a[k] < 0 ? 1 : 0)) }
  // Neighbors that face the same way share a chart
  const edges = new Map(), group = Array.from({ length: n }, (_, i) => i), find = (i) => { while (group[i] !== i) i = group[i] = group[group[i]]; return i }
  for (let t = 0; t < n; t++) for (let k = 0; k < 3; k++) { const a = ix[t * 3 + k], b = ix[t * 3 + ((k + 1) % 3)], key = a < b ? `${a},${b}` : `${b},${a}`, o = edges.get(key); if (o === undefined) edges.set(key, t); else if (side[o] === side[t]) group[find(o)] = find(t) }
  const charts = new Map()
  for (let t = 0; t < n; t++) { const g = find(t); if (!charts.has(g)) charts.set(g, { t: [], x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }); const c = charts.get(g); c.t.push(t); for (let k = 0; k < 3; k++) { const p = flat(at(ix[t * 3 + k]), side[t]); c.x0 = Math.min(c.x0, p[0]); c.x1 = Math.max(c.x1, p[0]); c.y0 = Math.min(c.y0, p[1]); c.y1 = Math.max(c.y1, p[1]) } }
  function flat(p, s) { const a = [p.x, p.y, p.z]; a.splice(s >> 1, 1); return a }
  const list = [...charts.values()].sort((a, b) => b.y1 - b.y0 - a.y1 + a.y0), gap = 3
  let scale = (size * 1.2) / span, ok = false
  while (!ok) { let x = 1, y = 1, row = 0; ok = true; scale *= 0.97; for (const c of list) { const cw = Math.ceil((c.x1 - c.x0) * scale) + gap * 2, ch = Math.ceil((c.y1 - c.y0) * scale) + gap * 2; if (x + cw > size) { x = 1; y += row; row = 0 } if (x + cw > size || y + ch > size) { ok = false; break } c.at = [x + gap, y + gap]; x += cw; row = Math.max(row, ch) } }
  // The scan sorted into small boxes, to find the closest point quickly
  const cell = span / 110, boxes = new Map(), key = (x, y, z) => (x * 4096 + y) * 4096 + z, idx = (v, k) => Math.floor((v - lo[k]) / cell) + 2
  for (let i = 0; i < pos.length / 3; i++) { const k = key(idx(pos[i * 3], 0), idx(pos[i * 3 + 1], 1), idx(pos[i * 3 + 2], 2)); let l = boxes.get(k); if (!l) boxes.set(k, (l = [])); l.push(i) }
  const color = (p) => {
    const g = [idx(p.x, 0), idx(p.y, 1), idx(p.z, 2)], best = []
    for (let r = 1; r < 5 && !best.length; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) for (const i of boxes.get(key(g[0] + a, g[1] + b, g[2] + c)) ?? []) { const d = (pos[i * 3] - p.x) ** 2 + (pos[i * 3 + 1] - p.y) ** 2 + (pos[i * 3 + 2] - p.z) ** 2; if (best.length < 4 || d < best[best.length - 1][0]) { best.push([d, i]); best.sort((x, y) => x[0] - y[0]); if (best.length > 4) best.pop() } }
    const out = [0, 0, 0]; let sum = 0
    for (const [d, i] of best) { const w = 1 / (d + 1e-9 * span * span); sum += w; for (let k = 0; k < 3; k++) out[k] += C[i * 3 + k] * w }
    return out.map((v) => v / (sum || 1))
  }
  const px = new Float32Array(size * size * 3), done = new Uint8Array(size * size), VP = [], VN = [], VU = [], I = []
  for (const c of list) {
    const local = new Map()
    for (const t of c.t) {
      const s = side[t], ps = [0, 1, 2].map((k) => at(ix[t * 3 + k])), uv = ps.map((p) => { const f = flat(p, s); return [c.at[0] + (f[0] - c.x0) * scale, c.at[1] + (f[1] - c.y0) * scale] })
      for (let k = 0; k < 3; k++) { const i = ix[t * 3 + k]; if (!local.has(i)) { local.set(i, VP.length / 3); VP.push(...ps[k].toArray()); VN.push(...soft.get(i).toArray()); VU.push(uv[k][0] / size, uv[k][1] / size) } I.push(local.get(i)) }
      const [a, b, d] = uv, area = (b[0] - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (b[1] - a[1])
      if (Math.abs(area) < 1e-6) continue
      for (let y = Math.floor(Math.min(a[1], b[1], d[1])) - 1; y <= Math.max(a[1], b[1], d[1]) + 1; y++) for (let x = Math.floor(Math.min(a[0], b[0], d[0])) - 1; x <= Math.max(a[0], b[0], d[0]) + 1; x++) {
        const qx = x + 0.5, qy = y + 0.5, u = ((qx - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (qy - a[1])) / area, v = ((b[0] - a[0]) * (qy - a[1]) - (qx - a[0]) * (b[1] - a[1])) / area, inside = u > -0.02 && v > -0.02 && u + v < 1.02
        const o = y * size + x
        if (!inside || x < 0 || y < 0 || x >= size || y >= size || done[o]) continue
        done[o] = 1
        px.set(color(ps[0].clone().multiplyScalar(1 - u - v).addScaledVector(ps[1], u).addScaledVector(ps[2], v)), o * 3)
      }
    }
  }
  // Colors bleed over the edges of the charts, so that small copies of the picture stay clean
  for (let r = 0; r < 12; r++) { const was = done.slice(); for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const o = y * size + x; if (was[o]) continue; let c = 0; const s = [0, 0, 0]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= size || Y >= size || !was[Y * size + X]) continue; c++; for (let k = 0; k < 3; k++) s[k] += px[(Y * size + X) * 3 + k] } if (c) { done[o] = 1; for (let k = 0; k < 3; k++) px[o * 3 + k] = s[k] / c } } }
  const png = await sharp(Buffer.from(Uint8Array.from(px, (v) => Math.max(0, Math.min(255, v)))), { raw: { width: size, height: size, channels: 3 } }).png().toBuffer()
  const doc = new Document(), buffer = doc.createBuffer(), acc = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(buffer)
  const mat = doc.createMaterial('scan').setBaseColorTexture(doc.createTexture('scan').setMimeType('image/png').setImage(new Uint8Array(png)))
  const body = doc.createNode('body')
  doc.createScene().addChild(body.setMesh(doc.createMesh('body').addPrimitive(doc.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', new Uint16Array(I))).setAttribute('POSITION', acc('VEC3', new Float32Array(VP))).setAttribute('NORMAL', acc('VEC3', new Float32Array(VN))).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(VU))))))
  if (rig) paddle(doc, body, VP, acc)
  return doc
}

/** The turtle comes as a statue. Its flippers get a bone each, and a slow stroke. */
function paddle(doc, body, P, acc) {
  const ROOTS = [[0, 0, 0], [-13, -2, -9], [13, -2, -9], [-9, -2, 17], [9, -2, 17]], n = P.length / 3, J = new Uint8Array(n * 4), W = new Float32Array(n * 4)
  for (let i = 0; i < n; i++) {
    const [x, , z] = P.slice(i * 3, i * 3 + 3), r = Math.hypot(x / 14.6, (z - 3.3) / 20), out = Math.max(0, Math.min(1, (r - 0.9) / 0.4)), head = Math.abs(x) < 6 && z < 0, tail = Math.abs(x) < 2.5
    const w = head || tail ? 0 : out * out * (3 - 2 * out), bone = (z < 4 ? 1 : 3) + (x > 0 ? 1 : 0)
    J.set([0, bone], i * 4); W.set([1 - w, w], i * 4)
  }
  const p = body.getMesh().listPrimitives()[0].setAttribute('JOINTS_0', acc('VEC4', J)).setAttribute('WEIGHTS_0', acc('VEC4', W))
  if (!p) return
  const joints = ROOTS.map((t, i) => doc.createNode(`turtle-${i}`).setTranslation(t)), skin = doc.createSkin().setInverseBindMatrices(acc('MAT4', new Float32Array(ROOTS.flatMap((t) => new Matrix4().makeTranslation(...t).invert().toArray()))))
  joints.forEach((j, i) => { skin.addJoint(j); if (i) joints[0].addChild(j) })
  doc.getRoot().listScenes()[0].addChild(joints[0]); body.setSkin(skin)
  const N = 25, long = 2.8, times = acc('SCALAR', Float32Array.from({ length: N }, (_, i) => (i / (N - 1)) * long)), anim = doc.createAnimation('turtle')
  for (let b = 1; b < 5; b++) {
    const s = b % 2 ? 1 : -1, front = b < 3, out = []
    for (let i = 0; i < N; i++) {
      const a = (i / (N - 1)) * Math.PI * 2, e = front ? new Euler(0.35 * Math.cos(a), s * (0.12 + 0.28 * Math.cos(a + 0.5)), s * (0.08 + 0.62 * Math.sin(a)), 'YZX') : new Euler(0, s * 0.3 * Math.sin(a + 1), s * 0.12 * Math.sin(a))
      out.push(...new Quaternion().setFromEuler(e).toArray())
    }
    const sampler = doc.createAnimationSampler().setInput(times).setOutput(acc('VEC4', new Float32Array(out)))
    anim.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(joints[b]).setTargetPath('rotation').setSampler(sampler))
  }
}

/** Keeps one key every `step` seconds, and the last one. */
function thin(sampler, step) {
  const input = sampler.getInput(), output = sampler.getOutput(), n = input.getCount(), keep = [0], e = []
  for (let i = 1; i < n; i++) if (i === n - 1 || input.getScalar(i) - input.getScalar(keep.at(-1)) >= step - 1e-4) keep.push(i)
  const pick = (a) => a.clone().setArray(new Float32Array(keep.flatMap((i) => [...a.getElement(i, e)])))
  sampler.setInput(pick(input)).setOutput(pick(output))
}

const all = new Document()
all.createExtension(EXTTextureWebP).setRequired(true)
const scene = all.createScene(SET), only = ONLY?.split(',')
for (const [id, how] of Object.entries(BODIES)) {
  if (only && !only.includes(id)) continue
  let doc = await io.read(`${DIR}/${id}.glb`)
  const { title, author, license, source } = doc.getRoot().getAsset().extras ?? {}
  if (how.scan) doc = await scan(doc, how)
  const root = doc.getRoot()
  for (const n of root.listNodes()) {
    const m = n.getMesh()
    if (!m) continue
    if (how.skip?.test(`${n.getName()} ${m.getName()}`) || (!how.scan && !n.getSkin() && root.listSkins().length)) { n.setMesh(null); continue }
    for (const p of m.listPrimitives()) for (const t of p.listTargets()) p.removeTarget(t)
  }
  for (const m of root.listMeshes()) m.setWeights([])
  const clips = root.listAnimations(), bones = new Set(root.listSkins().flatMap((s) => s.listJoints()))
  clips.forEach((a) => { if (how.clip && a.getName() !== how.clip) a.dispose(); else { a.setName(id); for (const c of a.listChannels()) if (c.getTargetPath() === 'weights' || !bones.has(c.getTargetNode())) c.dispose() } })
  // Some movements were saved a hundred times a second
  if (how.rate) for (const a of clips) for (const s of a.listSamplers()) thin(s, 1 / how.rate)
  await doc.transform(metalRough())
  for (const m of root.listMaterials()) {
    const map = m.getBaseColorTexture(), bump = how.bump ? m.getNormalTexture() : null, f = m.getBaseColorFactor()
    for (const e of m.listExtensions()) m.setExtension(e.extensionName, null)
    m.setNormalTexture(bump).setMetallicRoughnessTexture(null).setOcclusionTexture(null).setEmissiveTexture(null).setEmissiveFactor([0, 0, 0]).setAlphaMode('OPAQUE').setMetallicFactor(0).setRoughnessFactor(0.6).setDoubleSided(false)
    if (!map) { const srgb = f.slice(0, 3).map((v) => Math.round(255 * v ** (1 / 2.2))); m.setBaseColorTexture(doc.createTexture(`${id}-flat`).setMimeType('image/png').setImage(new Uint8Array(await sharp({ create: { width: 4, height: 4, channels: 3, background: { r: srgb[0], g: srgb[1], b: srgb[2] } } }).png().toBuffer()))) }
    m.setBaseColorFactor([1, 1, 1, 1])
    for (const [t, size] of [[map, how.map], [bump, how.bump]]) {
      if (!t) continue
      t.setImage(new Uint8Array(await sharp(t.getImage()).removeAlpha().resize(size, size, { withoutEnlargement: true }).webp({ quality: t === map ? 82 : 86 }).toBuffer())).setMimeType('image/webp').setURI('')
    }
    for (const i of [m.getBaseColorTextureInfo(), m.getNormalTextureInfo()]) i?.setTexCoord(0)
  }
  const used = new Set(root.listMaterials().flatMap((m) => [m.getBaseColorTexture(), m.getNormalTexture()]))
  for (const t of root.listTextures()) if (!used.has(t)) t.dispose()
  let count = 0
  for (const m of root.listMeshes()) {
    for (const p of m.listPrimitives()) {
      for (const s of p.listSemantics()) if (!['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0'].includes(s)) p.setAttribute(s, null)
      weldPrimitive(p)
      if (how.keep) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: how.keep, error: 0.01 })
      count += p.getIndices().getCount() / 3
    }
  }
  await doc.transform(prune({ propertyTypes: Object.values(PropertyType).filter((t) => t !== 'Skin'), keepLeaves: false }), resample({ tolerance: 3e-4 }), dedup({ propertyTypes: ['Accessor', 'Texture', 'Material'] }))
  // Everything hangs from one node with the animal's name
  const size = how.long / how.was, turn = new Quaternion().setFromEuler(new Euler(0, how.turn, 0)), top = doc.createNode(`${id}-fit`).setScale([size, size, size]).setRotation(turn.toArray()).setTranslation(new Vector3(...how.mid).multiplyScalar(-size).applyQuaternion(turn).toArray())
  for (const s of root.listScenes()) { for (const c of s.listChildren()) { s.removeChild(c); top.addChild(c) } s.dispose() }
  doc.createScene(id).addChild(doc.createNode(id).setExtras({ title, author, license, source }).addChild(top))
  console.log(id.padEnd(12), count, 'triangles,', root.listMeshes().reduce((s, m) => s + m.listPrimitives().length, 0), 'parts,', root.listSkins().map((s) => s.listJoints().length).join(), 'bones,', root.listAnimations().map((a) => a.listChannels().length).join(), 'tracks |', license)
  mergeDocuments(all, doc)
  for (const s of all.getRoot().listScenes()) if (s !== scene) { for (const c of s.listChildren()) { s.removeChild(c); scene.addChild(c) } s.dispose() }
}
all.getRoot().setDefaultScene(scene)
const credits = scene.listChildren().map((n) => { const e = n.getExtras(); return `"${e.title}" by ${e.author}, ${e.license}` })
Object.assign(all.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-sea.mjs', copyright: credits.join('; ') })
await all.transform(unpartition(), reorder({ encoder: MeshoptEncoder }))
all.createExtension(KHRMeshQuantization).setRequired(true)
for (const m of all.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const n = p.getAttribute('NORMAL'); if (n?.getArray() instanceof Float32Array) n.setArray(Int8Array.from(n.getArray(), (x) => Math.round(x * 127))).setNormalized(true) }
all.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(all), to = only ? `${DIR}/out.glb` : `public/models/${SET}.glb`
writeFileSync(to, bin)
console.log(to, (bin.length / 1e3).toFixed(0), 'kB')
