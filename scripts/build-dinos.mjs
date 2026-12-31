/**
 * The animals of Los Angeles, 66 million years ago.
 *
 *   npm run dinos -- <folder with trex.glb, ptera_anim.glb, triceratops_dinosaur.glb and stegosaur_dinosaur.glb>
 *
 * Every animal leaves as one light mesh in metres that looks north, on bones that are not turned in its resting pose, so
 * `beasts.ts` can move them all in the same way. Two of the models come without bones and get their own here.
 * The long-neck and the mosasaur are sculpted by this script.
 */
import { writeFileSync } from 'node:fs'
import path from 'node:path'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
import { ConeGeometry, Matrix3, Matrix4, Quaternion, SphereGeometry, Vector3 } from 'three'

await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })
const SRC = process.argv[2], RAW = process.argv[3]
const all = new Document(), buffer = all.createBuffer(), scene = all.createScene('dinos'), prims = [], credits = []
const acc = (type, array) => all.createAccessor().setType(type).setArray(array).setBuffer(buffer)
all.createExtension(EXTTextureWebP).setRequired(true)
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

/* ------------------------------------------------------------------ helpers */

/** Everything a file shows, as one mesh in world coordinates. */
function soup(from) {
  const out = { P: [], N: [], U: [], I: [] }, v = new Vector3(), n3 = new Matrix3()
  for (const node of from.getRoot().listNodes()) {
    if (!node.getMesh()) continue
    const m = new Matrix4().fromArray(node.getWorldMatrix()); n3.getNormalMatrix(m)
    for (const p of node.getMesh().listPrimitives()) {
      const pos = p.getAttribute('POSITION'), nor = p.getAttribute('NORMAL'), uv = p.getAttribute('TEXCOORD_0'), base = out.P.length / 3
      for (let i = 0; i < pos.getCount(); i++) {
        out.P.push(...v.fromArray(pos.getElement(i, [])).applyMatrix4(m).toArray())
        out.N.push(...v.fromArray(nor.getElement(i, [])).applyMatrix3(n3).normalize().toArray())
        out.U.push(...uv.getElement(i, []))
      }
      for (const i of p.getIndices().getArray()) out.I.push(base + i)
    }
  }
  return out
}
/** Corners that sit in the same place, whatever their texture says. */
function joined(P) {
  const seen = new Map(), id = []
  for (let i = 0; i < P.length / 3; i++) { const k = [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]].map((x) => x.toPrecision(6)).join(); if (!seen.has(k)) seen.set(k, seen.size); id.push(seen.get(k)) }
  return { id, n: seen.size }
}
/** Gives every corner the bone that `rule` names, then lets neighbours share. Loose pieces like plates stay stiff. */
function weigh(mesh, rule, rounds, loose) {
  const { id, n } = joined(mesh.P), next = Array.from({ length: n }, () => new Set()), up = Array.from({ length: n }, (_, i) => i), at = []
  const root = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i }
  for (let i = 0; i < id.length; i++) at[id[i]] = [mesh.P[i * 3], mesh.P[i * 3 + 1], mesh.P[i * 3 + 2]]
  for (let i = 0; i < mesh.I.length; i += 3) { const t = [0, 1, 2].map((k) => id[mesh.I[i + k]]); t.forEach((a, k) => { const b = t[(k + 1) % 3]; next[a].add(b); next[b].add(a); up[root(a)] = root(b) }) }
  let W = at.map((p) => new Map([[rule(...p), 1]]))
  const sizes = new Map(); for (let i = 0; i < n; i++) sizes.set(root(i), (sizes.get(root(i)) ?? 0) + 1)
  const body = [...sizes].sort((a, b) => b[1] - a[1])[0][0]
  for (let r = 0; r < rounds; r++) W = W.map((w, i) => {
    if (root(i) !== body) return w
    const sum = new Map(), add = (m, k) => { for (const [b, x] of m) sum.set(b, (sum.get(b) ?? 0) + x * k) }
    add(w, 0.4); for (const j of next[i]) add(W[j], 0.6 / next[i].size)
    return sum
  })
  if (loose) {
    // Each piece takes what the body has where the piece is rooted
    const pieces = new Map(); for (let i = 0; i < n; i++) if (root(i) !== body) { const r = root(i); if (!pieces.has(r)) pieces.set(r, []); pieces.get(r).push(i) }
    const skin = []; for (let i = 0; i < n; i++) if (root(i) === body) skin.push(i)
    for (const list of pieces.values()) {
      let best = Infinity, who = 0
      const low = list.reduce((a, b) => (at[a][1] < at[b][1] ? a : b))
      for (const i of skin) { const d = Math.hypot(at[i][0] - at[low][0], at[i][1] - at[low][1], at[i][2] - at[low][2]); if (d < best) { best = d; who = i } }
      for (const i of list) W[i] = W[who]
    }
  }
  return id.map((i) => [...W[i]].filter(([, k]) => k > 0.01).sort((a, b) => b[1] - a[1]).slice(0, 4))
}
function slim(mesh, W, keep) {
  if (mesh.I.length / 3 <= keep) return mesh.I
  const [index, error] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(mesh.I), new Float32Array(mesh.P), 3, new Float32Array(mesh.N), 3, [0.5, 0.5, 0.5], null, keep * 3, 0.02, [])
  console.log('  simplified', mesh.I.length / 3, '->', index.length / 3, 'off by', error.toFixed(4))
  return Array.from(index)
}
/** Writes one animal. `place` takes the numbers of the source to metres, looking to -z. BONES: [name, parent, x, y, z] in source numbers. */
function animal(name, mesh, BONES, W, place, mat, keep = Infinity) {
  const index = slim(mesh, W, keep), map = new Map(), out = { P: [], N: [], U: [], J: [], W: [], I: [] }, v = new Vector3(), n3 = new Matrix3().getNormalMatrix(place), bone = (id) => { const i = BONES.findIndex((b) => b[0] === id); if (i < 0) throw new Error(`${name} has no ${id}`); return i }
  for (const i of index) {
    if (!map.has(i)) {
      map.set(i, map.size)
      out.P.push(...v.fromArray(mesh.P, i * 3).applyMatrix4(place).toArray()); out.N.push(...v.fromArray(mesh.N, i * 3).applyMatrix3(n3).normalize().toArray())
      if (mesh.U) out.U.push(mesh.U[i * 2], mesh.U[i * 2 + 1])
      const w = W[i], sum = w.reduce((s, [, k]) => s + k, 0)
      for (let k = 0; k < 4; k++) { out.J.push(w[k] ? bone(w[k][0]) : 0); out.W.push(w[k] ? w[k][1] / sum : 0) }
    }
    out.I.push(map.get(i))
  }
  const at = BONES.map(([, , x, y, z]) => new Vector3(x, y, z).applyMatrix4(place)), top = all.createNode(name)
  const joints = BONES.map(([id, parent], i) => { const p = parent ? bone(parent) : -1, t = at[i].clone(); if (p >= 0) t.sub(at[p]); return all.createNode(`${name}-${id}`).setTranslation(t.toArray()) })
  BONES.forEach(([, parent], i) => { (parent ? joints[bone(parent)] : top).addChild(joints[i]) })
  const skin = all.createSkin(name).setInverseBindMatrices(acc('MAT4', new Float32Array(at.flatMap((t) => new Matrix4().makeTranslation(-t.x, -t.y, -t.z).toArray()))))
  joints.forEach((j) => skin.addJoint(j))
  const prim = all.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', map.size > 65535 ? new Uint32Array(out.I) : new Uint16Array(out.I)))
    .setAttribute('POSITION', acc('VEC3', new Float32Array(out.P))).setAttribute('NORMAL', acc('VEC3', new Float32Array(out.N)))
    .setAttribute('JOINTS_0', acc('VEC4', new Uint8Array(out.J))).setAttribute('WEIGHTS_0', acc('VEC4', new Float32Array(out.W)))
  if (mesh.U) prim.setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(out.U)))
  prims.push(prim)
  // The same corners with fewer triangles, for animals further away
  const [few] = MeshoptSimplifier.simplify(new Uint32Array(out.I), new Float32Array(out.P), 3, Math.floor(out.I.length * 0.2 / 3) * 3, 0.05)
  const less = all.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', new Uint16Array(few)))
  for (const id of prim.listSemantics()) less.setAttribute(id, prim.getAttribute(id))
  console.log('  from afar', few.length / 3)
  top.addChild(all.createNode(`${name}-body`).setMesh(all.createMesh(name).addPrimitive(prim).addPrimitive(less)).setSkin(skin))
  scene.addChild(top)
  const box = [0, 1, 2].map((k) => { let a = Infinity, b = -Infinity; for (let i = k; i < out.P.length; i += 3) { a = Math.min(a, out.P[i]); b = Math.max(b, out.P[i]) } return `${a.toFixed(2)}..${b.toFixed(2)}` })
  console.log(name, index.length / 3, 'triangles', map.size, 'corners', box.join(' | '))
}
const picture = async (name, bytes, size, quality, change = (s) => s) => all.createTexture(name).setMimeType('image/webp').setImage(new Uint8Array(await change(sharp(bytes, { limitInputPixels: false }).removeAlpha().resize(size, size)).webp({ quality }).toBuffer()))
const skinOf = async (name, color, normal, rough, size, change) => all.createMaterial(name).setBaseColorTexture(await picture(name, color, size, 82, change)).setNormalTexture(await picture(`${name}-n`, normal, size, 80)).setRoughnessFactor(rough).setMetallicFactor(0)
const credit = (from) => { const { title, author, license } = from.getRoot().getAsset().extras; credits.push(`"${title}" by ${author}, ${license}`) }
const facing = (scale, turn = Math.PI) => new Matrix4().makeRotationY(turn).multiply(new Matrix4().makeScale(scale, scale, scale))

/* ----------------------------------------------------- the two with bones */

/** Bends the mesh the way its bones stand now, and hands every bone's weight to the one of ours that takes its place. */
function posed(from, ours) {
  const node = from.getRoot().listNodes().find((n) => n.getMesh() && n.getSkin()), skin = node.getSkin(), joints = skin.listJoints(), inv = skin.getInverseBindMatrices(), parent = new Map()
  for (const n of from.getRoot().listNodes()) for (const c of n.listChildren()) parent.set(c, n)
  const mats = joints.map((j, i) => new Matrix4().fromArray(j.getWorldMatrix()).multiply(new Matrix4().fromArray(inv.getElement(i, []))))
  const plain = (n) => n.getName().replace(/[._]\d+(_\d+)?$/, ''), own = joints.map((j) => { let n = j; while (n && !ours.has(plain(n))) n = parent.get(n); return n ? ours.get(plain(n)) : [...ours.values()][0] })
  const mesh = { P: [], N: [], U: [], I: [] }, W = [], v = new Vector3(), q = new Vector3(), sum = new Vector3(), nor = new Vector3(), n3 = new Matrix3()
  for (const p of node.getMesh().listPrimitives()) {
    const pos = p.getAttribute('POSITION'), no = p.getAttribute('NORMAL'), uv = p.getAttribute('TEXCOORD_0'), J = p.getAttribute('JOINTS_0'), K = p.getAttribute('WEIGHTS_0'), base = mesh.P.length / 3
    for (let i = 0; i < pos.getCount(); i++) {
      const j = J.getElement(i, []), k = K.getElement(i, []), share = new Map(), much = k.reduce((a, b) => a + b, 0)
      sum.set(0, 0, 0); nor.set(0, 0, 0)
      j.forEach((b, c) => { if (!k[c]) return; const w = k[c] / much; sum.addScaledVector(v.fromArray(pos.getElement(i, [])).applyMatrix4(mats[b]), w); nor.addScaledVector(q.fromArray(no.getElement(i, [])).applyMatrix3(n3.setFromMatrix4(mats[b])).normalize(), w); share.set(own[b], (share.get(own[b]) ?? 0) + w) })
      mesh.P.push(...sum.toArray()); mesh.N.push(...nor.normalize().toArray()); mesh.U.push(...uv.getElement(i, [])); W.push([...share].sort((a, b) => b[1] - a[1]))
    }
    for (const i of p.getIndices().getArray()) mesh.I.push(base + i)
  }
  const where = new Map(joints.map((j) => [plain(j), new Vector3().setFromMatrixPosition(new Matrix4().fromArray(j.getWorldMatrix()))]))
  return { mesh, W, where }
}
{
  const from = await io.read(path.join(SRC, 'trex.glb')), side = (s, S) => [[`bn_${S}UpLeg`, `thigh${s}`, 'hips'], [`bn_${S}Leg`, `shin${s}`, `thigh${s}`], [`bn_${S}Foot`, `foot${s}`, `shin${s}`], [`bn_${S}Ball`, `toes${s}`, `foot${s}`], [`bn_${S}Arm`, `arm${s}`, 'chest'], [`bn_${S}ForeArm`, `hand${s}`, `arm${s}`]]
  const LIST = [['bn_Spine', 'hips', ''], ['bn_Spine1', 'belly', 'hips'], ['bn_Spine2', 'chest', 'belly'], ['bn_Neck', 'neck', 'chest'], ['bn_Neck1', 'neck1', 'neck'], ['bn_Neck2', 'neck2', 'neck1'], ['bn_Head', 'head', 'neck2'], ['bn_Jaw', 'jaw', 'head'],
    ...Array.from({ length: 8 }, (_, i) => [`bn_Tail0${i + 1}`, `tail${i + 1}`, i ? `tail${i}` : 'hips']), ...side('L', 'Left'), ...side('R', 'Right')]
  const { mesh, W, where } = posed(from, new Map([...LIST.map(([a, b]) => [a, b]), ['bn_LeftShoulder', 'chest'], ['bn_RightShoulder', 'chest']]))
  const bones = LIST.map(([a, b, p]) => [b, p, ...where.get(a).toArray()]), tex = from.getRoot().listTextures(), sg = tex.map((t) => t.getImage())
  animal('rex', mesh, bones, W, facing(3.7), await skinOf('rex', sg[0], from.getRoot().listMaterials()[0].getNormalTexture().getImage(), 0.62, 2048))
  credit(from)
}
{
  const from = await io.read(path.join(SRC, 'ptera_anim.glb')), clip = from.getRoot().listAnimations()[0]
  const at = (t) => { for (const c of clip.listChannels()) {
    const s = c.getSampler(), T = s.getInput().getArray(), o = s.getOutput(), n = c.getTargetNode(), what = c.getTargetPath()
    let k = 0; while (k < T.length - 2 && T[k + 1] < t) k++
    const f = Math.min(1, Math.max(0, (t - T[k]) / (T[k + 1] - T[k] || 1))), a = o.getElement(k, []), b = o.getElement(Math.min(k + 1, T.length - 1), [])
    if (what === 'rotation') n.setRotation(new Quaternion().fromArray(a).slerp(new Quaternion().fromArray(b), f).toArray())
    else if (what === 'translation') n.setTranslation(a.map((x, i) => x + (b[i] - x) * f))
    else if (what === 'scale') n.setScale(a.map((x, i) => x + (b[i] - x) * f))
  } }
  const get = (re) => new Vector3().fromArray(from.getRoot().listNodes().find((n) => re.test(n.getName())).getWorldMatrix().slice(12, 15))
  // The moment in the clip at which both wings are spread the flattest
  let best = Infinity, when = 0
  for (let t = 0; t < 10.6; t += 0.05) {
    at(t)
    const c = get(/^chest/), up = get(/^neck_01/).sub(get(/^pelvis/)).normalize(), side = get(/^LupperArm/).sub(get(/^RupperArm/)).normalize(), top = new Vector3().crossVectors(up, side)
    let bad = 0
    for (const s of ['L', 'R']) for (const j of ['forearm', 'wrist', 'wing01', 'wing02', 'wing03']) bad += Math.abs(get(new RegExp(`^${s}${j}\\.`, 'i')).sub(c).dot(top)) - 0.6 * Math.abs(get(new RegExp(`^${s}${j}\\.`, 'i')).sub(c).dot(side))
    if (bad < best) { best = bad; when = t }
  }
  at(when)
  console.log('  wings flattest at', when.toFixed(2))
  const side = (s) => [[`${s}upperArm`, `arm${s}`, 'chest'], [`${s}foreArm`, `fore${s}`, `arm${s}`], [`${s}wrist`, `wrist${s}`, `fore${s}`], [`${s}wing01`, `tip${s}`, `wrist${s}`], [`${s}wing02`, `tipp${s}`, `tip${s}`], [`${s}thigh`, `leg${s}`, 'hips']]
  const LIST = [['chest', 'chest', ''], ['pelvis', 'hips', 'chest'], ['neck_01', 'neck', 'chest'], ['neck_03', 'neck1', 'neck'], ['head', 'head', 'neck1'], ['jaw', 'jaw', 'head'], ...side('L'), ...side('R')]
  const { mesh, W, where } = posed(from, new Map([...LIST.map(([a, b]) => [a, b]), ['Lwing04', 'foreL'], ['Rwing04', 'foreR'], ['L_clevicle', 'chest'], ['R_clevicle', 'chest'], ['spine2', 'hips'], ['spine1', 'hips']]))
  // Its own axes: along the back, across the wings
  const ahead = where.get('neck_01').clone().sub(where.get('pelvis')).normalize(), left = where.get('LupperArm').clone().sub(where.get('RupperArm')).normalize(), up = new Vector3().crossVectors(ahead, left).normalize()
  ahead.crossVectors(left, up)
  const wide = where.get('Lwing03').distanceTo(where.get('Rwing03')), basis = new Matrix4().makeBasis(left.clone().negate(), up, ahead.clone().negate()).transpose(), k = 6.6 / wide
  // Wings that point up instead of down would fly upside down
  const place = new Matrix4().makeScale(k, k, k).multiply(basis).multiply(new Matrix4().makeTranslation(...where.get('chest').clone().negate().toArray())), m = from.getRoot().listMaterials()[0]
  animal('ptera', mesh, LIST.map(([a, b, p]) => [b, p, ...where.get(a).toArray()]), W, place, await skinOf('ptera', m.getBaseColorTexture().getImage(), m.getNormalTexture().getImage(), 0.7, 1024))
  credit(from)
}

/* -------------------------------------------------- the two without bones */
{
  const from = await io.read(path.join(SRC, 'triceratops_dinosaur.glb')), mesh = soup(from), m = from.getRoot().listMaterials()[0]
  const leg = (s, x) => [[`arm${s}`, 'chest', x * 0.47, 0.86, 0.42], [`fore${s}`, `arm${s}`, x * 0.5, 0.48, 0.4], [`hand${s}`, `fore${s}`, x * 0.5, 0.13, 0.5], [`thigh${s}`, 'hips', x * 0.45, 0.98, -0.42], [`shin${s}`, `thigh${s}`, x * 0.52, 0.55, -0.32], [`foot${s}`, `shin${s}`, x * 0.52, 0.14, -0.45]]
  const BONES = [['hips', '', 0, 1.2, -0.45], ['chest', 'hips', 0, 1.15, 0.35], ['neck', 'chest', 0, 1.02, 0.8], ['head', 'neck', 0, 1.02, 1.08], ['tail1', 'hips', 0, 1.25, -0.95], ['tail2', 'tail1', 0, 1.15, -1.35], ['tail3', 'tail2', 0, 1.03, -1.72], ['tail4', 'tail3', 0, 1.03, -2.1], ...leg('L', 1), ...leg('R', -1)]
  const W = weigh(mesh, (x, y, z) => {
    const s = x > 0 ? 'L' : 'R', a = Math.abs(x)
    if (z > 1.12 || (z > 0.8 && y > 0.86 && (a > 0.42 || y > 1.3 || z > 0.98))) return 'head'
    if (z < -0.03 && z > -0.72 && a > 0.24 && (y < 0.62 || (a > 0.44 && y < 0.98))) return y < 0.14 ? `foot${s}` : y < 0.52 ? `shin${s}` : `thigh${s}`
    if (z > 0.15 && z < 0.78 && a > 0.24 && (y < 0.6 || (a > 0.46 && y < 0.86))) return y < 0.13 ? `hand${s}` : y < 0.46 ? `fore${s}` : `arm${s}`
    return z > 0.8 ? 'neck' : z > 0 ? 'chest' : z > -0.95 ? 'hips' : z > -1.35 ? 'tail1' : z > -1.72 ? 'tail2' : z > -2.1 ? 'tail3' : 'tail4'
  }, 7, true)
  animal('trike', mesh, BONES, W, facing(1.82), await skinOf('trike', m.getBaseColorTexture().getImage(), m.getNormalTexture().getImage(), 0.72, 2048, (s) => s.gamma(1.35).linear([1.5, 1.38, 1.2], [0, 0, 0])))
  credit(from)
}
{
  const from = await io.read(path.join(SRC, 'stegosaur_dinosaur.glb')), mesh = soup(from), m = from.getRoot().listMaterials()[0]
  const BONES = [['hips', '', 60, 980, 0], ['chest', 'hips', -800, 900, 0], ['neck', 'chest', -1450, 860, 0], ['head', 'neck', -1780, 810, 40], ['tail1', 'hips', 450, 960, 0], ['tail2', 'tail1', 800, 870, 0], ['tail3', 'tail2', 1120, 840, 0], ['tail4', 'tail3', 1400, 960, 0],
    ['armL', 'chest', -1230, 700, 300], ['foreL', 'armL', -1360, 400, 380], ['handL', 'foreL', -1490, 90, 430], ['armR', 'chest', -1215, 700, -290], ['foreR', 'armR', -1260, 400, -345], ['handR', 'foreR', -1360, 90, -340],
    ['thighL', 'hips', 40, 820, 340], ['shinL', 'thighL', 130, 420, 500], ['footL', 'shinL', 230, 90, 550], ['thighR', 'hips', -160, 820, -330], ['shinR', 'thighR', -290, 420, -470], ['footR', 'shinR', -300, 90, -510]]
  const W = weigh(mesh, (x, y, z) => {
    const s = z > 0 ? 'L' : 'R', a = Math.abs(z)
    if (x < -1040 && x > -1700 && a > 150 && y < 830 - Math.max(0, 230 - a) * 3) return y < 90 ? `hand${s}` : y < 400 ? `fore${s}` : `arm${s}`
    if (s === 'L' ? x > -230 && x < 420 : x > -560 && x < 160) if (a > 260 && y < (a > 380 ? 900 : 560)) return y < 90 ? `foot${s}` : y < 420 ? `shin${s}` : `thigh${s}`
    return x < -1780 ? 'head' : x < -1420 ? 'neck' : x < -500 ? 'chest' : x < 450 ? 'hips' : x < 800 ? 'tail1' : x < 1120 ? 'tail2' : x < 1400 ? 'tail3' : 'tail4'
  }, 7, true)
  animal('stego', mesh, BONES, W, facing(0.00205, -Math.PI / 2), await skinOf('stego', m.getBaseColorTexture().getImage(), m.getNormalTexture().getImage(), 0.75, 2048, (s) => s.linear(1.25, 0)), 12500)
  credit(from)
}
/* ------------------------------------------------- the two made from scratch */

/** What a corner is made of, for the shader in `beasts.ts`. */
const EYE = 0.3, MOUTH = 0.6, TOOTH = 0.9
/** A pebble with two different ends. `flat` makes it narrower across (x) or down (y). */
const limb = (a, b, ra, rb, flat = [1, 1]) => {
  const ax = a[0] / flat[0], ay = a[1] / flat[1], dx = b[0] / flat[0] - ax, dy = b[1] / flat[1] - ay, dz = b[2] - a[2], ll = dx * dx + dy * dy + dz * dz, least = Math.min(...flat)
  return (x, y, z) => { const px = x / flat[0] - ax, py = y / flat[1] - ay, pz = z - a[2], t = Math.min(1, Math.max(0, (px * dx + py * dy + pz * dz) / ll)); return (Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - ra - (rb - ra) * t) * least }
}
/** A row of points with a thickness each, joined by a smooth curve. */
const chain = (points, flat) => {
  const at = (i) => points[Math.min(points.length - 1, Math.max(0, i))], fine = []
  for (let i = 0; i < points.length - 1; i++) for (let s = 0; s < 6; s++) { const t = s / 6; fine.push(at(i).map((b, k) => { const a = at(i - 1)[k], c = at(i + 1)[k], d = at(i + 2)[k]; return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))) })) }
  fine.push(points.at(-1))
  const parts = fine.slice(1).map((p, i) => limb(fine[i], p, Math.max(0.01, fine[i][3]), Math.max(0.01, p[3]), flat))
  return [(x, y, z) => { let d = 1e9; for (const f of parts) d = Math.min(d, f(x, y, z)); return d }]
}
const melt = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * 0.25 }
const together = (list, k) => (x, y, z) => { let d = 1e9; for (const f of list) d = melt(d, f(x, y, z), k); return d }
/** Turns a shape into a mesh: one corner per cell that the surface runs through. */
function cast(shape, lo, hi, step) {
  const n = lo.map((l, k) => Math.ceil((hi[k] - l) / step) + 1), at = (i, j, k) => (i * n[1] + j) * n[2] + k, field = new Float32Array(n[0] * n[1] * n[2])
  for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) for (let k = 0; k < n[2]; k++) field[at(i, j, k)] = shape(lo[0] + i * step, lo[1] + j * step, lo[2] + k * step)
  const cell = new Int32Array(field.length).fill(-1), P = [], N = [], I = []
  for (let i = 0; i < n[0] - 1; i++) for (let j = 0; j < n[1] - 1; j++) for (let k = 0; k < n[2] - 1; k++) {
    const sum = [0, 0, 0]; let hits = 0
    for (let c = 0; c < 8; c++) for (let axis = 0; axis < 3; axis++) {
      if (c & (1 << axis)) continue
      const o = [c & 1, (c >> 1) & 1, (c >> 2) & 1], q = [...o]; q[axis] = 1
      const a = field[at(i + o[0], j + o[1], k + o[2])], b = field[at(i + q[0], j + q[1], k + q[2])]
      if ((a < 0) === (b < 0)) continue
      const t = a / (a - b); hits++
      for (let m = 0; m < 3; m++) sum[m] += o[m] + (q[m] - o[m]) * t
    }
    if (!hits) continue
    const p = [i, j, k].map((v, m) => lo[m] + (v + sum[m] / hits) * step), e = step * 0.6
    cell[at(i, j, k)] = P.length / 3
    P.push(...p)
    const g = new Vector3(shape(p[0] + e, p[1], p[2]) - shape(p[0] - e, p[1], p[2]), shape(p[0], p[1] + e, p[2]) - shape(p[0], p[1] - e, p[2]), shape(p[0], p[1], p[2] + e) - shape(p[0], p[1], p[2] - e)).normalize()
    N.push(g.x, g.y, g.z)
  }
  const face = (a, b, c, d, flip) => { if (flip) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d) }
  for (let i = 1; i < n[0] - 1; i++) for (let j = 1; j < n[1] - 1; j++) for (let k = 1; k < n[2] - 1; k++) {
    const here = field[at(i, j, k)] < 0
    if (here !== field[at(i + 1, j, k)] < 0) face(cell[at(i, j - 1, k - 1)], cell[at(i, j, k - 1)], cell[at(i, j, k)], cell[at(i, j - 1, k)], !here)
    if (here !== field[at(i, j + 1, k)] < 0) face(cell[at(i - 1, j, k - 1)], cell[at(i - 1, j, k)], cell[at(i, j, k)], cell[at(i, j, k - 1)], !here)
    if (here !== field[at(i, j, k + 1)] < 0) face(cell[at(i - 1, j - 1, k)], cell[at(i, j - 1, k)], cell[at(i, j, k)], cell[at(i - 1, j, k)], !here)
  }
  return { P, N, U: new Array((P.length / 3) * 2).fill(0), I }
}
/** Adds a second mesh, all of one kind. Returns where its corners begin. */
const attach = (mesh, g, m, kind) => {
  const base = mesh.P.length / 3, v = new Vector3(), n3 = new Matrix3().getNormalMatrix(m), pos = g.getAttribute('position'), nor = g.getAttribute('normal'), index = g.getIndex()
  for (let i = 0; i < pos.count; i++) { mesh.P.push(...v.fromBufferAttribute(pos, i).applyMatrix4(m).toArray()); mesh.N.push(...v.fromBufferAttribute(nor, i).applyMatrix3(n3).normalize().toArray()); mesh.U.push(kind, 0) }
  for (let i = 0; i < index.count; i++) mesh.I.push(base + index.getX(i))
  return base
}
const ball = (mesh, x, y, z, r, kind) => attach(mesh, new SphereGeometry(r, 12, 8), new Matrix4().makeTranslation(x, y, z), kind)
/** Simplifies first, so that small parts which come on top stay as they are. */
const lighter = (mesh, keep) => {
  const index = slim(mesh, null, keep), map = new Map(), out = { P: [], N: [], U: [], I: [] }
  for (const i of index) { if (!map.has(i)) { map.set(i, map.size); for (let k = 0; k < 3; k++) { out.P.push(mesh.P[i * 3 + k]); out.N.push(mesh.N[i * 3 + k]) } out.U.push(mesh.U[i * 2], mesh.U[i * 2 + 1]) } out.I.push(map.get(i)) }
  return out
}
const both = (f) => [f(1), f(-1)].flat()
{
  // Alamosaurus, the last long-neck of North America: 26 m from nose to tail
  const body = together(chain([[0, 2.7, 14.6, 0.06], [0, 2.75, 12.4, 0.14], [0, 2.95, 9.8, 0.26], [0, 3.45, 7.2, 0.46], [0, 4.25, 4.9, 0.82], [0, 4.95, 3.1, 1.22], [0, 5.25, 1.4, 1.62], [0, 5.35, -0.6, 1.82], [0, 5.65, -2.5, 1.5], [0, 6.35, -4.0, 1.04], [0, 7.5, -5.5, 0.78], [0, 8.95, -6.9, 0.62], [0, 10.45, -8.1, 0.52], [0, 11.8, -9.0, 0.45], [0, 12.75, -9.7, 0.4]], [0.86, 1.04]), 0.7)
  const head = together([limb([0, 12.95, -9.95], [0, 13.0, -10.45], 0.4, 0.4, [0.8, 1]), limb([0, 12.95, -10.5], [0, 12.66, -11.25], 0.34, 0.24, [0.95, 0.85]), limb([0, 13.25, -10.35], [0, 13.18, -10.75], 0.17, 0.12), ...both((s) => limb([s * 0.2, 13.15, -10.5], [s * 0.2, 13.1, -10.7], 0.12, 0.08))], 0.22)
  const legs = both((s) => [
    together(chain([[s * 0.85, 4.7, 2.0, 1.05], [s * 1.05, 2.75, 1.5, 0.6], [s * 1.08, 0.85, 1.95, 0.37], [s * 1.08, 0.2, 1.75, 0.46]]), 0.5), limb([s * 1.08, 0.12, 1.75], [s * 1.08, 0.12, 1.35], 0.42, 0.3, [1.1, 0.7]),
    together(chain([[s * 0.95, 4.8, -2.35, 0.82], [s * 1.12, 2.85, -2.15, 0.5], [s * 1.12, 0.9, -2.45, 0.32], [s * 1.12, 0.2, -2.45, 0.38]]), 0.45),
  ])
  const hide = (x, y, z) => 0.018 * Math.sin(y * 5 + Math.sin(z * 1.3) * 3) * Math.sin(z * 3.7 + Math.sin(y * 1.7) * 2) * smooth(1.2, 3.5, y)
  const shape = (x, y, z) => { let d = body(x, y, z); for (const l of legs) d = melt(d, l(x, y, z), 0.75); if (z < -8.6 && y > 11) d = melt(d, head(x, y, z), 0.32); return Math.max(d, -y) + hide(x, y, z) }
  const mesh = lighter(cast(shape, [-2.3, -0.25, -11.9], [2.3, 13.9, 14.9], 0.105), 9000)
  for (const s of [-1, 1]) ball(mesh, s * 0.285, 13.09, -10.58, 0.07, EYE)
  const NECK = [['neck', -3.6], ['neck1', -5.3], ['neck2', -6.9], ['neck3', -8.1], ['neck4', -9.0], ['head', -9.9]], TAIL = [['tail1', 3.4], ['tail2', 5.6], ['tail3', 8.0], ['tail4', 10.4], ['tail5', 12.6]]
  const y = { neck: 6.1, neck1: 7.35, neck2: 8.95, neck3: 10.45, neck4: 11.8, head: 12.9, tail1: 4.8, tail2: 3.95, tail3: 3.25, tail4: 2.85, tail5: 2.72 }
  const leg = (s, x) => [[`thigh${s}`, 'hips', x * 0.95, 4.5, 1.95], [`shin${s}`, `thigh${s}`, x * 1.05, 2.75, 1.5], [`foot${s}`, `shin${s}`, x * 1.08, 0.7, 1.95], [`arm${s}`, 'chest', x * 1.0, 4.6, -2.35], [`fore${s}`, `arm${s}`, x * 1.12, 2.85, -2.15], [`hand${s}`, `fore${s}`, x * 1.12, 0.7, -2.45]]
  const BONES = [['hips', '', 0, 5.2, 1.6], ['chest', 'hips', 0, 5.4, -1.2], ...NECK.map(([id, z], i) => [id, i ? NECK[i - 1][0] : 'chest', 0, y[id], z]), ...TAIL.map(([id, z], i) => [id, i ? TAIL[i - 1][0] : 'hips', 0, y[id], z]), ...leg('R', 1), ...leg('L', -1)]
  const W = weigh(mesh, (x, y, z) => {
    const s = x > 0 ? 'R' : 'L', a = Math.abs(x)
    if (y < 3.6 && z > 0.3 && z < 3.1 && a > 0.2) return y < 0.75 ? `foot${s}` : y < 2.7 ? `shin${s}` : `thigh${s}`
    if (y < 3.6 && z > -3.4 && z < -1.2 && a > 0.2) return y < 0.75 ? `hand${s}` : y < 2.85 ? `fore${s}` : `arm${s}`
    for (let i = NECK.length - 1; i >= 0; i--) if (z < NECK[i][1]) return NECK[i][0]
    for (let i = TAIL.length - 1; i >= 0; i--) if (z > TAIL[i][1]) return TAIL[i][0]
    return z > 0.2 ? 'hips' : 'chest'
  }, 9, true)
  animal('longneck', mesh, BONES, W, new Matrix4(), all.createMaterial('longneck').setRoughnessFactor(0.85).setMetallicFactor(0))
}
{
  // Mosasaur: 14 m, half of it tail
  const LIP = (z) => -0.1 - 0.05 * Math.sin((z + 6.6) * 1.3)
  const trunk = together([...chain([[0, 0.02, -4.4, 0.5], [0, 0.0, -3.5, 0.6], [0, -0.02, -2.2, 0.86], [0, -0.05, -0.4, 0.98], [0, -0.02, 1.4, 0.78]], [1, 0.94]), ...chain([[0, -0.02, 1.4, 0.8], [0, 0.02, 3.0, 0.52], [0, 0.03, 4.6, 0.33], [0, -0.05, 5.6, 0.22], [0, -0.42, 6.5, 0.13], [0, -1.15, 7.4, 0.03]], [0.62, 1.1])], 0.35)
  const fluke = together([...chain([[0, -0.05, 5.0, 0.28], [0, 0.55, 6.1, 0.16], [0, 1.0, 6.75, 0.02]], [0.3, 1]), ...chain([[0, -0.15, 5.6, 0.34], [0, -0.75, 6.8, 0.2], [0, -1.35, 7.6, 0.02]], [0.3, 1])], 0.2)
  const fins = both((s) => [together(chain([[s * 0.6, -0.42, -2.55, 0.34], [s * 1.35, -0.72, -2.15, 0.4], [s * 2.0, -0.95, -1.5, 0.26], [s * 2.35, -1.02, -0.95, 0.05]], [1, 0.3]), 0.2), together(chain([[s * 0.45, -0.4, 1.5, 0.26], [s * 0.95, -0.62, 1.9, 0.3], [s * 1.4, -0.78, 2.45, 0.17], [s * 1.6, -0.82, 2.8, 0.03]], [1, 0.3]), 0.18)])
  const skull = together([...chain([[0, 0.05, -4.2, 0.5], [0, 0.06, -4.9, 0.46], [0, 0.0, -5.6, 0.31], [0, -0.06, -6.3, 0.2], [0, -0.1, -6.75, 0.13]], [0.95, 0.9]), ...both((s) => limb([s * 0.25, 0.27, -4.7], [s * 0.2, 0.2, -5.15], 0.13, 0.07))], 0.16)
  const chin = together(chain([[0, -0.12, -4.25, 0.42], [0, -0.14, -5.0, 0.35], [0, -0.17, -5.9, 0.23], [0, -0.19, -6.6, 0.13]], [0.95, 0.85]), 0.1)
  // The mouth is a cut through both jaws, all the way back to the hinge
  const top = (x, y, z) => { let d = melt(trunk(x, y, z), melt(Math.max(skull(x, y, z), z < -4.55 ? LIP(z) - y : -9), 9, 0.01), 0.3); d = melt(d, fluke(x, y, z), 0.15); for (const f of fins) d = melt(d, f(x, y, z), 0.22); return d }
  const under = (x, y, z) => Math.max(chin(x, y, z), y - LIP(z) + 0.02, z + 4.2)
  const flesh = cast((x, y, z) => (z < -4.55 ? Math.max(top(x, y, z), LIP(z) - y) : top(x, y, z)), [-2.6, -1.6, -7.0], [2.6, 1.25, 7.9], 0.058), jawbone = cast(under, [-0.6, -0.7, -7.0], [0.6, 0.2, -4.0], 0.045)
  const mesh = lighter(flesh, 9500), J = lighter(jawbone, 2200), from = mesh.P.length / 3
  for (let i = 0; i < from; i++) { const [x, y, z] = mesh.P.slice(i * 3, i * 3 + 3); if (z < -4.5 && mesh.N[i * 3 + 1] < -0.8 && y < LIP(z) + 0.05 && Math.abs(x) < 0.5) mesh.U[i * 2] = MOUTH }
  for (let i = 0; i < J.P.length / 3; i++) if (J.N[i * 3 + 1] > 0.8 && J.P[i * 3 + 1] > LIP(J.P[i * 3 + 2]) - 0.09) J.U[i * 2] = MOUTH
  mesh.P.push(...J.P); mesh.N.push(...J.N); mesh.U.push(...J.U); mesh.I.push(...J.I.map((i) => i + from))
  const parts = [[from, mesh.P.length / 3, 'jaw']]
  for (const s of [-1, 1]) { const b = ball(mesh, s * 0.36, 0.17, -4.95, 0.075, EYE); parts.push([b, mesh.P.length / 3, 'head']) }
  // Teeth, along the edge of both jaws
  for (const [upper, count] of [[1, 15], [-1, 14]]) for (const s of [-1, 1]) for (let i = 0; i < count; i++) {
    const z = -6.72 + (i + (upper > 0 ? 0 : 0.5)) * 0.115, f = upper > 0 ? skull : chin, yy = LIP(z) + upper * 0.02
    let x = 0.6; while (x > 0.02 && f(x, yy, z) > -0.035) x -= 0.005
    if (x < 0.03) continue
    const long = 0.13 + 0.05 * Math.sin(i * 2.4), m = new Matrix4().makeTranslation(s * x, yy - upper * (long / 2 - 0.02), z).multiply(new Matrix4().makeRotationX(upper > 0 ? Math.PI + 0.2 : -0.2))
    const b = attach(mesh, new ConeGeometry(0.028, long, 6, 1), m, TOOTH); parts.push([b, mesh.P.length / 3, upper > 0 ? 'head' : 'jaw'])
  }
  const SPINE = [['neck', -3.6], ['head', -4.25]], TAIL = [['tail1', 1.2], ['tail2', 2.6], ['tail3', 4.0], ['tail4', 5.2], ['tail5', 6.2]]
  const BONES = [['chest', '', 0, 0, -1.4], ...SPINE.map(([id, z], i) => [id, i ? 'neck' : 'chest', 0, 0, z]), ['jaw', 'head', 0, -0.2, -4.35], ...TAIL.map(([id, z], i) => [id, i ? TAIL[i - 1][0] : 'chest', 0, 0, z]), ...[['R', 1], ['L', -1]].flatMap(([s, x]) => [[`fin${s}`, 'chest', x * 0.65, -0.42, -2.45], [`tip${s}`, `fin${s}`, x * 1.45, -0.76, -2.0], [`back${s}`, 'tail1', x * 0.5, -0.42, 1.6]])]
  const W = weigh(mesh, (x, y, z) => {
    const s = x > 0 ? 'R' : 'L', a = Math.abs(x)
    if (a > 0.92 && z < 0) return a > 1.45 ? `tip${s}` : `fin${s}`
    if (a > 0.62 && z > 1.2 && y < -0.35) return `back${s}`
    if (z < -4.25) return 'head'
    if (z < -3.6) return 'neck'
    for (let i = TAIL.length - 1; i >= 0; i--) if (z > TAIL[i][1]) return TAIL[i][0]
    return 'chest'
  }, 8, false)
  for (const [a, b, id] of parts) for (let i = a; i < b; i++) W[i] = [[id, 1]]
  animal('mosa', mesh, BONES, W, new Matrix4(), all.createMaterial('mosa').setRoughnessFactor(0.4).setMetallicFactor(0))
}

all.getRoot().setDefaultScene(scene)
Object.assign(all.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-dinos.mjs', copyright: credits.join('; ') })
if (RAW) writeFileSync(RAW, await io.writeBinary(all))
await all.transform(reorder({ encoder: MeshoptEncoder }))
all.createExtension(KHRMeshQuantization).setRequired(true)
for (const p of prims) { const n = p.getAttribute('NORMAL'); n.setArray(Int8Array.from(n.getArray(), (x) => Math.round(x * 127))).setNormalized(true) }
all.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(all)
writeFileSync('public/models/dinos.glb', bin)
console.log((bin.length / 1e3).toFixed(0), 'kB', all.getRoot().listTextures().map((t) => `${t.getName()} ${(t.getImage().length / 1e3).toFixed(0)}`).join(', '))
