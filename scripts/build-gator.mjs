/**
 * The alligator that lives in the LA River.
 *
 *   npm run gator -- <the model as .glb>
 *
 * The model comes as a whole film scene with one long movement. Here the animal alone becomes one light mesh of 24 m
 * that looks north, with a short row of plain bones that `gator.ts` moves by itself.
 */
import { writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
import { Matrix4, Vector3 } from 'three'

await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })
const from = await io.read(process.argv[2]), KEEP = 30000

/* Bones, in the numbers of the file, where it looks to +z and is 881 long. Everything above y = 8 is out of the water. */
const LONG = 24, WAS = 881, WATER = 8
const SPINE = [['neck', 5, 186], ['chest', 5, 118], ['belly', 5, 40], ['hip', 4, -42], ['tail1', -4, -112], ['tail2', -13, -186], ['tail3', -21, -258], ['tail4', -27, -326], ['tail5', -32, -390], ['tail6', -36, -448]]
const BONES = [...SPINE.map(([id, y, z], i) => [id, i ? SPINE[i - 1][0] : '', 0, y, z]), ['head', 'neck', 0, 2, 226], ['jaw', 'head', 0, -24, 236], ['snout', 'head', 0, 2, 362], ['brow', 'head', 0, 32, 264],
  ['foreL', 'neck', 44, -30, 176], ['foreR', 'neck', -44, -30, 176], ['hindL', 'hip', 53, 0, -42], ['hindR', 'hip', -57, 0, -42]]
const bone = (id) => BONES.findIndex((b) => b[0] === id)
const place = new Matrix4().makeRotationY(Math.PI).multiply(new Matrix4().makeScale(LONG / WAS, LONG / WAS, LONG / WAS)).multiply(new Matrix4().makeTranslation(0, -WATER, 0))
/** Which of the 65 bones of the file belong to which part. All others are the trunk, which goes by its length. */
const PART = [...Array.from({ length: 24 }, (_, i) => [40 + i + 1, 'head']), [40, 'head'], [41, 'neck'], [42, 'neck'], [45, 'neck'], [48, 'jaw'], [49, 'jaw'], ...[36, 37, 38].map((i) => [i, 'foreL']), ...[32, 33, 34].map((i) => [i, 'foreR']), ...[16, 17, 18].map((i) => [i, 'hindL']), ...[20, 21, 22].map((i) => [i, 'hindR'])]
const part = new Map(PART)

const P = [], N = [], U = [], W = [], I = [], seen = new Map(), e = []
let skin
for (const node of from.getRoot().listNodes()) {
  if (!/^American_Alligator/.test(node.getMesh()?.getName() ?? '')) continue
  skin ??= node.getSkin()
  if (node.getSkin() !== skin) throw new Error('two skins')
  const p = node.getMesh().listPrimitives()[0], pos = p.getAttribute('POSITION'), nor = p.getAttribute('NORMAL'), uv = p.getAttribute('TEXCOORD_0'), j = p.getAttribute('JOINTS_0'), w = p.getAttribute('WEIGHTS_0')
  const own = new Map()
  for (const i of p.getIndices().getArray()) {
    if (!own.has(i)) {
      const a = pos.getElement(i, []), u = uv.getElement(i, []), key = [...a.map((x) => x.toFixed(2)), ...u.map((x) => x.toFixed(4))].join()
      if (!seen.has(key)) {
        seen.set(key, P.length / 3)
        P.push(...a); N.push(...nor.getElement(i, [])); U.push(...u)
        const share = new Map(), much = w.getElement(i, []), add = (id, k) => share.set(id, (share.get(id) ?? 0) + k)
        let trunk = 0
        j.getElement(i, e).forEach((b, k) => { const id = part.get(b); if (id) add(id, much[k]); else trunk += much[k] })
        if (trunk > 0) {
          // Each bone carries what lies between its joint and the next one, and shares what is close to a joint
          let n = 0
          while (n < SPINE.length - 1 && a[2] < SPINE[n + 1][2]) n++
          const ahead = n > 0 ? 0.5 - (SPINE[n][2] - a[2]) / 60 : 0, behind = n < SPINE.length - 1 ? 0.5 - (a[2] - SPINE[n + 1][2]) / 60 : 0
          const up = ahead > behind ? Math.max(0, n - 1) : Math.min(SPINE.length - 1, n + 1), blend = Math.max(0, ahead, behind)
          add(SPINE[n][0], trunk * (1 - blend)); add(SPINE[up][0], trunk * blend)
        }
        W.push([...share].filter(([, k]) => k > 0.004).sort((x, y) => y[1] - x[1]).slice(0, 4))
      }
      own.set(i, seen.get(key))
    }
    I.push(own.get(i))
  }
}
console.log(I.length / 3, 'triangles', P.length / 3, 'corners')
const [index, error] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(I), new Float32Array(P), 3, new Float32Array(N), 3, [0.4, 0.4, 0.4], null, KEEP * 3, 0.02, [])

const all = new Document(), buffer = all.createBuffer(), scene = all.createScene('gator'), acc = (type, array) => all.createAccessor().setType(type).setArray(array).setBuffer(buffer)
all.createExtension(EXTTextureWebP).setRequired(true)
const map = new Map(), out = { P: [], N: [], U: [], J: [], W: [], I: [] }, v = new Vector3()
for (const i of index) {
  if (!map.has(i)) {
    map.set(i, map.size)
    out.P.push(...v.fromArray(P, i * 3).applyMatrix4(place).toArray()); out.N.push(-N[i * 3], N[i * 3 + 1], -N[i * 3 + 2]); out.U.push(U[i * 2], U[i * 2 + 1])
    const w = W[i], sum = w.reduce((s, [, k]) => s + k, 0)
    for (let k = 0; k < 4; k++) { out.J.push(w[k] ? bone(w[k][0]) : 0); out.W.push(w[k] ? w[k][1] / sum : 0) }
  }
  out.I.push(map.get(i))
}
console.log(index.length / 3, 'triangles', map.size, 'corners, off by', error.toFixed(4))

const old = from.getRoot().listMaterials().find((m) => m.getName() === 'defaultMat')
const picture = async (name, t, size, quality) => all.createTexture(name).setMimeType('image/webp').setImage(new Uint8Array(await sharp(t.getImage(), { limitInputPixels: false }).removeAlpha().resize(size, size).webp({ quality }).toBuffer()))
const mat = all.createMaterial('gator').setBaseColorTexture(await picture('gator', old.getBaseColorTexture(), 2048, 84)).setNormalTexture(await picture('gator-n', old.getNormalTexture(), 2048, 82)).setRoughnessFactor(0.5).setMetallicFactor(0)
const at = BONES.map(([, , x, y, z]) => new Vector3(x, y, z).applyMatrix4(place)), top = all.createNode('gator')
const joints = BONES.map(([id, parent], i) => { const p = bone(parent), t = at[i].clone(); if (p >= 0) t.sub(at[p]); return all.createNode(`gator-${id}`).setTranslation(t.toArray()) })
BONES.forEach(([, parent], i) => { const p = bone(parent); (p < 0 ? top : joints[p]).addChild(joints[i]) })
const bones = all.createSkin('gator').setInverseBindMatrices(acc('MAT4', new Float32Array(at.flatMap((t) => new Matrix4().makeTranslation(-t.x, -t.y, -t.z).toArray()))))
joints.forEach((j) => bones.addJoint(j))
const prim = all.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', map.size > 65535 ? new Uint32Array(out.I) : new Uint16Array(out.I)))
  .setAttribute('POSITION', acc('VEC3', new Float32Array(out.P))).setAttribute('NORMAL', acc('VEC3', new Float32Array(out.N))).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(out.U)))
  .setAttribute('JOINTS_0', acc('VEC4', new Uint8Array(out.J))).setAttribute('WEIGHTS_0', acc('VEC4', new Float32Array(out.W)))
top.addChild(all.createNode('gator-body').setMesh(all.createMesh('gator').addPrimitive(prim)).setSkin(bones))
scene.addChild(top)

const { title, author, license } = from.getRoot().getAsset().extras
all.getRoot().setDefaultScene(scene)
Object.assign(all.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-gator.mjs', copyright: `"${title}" by ${author}, ${license}` })
await all.transform(reorder({ encoder: MeshoptEncoder }))
all.createExtension(KHRMeshQuantization).setRequired(true)
const n = prim.getAttribute('NORMAL'); n.setArray(Int8Array.from(n.getArray(), (x) => Math.round(x * 127))).setNormalized(true)
all.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(all)
writeFileSync('public/models/gator.glb', bin)
console.log((bin.length / 1e3).toFixed(0), 'kB', all.getRoot().listTextures().map((t) => `${t.getName()} ${(t.getImage().length / 1e3).toFixed(0)}`).join(', '))
