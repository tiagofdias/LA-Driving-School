/**
 * Gets the two time travelers ready for their seats. They come from Sketchfab (CC BY 4.0, see the README):
 *
 *   npm run travelers -- <folder with marty.glb and doc.glb>
 *
 * Each one becomes one mesh with one texture and the same 23 joints as everybody else in the city,
 * so the clips and the poses in a car fit without changes.
 */
import { writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder, simplifyPrimitive, weld } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
import { Matrix4, Quaternion, Vector3 } from 'three'

const SRC = process.argv[2] ?? '.', OUT = 'public/models/people'
const side = (s, k) => ({ [`Bip01_${s}_Clavicle`]: `clavicle_${k}`, [`Bip01_${s}_UpperArm`]: `upperarm_${k}`, [`Bip01_${s}_Forearm`]: `lowerarm_${k}`, [`Bip01_${s}_Hand`]: `hand_${k}`,
  [`Bip01_${s}_Thigh`]: `thigh_${k}`, [`Bip01_${s}_Calf`]: `calf_${k}`, [`Bip01_${s}_Foot`]: `foot_${k}`, [`Bip01_${s}_Toe0`]: `ball_${k}` })
const MAP = { Bip01: 'pelvis', Bip01_Pelvis: 'pelvis', Bip01_Spine: 'spine_01', Bip01_Spine1: 'spine_03', Bip01_Spine2: 'spine_05', Bip01_Neck: 'neck_01', Bip01_Head: 'head', ...side('L', 'l'), ...side('R', 'r') }

await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })
const plain = (n) => n.replace(/_\d+$/, '')

/** The bind pose everybody in the city shares. */
const mate = await io.read(`${OUT}/m2.glb`), KEEP = mate.getRoot().listSkins()[0].listJoints().map((j) => j.getName())
const model = KEEP.map((_, i) => new Matrix4().fromArray(mate.getRoot().listSkins()[0].getInverseBindMatrices().getElement(i, [])).invert())
const spot = (m) => new Vector3().setFromMatrixPosition(m)

async function traveler(id) {
  const doc = await io.read(`${SRC}/${id}.glb`), root = doc.getRoot(), skin = root.listSkins()[0], joints = skin.listJoints()
  const nodes = new Map(), order = []
  const visit = (n, parent) => { const e = { n, name: plain(n.getName()), parent, m: new Matrix4().fromArray(n.getWorldMatrix()) }; nodes.set(n, e); order.push(e); n.listChildren().forEach((c) => visit(c, e)) }
  joints.filter((j) => !joints.includes(j.getParentNode())).forEach((j) => visit(j, null))
  const by = (name) => order.find((e) => e.name === name)
  // Same height as the others
  const under = (e) => order.filter((x) => { for (let p = x; p; p = p.parent) if (p === e) return true; return false })
  const swing = (e, q) => { const c = spot(e.m), t = new Matrix4().makeTranslation(c).multiply(new Matrix4().makeRotationFromQuaternion(q)).multiply(new Matrix4().makeTranslation(c.clone().negate())); for (const x of under(e)) x.m.premultiply(t) }
  const align = (e, child, dir) => swing(e, new Quaternion().setFromUnitVectors(spot(child.m).sub(spot(e.m)).normalize(), dir))
  const want = (a, b) => spot(model[KEEP.indexOf(b)]).sub(spot(model[KEEP.indexOf(a)])).normalize()
  for (const s of ['L', 'R']) for (const [a, b] of [['Clavicle', 'UpperArm'], ['UpperArm', 'Forearm'], ['Forearm', 'Hand'], ['Thigh', 'Calf'], ['Calf', 'Foot'], ['Foot', 'Toe0']]) align(by(MAP[`Bip01_${s}_${a}`]), by(MAP[`Bip01_${s}_${b}`]), want(`Bip01_${s}_${a}`, `Bip01_${s}_${b}`))
  // Hands straight on, then half closed
  for (const [s, k] of [['L', 'l'], ['R', 'r']]) {
    const hand = by(`hand_${k}`), along = want(`Bip01_${s}_Forearm`, `Bip01_${s}_Hand`), middle = by(`middle_01_${k}`)
    align(hand, middle, along)
    for (const f of ['index', 'middle', 'ring', 'pinky']) for (const i of [1, 2, 3]) {
      const e = by(`${f}_0${i}_${k}`)
      if (e) swing(e, new Quaternion().setFromAxisAngle(along.clone().cross(new Vector3(0, -1, 0)).normalize(), 0.42))
    }
  }
  const lift = -Math.min(...['l', 'r'].map((k) => spot(by(`ball_${k}`).m).y)) + spot(model[KEEP.indexOf('Bip01_L_Toe0')]).y
  const move = new Matrix4().makeTranslation(0, lift, 0)
  for (const e of order) e.m.premultiply(move)
  console.log(id, 'head at', spot(by('head').m).y.toFixed(2), 'others', spot(model[KEEP.indexOf('Bip01_Head')]).y.toFixed(2), 'faces', spot(by('ball_l').m).sub(spot(by('foot_l').m)).z > 0 ? '+z' : '-z')

  const bone = joints.map((j, i) => nodes.get(j).m.clone().multiply(new Matrix4().fromArray(skin.getInverseBindMatrices().getElement(i, []))))
  const home = new Map(Object.entries(MAP).map(([k, v]) => [v, KEEP.indexOf(k)]))
  home.set('pelvis', KEEP.indexOf('Bip01_Pelvis')); home.set('spine_02', home.get('spine_01')); home.set('spine_04', home.get('spine_03')); home.set('neck_02', home.get('neck_01'))
  const to = joints.map((j) => { for (let e = nodes.get(j); e; e = e.parent) if (home.has(e.name)) return home.get(e.name); return KEEP.indexOf('Bip01_Pelvis') })

  const P = [], N = [], U = [], J = [], W = [], I = [], sheets = {}
  for (const mesh of root.listMeshes()) for (const p of mesh.listPrimitives()) {
    const mat = p.getMaterial(), name = mat.getName(), kind = /Eyeslish|Eyes_\w+1$/.test(name) || (/Eyes/.test(name) && mat.getAlphaMode() === 'BLEND') ? -1 : /Body/.test(name) ? 0 : /Head|Eyes/.test(name) ? 1 : 2
    if (kind < 0) continue
    sheets[kind] ??= mat.getBaseColorTexture()
    const A = Object.fromEntries(p.listSemantics().map((s) => [s, p.getAttribute(s)])), base = P.length / 3, v = new Vector3(), t = new Vector3(), n = new Vector3(), e = []
    for (let i = 0; i < A.POSITION.getCount(); i++) {
      const js = A.JOINTS_0.getElement(i, []), ws = A.WEIGHTS_0.getElement(i, []), sum = new Map()
      t.set(0, 0, 0); n.set(0, 0, 0)
      js.forEach((b, k) => {
        if (!ws[k]) return
        t.addScaledVector(v.fromArray(A.POSITION.getElement(i, e)).applyMatrix4(bone[b]), ws[k])
        n.addScaledVector(v.fromArray(A.NORMAL.getElement(i, e)).transformDirection(bone[b]), ws[k])
        sum.set(to[b], (sum.get(to[b]) ?? 0) + ws[k])
      })
      P.push(...t.toArray()); N.push(...n.normalize().toArray())
      const list = [...sum].sort((a, b) => b[1] - a[1]).slice(0, 4), total = list.reduce((s, x) => s + x[1], 0), jj = [0, 0, 0, 0], ww = [0, 0, 0, 0]
      let left = 255
      list.forEach(([b, w], k) => { const q = k === list.length - 1 ? left : Math.round((w / total) * 255); left -= q; jj[k] = b; ww[k] = q })
      J.push(...jj); W.push(...ww)
      const wrap = (x) => (x === 1 ? 1 : x - Math.floor(x)), [x, y] = A.TEXCOORD_0.getElement(i, e).map(wrap)
      U.push(...(kind === 0 ? [x, (y * 2) / 3] : [(kind === 1 ? 0 : 0.5) + x * 0.5, 2 / 3 + y / 3]))
    }
    for (const i of p.getIndices().getArray()) I.push(base + i)
  }

  const S = 1024, pic = (t, s) => sharp(t.getImage()).resize(s, s).removeAlpha().toBuffer()
  const image = await sharp({ create: { width: S, height: S * 1.5, channels: 3, background: '#000' } }).composite([
    { input: await pic(sheets[0], S), left: 0, top: 0 }, { input: await pic(sheets[1], S / 2), left: 0, top: S }, { input: await pic(sheets[2], S / 2), left: S / 2, top: S },
  ]).webp({ quality: 84 }).toBuffer()

  // Joints stand where this body has them and are turned like everyone's
  const world = KEEP.map((k, i) => new Matrix4().compose(spot(by(MAP[k]).m), new Quaternion().setFromRotationMatrix(model[i]), new Vector3(1, 1, 1)))
  const parents = KEEP.map((_, i) => { const j = mate.getRoot().listSkins()[0].listJoints(); return j.indexOf(j[i].getParentNode()) })
  const out = new Document(), buffer = out.createBuffer(), acc = (type, array, norm = false) => out.createAccessor().setType(type).setArray(array).setNormalized(norm).setBuffer(buffer)
  const material = out.createMaterial('person').setDoubleSided(true).setRoughnessFactor(0.75).setMetallicFactor(0).setBaseColorTexture(out.createTexture(id).setMimeType('image/webp').setImage(new Uint8Array(image)))
  out.createExtension(EXTTextureWebP).setRequired(true)
  const prim = out.createPrimitive().setMaterial(material).setIndices(acc('SCALAR', new Uint32Array(I))).setAttribute('POSITION', acc('VEC3', new Float32Array(P))).setAttribute('NORMAL', acc('VEC3', new Float32Array(N))).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(U)))
    .setAttribute('JOINTS_0', acc('VEC4', new Uint8Array(J))).setAttribute('WEIGHTS_0', acc('VEC4', new Uint8Array(W), true))
  const rig = KEEP.map((k, i) => {
    const local = parents[i] >= 0 ? world[parents[i]].clone().invert().multiply(world[i]) : world[i], p = new Vector3(), q = new Quaternion()
    local.decompose(p, q, new Vector3())
    return out.createNode(k).setTranslation(p.toArray()).setRotation(q.toArray())
  })
  rig.forEach((j, i) => { if (parents[i] >= 0) rig[parents[i]].addChild(j) })
  const skinned = out.createSkin().setSkeleton(rig[0]).setInverseBindMatrices(acc('MAT4', new Float32Array(world.flatMap((m) => m.clone().invert().toArray()))))
  rig.forEach((j) => skinned.addJoint(j))
  out.createScene(id).addChild(out.createNode('person').setMesh(out.createMesh('person').addPrimitive(prim)).setSkin(skinned)).addChild(rig[0])
  const from = root.getAsset().extras ?? {}
  Object.assign(out.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-travelers.mjs', copyright: `${from.author}, ${from.license}`, extras: { source: from.source } })

  await out.transform(weld())
  simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio: 0.42, error: 0.003 })
  await out.transform(reorder({ encoder: MeshoptEncoder }))
  prim.getAttribute('NORMAL').setArray(Int8Array.from(prim.getAttribute('NORMAL').getArray(), (x) => Math.round(x * 127))).setNormalized(true)
  prim.getAttribute('TEXCOORD_0').setArray(Uint16Array.from(prim.getAttribute('TEXCOORD_0').getArray(), (x) => Math.round(Math.max(0, Math.min(1, x)) * 65535))).setNormalized(true)
  out.createExtension(KHRMeshQuantization).setRequired(true)
  out.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
  const bin = await io.writeBinary(out)
  writeFileSync(`${OUT}/${id}.glb`, bin)
  console.log(id, `${prim.getIndices().getCount() / 3} triangles, ${(bin.length / 1e3).toFixed(0)} kB`)
}
for (const id of ['marty', 'doc']) await traveler(id)
