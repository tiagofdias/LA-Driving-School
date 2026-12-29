/**
 * Turns the original Sketchfab downloads (106 MB in total) into the small files the site ships.
 *
 *   npm run models -- <folder with the original .glb files>
 *
 * The originals are not in the working tree any more. Recover one from git history with:
 *   git show 15557b7:public/models/mclaren_720.glb > originals/mclaren_720.glb
 *
 * Every model leaves this script with the same contract, so the engine can treat them alike:
 *   - metres, wheels on y = 0, centred on x and z, nose pointing down -Z
 *   - one node per moving part (body, wheel_fl, wheel_fr, wheel_rl, wheel_rr, door_l, door_r)
 *     with its origin on the axle or hinge, and one primitive per material inside each part
 *   - the repaintable material is called "paint"
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions'
import { copyToDocument, dedup, prune, quantize, reorder, simplifyPrimitive, textureCompress, weld } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'

const SRC = process.argv[2] ?? 'originals'
const OUT = 'public/models'
const ONLY = process.argv[3]

const has = (re) => (s) => re.test(s)

/** yaw: quarter turns that bring the nose to -Z. */
const MODELS = [
  {
    in: 'lamborghini_centenario.glb', out: 'centenario.glb', yaw: 2, length: 4.92,
    // .001, .002 and .004 are the brake calipers. They stay with the body so they do not spin.
    wheel: (node) => /^<Wheel(_|\.003)/.test(node),
    door: (node) => /^Empty\.00[12]_/.test(node),
    paint: (mat, node) => mat === 'Carbon_R' && !/Interior|Seats/.test(node),
    ratio: 0.3, error: 0.0015, texture: 1024,
    tune: (mat) => (/^(pneu|TIRE)/.test(mat) ? [0.06, 0.02, true] : /^(plastique|chrome|CUIR)$/.test(mat) ? [0.2, 0.006] : null),
  },
  {
    in: 'mclaren_720.glb', out: 'mclaren.glb', yaw: 3, length: 4.54,
    wheel: (_, mat) => /^(tyres|rims)$/.test(mat), paint: (mat) => mat === 'body',
    ratio: 1, error: 0, texture: 1024,
  },
  {
    in: 'lamborghini_aventador_lp700-4_.glb', out: 'aventador.glb', yaw: 2, length: 4.78,
    skip: has(/^roof/), wheel: (_, mat) => /^(tyres|rims)$/.test(mat), paint: (mat) => mat === 'body',
    ratio: 1, error: 0, texture: 1024,
  },
  {
    in: 'dodge_charger_daytona_1969_custom_two.glb', out: 'daytona.glb', yaw: 2, length: 5.6,
    wheel: (_, mat) => /^(tire|rimbolts|rimcrcle|rimlogo|rimstar)$/.test(mat),
    ratio: 1, error: 0, texture: 1024,
  },
  {
    in: 'porsche.glb', out: 'porsche.glb', yaw: 2, length: 4.5,
    wheel: (node, mat) => /Cylinder\.00[01]_/.test(node) && mat !== 'Material.001', paint: (mat) => mat === 'paint', rims: /^silver$/,
    // It comes with its own number plate, right where ours goes
    drop: /^(license|logo)$/, ratio: 0.42, error: 0.0015, texture: 512, tune: (mat) => (mat === 'paint' ? [0.8, 0.0004] : null),
  },
  {
    in: 'ghost.glb', out: 'ghost.glb', yaw: 2, length: 5.4, level: true,
    wheel: (_, mat) => /^(wheel_rubber|rim)_shad$/.test(mat), paint: (mat) => mat === 'primary_paint_shad', rims: /^rim_shad$/, colors: { ext_chrome_shad: [0.72, 0.73, 0.75] },
    ratio: 0.45, error: 0.0015, texture: 512, tune: (mat) => (/^int_/.test(mat) ? [0.2, 0.005] : mat === 'paint' ? [0.9, 0.0003] : null),
  },
  {
    in: 'california.glb', out: 'california.glb', yaw: 2, length: 4.56,
    // Calipers and discs spin with the wheels, which nobody can see. What sits under the hood and the floor is hidden
    wheel: (node) => /Ani_Wheel/.test(node), paint: (mat) => mat === 'CarPaint', rims: /^fdummy_material_0_012$/, drop: /^Engine1$/,
    ratio: 0.3, error: 0.002, texture: 512, tune: (mat) => (mat === 'paint' ? [0.75, 0.0004] : /^Cabin/.test(mat) ? [0.14, 0.006] : mat === 'rims' ? [0.35, 0.002] : null),
  },
  {
    in: 'gt3r.glb', out: 'gt3r.glb', yaw: 2, length: 4.62,
    wheel: (node) => /GEO_(RIM|TIRE)_/.test(node), rims: /^EXT_RIM_[0246]$/,
    paint: (mat) => mat === 'EXT_Carpaint_Inst', plain: true,
    // The blurred wheels, the numbers on the dashboard, sponsor banners and the cables nobody sees
    drop: /^(EXT_RIM_BLUR.*|EXT_RIM|EXT_RIM_[135]|PHISICS_DASH.*|.*BANNER|EXT_Banner|INT_(ELECTRONICS.*|CABLES|MANG.*|DECALS|WELDING|BORRACHAS|LED|SAS|Racelogic)|LED_RACELOGIC|WorldGridMaterial|DISPLAY.*)$/,
    ratio: 0.2, error: 0.004, texture: 512, tune: (mat) => (mat === 'paint' ? [0.5, 0.0005] : /^(INT|SEAT|STEER|BELT)/.test(mat) ? [0.1, 0.01] : /^EXT_(Emissive|Glass)/.test(mat) ? [0.5, 0.001] : null),
  },
  {
    in: 'sls.glb', out: 'sls.glb', yaw: 2, length: 4.64,
    wheel: (node) => /RIM_[LR][FR]|g_(tyre|rim)_/.test(node), rims: /^material$/, paint: (mat) => mat === 'carpaint', plain: true,
    drop: /^(rim_blurred.*|damage_glass|int_(cuciture|decals.*|griglia.*|pedali|cintura)|Material_2)$/, colors: { rims: [0.05, 0.05, 0.06] },
    ratio: 0.5, error: 0.0015, texture: 512, tune: (mat) => (mat === 'paint' ? [0.9, 0.0003] : /^int_/.test(mat) ? [0.25, 0.006] : null),
  },
  // Two that float: no wheels to find
  { in: 'hover.glb', out: 'hover.glb', yaw: 2, length: 4.64, drop: /^Plane_0$/, ratio: 0.9, error: 0.0005, texture: 1024 },
  { in: 'packard.glb', out: 'packard.glb', yaw: 2, length: 4.1, solid: /^lambert2$/, ratio: 0.8, error: 0.001, texture: 1024 },
  {
    in: 'mustang.glb', out: 'mustang.glb', yaw: 2, length: 4.61, axles: { r: 0.31, front: -1.475, rear: 1.25, x: 0.5 },
    ratio: 0.55, error: 0.001, texture: 1024,
  },
  {
    in: 'soviet.glb', out: 'soviet.glb', yaw: 2, length: 3.4, solid: /^ZAZ965$/, axles: { r: 0.31, front: -1.17, rear: 0.88, x: 0.35 },
    ratio: 0.7, error: 0.001, texture: 1024,
  },
  {
    in: 'muscle.glb', out: 'muscle.glb', yaw: 1, length: 4.87, axles: { r: 0.35, front: -1.42, rear: 1.4, x: 0.45 },
    drop: /^plate$/, ratio: 0.8, error: 0.001, texture: 1024,
  },
  {
    in: 'c10.glb', out: 'c10.glb', yaw: 2, length: 4.75, axles: { r: 0.37, front: -1.58, rear: 1.21, x: 0.5 }, shift: -0.04,
    ratio: 1, error: 0, texture: 1024,
  },
  {
    in: 'vito.glb', out: 'vito.glb', yaw: 2, length: 5,
    wheel: (node) => /^w[fr][lr]_\d/.test(node), paint: (mat) => mat === 'Body', rims: /^Chrome_Matte$/,
    ratio: 0.12, error: 0.002, texture: 512, tune: (mat) => (mat === 'paint' ? [0.5, 0.0005] : /interior|Plastic/.test(mat) ? [0.08, 0.004] : null),
  },
  {
    in: 's800.glb', out: 's800.glb', yaw: 2, length: 3.34, axles: { r: 0.33, front: -1.11, rear: 0.89, x: 0.4 },
    paint: (mat) => mat === 'EXT_paint', drop: /^(rimsblur|kchain.*|INT_(decals|lights).*|hedlights_ON|EXT_badges_plate)$/,
    ratio: 0.45, error: 0.0015, texture: 512, tune: (mat) => (mat === 'paint' ? [0.85, 0.0004] : /^INT/.test(mat) ? [0.2, 0.006] : null),
  },
  {
    in: 'delorean.glb', out: 'delorean.glb', yaw: 0, length: 4.4,
    wheel: (_, mat) => /^(tire_diff|tire_back|material)$/.test(mat), drop: /^(black|script_rt_dials_dukes|clotch|dmc12_radiator|stiching|stitching2|seatbelt|nodamage|bttf_interior|mirror|bulova_.*)$/,
    ratio: 0.1, error: 0.006, texture: 512,
    tune: (mat) => (/^(body|bodysteel)$/.test(mat) ? [0.25, 0.0012] : /^([Ii]nterior2?|stiching|stitching2|engine|seatbelt|bttf_dash_tfc)$/.test(mat) ? [0.05, 0.012] : /^bttf_(digits|flux1|grid)/.test(mat) ? [1, 0] : null),
  },
  { in: 'honda_cb500x.glb', out: 'cb500x.glb', yaw: 1, length: 2.17, ratio: 0.12, error: 0.004, texture: 512 },
  { in: 'bajaj_avenger_cruise_200.glb', out: 'avenger.glb', yaw: 2, length: 2.22, ratio: 0.2, error: 0.012, texture: 512 },
]

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'meshopt.decoder': MeshoptDecoder,
  'meshopt.encoder': MeshoptEncoder,
})

const mulPoint = (m, x, y, z) => [
  m[0] * x + m[4] * y + m[8] * z + m[12],
  m[1] * x + m[5] * y + m[9] * z + m[13],
  m[2] * x + m[6] * y + m[10] * z + m[14],
]
/** Inverse transpose of the upper 3x3, by cofactors. The sign keeps mirrored nodes right. */
function normalMatrix(m) {
  const [a, b, c, , d, e, f, , g, h, i] = m
  const n = [e * i - f * h, f * g - d * i, d * h - e * g, c * h - b * i, a * i - c * g, b * g - a * h, b * f - c * e, c * d - a * f, a * e - b * d]
  const det = a * n[0] + b * n[1] + c * n[2]
  return { n, flip: det < 0 }
}

for (const spec of MODELS) {
  if (ONLY && !spec.out.startsWith(ONLY)) continue
  const input = readFileSync(path.join(SRC, spec.in))
  const src = await io.readBinary(new Uint8Array(input))
  const credit = src.getRoot().getAsset().extras

  // 1. Bake every triangle into world space, in one of the moving parts.
  const buckets = new Map() // `${part}|${material}` -> arrays
  const hinges = {}
  const cos = [1, 0, -1, 0][spec.yaw], sin = [0, 1, 0, -1][spec.yaw]
  const turn = ([x, y, z]) => [x * cos + z * sin, y, -x * sin + z * cos]

  const visit = (node, trail) => {
    const names = [...trail, node.getName()]
    if (spec.skip?.(node.getName())) return
    let doorNode = names.find((n) => spec.door?.(n))
    const world = node.getWorldMatrix()
    if (doorNode === node.getName()) {
      const p = turn(mulPoint(world, 0, 0, 0))
      hinges[p[0] < 0 ? 'door_l' : 'door_r'] = p
      spec.doorSide ??= {}
      spec.doorSide[doorNode] = p[0] < 0 ? 'door_l' : 'door_r'
    }
    const mesh = node.getMesh()
    if (mesh) {
      const { n: nm, flip } = normalMatrix(world)
      for (const prim of mesh.listPrimitives()) {
        const mat = prim.getMaterial()
        const matName = mat?.getName() ?? ''
        if (spec.drop?.test(matName)) continue
        const pos = prim.getAttribute('POSITION'), nor = prim.getAttribute('NORMAL'), uv = prim.getAttribute('TEXCOORD_0')
        const idx = prim.getIndices()
        const count = idx ? idx.getCount() : pos.getCount()
        const isWheel = spec.wheel && (spec.wheel.length === 1 ? names.some((n) => spec.wheel(n)) : spec.wheel(names.join('/'), matName))
        const painted = spec.paint?.(matName, names.join('/'))
        const v = [], t = []
        for (let i = 0; i < count; i += 3) {
          const tri = [0, 1, 2].map((k) => (idx ? idx.getScalar(i + k) : i + k))
          if (flip) tri.reverse()
          const P = tri.map((q) => turn(mulPoint(world, ...pos.getElement(q, v))))
          let part = 'body'
          if (doorNode) part = spec.doorSide[doorNode]
          else if (isWheel) {
            const cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cz = (P[0][2] + P[1][2] + P[2][2]) / 3
            part = `wheel_${cz < 0 ? 'f' : 'r'}${cx < 0 ? 'l' : 'r'}`
          }
          const key = `${part}|${painted ? 'paint' : ''}|${matName}`
          if (!buckets.has(key)) buckets.set(key, { part, painted, mat, p: [], n: [], uv: [] })
          const b = buckets.get(key)
          tri.forEach((q, k) => {
            b.p.push(...P[k])
            if (nor) {
              const [x, y, z] = nor.getElement(q, v)
              const w = turn([nm[0] * x + nm[3] * y + nm[6] * z, nm[1] * x + nm[4] * y + nm[7] * z, nm[2] * x + nm[5] * y + nm[8] * z])
              const l = Math.hypot(...w) * (flip ? -1 : 1) || 1
              b.n.push(w[0] / l, w[1] / l, w[2] / l)
            } else b.n.push(0, 1, 0)
            if (uv) b.uv.push(...uv.getElement(q, t))
            else b.uv.push(0, 0)
          })
        }
      }
    }
    for (const c of node.listChildren()) visit(c, names)
  }
  for (const c of src.getRoot().listScenes()[0].listChildren()) visit(c, [])

  // One model has a wheel that hangs lower than the others.
  if (spec.level) {
    const floor = (part) => { let y = 1e9; for (const b of buckets.values()) if (b.part === part) for (let i = 1; i < b.p.length; i += 3) y = Math.min(y, b.p[i]); return y }
    const all = ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr'], top = Math.max(...all.map(floor))
    for (const part of all) { const up = top - floor(part); for (const b of buckets.values()) if (b.part === part) for (let i = 1; i < b.p.length; i += 3) b.p[i] += up }
  }

  // 2. Normalise: real length in metres, on the ground, centred.
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
  for (const b of buckets.values()) for (let i = 0; i < b.p.length; i += 3) for (let k = 0; k < 3; k++) {
    lo[k] = Math.min(lo[k], b.p[i + k]); hi[k] = Math.max(hi[k], b.p[i + k])
  }
  const s = spec.length / (hi[2] - lo[2])
  // A single mirror moves the middle
  const off = [-(lo[0] + hi[0]) / 2 + (spec.shift ?? 0) / s, -lo[1], -(lo[2] + hi[2]) / 2]
  const norm = (p) => p.map((x, k) => (x + off[k]) * s)

  // Some models are one piece. Whatever fits into the box around a wheel, and touches nothing outside of it, is that wheel.
  if (spec.axles) {
    const { r, front, rear, x: inner } = spec.axles, whole = [...buckets.entries()]
    for (const [key, b] of whole) {
      const count = b.p.length / 9, parent = Int32Array.from({ length: count }, (_, i) => i), at = new Map()
      const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i }
      for (let t = 0; t < count; t++) for (let k = 0; k < 3; k++) {
        const q = [0, 1, 2].map((d) => Math.round((b.p[t * 9 + k * 3 + d] + off[d]) * s * 5000)).join()
        if (at.has(q)) parent[find(t)] = find(at.get(q)); else at.set(q, t)
      }
      const box = new Map()
      for (let t = 0; t < count; t++) {
        const g = find(t)
        if (!box.has(g)) box.set(g, [1e9, 1e9, 1e9, -1e9, -1e9, -1e9])
        const c = box.get(g)
        for (let i = 0; i < 9; i++) { const v = (b.p[t * 9 + i] + off[i % 3]) * s; c[i % 3] = Math.min(c[i % 3], v); c[3 + (i % 3)] = Math.max(c[3 + (i % 3)], v) }
      }
      const wheelOf = (c) => {
        const z = (c[2] + c[5]) / 2 < 0 ? front : rear, left = c[3] < 0
        return c[4] < r * 2.12 && c[2] > z - r * 1.12 && c[5] < z + r * 1.12 && (left ? -c[3] : c[0]) > inner ? `wheel_${z === front ? 'f' : 'r'}${left ? 'l' : 'r'}` : 'body'
      }
      buckets.delete(key)
      for (let t = 0; t < count; t++) {
        const part = wheelOf(box.get(find(t))), k = `${part}|${key}`
        if (!buckets.has(k)) buckets.set(k, { ...b, part, p: [], n: [], uv: [] })
        const o = buckets.get(k)
        for (let i = 0; i < 9; i++) { o.p.push(b.p[t * 9 + i]); o.n.push(b.n[t * 9 + i]) }
        for (let i = 0; i < 6; i++) o.uv.push(b.uv[t * 6 + i])
      }
    }
  }
  const origin = { body: [0, 0, 0] }
  for (const [k, p] of Object.entries(hinges)) origin[k] = norm(p)
  for (const part of ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr']) {
    const a = [1e9, 1e9, 1e9], c = [-1e9, -1e9, -1e9]
    // The tyre has by far the most triangles, and its middle is the axle.
    const tyre = [...buckets.values()].filter((b) => b.part === part).sort((x, y) => y.p.length - x.p.length)[0]
    for (const b of tyre ? [tyre] : []) for (let i = 0; i < b.p.length; i += 3) for (let k = 0; k < 3; k++) {
      a[k] = Math.min(a[k], b.p[i + k]); c[k] = Math.max(c[k], b.p[i + k])
    }
    if (a[0] < 1e9) origin[part] = norm(a.map((x, k) => (x + c[k]) / 2))
  }

  // Some models were saved with the front wheels turned. Straighten them, or they wobble when they spin.
  for (const part of ['wheel_fl', 'wheel_fr']) {
    const group = [...buckets.values()].filter((b) => b.part === part)
    const tyre = group.sort((x, y) => y.p.length - x.p.length)[0]
    if (!tyre) continue
    const o = origin[part].map((x, k) => x / s - off[k])
    let best = 0, width = 1e9
    for (let deg = -40; deg <= 40; deg += 0.5) {
      const c = Math.cos((deg * Math.PI) / 180), d = Math.sin((deg * Math.PI) / 180)
      let a = 1e9, e = -1e9
      for (let i = 0; i < tyre.p.length; i += 9) {
        const x = (tyre.p[i] - o[0]) * c + (tyre.p[i + 2] - o[2]) * d
        a = Math.min(a, x); e = Math.max(e, x)
      }
      if (e - a < width) { width = e - a; best = deg }
    }
    if (Math.abs(best) < 2) continue
    const c = Math.cos((best * Math.PI) / 180), d = Math.sin((best * Math.PI) / 180)
    for (const b of group) for (let i = 0; i < b.p.length; i += 3) {
      const x = b.p[i] - o[0], z = b.p[i + 2] - o[2]
      b.p[i] = o[0] + x * c + z * d; b.p[i + 2] = o[2] - x * d + z * c
      const nx = b.n[i], nz = b.n[i + 2]
      b.n[i] = nx * c + nz * d; b.n[i + 2] = -nx * d + nz * c
    }
    console.log(`    straightened ${part} by ${best} degrees`)
  }

  // 3. Rebuild a flat document: scene > part > one primitive per material.
  const doc = new Document()
  const asset = doc.getRoot().getAsset()
  asset.generator = 'la-driving-school/scripts/build-models.mjs'
  asset.extras = credit
  const buffer = doc.createBuffer()
  const mats = [...new Set([...buckets.values()].map((b) => b.mat).filter(Boolean))]
  const map = mats.length ? copyToDocument(doc, src, mats) : new Map()
  const scene = doc.createScene(credit?.title ?? spec.out)
  const parts = new Map(), paints = new Map()
  for (const b of buckets.values()) {
    if (!parts.has(b.part)) {
      const mesh = doc.createMesh(b.part)
      const node = doc.createNode(b.part).setMesh(mesh).setTranslation(origin[b.part])
      scene.addChild(node)
      parts.set(b.part, mesh)
    }
    const o = origin[b.part]
    const P = new Float32Array(b.p.length)
    for (let i = 0; i < b.p.length; i++) P[i] = (b.p[i] + off[i % 3]) * s - o[i % 3]
    let material = b.mat ? map.get(b.mat) : null
    if (b.painted && material) {
      if (!paints.has(material)) paints.set(material, material.clone().setName('paint'))
      // Without the colors and sponsors of a racing team, so it can wear any paint
      if (spec.plain) paints.get(material).setBaseColorTexture(null)
      material = paints.get(material)
    }
    if (spec.rims?.test(material?.getName() ?? '') && b.part.startsWith('wheel')) {
      if (!paints.has(material)) paints.set(material, material.clone().setName('rims'))
      material = paints.get(material)
    }
    // Saved as see-through, though only the windows are: cut those out and draw the rest once
    // Which kind of metal shines how is one more picture per material that nobody can tell apart
    material?.setExtension('KHR_materials_specular', null)
    if (spec.solid?.test(material?.getName())) material.setAlphaMode('MASK').setAlphaCutoff(0.5)
    const color = spec.colors?.[material?.getName()]
    if (color) material.setBaseColorTexture(null).setBaseColorFactor([...color, 1])
    if (spec.smooth?.test(material?.getName())) material.setNormalTexture(null)
    // A transmission material makes three.js render the whole scene twice. Plain alpha looks the same here.
    const tr = material?.getExtension('KHR_materials_transmission')
    if (tr) {
      const [r, g, bl] = material.getBaseColorFactor()
      material.setExtension('KHR_materials_transmission', null).setAlphaMode('BLEND').setBaseColorFactor([r, g, bl, 0.35])
    }
    const prim = doc.createPrimitive().setMaterial(material)
      .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(P).setBuffer(buffer))
      .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(b.n)).setBuffer(buffer))
    if (material && [material.getBaseColorTexture(), material.getNormalTexture(), material.getEmissiveTexture(), material.getMetallicRoughnessTexture(), material.getOcclusionTexture()].some(Boolean))
      prim.setAttribute('TEXCOORD_0', doc.createAccessor().setType('VEC2').setArray(new Float32Array(b.uv)).setBuffer(buffer))
    parts.get(b.part).addPrimitive(prim)
  }

  // 4. Compress.
  await doc.transform(
    dedup({ keepUniqueNames: true }),
    weld(),
    (d) => {
      if (spec.ratio >= 1) return
      for (const prim of d.getRoot().listMeshes().flatMap((m) => m.listPrimitives())) {
        const [ratio, error, carved] = spec.tune?.(prim.getMaterial()?.getName() ?? '') ?? [spec.ratio, spec.error]
        if (!carved) { simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio, error }); continue }
        // Tyre treads are hundreds of loose blocks. Only this way may they lose or join corners.
        const index = prim.getIndices(), all = new Uint32Array(index.getArray())
        index.setArray(MeshoptSimplifier.simplify(all, new Float32Array(prim.getAttribute('POSITION').getArray()), 3, 3 * Math.round((all.length * ratio) / 3), error, ['Permissive', 'Prune'])[0])
      }
    },
    prune(),
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [spec.texture, spec.texture], quality: 82 }),
    reorder({ encoder: MeshoptEncoder }),
    quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 }),
  )
  doc.createExtension(EXTTextureWebP).setRequired(true)
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
  mkdirSync(OUT, { recursive: true })
  const out = await io.writeBinary(doc)
  writeFileSync(path.join(OUT, spec.out), out)
  const tris = doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).reduce((n, p) => n + p.getIndices().getCount() / 3, 0)
  const prims = doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).length
  console.log(`${spec.out.padEnd(16)} ${(input.length / 1e6).toFixed(1)} MB -> ${(out.length / 1e6).toFixed(2)} MB, ${Math.round(tris)} triangles, ${prims} draw calls, parts: ${[...parts.keys()].join(' ')}`)
  console.log('   ', JSON.stringify(Object.fromEntries(Object.entries(origin).map(([k, p]) => [k, p.map((x) => +x.toFixed(2))]))), 'size', [0, 1, 2].map((k) => ((hi[k] - lo[k]) * s).toFixed(2)).join(' x '))
}
