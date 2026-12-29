/**
 * Saddled horses for the Old West.
 *
 *   npm run horses -- <rocketbox folder> <bay-horse.glb>
 *
 * The bodies are from Microsoft Rocketbox (MIT) and come without any movement. The movement is taken from
 * "Bay Horse" by vinish.dev (CC BY 4.0), bone by bone, and fitted to their own way of standing.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder, weld } from '@gltf-transform/functions'
import { MeshoptEncoder } from 'meshoptimizer'
import sharp from 'sharp'
import { Matrix4, Quaternion, Vector3 } from 'three'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'

const [ROCKETBOX, BAY] = process.argv.slice(2), DIR = `${ROCKETBOX}/Assets/Animals`, FPS = 24
const HORSES = { brown: ['Horse_Brown_Saddle_01', 'horse_brown_saddle'], light: ['Horse_LightBrown_Saddle_01', 'horse_lightbrown_saddle'] }
const CLIPS = { Idle: 'idle', Graze: 'graze', Walk: 'walk', Trot: 'trot', Gallop: 'gallop' }
/** Which bone of the bay horse each of ours follows. */
const FOLLOW = { Bip01: 'Hips', horse_Pelvis: 'Hips', horse_Spine: 'Hips', horse_Spine1: 'Spine', horse_Spine2: 'Chest', horse_Neck: 'Chest', horse_Neck1: 'Neck1', horse_Neck2: 'Neck2', horse_Head: 'Head',
  horse_Tail: 'Tail1', horse_Tail1: 'Tail2', horse_Tail2: 'Tail3', horse_Tail3: 'Tail4' }
for (const s of ['L', 'R']) Object.assign(FOLLOW, { [`horse_${s}_Clavicle`]: 'Chest', [`horse_${s}_UpperArm`]: `Front_Upper_${s}`, [`horse_${s}_Forearm`]: `Front_Lower_${s}`, [`horse_${s}_Hand`]: `Front_Cannon_${s}`, [`horse_${s}_Finger0`]: `Front_Hoof_${s}`,
  [`horse_${s}_Thigh`]: `Hind_Upper_${s}`, [`horse_${s}_Calf`]: `Hind_Lower_${s}`, [`horse_${s}_Foot`]: `Hind_Cannon_${s}`, [`horse_${s}_Toe0`]: `Hind_Hoof_${s}` })
const KEEP = Object.keys(FOLLOW)

globalThis.window ??= {}
globalThis.document ??= { createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }) }
console.warn = () => {}
await MeshoptEncoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
async function tga(file, w2, h2) {
  const b = readFileSync(file), w = b.readUInt16LE(12), h = b.readUInt16LE(14), n = b[16] / 8, px = b.subarray(18 + b[0], 18 + b[0] + w * h * n), out = Buffer.alloc(px.length)
  if (b[2] !== 2) throw new Error(`${file}: unexpected TGA type ${b[2]}`)
  for (let i = 0; i < px.length; i += n) { out[i] = px[i + 2]; out[i + 1] = px[i + 1]; out[i + 2] = px[i]; if (n === 4) out[i + 3] = px[i + 3] }
  let img = sharp(out, { raw: { width: w, height: h, channels: n } })
  if (!(b[17] & 32)) img = sharp(await img.flip().png({ compressionLevel: 1 }).toBuffer())
  return img.resize(w2, h2).removeAlpha()
}

/* The bay horse at one moment: how far each bone has turned from where it rests, in world space. */
const bay = await io.read(BAY), bayNodes = new Map(bay.getRoot().listNodes().map((n) => [n.getName(), n])), restHips = new Vector3(...bayNodes.get('Hips').getWorldTranslation())
const rest = (name) => new Vector3(...bayNodes.get(name).getWorldTranslation())
function moment(anim, t) {
  const q = new Map(), p = new Map()
  for (const c of anim.listChannels()) {
    const s = c.getSampler(), T = s.getInput().getArray(), n = s.getOutput(), path = c.getTargetPath()
    let i = 0
    while (i < T.length - 2 && T[i + 1] <= t) i++
    const k = Math.min(1, Math.max(0, (t - T[i]) / (T[i + 1] - T[i] || 1))), a = n.getElement(i, []), b = n.getElement(Math.min(i + 1, T.length - 1), [])
    if (path === 'rotation') q.set(c.getTargetNode().getName(), new Quaternion(...a).slerp(new Quaternion(...b), k))
    if (path === 'translation') p.set(c.getTargetNode().getName(), new Vector3(...a).lerp(new Vector3(...b), k))
  }
  const world = (name) => { const up = bayNodes.get(name).getParentNode(), r = q.get(name) ?? new Quaternion(...bayNodes.get(name).getRotation()); return up && bayNodes.has(up.getName()) ? world(up.getName()).multiply(r) : r.clone() }
  const hips = p.get('Hips') ?? new Vector3(...bayNodes.get('Hips').getTranslation())
  return { turn: world, move: hips.clone().sub(new Vector3(...bayNodes.get('Hips').getTranslation())) }
}

const doc = new Document(), buffer = doc.createBuffer(), acc = (type, array, norm = false) => doc.createAccessor().setType(type).setArray(array).setNormalized(norm).setBuffer(buffer)
doc.createExtension(EXTTextureWebP).setRequired(true)
const scene = doc.createScene('horses')
let moves
for (const [id, [folder, sheet]] of Object.entries(HORSES)) {
  const b = readFileSync(`${DIR}/${folder}/Export/${folder}.fbx`), g = new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '')
  g.updateMatrixWorld(true)
  let mesh
  g.traverse((o) => { if (o.isSkinnedMesh) mesh = o })
  const { bones } = mesh.skeleton, bone = (n) => g.getObjectByName(n), kept = (b) => { let p = b; while (p && !KEEP.includes(p.name)) p = p.parent; return p }
  const world = KEEP.map((k) => bone(k).matrixWorld), parent = KEEP.map((k) => KEEP.indexOf(kept(bone(k).parent)?.name)), spot = (k) => new Vector3().setFromMatrixPosition(bone(k).matrixWorld), facing = KEEP.map((_, i) => new Quaternion().setFromRotationMatrix(world[i]))

  if (!moves) {
    // A tail hangs down
    const tails = ['horse_Tail', 'horse_Tail1', 'horse_Tail2', 'horse_Tail3'], hang = new Map(tails.map((t, i) => {
      const from = i < 3 ? spot(tails[i + 1]).sub(spot(t)) : spot(t).sub(spot(tails[2])), to = i < 1 ? new Vector3(0, -0.45, -1) : i < 2 ? new Vector3(0, -1.6, -1) : new Vector3(0, -1, -0.08)
      return [t, new Quaternion().setFromUnitVectors(from.normalize(), to.normalize())]
    }))
    const size = spot('Bip01').y * 0.01 / restHips.y
    moves = Object.entries(CLIPS).map(([from, name]) => {
      const anim = bay.getRoot().listAnimations().find((a) => a.getName() === from), end = Math.max(...anim.listSamplers().map((s) => s.getInput().getArray().at(-1))), n = Math.max(2, Math.round(end * (end > 2 ? 10 : FPS))) + 1
      const times = new Float32Array(n), rot = KEEP.map(() => []), pos = []
      let low = 9, foot = [9, -9]
      for (let i = 0; i < n; i++) {
        times[i] = (i / (n - 1)) * end
        const { turn, move } = moment(anim, times[i])
        const now = KEEP.map((k, j) => { const q = turn(FOLLOW[k]); if (hang.has(k)) q.multiply(hang.get(k)); return q.multiply(facing[j]) })
        KEEP.forEach((_, j) => {
          const q = parent[j] >= 0 ? now[parent[j]].clone().invert().multiply(now[j]) : now[j].clone(), a = rot[j]
          if (a.length && new Quaternion(...a.slice(-4)).dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w)
          a.push(q.x, q.y, q.z, q.w)
        })
        pos.push(spot('Bip01').multiplyScalar(0.01).addScaledVector(move, size))
        // How low the hooves get, and how far a front one swings
        const at = []
        KEEP.forEach((k, j) => { const local = parent[j] >= 0 ? spot(k).sub(spot(KEEP[parent[j]])).applyQuaternion(facing[parent[j]].clone().invert()).multiplyScalar(0.01) : null; at[j] = local ? at[parent[j]].clone().add(local.applyQuaternion(now[parent[j]])) : pos[i].clone() })
        for (const s of ['horse_L_Finger0', 'horse_R_Finger0', 'horse_L_Toe0', 'horse_R_Toe0']) low = Math.min(low, at[KEEP.indexOf(s)].y)
        const f = at[KEEP.indexOf('horse_L_Finger0')].z
        foot = [Math.min(foot[0], f), Math.max(foot[1], f)]
      }
      // Hooves touch the ground at the lowest moment. The ankle stands 18 cm above it.
      for (const p of pos) p.y += 0.175 - low
      console.log(name.padEnd(7), `${end.toFixed(2)} s, a hoof swings ${(foot[1] - foot[0]).toFixed(2)} m, moved up by ${(0.175 - low).toFixed(2)}`)
      return { name, times, rot, pos }
    })
    const holder = doc.createNode('moves')
    scene.addChild(holder)
    const targets = KEEP.map((k) => { const n = doc.createNode(k); holder.addChild(n); return n })
    for (const m of moves) {
      const input = acc('SCALAR', m.times), anim = doc.createAnimation(m.name)
      const track = (j, path, type, array, norm) => { const s = doc.createAnimationSampler().setInput(input).setOutput(acc(type, array, norm)); anim.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(targets[j]).setTargetPath(path).setSampler(s)) }
      m.rot.forEach((r, j) => track(j, 'rotation', 'VEC4', new Int16Array(r.map((v) => Math.round(v * 32767))), true))
      track(0, 'translation', 'VEC3', new Float32Array(m.pos.flatMap((p) => p.toArray())))
    }
  }

  const A = mesh.geometry.attributes, to = bones.map((x) => Math.max(0, KEEP.indexOf(kept(x)?.name))), names = [mesh.material].flat().map((m) => m.name)
  const joints = KEEP.map((k, i) => {
    const m = parent[i] >= 0 ? world[parent[i]].clone().invert().multiply(world[i]) : world[i].clone(), p = new Vector3(), q = new Quaternion()
    m.decompose(p, q, new Vector3())
    return doc.createNode(k).setTranslation(p.multiplyScalar(0.01).toArray()).setRotation(q.toArray())
  })
  joints.forEach((j, i) => { if (parent[i] >= 0) joints[parent[i]].addChild(j) })
  const inverse = new Float32Array(KEEP.flatMap((_, i) => { const p = new Vector3().setFromMatrixPosition(world[i]).multiplyScalar(0.01); return new Matrix4().compose(p, facing[i], new Vector3(1, 1, 1)).invert().toArray() }))
  const skin = doc.createSkin().setSkeleton(joints[0]).setInverseBindMatrices(acc('MAT4', inverse))
  joints.forEach((j) => skin.addJoint(j))
  const out = doc.createMesh(id)
  for (const { start, count, materialIndex } of mesh.geometry.groups) {
    const reins = /reins/.test(names[materialIndex]), P = new Float32Array(count * 3), N = new Float32Array(count * 3), U = new Float32Array(count * 2), J = new Uint8Array(count * 4), W = new Uint8Array(count * 4), v = new Vector3()
    for (let i = 0; i < count; i++) {
      P.set(v.fromBufferAttribute(A.position, start + i).applyMatrix4(mesh.matrixWorld).multiplyScalar(0.01).toArray(), i * 3)
      N.set(v.fromBufferAttribute(A.normal, start + i).transformDirection(mesh.matrixWorld).toArray(), i * 3)
      U.set([A.uv.getX(start + i), 1 - A.uv.getY(start + i)], i * 2)
      const sum = new Map()
      for (let k = 0; k < 4; k++) { const w = A.skinWeight.getComponent(start + i, k); if (w) { const j = to[A.skinIndex.getComponent(start + i, k)]; sum.set(j, (sum.get(j) ?? 0) + w) } }
      const list = [...sum].sort((a, b) => b[1] - a[1]).slice(0, 4), total = list.reduce((s, x) => s + x[1], 0)
      let left = 255
      list.forEach(([j, w], k) => { const q = k === list.length - 1 ? left : Math.round((w / total) * 255); left -= q; J[i * 4 + k] = j; W[i * 4 + k] = q })
    }
    const file = `${DIR}/${folder}/Textures/${reins ? 'horse_reins' : sheet}_color.tga`, image = await (await tga(file, reins ? 128 : 1024, reins ? 128 : 1024)).webp({ quality: 82 }).toBuffer()
    const material = doc.createMaterial(reins ? 'reins' : id).setRoughnessFactor(0.7).setMetallicFactor(0).setDoubleSided(true).setBaseColorTexture(doc.createTexture(`${id}${reins ? '-reins' : ''}`).setMimeType('image/webp').setImage(new Uint8Array(image)))
    out.addPrimitive(doc.createPrimitive().setMaterial(material).setAttribute('POSITION', acc('VEC3', P)).setAttribute('NORMAL', acc('VEC3', N)).setAttribute('TEXCOORD_0', acc('VEC2', U)).setAttribute('JOINTS_0', acc('VEC4', J)).setAttribute('WEIGHTS_0', acc('VEC4', W, true)))
  }
  const root = doc.createNode(id).addChild(doc.createNode(`${id}-body`).setMesh(out).setSkin(skin)).addChild(joints[0])
  scene.addChild(root)
}
Object.assign(doc.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-horses.mjs', copyright: 'Bodies: Microsoft Rocketbox, MIT License. Movement: "Bay Horse" by vinish.dev, CC BY 4.0', extras: { source: 'https://github.com/microsoft/Microsoft-Rocketbox, https://vinish.dev/free-3d-models/' } })
await doc.transform(weld(), reorder({ encoder: MeshoptEncoder }))
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const n = p.getAttribute('NORMAL'); n.setArray(Int8Array.from(n.getArray(), (x) => Math.round(x * 127))).setNormalized(true) }
doc.createExtension(KHRMeshQuantization).setRequired(true)
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(doc)
writeFileSync('public/models/horses.glb', bin)
console.log('horses.glb', (bin.length / 1e3).toFixed(0), 'kB')
