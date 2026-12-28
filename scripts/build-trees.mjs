/** Grows the street trees with EZ-Tree (MIT) and packs them for the city: npm run trees */
import { writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions'
import { quantize, reorder, weld } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'

// EZ-Tree loads its pictures as soon as it is imported. Here they are only written down.
const pictures = []
globalThis.document ??= { createElementNS: () => { const el = { addEventListener() {}, removeEventListener() {} }; Object.defineProperty(el, 'src', { set(v) { pictures.push(v) } }); return el } }
const { Tree } = await import('@dgreenheck/ez-tree')
await MeshoptEncoder.ready
await MeshoptSimplifier.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
const leaves = pictures.filter((p) => p.startsWith('data:image/png')), barks = pictures.filter((p) => p.startsWith('data:image/jpeg'))
const load = (uri) => sharp(Buffer.from(uri.split(',')[1], 'base64'))

const doc = new Document(), buffer = doc.createBuffer(), scene = doc.createScene('trees')
doc.getRoot().getAsset().generator = 'la-driving-school/scripts/build-trees.mjs with @dgreenheck/ez-tree'
const LEAF = 0, BARK = 13
const image = async (name, img) => doc.createTexture(name).setMimeType('image/webp').setImage(new Uint8Array(await img.webp({ quality: 80 }).toBuffer()))
const bark = doc.createMaterial('bark').setRoughnessFactor(1).setMetallicFactor(0).setBaseColorTexture(await image('bark', load(barks[BARK]).resize(256, 512)))
const leaf = doc.createMaterial('leaf').setRoughnessFactor(0.75).setMetallicFactor(0).setAlphaMode('MASK').setAlphaCutoff(0.4).setDoubleSided(true).setBaseColorTexture(await image('leaf', load(leaves[LEAF]).resize(384, 384)))
for (const [name, preset, seed, height, leafy, size] of [['round', 'Ash Medium', 21, 6.6, 9, 1.75], ['wide', 'Oak Medium', 8, 7.6, 9, 1.8]]) {
  const t = new Tree()
  t.loadPreset(preset)
  Object.assign(t.options, { seed })
  t.options.leaves.billboard = 'single'; t.options.leaves.count = leafy; t.options.leaves.size *= size
  t.options.branch.segments = { 0: 6, 1: 3, 2: 3, 3: 3 }; t.options.branch.sections = { 0: 6, 1: 4, 2: 2, 3: 1 }
  t.generate()
  const top = Math.max(...t.leaves.verts.filter((_, i) => i % 3 === 1)), s = height / top
  const mesh = doc.createMesh(name)
  for (const [part, material] of [[t.branches, bark], [t.leaves, leaf]]) {
    const acc = (type, a) => doc.createAccessor().setType(type).setArray(a).setBuffer(buffer), P = new Float32Array(part.verts.map((v) => v * s)), N = new Float32Array(part.normals)
    // Leaves take the light like one soft round crown instead of thousands of cards
    if (material === leaf) for (let i = 0; i < P.length; i += 3) { const n = [P[i], (P[i + 1] - height * 0.55) * 1.2 + 0.8, P[i + 2]], l = Math.hypot(...n) || 1; N.set(n.map((x) => x / l), i) }
    // Twigs hide in the leaves, so the wood can do with far fewer triangles
    let index = new Uint32Array(part.indices)
    if (material === bark) index = MeshoptSimplifier.simplify(index, P, 3, 3 * Math.round(index.length * 0.4 / 3), 0.02, ['Prune'])[0]
    mesh.addPrimitive(doc.createPrimitive().setMaterial(material).setIndices(acc('SCALAR', index))
      .setAttribute('POSITION', acc('VEC3', P)).setAttribute('NORMAL', acc('VEC3', N)).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(part.uvs))))
    console.log(name, material.getName(), index.length / 3, 'triangles')
  }
  scene.addChild(doc.createNode(name).setMesh(mesh))
}
await doc.transform(weld(), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 13, quantizeNormal: 8, quantizeTexcoord: 12 }))
doc.createExtension(EXTTextureWebP).setRequired(true)
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(doc)
writeFileSync('public/models/trees.glb', bin)
console.log('trees.glb', (bin.length / 1e3).toFixed(0), 'kB')
