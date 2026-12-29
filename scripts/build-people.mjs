/**
 * Turns Microsoft Rocketbox avatars (MIT) into the small people the city ships.
 *
 *   git clone --filter=blob:none https://github.com/microsoft/Microsoft-Rocketbox rocketbox
 *   npm run people -- rocketbox
 *
 * Each person becomes one mesh with one texture and the same 23 joints, so any clip plays on
 * anybody. Fingers and faces keep the pose they have when standing still.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder, simplifyPrimitive, weld } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
import { AnimationMixer, Matrix4, Quaternion, Vector3 } from 'three'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'

const SRC = `${process.argv[2] ?? 'rocketbox'}/Assets`, OUT = 'public/models/people'
const PEOPLE = {
  examiner: ['Professions/Business_Male_07', 0.9], instructor: ['Adults/Female_Adult_14', 0.9], desk: ['Professions/Business_Female_01', 0.9],
  mechanic: ['Professions/Construction_Male_02', 0.9], worker: ['Professions/Construction_Male_08', 0.6],
  w1: ['Adults/Female_Adult_01', 0.45], w2: ['Adults/Female_Adult_03', 0.45], w3: ['Adults/Female_Adult_05', 0.45], w4: ['Adults/Female_Adult_11', 0.45],
  m1: ['Adults/Male_Adult_05', 0.45], m2: ['Adults/Male_Adult_07', 0.45], m3: ['Adults/Male_Adult_08', 0.45], m4: ['Adults/Male_Adult_09', 0.45],
  m5: ['Adults/Male_Adult_12', 0.45], m6: ['Adults/Male_Adult_16', 0.45], m7: ['Professions/Business_Male_02', 0.45],
  w5: ['Adults/Female_Adult_06', 0.4], w6: ['Adults/Female_Adult_08', 0.4], w7: ['Adults/Female_Adult_13', 0.4], w8: ['Adults/Female_Adult_17', 0.4], w9: ['Adults/Female_Adult_12', 0.4], w10: ['Professions/Business_Female_02', 0.4],
  m8: ['Adults/Male_Adult_04', 0.4], m9: ['Adults/Male_Adult_10', 0.4], m10: ['Adults/Male_Adult_17', 0.4], m11: ['Adults/Male_Adult_18', 0.4], m12: ['Professions/Delivery_Male_01', 0.4], m13: ['Adults/Male_Adult_01', 0.4],
  guard: ['Professions/Security_Male_01', 0.4], medic: ['Professions/Medical_Female_01', 0.4],
  // For the Old West. Their hats are made in the engine.
  c2: ['Adults/Male_Adult_14', 0.4], c3: ['Professions/Business_Male_04', 0.4], c5: ['Professions/Wood_Male_01', 0.4], c6: ['Adults/Male_Adult_02', 0.4],
}
const CLIPS = {
  idle_m: 'static/m_idle_neutral_01', idle_f: 'static/f_idle_neutral_01', look_m: 'static/m_idle_look_around_01',
  sit_m: 'static/m_sit_chair_idle_neutral_01', sit_f: 'static/f_sit_chair_idle_neutral_01',
  talk_m: 'static/m_gestic_talk_neutral_01', talk_f: 'static/f_gestic_talk_neutral_01', file_m: 'static/m_documentfile_idle',
  wave_m: 'static/m_wave_01', wave_f: 'static/f_wave_01', phone_m: 'static/m_cell_phone_textmessage', phone_f: 'static/f_cell_phone_textmessage',
  walk_m: 'xy/m_walk_neutral_01', walk_f: 'xy/f_walk_neutral_01', run_m: 'xy/m_run_neutral_01',
}
/** Not needed at the start, so they come in a file of their own. */
const MOVES = {
  dance1_m: 'static/m_dancing_cool', dance1_f: 'static/f_dancing_cool', dance2_m: 'static/m_dancing_silly', dance2_f: 'static/f_dancing_silly', cheer_m: 'static/m_cheer_01', cheer_f: 'static/f_cheer_01',
}
const SIDE = (s) => ['Clavicle', 'UpperArm', 'Forearm', 'Hand', 'Thigh', 'Calf', 'Foot', 'Toe0'].map((n) => `Bip01_${s}_${n}`)
const KEEP = ['Bip01', 'Bip01_Pelvis', 'Bip01_Spine', 'Bip01_Spine1', 'Bip01_Spine2', 'Bip01_Neck', 'Bip01_Head', ...SIDE('L'), ...SIDE('R')]

globalThis.window ??= {}
globalThis.document ??= { createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }) }
console.warn = () => {}
const parse = (file) => { const b = readFileSync(`${SRC}/${file}`); return new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '') }
const clipFile = (c) => { const [k, n] = c.split('/'); return `Animations/all_animations_max_motextr_${k}/${n}.max.fbx` }
const keptParent = (b) => { let p = b; while (p && !KEEP.includes(p.name)) p = p.parent; return p }

await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
mkdirSync(OUT, { recursive: true })

/** TGA files are uncompressed here, stored bottom row first as BGR(A). */
async function tga(file, size) {
  const b = readFileSync(file), w = b.readUInt16LE(12), h = b.readUInt16LE(14), n = b[16] / 8, px = b.subarray(18 + b[0], 18 + b[0] + w * h * n), out = Buffer.alloc(px.length)
  if (b[2] !== 2) throw new Error(`${file}: unexpected TGA type ${b[2]}`)
  for (let i = 0; i < px.length; i += n) { out[i] = px[i + 2]; out[i + 1] = px[i + 1]; out[i + 2] = px[i]; if (n === 4) out[i + 3] = px[i + 3] }
  let img = sharp(out, { raw: { width: w, height: h, channels: n } })
  if (!(b[17] & 32)) img = sharp(await img.flip().png({ compressionLevel: 1 }).toBuffer())
  return img.resize(size, size).ensureAlpha().raw().toBuffer()
}

/* ------------------------------------------------------------------- clips */
const poses = {}
async function clips(list, file) {
  const doc = new Document(), buffer = doc.createBuffer(), nodes = {}
  const scene = doc.createScene('clips')
  for (const n of KEEP) { nodes[n] = doc.createNode(n); scene.addChild(nodes[n]) }
  for (const [name, c] of Object.entries(list)) {
    const g = parse(clipFile(c)), clip = g.animations[0], mixer = new AnimationMixer(g), bones = {}
    g.traverse((o) => { bones[o.name] ??= o })
    mixer.clipAction(clip).play()
    const loop = /walk|run/.test(name), length = Math.min(clip.duration, 9), n = Math.max(2, Math.round(length * (loop ? 30 : /dance|cheer/.test(name) ? 18 : 12))) + 1
    const times = new Float32Array(n), rot = Object.fromEntries(KEEP.map((k) => [k, []])), move = []
    for (let i = 0; i < n; i++) {
      times[i] = (i / (n - 1)) * length
      mixer.setTime(Math.min(times[i], clip.duration - 1e-4))
      for (const k of KEEP) {
        const q = bones[k].quaternion.clone(), a = rot[k]
        if (a.length && new Quaternion(...a.slice(-4)).dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w)
        a.push(q.x, q.y, q.z, q.w)
      }
      move.push(bones.Bip01.position.clone().multiplyScalar(0.01))
      if (!i) poses[name] = Object.fromEntries(Object.entries(bones).map(([k, b]) => [k, b.quaternion.clone()]))
    }
    // Walks stay on the spot. The distance they would have covered goes with the clip.
    const first = move[0].clone(), last = move[n - 1].clone(), stride = Math.hypot(last.x - first.x, last.z - first.z)
    move.forEach((p, i) => { const k = loop ? i / (n - 1) : 0; p.x -= first.x + (last.x - first.x) * k; p.z -= first.z + (last.z - first.z) * k })
    // Long clips are cut, so the last moment eases back into the first
    if (!loop) for (let i = 0; i < 8; i++) {
      const k = (i + 1) / 8, at = n - 8 + i
      for (const b of KEEP) { const q = new Quaternion(...rot[b].slice(at * 4, at * 4 + 4)).slerp(new Quaternion(...rot[b].slice(0, 4)), k * k * (3 - 2 * k)); rot[b].splice(at * 4, 4, q.x, q.y, q.z, q.w) }
      move[at].lerp(move[0], k)
    }
    const input = doc.createAccessor().setType('SCALAR').setArray(times).setBuffer(buffer)
    const anim = doc.createAnimation(name).setExtras({ speed: loop ? +(stride / length).toFixed(3) : 0 })
    const track = (node, path, type, array, norm) => {
      const out = doc.createAccessor().setType(type).setArray(array).setNormalized(!!norm).setBuffer(buffer)
      const s = doc.createAnimationSampler().setInput(input).setOutput(out)
      anim.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(nodes[node]).setTargetPath(path).setSampler(s))
    }
    for (const k of KEEP) track(k, 'rotation', 'VEC4', new Int16Array(rot[k].map((v) => Math.round(v * 32767))), true)
    track('Bip01', 'translation', 'VEC3', new Float32Array(move.flatMap((p) => p.toArray())))
    console.log(name.padEnd(9), `${clip.duration.toFixed(1)} s`, loop ? `${(stride / length).toFixed(2)} m/s` : '')
  }
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
  const out = await io.writeBinary(doc)
  writeFileSync(`${OUT}/${file}`, out)
  console.log(file, (out.length / 1e3).toFixed(0), 'kB')
}

/* ------------------------------------------------------------------ people */
async function person(id, [dir, ratio]) {
  const name = dir.split('/')[1], g = parse(`Avatars/${dir}/Export/${name}.fbx`)
  g.updateMatrixWorld(true)
  let mesh
  g.traverse((o) => { if (o.isSkinnedMesh && (!mesh || o.geometry.attributes.position.count > mesh.geometry.attributes.position.count)) mesh = o })
  const { bones, boneInverses } = mesh.skeleton, rest = KEEP.map((k) => bones.find((b) => b.name === k) ?? g.getObjectByName(k))
  const bind = rest.map((b) => ({ p: b.position.clone(), q: b.quaternion.clone(), w: b.matrixWorld.clone(), parent: KEEP.indexOf(b.parent?.name) }))

  // Close the hands the way they hang when standing
  const pose = poses[/Female/.test(name) ? 'idle_f' : 'idle_m']
  for (const b of bones) if (/Finger/.test(b.name) && pose[b.name]) b.quaternion.copy(pose[b.name])
  g.updateMatrixWorld(true)
  const skin = bones.map((b, i) => new Matrix4().multiplyMatrices(b.matrixWorld, boneInverses[i]).multiply(mesh.bindMatrix))
  const to = bones.map((b) => KEEP.indexOf(keptParent(b)?.name ?? 'Bip01'))

  const geo = mesh.geometry, A = geo.attributes, kind = new Uint8Array(A.position.count)
  for (const r of geo.groups) kind.fill(/head/.test(mesh.material[r.materialIndex].name) ? 1 : /opacity/.test(mesh.material[r.materialIndex].name) ? 2 : 0, r.start, r.start + r.count)
  const n = A.position.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), J = new Uint8Array(n * 4), W = new Uint8Array(n * 4)
  const v = new Vector3(), t = new Vector3(), nn = new Vector3()
  for (let i = 0; i < n; i++) {
    const sum = new Map()
    t.set(0, 0, 0); nn.set(0, 0, 0)
    for (let k = 0; k < 4; k++) {
      const w = A.skinWeight.getComponent(i, k), b = A.skinIndex.getComponent(i, k)
      if (!w) continue
      t.addScaledVector(v.fromBufferAttribute(A.position, i).applyMatrix4(skin[b]), w)
      nn.addScaledVector(v.fromBufferAttribute(A.normal, i).transformDirection(skin[b]), w)
      sum.set(to[b], (sum.get(to[b]) ?? 0) + w)
    }
    P.set([t.x * 0.01, t.y * 0.01, t.z * 0.01], i * 3)
    nn.normalize(); N.set(nn.toArray(), i * 3)
    const list = [...sum].sort((a, b) => b[1] - a[1]).slice(0, 4), total = list.reduce((s, x) => s + x[1], 0)
    let left = 255
    list.forEach(([b, w], k) => { const q = k === list.length - 1 ? left : Math.round((w / total) * 255); left -= q; J[i * 4 + k] = b; W[i * 4 + k] = q })
    // The sheet: body on top, head and hair side by side below it
    const wrap = (x) => { const f = x - Math.floor(x); return x === 1 ? 1 : f }
    const x = wrap(A.uv.getX(i)), y = 1 - wrap(A.uv.getY(i)), m = kind[i]
    U.set(m === 0 ? [x, (y * 2) / 3] : [(m === 1 ? 0 : 0.5) + x * 0.5, 2 / 3 + y / 3], i * 2)
  }

  const doc = new Document(), buffer = doc.createBuffer(), acc = (type, array, norm = false) => doc.createAccessor().setType(type).setArray(array).setNormalized(norm).setBuffer(buffer)
  const S = 1024, dirT = `${SRC}/Avatars/${dir}/Textures`, tex = mesh.material.map((m) => m.name.replace(/_(body|head|opacity)$/, ''))[0]
  const [body, head, hair] = await Promise.all([tga(`${dirT}/${tex}_body_color.tga`, S), tga(`${dirT}/${tex}_head_color.tga`, S / 2), tga(`${dirT}/${tex}_opacity_color.tga`, S / 2).catch(() => null)])
  const half = { raw: { width: S / 2, height: S / 2, channels: 4 } }, layers = [
    { input: body, raw: { width: S, height: S, channels: 4 }, left: 0, top: 0 }, { input: head, ...half, left: 0, top: S }]
  if (hair) layers.push({ input: hair, ...half, left: S / 2, top: S })
  const image = await sharp({ create: { width: S, height: S * 1.5, channels: 4, background: '#0000' } }).composite(layers).webp({ quality: 80, alphaQuality: 70 }).toBuffer()
  doc.createExtension(EXTTextureWebP).setRequired(true)
  const material = doc.createMaterial('person').setAlphaMode('MASK').setAlphaCutoff(0.45).setDoubleSided(true).setRoughnessFactor(0.75).setMetallicFactor(0)
    .setBaseColorTexture(doc.createTexture(id).setMimeType('image/webp').setImage(new Uint8Array(image)))
  const prim = doc.createPrimitive().setMaterial(material).setAttribute('POSITION', acc('VEC3', P)).setAttribute('NORMAL', acc('VEC3', N)).setAttribute('TEXCOORD_0', acc('VEC2', U))
    .setAttribute('JOINTS_0', acc('VEC4', J)).setAttribute('WEIGHTS_0', acc('VEC4', W, true))
  const joints = KEEP.map((k, i) => doc.createNode(k).setTranslation(bind[i].p.clone().multiplyScalar(0.01).toArray()).setRotation(bind[i].q.toArray()))
  joints.forEach((j, i) => { if (bind[i].parent >= 0) joints[bind[i].parent].addChild(j) })
  const scale = new Matrix4().makeScale(0.01, 0.01, 0.01), grow = new Matrix4().makeScale(100, 100, 100)
  const inverse = new Float32Array(KEEP.flatMap((_, i) => new Matrix4().multiplyMatrices(scale, bind[i].w).multiply(grow).invert().toArray()))
  const skinDef = doc.createSkin().setSkeleton(joints[0]).setInverseBindMatrices(acc('MAT4', inverse))
  joints.forEach((j) => skinDef.addJoint(j))
  const node = doc.createNode('person').setMesh(doc.createMesh('person').addPrimitive(prim)).setSkin(skinDef)
  doc.createScene(id).addChild(node).addChild(joints[0])
  Object.assign(doc.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-people.mjs', copyright: 'Microsoft Rocketbox, MIT License', extras: { source: `https://github.com/microsoft/Microsoft-Rocketbox/tree/master/Assets/Avatars/${dir}` } })

  await doc.transform(weld())
  simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio, error: 0.004 })
  await doc.transform(reorder({ encoder: MeshoptEncoder }))
  const shrink = (name, type, k) => { const a = prim.getAttribute(name), src = a.getArray(); a.setArray(type.from(src, (x) => Math.round(Math.max(-1, Math.min(1, x)) * k))).setNormalized(true) }
  const nor = prim.getAttribute('NORMAL'), src3 = nor.getArray()
  nor.setArray(Int8Array.from(src3, (x) => Math.round(x * 127))).setNormalized(true)
  shrink('TEXCOORD_0', Uint16Array, 65535)
  doc.createExtension(KHRMeshQuantization).setRequired(true)
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
  const out = await io.writeBinary(doc)
  writeFileSync(`${OUT}/${id}.glb`, out)
  console.log(id.padEnd(11), `${prim.getIndices().getCount() / 3} triangles, ${(out.length / 1e3).toFixed(0)} kB (sheet ${(image.length / 1e3).toFixed(0)} kB)`)
}

await clips(CLIPS, 'clips.glb')
await clips(MOVES, 'moves.glb')
const only = process.argv[3]
for (const [id, spec] of Object.entries(PEOPLE)) if (!only || id === only) await person(id, spec)
