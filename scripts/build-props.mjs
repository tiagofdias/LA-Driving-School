/**
 * Packs furniture, tools and street objects from Poly Haven (all CC0) into one small file.
 *
 *   node scripts/build-props.mjs <folder with one Poly Haven glTF (1K) per subfolder> [west|small|jungle]
 *
 * With `west` it packs what stands around in the Old West instead, and with `small` what a car as small as a toy meets in the school. `jungle` is for the rocks among the dinosaurs.
 *
 * Every object leaves as one node with its name, in metres, standing on y = 0 and centred on x and z.
 */
import { readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions'
import { quantize, reorder, weld } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'

const SRC = process.argv[2], FILE = process.argv[3] ?? 'props'
/** name: [folder, height in metres, triangles, texture size, parts to leave out] */
const PROPS = FILE === 'west' ? {
  barrel: ['wine_barrel_01', 0.9, 900, 512], bucket: ['wooden_bucket_01', 0.36, 500, 256], crate: ['wooden_crate_01', 0.42, 500, 256], box: ['wooden_crate_02', 0.5, 700, 256],
  rocker: ['Rockingchair_01', 1.05, 1600, 256], bench: ['painted_wooden_bench', 0.89, 630, 256], lantern: ['Lantern_01', 0.34, 700, 256],
  rock: ['namaqualand_boulder_02', 1.1, 520, 512], boulder: ['namaqualand_boulder_04', 2.2, 640, 512], stone: ['namaqualand_boulder_05', 0.5, 180, 256],
  bush: ['shrub_02', 1.15, 1100, 512, /_[b-d]$/], scrub: ['shrub_04', 0.42, 600, 256], grass: ['shrub_03', 0.5, 420, 256, /_[b-d]$/], rooibos: ['wild_rooibos_bush', 0.75, 1100, 512, /_[b-e]$/], log: ['dead_tree_trunk_02', 0.8, 600, 512],
} : FILE === 'small' ? {
  // Seen from a few centimetres away, so with finer pictures than anywhere else
  laptop: ['classic_laptop', 0.27, 9000, 1024], clock: ['alarm_clock_01', 0.19, 9000, 1024], camera: ['Camera_01', 0.09, 9000, 1024, /strap/i], recorder: ['cassette_player', 0.19, 5000, 1024], till: ['CashRegister_01', 0.44, 11000, 1024], glass: ['magnifying_glass_01', 0.21, 2500, 512],
  tape: ['measuring_tape_01', 0.075, 5000, 512], trap: ['mousetrap', 0.036, 5000, 1024], driver: ['screwdriver', 0.24, 1500, 512], dustpan: ['dustpan', 0.1, 2500, 512], broom: ['plastic_broom', 1.35, 3500, 512],
  lamp: ['desk_lamp_arm_01', 0.62, 5000, 512], light: ['modern_ceiling_lamp_01', 0.5, 3000, 512], succulent: ['potted_plant_04', 0.24, 9000, 1024], monstera: ['potted_plant_02', 0.72, 12000, 1024, /dirt/], plant: ['potted_plant_01', 1.5, 14000, 1024, /pebbles/],
  coffee: ['CoffeeCart_01', 1.45, 26000, 1024], sofa: ['sofa_02', 0.82, 12000, 1024], lounge: ['mid_century_lounge_chair', 0.98, 9000, 1024], table: ['modern_coffee_table_01', 0.38, 3000, 1024], desk: ['SchoolDesk_01', 0.74, 4000, 1024], chair: ['SchoolChair_01', 0.82, 4000, 512],
  cabinet: ['modern_wooden_cabinet', 0.62, 4000, 1024], shelves: ['steel_frame_shelves_01', 1.9, 1200, 1024], box: ['cardboard_box_01', 0.32, 2500, 1024], basket: ['wicker_basket_01', 0.16, 12000, 1024], cleaner: ['multi_cleaner_bottle', 0.27, 2500, 1024], trash: ['metal_trash_can', 0.44, 4000, 512, /rust/], wetfloor: ['WetFloorSign_01', 0.6, 900, 512],
} : FILE === 'jungle' ? {
  mossy: ['rock_moss_set_01', 1.5, 900, 512, /rock0[1-35-6]$/], slab: ['rock_moss_set_01', 1.1, 900, 512, /rock0[2-6]$/], crag: ['rock_moss_set_02', 1.9, 900, 512, /rock(0\d|1[023])$/], rubble: ['rock_moss_set_02', 0.8, 500, 512, /rock(0[79]|1[0-3])$/], trunk: ['dead_tree_trunk', 0.9, 2600, 1024],
} : {
  chest: ['metal_tool_chest', 0.86, 2600, 512], press: ['drill_press_01', 0.8, 3200, 512], vice: ['bench_vice_01', 0.26, 1500, 256], compressor: ['old_military_compressor', 1.18, 4200, 512],
  welder: ['portable_welding_cart', 1.4, 3200, 512], toolbox: ['metal_toolbox', 0.3, 1400, 256], ladder: ['ladder_sectioned_01', 2.6, 1600, 256], cart: ['tool_cart', 0.96, 2600, 512],
  shelves: ['steel_frame_shelves_01', 2.1, 700, 512], tyre: ['old_tyre', 0.66, 700, 256], rim: ['rusted_wheel_rim_01', 0.44, 900, 256], barrel: ['barrel_03', 0.93, 600, 512],
  jerrycan: ['metal_jerrycan', 0.46, 700, 256], crate: ['plastic_crate_01', 0.3, 900, 256], can: ['lubricant_spray', 0.22, 300, 256], box: ['cardboard_box_01', 0.36, 500, 256], crane: ['overhead_crane', 2.9, 6000, 512],
  camera: ['security_camera_01', 0.3, 700, 256], wetfloor: ['WetFloorSign_01', 0.63, 228, 256],
  desk: ['SchoolDesk_01', 0.78, 900, 512], chair: ['SchoolChair_01', 0.86, 900, 256], armchair: ['modern_arm_chair_01', 0.92, 2200, 512], lounge: ['mid_century_lounge_chair', 1.02, 2200, 512],
  table: ['modern_coffee_table_01', 0.4, 700, 512], coffee: ['CoffeeCart_01', 1.6, 6500, 512], display: ['wooden_display_shelves_01', 1.6, 1400, 512], laptop: ['classic_laptop', 0.36, 1200, 256],
  screen: ['projector_screen', 1.9, 1600, 256], lamp: ['desk_lamp_arm_01', 0.62, 1200, 256],
  plant: ['potted_plant_01', 1.34, 9000, 512, /pebbles/], monstera: ['potted_plant_02', 0.95, 5200, 512, /dirt/], succulent: ['potted_plant_04', 0.3, 1500, 256],
  boombox: ['boombox', 0.42, 1600, 256], rat: ['street_rat', 0.13, 2600, 256], covered: ['covered_car', 1.41, 5200, 512], phone: ['korean_public_payphone_01', 0.62, 2200, 256],
  utility: ['utility_box_01', 1.3, 700, 256], cabinet: ['utility_box_02', 1.25, 900, 512], trash: ['metal_trash_can', 0.92, 1500, 256, /rust/], aircon: ['exterior_aircon_unit', 0.8, 1500, 256, /rust|dirty|_b\b|_02/],
}

await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
const doc = new Document(), buffer = doc.createBuffer(), scene = doc.createScene('props')
doc.getRoot().getAsset().generator = 'la-driving-school/scripts/build-props.mjs'
doc.getRoot().getAsset().copyright = 'Poly Haven, CC0'
let total = 0
for (const [name, [folder, height, target, px, without]] of Object.entries(PROPS)) {
  const file = readdirSync(path.join(SRC, folder)).find((f) => f.endsWith('.gltf'))
  const src = await io.read(path.join(SRC, folder, file)), groups = new Map()
  for (const node of src.getRoot().listNodes()) {
    if (!node.getMesh() || without?.test(node.getName())) continue
    const m = node.getWorldMatrix()
    for (const prim of node.getMesh().listPrimitives()) {
      const mat = prim.getMaterial(), pos = prim.getAttribute('POSITION'), nor = prim.getAttribute('NORMAL'), uv = prim.getAttribute('TEXCOORD_0'), idx = prim.getIndices(), v = []
      if (!groups.has(mat)) groups.set(mat, { P: [], N: [], U: [], I: [] })
      const g = groups.get(mat), base = g.P.length / 3
      for (let i = 0; i < pos.getCount(); i++) {
        pos.getElement(i, v); g.P.push(...[0, 1, 2].map((k) => m[k] * v[0] + m[4 + k] * v[1] + m[8 + k] * v[2] + m[12 + k]))
        nor.getElement(i, v); const n = [0, 1, 2].map((k) => m[k] * v[0] + m[4 + k] * v[1] + m[8 + k] * v[2]), l = Math.hypot(...n) || 1; g.N.push(...n.map((x) => x / l))
        uv.getElement(i, v); g.U.push(v[0], v[1])
      }
      for (let i = 0; i < idx.getCount(); i++) g.I.push(base + idx.getScalar(i))
    }
  }
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
  for (const g of groups.values()) for (let i = 0; i < g.P.length; i++) { lo[i % 3] = Math.min(lo[i % 3], g.P[i]); hi[i % 3] = Math.max(hi[i % 3], g.P[i]) }
  const s = height / (hi[1] - lo[1]), off = [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2], all = [...groups.values()].reduce((n, g) => n + g.I.length / 3, 0)
  const mesh = doc.createMesh(name)
  let used = 0
  for (const [mat, g] of groups) {
    const P = Float32Array.from(g.P, (x, i) => (x - off[i % 3]) * s), N = new Float32Array(g.N), U = new Float32Array(g.U), leaves = /leaves|shrub|bush/.test(mat.getName())
    let I = new Uint32Array(g.I)
    const want = Math.floor((I.length / 3) * Math.min(1, target / all)) * 3
    if (want < I.length) {
      const [a] = MeshoptSimplifier.simplifyWithAttributes(I, P, 3, U, 2, [0.4, 0.4], null, want, leaves ? 0.2 : 0.03)
      I = a.length > want * 1.6 ? MeshoptSimplifier.simplifySloppy(I, P, 3, null, want, 0.05)[0] : a
    }
    used += I.length / 3
    const image = mat.getBaseColorTexture(), arm = mat.getMetallicRoughnessTexture(), out = doc.createMaterial(`${name}${mesh.listPrimitives().length || ''}`).setBaseColorFactor(mat.getBaseColorFactor()).setRoughnessFactor(mat.getRoughnessFactor()).setMetallicFactor(mat.getMetallicFactor()).setDoubleSided(leaves)
    if (/glass/i.test(mat.getName())) out.setBaseColorFactor([0.05, 0.06, 0.07, 1]).setRoughnessFactor(0.08).setMetallicFactor(0.2)
    else if (image) {
      const cut = mat.getAlphaMode() !== 'OPAQUE'
      const web = async (t, size, keep) => { let im = sharp(Buffer.from(t.getImage())).resize(size, size); if (!keep) im = im.removeAlpha(); return new Uint8Array(await im.webp({ quality: 78 }).toBuffer()) }
      out.setBaseColorTexture(doc.createTexture(name).setMimeType('image/webp').setImage(await web(image, px, cut)))
      if (cut) out.setAlphaMode('MASK').setAlphaCutoff(0.45)
      if (arm && px > 256) out.setMetallicRoughnessTexture(doc.createTexture(`${name}-arm`).setMimeType('image/webp').setImage(await web(arm, px / 2, false)))
      else if (arm) { const { channels } = await sharp(Buffer.from(arm.getImage())).stats(); out.setRoughnessFactor(channels[1].mean / 255).setMetallicFactor(channels[2].mean / 255) }
    }
    mesh.addPrimitive(doc.createPrimitive().setMaterial(out).setIndices(doc.createAccessor().setType('SCALAR').setArray(I).setBuffer(buffer))
      .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(P).setBuffer(buffer)).setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(N).setBuffer(buffer))
      .setAttribute('TEXCOORD_0', doc.createAccessor().setType('VEC2').setArray(U).setBuffer(buffer)))
  }
  scene.addChild(doc.createNode(name).setMesh(mesh))
  total += used
  console.log(name.padEnd(11), all, '->', Math.round(used), 'size', [0, 1, 2].map((k) => ((hi[k] - lo[k]) * s).toFixed(2)).join(' x '))
}
await doc.transform(weld(), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 }))
doc.createExtension(EXTTextureWebP).setRequired(true)
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(doc)
writeFileSync(`public/models/${FILE}.glb`, bin)
console.log(`${FILE}.glb`, (bin.length / 1e6).toFixed(2), 'MB', Math.round(total), 'triangles')
