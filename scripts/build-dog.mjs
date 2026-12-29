/**
 * The dog that runs away from its owner.
 *
 *   npm run dog -- <rocketbox folder>
 *
 * The body is from Microsoft Rocketbox (MIT) and comes without any movement. `dog.ts` moves its bones.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder, weld } from '@gltf-transform/functions'
import { MeshoptEncoder } from 'meshoptimizer'
import sharp from 'sharp'
import { Matrix4, Quaternion, Vector3 } from 'three'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'

const DIR = `${process.argv[2]}/Assets/Animals/Dog_GermanShepard_01`
globalThis.window ??= {}
globalThis.document ??= { createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }) }
console.warn = () => {}
await MeshoptEncoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })

const b = readFileSync(`${DIR}/Export/Dog_GermanShepard_01.fbx`), g = new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), '')
g.updateMatrixWorld(true)
let mesh
const all = []
g.traverse((o) => { if (o.isSkinnedMesh) mesh = o; if (o.isBone && !/Eye/.test(o.name)) all.push(o) })
const KEEP = all.map((o) => o.name), kept = (o) => { let p = o; while (p && !KEEP.includes(p.name)) p = p.parent; return p }
const world = all.map((o) => o.matrixWorld), parent = all.map((o) => KEEP.indexOf(kept(o.parent)?.name)), facing = world.map((m) => new Quaternion().setFromRotationMatrix(m))

const doc = new Document(), buffer = doc.createBuffer(), acc = (type, array, norm = false) => doc.createAccessor().setType(type).setArray(array).setNormalized(norm).setBuffer(buffer)
doc.createExtension(EXTTextureWebP).setRequired(true)
const scene = doc.createScene('dog'), A = mesh.geometry.attributes, to = mesh.skeleton.bones.map((x) => Math.max(0, KEEP.indexOf(kept(x)?.name)))
const joints = KEEP.map((k, i) => {
  const m = parent[i] >= 0 ? world[parent[i]].clone().invert().multiply(world[i]) : world[i].clone(), p = new Vector3(), q = new Quaternion()
  m.decompose(p, q, new Vector3())
  return doc.createNode(k).setTranslation(p.multiplyScalar(0.01).toArray()).setRotation(q.toArray())
})
joints.forEach((j, i) => { if (parent[i] >= 0) joints[parent[i]].addChild(j) })
const skin = doc.createSkin().setSkeleton(joints[0]).setInverseBindMatrices(acc('MAT4', new Float32Array(KEEP.flatMap((_, i) => new Matrix4().compose(new Vector3().setFromMatrixPosition(world[i]).multiplyScalar(0.01), facing[i], new Vector3(1, 1, 1)).invert().toArray()))))
joints.forEach((j) => skin.addJoint(j))

const n = A.position.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), J = new Uint8Array(n * 4), W = new Uint8Array(n * 4), v = new Vector3()
for (let i = 0; i < n; i++) {
  P.set(v.fromBufferAttribute(A.position, i).applyMatrix4(mesh.matrixWorld).multiplyScalar(0.01).toArray(), i * 3)
  N.set(v.fromBufferAttribute(A.normal, i).transformDirection(mesh.matrixWorld).toArray(), i * 3)
  U.set([A.uv.getX(i), 1 - A.uv.getY(i)], i * 2)
  const sum = new Map()
  for (let k = 0; k < 4; k++) { const w = A.skinWeight.getComponent(i, k); if (w) { const j = to[A.skinIndex.getComponent(i, k)]; sum.set(j, (sum.get(j) ?? 0) + w) } }
  const list = [...sum].sort((x, y) => y[1] - x[1]).slice(0, 4), total = list.reduce((s, x) => s + x[1], 0)
  let left = 255
  list.forEach(([j, w], k) => { const q = k === list.length - 1 ? left : Math.round((w / total) * 255); left -= q; J[i * 4 + k] = j; W[i * 4 + k] = q })
}
const t = readFileSync(`${DIR}/Textures/shepherd_dog_color.tga`), w = t.readUInt16LE(12), h = t.readUInt16LE(14), c = t[16] / 8, px = Buffer.from(t.subarray(18 + t[0], 18 + t[0] + w * h * c))
if (t[2] !== 2) throw new Error(`Unexpected TGA type ${t[2]}`)
for (let i = 0; i < px.length; i += c) [px[i], px[i + 2]] = [px[i + 2], px[i]]
let img = sharp(px, { raw: { width: w, height: h, channels: c } })
if (!(t[17] & 32)) img = sharp(await img.flip().png({ compressionLevel: 1 }).toBuffer())
const image = await img.resize(1024, 1024).removeAlpha().webp({ quality: 82 }).toBuffer()
const material = doc.createMaterial('dog').setRoughnessFactor(0.8).setMetallicFactor(0).setBaseColorTexture(doc.createTexture('dog').setMimeType('image/webp').setImage(new Uint8Array(image)))
const out = doc.createMesh('dog').addPrimitive(doc.createPrimitive().setMaterial(material).setAttribute('POSITION', acc('VEC3', P)).setAttribute('NORMAL', acc('VEC3', N)).setAttribute('TEXCOORD_0', acc('VEC2', U)).setAttribute('JOINTS_0', acc('VEC4', J)).setAttribute('WEIGHTS_0', acc('VEC4', W, true)))
scene.addChild(doc.createNode('dog').addChild(doc.createNode('dog-body').setMesh(out).setSkin(skin)).addChild(joints[0]))
Object.assign(doc.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-dog.mjs', copyright: 'Microsoft Rocketbox, MIT License', extras: { source: 'https://github.com/microsoft/Microsoft-Rocketbox' } })
await doc.transform(weld(), reorder({ encoder: MeshoptEncoder }))
for (const p of out.listPrimitives()) { const q = p.getAttribute('NORMAL'); q.setArray(Int8Array.from(q.getArray(), (x) => Math.round(x * 127))).setNormalized(true) }
doc.createExtension(KHRMeshQuantization).setRequired(true)
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(doc)
writeFileSync('public/models/dog.glb', bin)
console.log('dog.glb', (bin.length / 1e3).toFixed(0), 'kB')
