/**
 * Makes the city's traffic out of the garage: each car becomes one mesh with one texture, so a whole
 * street of them costs one draw call per model. The Daytona's licence does not allow edits, so it stays out.
 *
 *   npm run traffic
 *
 * Vertex data next to position, normal and uv:
 *   COLOR_0  rgb = base color, a = 1 where the instance's paint goes
 *   _FX      roughness, metalness, tail light, headlight
 *   _AXLE    height and z of the wheel's axle, x is 1 on wheels (they spin in the vertex shader)
 */
import { writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions'
import { dequantize, quantize, reorder, unpartition, weld } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder })

const CARS = {
  mclaren: { ratio: () => 1 },
  aventador: { ratio: () => 1 },
  centenario: {
    ratio: (part, mat) => part.startsWith('wheel') ? (/JANTE/.test(mat) ? 0.12 : 0.15) : /paint/.test(mat) ? 0.3 : /plastique|chrome|MIROR|Carbon/.test(mat) ? 0.22 : 0.2,
    skip: /pneu|Display|LOGO|CENTENARIO|Vents|Plastic_Dash|Seat_Belt|Steering_Wheel_Logo|material_19|Material\.01[34]|material_2[1457]|CUIR|PLAS$/,
  },
  ghost: { ratio: (part, mat) => part.startsWith('wheel') ? 0.14 : mat === 'paint' ? 0.18 : 0.1, skip: /^int_|_glass_shad$|inner|beam|^brake_shad/ },
  porsche: { ratio: (part, mat) => part.startsWith('wheel') ? 0.1 : mat === 'paint' ? 0.14 : 0.08, skip: /^(glass|logo|license|Material\.001)$/ },
}
/** The same car for the distance: only the triangles that still matter there. */
function far(car, triangles) {
  const all = new Uint32Array(car.I), at = new Float32Array(car.P)
  const [index] = MeshoptSimplifier.simplifySloppy(all, at, 3, null, triangles * 3, 1)
  const map = new Map(), out = { P: [], N: [], U: [], C: [], F: [], A: [], I: [] }
  for (const i of index) {
    if (!map.has(i)) { map.set(i, map.size); for (const [k, n] of [['P', 3], ['N', 3], ['U', 2], ['C', 4], ['F', 4], ['A', 3]]) out[k].push(...car[k].slice(i * n, i * n + n)) }
    out.I.push(map.get(i))
  }
  return out
}
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const doc = new Document(), buffer = doc.createBuffer(), scene = doc.createScene('traffic')
doc.getRoot().getAsset().generator = 'la-driving-school/scripts/build-traffic.mjs'
const credits = {}

for (const [name, spec] of Object.entries(CARS)) {
  const src = await io.read(`public/models/${name}.glb`)
  await src.transform(dequantize(), weld())
  credits[name] = src.getRoot().getAsset().extras
  // Which pictures go on the sheet: used once over (no tiling), and not on paint or glass
  const SIZE = 1024, CELL = 256, cells = [], sheet = [{ input: { create: { width: CELL, height: CELL, channels: 4, background: '#fff' } }, left: 0, top: 0 }]
  const looks = new Map()
  const parts = src.getRoot().listNodes().filter((n) => n.getMesh())
  for (const node of parts) for (const prim of node.getMesh().listPrimitives()) {
    const m = prim.getMaterial(), mat = m?.getName() ?? '', key = m
    const uv = prim.getAttribute('TEXCOORD_0'), t = m?.getBaseColorTexture()
    let tile = !!uv && !!t && mat !== 'paint' && !/glass|GLS|Glass|windshield|^window$/.test(mat), lo = [0, 0], hi = [1, 1]
    if (tile) { lo = uv.getMinNormalized([]); hi = uv.getMaxNormalized([]); if (hi[0] - lo[0] > 1.02 || hi[1] - lo[1] > 1.02) tile = false }
    let look = looks.get(key)
    if (!look) {
      const [r, g, b] = m?.getBaseColorFactor() ?? [0.5, 0.5, 0.5]
      look = { color: [r, g, b], cell: null, rough: m?.getRoughnessFactor() ?? 0.6, metal: m?.getMetallicFactor() ?? 0 }
      if (t) {
        const image = sharp(Buffer.from(t.getImage())).ensureAlpha()
        const { channels } = await image.clone().flatten({ background: '#222' }).stats()
        look.mean = channels.slice(0, 3).map((c) => lin(c.mean / 255))
        if (tile && cells.length < 15) {
          cells.push(mat)
          look.cell = [cells.length % 4, Math.floor(cells.length / 4)]
          sheet.push({ input: await image.flatten({ background: '#111' }).resize(CELL, CELL, { fit: 'fill' }).png().toBuffer(), left: look.cell[0] * CELL, top: look.cell[1] * CELL })
        }
      }
      if (m?.getMetallicRoughnessTexture()) { look.rough = 0.4; look.metal = Math.min(look.metal, 0.5) }
      if (/glass|GLS|windshield|^window$/i.test(mat)) Object.assign(look, { color: [0.012, 0.014, 0.017], rough: 0.04, metal: 0, cell: null, mean: null, glass: true })
      if (/tyre|tire|pneu|rubber/i.test(mat)) Object.assign(look, { color: [0.018, 0.018, 0.02], rough: 0.9, metal: 0, mean: null, cell: look.cell })
      if (/rims|JANTE/i.test(mat)) Object.assign(look, { rough: 0.3, metal: 0.8 })
      if (/silver|chrome|mirror|MIROR/i.test(mat)) Object.assign(look, { rough: 0.2, metal: 0.9 })
      if (/black|mesh|carbon|plastique|Material$/i.test(mat)) Object.assign(look, { metal: Math.min(look.metal, 0.3), rough: Math.max(look.rough, 0.35) })
      looks.set(key, look)
    }
  }

  const out = { P: [], N: [], U: [], C: [], F: [], A: [], I: [] }
  for (const node of parts) {
    const part = node.getName(), at = node.getTranslation(), wheel = part.startsWith('wheel')
    for (const prim of node.getMesh().listPrimitives()) {
      const m = prim.getMaterial(), mat = m?.getName() ?? ''
      if (spec.skip?.test(mat)) continue
      const paint = mat === 'paint' || (name === 'centenario' && mat === 'Material'), ratio = spec.ratio(part, mat), look = looks.get(m)
      if (ratio < 1) { { const P = new Float32Array(prim.getAttribute('POSITION').getArray()), I = new Uint32Array(prim.getIndices().getArray()); prim.setIndices(src.createAccessor().setType('SCALAR').setArray(MeshoptSimplifier.simplify(I, P, 3, Math.floor((I.length * ratio) / 3) * 3, 0.05)[0])) } }
      const pos = prim.getAttribute('POSITION'), nor = prim.getAttribute('NORMAL'), uv = prim.getAttribute('TEXCOORD_0'), idx = prim.getIndices()
      const base = out.P.length / 3, cell = uv && look.cell
      const world = node.getWorldMatrix(), color = cell ? look.color : look.color.map((c, i) => c * (look.mean?.[i] ?? 1))
      const v = []
      for (let i = 0; i < pos.getCount(); i++) {
        pos.getElement(i, v)
        const p = [0, 1, 2].map((k) => world[k] * v[0] + world[4 + k] * v[1] + world[8 + k] * v[2] + world[12 + k])
        nor.getElement(i, v)
        const n = [0, 1, 2].map((k) => world[k] * v[0] + world[4 + k] * v[1] + world[8 + k] * v[2]), l = Math.hypot(...n) || 1
        out.P.push(...p); out.N.push(...n.map((x) => x / l))
        // Lamps: the red ones by name, or by where they sit when a model keeps all lights in one material
        const lamp = /^lights$/.test(mat), red = /LIGT_RED|tailight_red/.test(mat) || (mat === 'tex_shiny' && p[2] > 1.6) || (lamp && p[2] > 0) ? 1 : 0, white = /LIGT_BLC|^ext_light|^small_light/.test(mat) || (lamp && p[2] < 0) ? 1 : 0
        out.F.push(look.rough, look.metal, red, white)
        out.C.push(...(paint ? [1, 1, 1, 1] : [...color, 0]))
        out.A.push(wheel ? 1 : 0, at[1], at[2])
        if (cell) { uv.getElement(i, v); const f = (x) => Math.min(0.992, Math.max(0.008, x - Math.floor(Math.min(x, 0.9999)))); out.U.push((cell[0] + f(v[0])) / 4, (cell[1] + f(v[1])) / 4) }
        else out.U.push(0.125, 0.125)
      }
      for (let i = 0; i < idx.getCount(); i++) out.I.push(base + idx.getScalar(i))
    }
  }
  // The Centenario's tyres are carved block by block. In traffic a turned profile does the same job.
  if (name === 'centenario') for (const node of parts.filter((n) => n.getName().startsWith('wheel'))) {
    const at = node.getTranslation(), R = at[1], half = 0.15, N = 28, profile = [[-half + 0.02, 0.7], [-half, 0.86], [-half + 0.025, 0.985], [half - 0.025, 0.985], [half, 0.86], [half - 0.02, 0.7]], base = out.P.length / 3
    for (let i = 0; i <= N; i++) for (const [k, [x, r]] of profile.entries()) {
      const a = (i / N) * Math.PI * 2, [px, pr] = profile[Math.max(0, k - 1)], [qx, qr] = profile[Math.min(5, k + 1)], tx = qx - px, ty = (qr - pr) * R, l = Math.hypot(tx, ty)
      out.P.push(at[0] + x, at[1] + Math.cos(a) * r * R, at[2] + Math.sin(a) * r * R); out.N.push(-ty / l, (Math.cos(a) * tx) / l, (Math.sin(a) * tx) / l)
      out.U.push(0.125, 0.125); out.C.push(0.018, 0.018, 0.02, 0); out.F.push(0.9, 0, 0, 0); out.A.push(1, at[1], at[2])
      if (i < N && k < 5) { const v = base + i * 6 + k; out.I.push(v, v + 6, v + 1, v + 1, v + 6, v + 7) }
    }
  }
  const image = await sharp({ create: { width: SIZE, height: SIZE, channels: 4, background: '#fff' } }).composite(sheet).webp({ quality: 82 }).toBuffer()
  const acc = (type, a, norm = false) => doc.createAccessor().setType(type).setArray(a).setNormalized(norm).setBuffer(buffer)
  const u8 = (a) => Uint8Array.from(a, (x) => Math.round(Math.min(1, Math.max(0, x)) * 255))
  const material = doc.createMaterial(name).setBaseColorTexture(doc.createTexture(name).setImage(new Uint8Array(image)).setMimeType('image/webp'))
  const add = (name, out) => {
  const prim = doc.createPrimitive()
    .setAttribute('POSITION', acc('VEC3', new Float32Array(out.P))).setAttribute('NORMAL', acc('VEC3', new Float32Array(out.N))).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(out.U)))
    .setAttribute('COLOR_0', acc('VEC4', Uint16Array.from(out.C, (x) => Math.round(Math.min(1, x) * 65535)), true)).setAttribute('_FX', acc('VEC4', u8(out.F), true)).setAttribute('_AXLE', acc('VEC3', new Float32Array(out.A)))
    .setIndices(acc('SCALAR', new Uint32Array(out.I)))
    .setMaterial(material)
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)))
  console.log(name.padEnd(15), out.I.length / 3, 'triangles')
  }
  add(name, out)
  add(`${name}_far`, far(out, 1100))
}
doc.getRoot().getAsset().extras = { source: credits }
await doc.transform(weld(), reorder({ encoder: MeshoptEncoder }), unpartition())
for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) {
  p.getAttribute('NORMAL').setArray(Int8Array.from(p.getAttribute('NORMAL').getArray(), (x) => Math.round(x * 127))).setNormalized(true)
  p.getAttribute('TEXCOORD_0').setArray(Uint16Array.from(p.getAttribute('TEXCOORD_0').getArray(), (x) => Math.round(x * 65535))).setNormalized(true)
}
await doc.transform(quantize({ pattern: /^POSITION$/, quantizePosition: 13 }))
doc.createExtension(EXTTextureWebP).setRequired(true)
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(doc)
writeFileSync('public/models/traffic.glb', bin)
console.log('traffic.glb', (bin.length / 1e3).toFixed(0), 'kB')
