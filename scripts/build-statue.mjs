/**
 * The statue in the picture gallery.
 *
 *   npm run statue -- <folder with the scan>
 *
 * "Figure of a Dancer" from "The Scarf Dance", by Agathon Leonard for the porcelain factory of Sevres, about 1900. Scanned by the
 * Smithsonian (Cooper Hewitt, 1910-41-1) and in the public domain. These three files come from
 * https://smithsonian-open-access.s3.us-west-2.amazonaws.com/3d/88de08dd-b8ab-470a-b987-ed6fe35def04/
 * figure-of-a-dancer-150k-unwrapped.obj, figure-of-a-dancer-150k-4096-normals.jpg, figure-of-a-dancer-150k-4096-occlusion.jpg
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder, simplifyPrimitive, weld } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'

const FROM = `${process.argv[2]}/figure-of-a-dancer-150k`
await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
const v = [], vt = [], vn = [], P = [], N = [], U = [], I = [], seen = new Map()
for (const line of readFileSync(`${FROM}-unwrapped.obj`, 'utf8').split('\n')) {
  const [k, ...r] = line.trim().split(/\s+/)
  if (k === 'v') v.push(r.slice(0, 3).map(Number)); else if (k === 'vt') vt.push(r.map(Number)); else if (k === 'vn') vn.push(r.map(Number))
  else if (k === 'f') for (const c of r) {
    let i = seen.get(c)
    if (i === undefined) { const [a, b, d] = c.split('/').map((x) => Number(x) - 1); seen.set(c, (i = P.length / 3)); P.push(...v[a]); U.push(vt[b][0], 1 - vt[b][1]); N.push(...(vn[d] ?? [0, 0, 0])) }
    I.push(i)
  }
}
if (!vn.length) for (let i = 0; i < I.length; i += 3) {
  const [a, b, c] = [I[i], I[i + 1], I[i + 2]].map((k) => k * 3), e = [0, 1, 2].map((k) => P[b + k] - P[a + k]), f = [0, 1, 2].map((k) => P[c + k] - P[a + k]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]
  for (const k of [a, b, c]) for (let j = 0; j < 3; j++) N[k + j] += n[j]
}
for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; for (let j = 0; j < 3; j++) N[i + j] /= l }
// Metres, with the feet at 0 and the middle of the hem at the origin
const low = Infinity, box = [[low, -low], [low, -low], [low, -low]]
for (let i = 0; i < P.length; i++) { const b = box[i % 3]; b[0] = Math.min(b[0], P[i]); b[1] = Math.max(b[1], P[i]) }
let sx = 0, sz = 0, k = 0
for (let i = 0; i < P.length; i += 3) if (P[i + 1] < box[1][0] + 40) { sx += P[i]; sz += P[i + 2]; k++ }
for (let i = 0; i < P.length; i += 3) { P[i] = (P[i] - sx / k) / 1000; P[i + 1] = (P[i + 1] - box[1][0]) / 1000; P[i + 2] = (P[i + 2] - sz / k) / 1000 }

const doc = new Document(), buffer = doc.createBuffer(), acc = (type, a) => doc.createAccessor().setType(type).setArray(a).setBuffer(buffer), tex = async (name, size, q) => doc.createTexture(name).setMimeType('image/webp').setImage(new Uint8Array(await sharp(`${FROM}-4096-${name}.jpg`).resize(size, size).webp({ quality: q }).toBuffer()))
doc.createExtension(EXTTextureWebP).setRequired(true)
const m = doc.createMaterial('porcelain').setRoughnessFactor(0.48).setMetallicFactor(0).setBaseColorFactor([0.86, 0.84, 0.79, 1]).setNormalTexture(await tex('normals', 2048, 90)).setOcclusionTexture(await tex('occlusion', 1024, 84))
const prim = doc.createPrimitive().setMaterial(m).setIndices(acc('SCALAR', new Uint32Array(I))).setAttribute('POSITION', acc('VEC3', new Float32Array(P))).setAttribute('NORMAL', acc('VEC3', new Float32Array(N))).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(U)))
doc.createScene('statue').addChild(doc.createNode('dancer').setMesh(doc.createMesh('dancer').addPrimitive(prim)))
Object.assign(doc.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-statue.mjs', copyright: 'Public domain. Smithsonian, Cooper Hewitt', extras: { source: 'https://3d.si.edu/object/3d/figure-dancer:88de08dd-b8ab-470a-b987-ed6fe35def04' } })
await doc.transform(weld())
simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio: 0.4, error: 0.0006 })
await doc.transform(reorder({ encoder: MeshoptEncoder }))
const n = prim.getAttribute('NORMAL'); n.setArray(Int8Array.from(n.getArray(), (x) => Math.round(x * 127))).setNormalized(true)
doc.createExtension(KHRMeshQuantization).setRequired(true)
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const out = await io.writeBinary(doc)
writeFileSync('public/models/statue.glb', out)
console.log('statue.glb', box, prim.getIndices().getCount() / 3, 'triangles', (out.length / 1e3).toFixed(0), 'kB')
