/**
 * The two giants who fight on Broadway.
 *
 *   npm run giants -- <folder with robot.glb and monster.glb>
 *
 * Both come as statues. Here they get lighter, a few bones each, and their size in metres. Both end up looking north.
 * Every part of the robot also knows its own middle, so that it can fly out of the car and find its place.
 */
import { writeFileSync } from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions'
import { reorder, simplifyPrimitive, weldPrimitive } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
import { Matrix4, Vector3 } from 'three'

const DIR = process.argv[2]
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })
const step = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }

const all = new Document(), buffer = all.createBuffer(), scene = all.createScene('giants')
all.createExtension(EXTTextureWebP).setRequired(true)
const acc = (type, array) => all.createAccessor().setType(type).setArray(array).setBuffer(buffer)
const picture = async (name, t, size, quality) => all.createTexture(name).setMimeType('image/webp').setImage(new Uint8Array(await sharp(t.getImage(), { limitInputPixels: false }).removeAlpha().resize(size, size).webp({ quality }).toBuffer()))

/** Bones are [name, parent, x, y, z] in the file's own numbers. `place` takes those to metres. */
function body(name, bones, place, prims, credit) {
  const at = bones.map(([, , x, y, z]) => new Vector3(x, y, z).applyMatrix4(place)), top = all.createNode(name).setExtras(credit)
  const joints = bones.map(([id, parent], i) => { const p = bones.findIndex((b) => b[0] === parent), v = at[i].clone(); if (p >= 0) v.sub(at[p]); return all.createNode(`${name}-${id}`).setTranslation(v.toArray()) })
  bones.forEach(([, parent], i) => { const p = bones.findIndex((b) => b[0] === parent); (p < 0 ? top : joints[p]).addChild(joints[i]) })
  const skin = all.createSkin(name).setInverseBindMatrices(acc('MAT4', new Float32Array(at.flatMap((v) => new Matrix4().makeTranslation(-v.x, -v.y, -v.z).toArray()))))
  joints.forEach((j) => skin.addJoint(j))
  for (const { mat, P, N, U, J, W, F, I } of prims) {
    const n = P.length / 3, prim = all.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', n > 65535 ? new Uint32Array(I) : new Uint16Array(I)))
      .setAttribute('POSITION', acc('VEC3', new Float32Array(P))).setAttribute('NORMAL', acc('VEC3', new Float32Array(N))).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(U)))
      .setAttribute('JOINTS_0', acc('VEC4', new Uint8Array(J))).setAttribute('WEIGHTS_0', acc('VEC4', new Float32Array(W)))
    if (F) prim.setAttribute('_FOLD', acc('VEC4', new Float32Array(F)))
    top.addChild(all.createNode(`${name}-${mat.getName()}`).setMesh(all.createMesh(mat.getName()).addPrimitive(prim)).setSkin(skin))
    console.log(name, mat.getName(), I.length / 3, 'triangles', n, 'corners')
  }
  scene.addChild(top)
}
const credit = (d) => { const { title, author, license, source } = d.getRoot().getAsset().extras ?? {}; return { title, author, license, source } }

/* The robot: 159 loose parts, each of which belongs to one bone. It looks to +z in its file. */
{
  const d = await io.read(`${DIR}/robot.glb`), K = 2.75, FEET = -3.92
  const place = new Matrix4().makeScale(-K, K, -K).multiply(new Matrix4().makeTranslation(0, -FEET, 0))
  const pair = (id, parent, x, y, z) => [[`${id}L`, `${parent}L`, -x, y, z], [`${id}R`, `${parent}R`, x, y, z]].map((b) => { if (parent === 'hips' || parent === 'chest') b[1] = parent; return b })
  // Left and right are the robot's own, so its right side is at -x in the file
  const flip = ([a, b]) => { [a[2], b[2]] = [-a[2], -b[2]]; return [a, b] }
  const BONES = [['hips', '', 0, -0.95, -0.42], ['chest', 'hips', 0, -0.6, -0.42], ...flip(pair('arm', 'chest', 1.3, 0.16, 0.18)), ...flip(pair('barrel', 'arm', 2.065, -0.41, 0.6)), ...flip(pair('pod', 'chest', 1.45, 0.64, 0.82)),
    ...flip(pair('thigh', 'hips', 1.16, -1.08, -0.47)), ...flip(pair('shin', 'thigh', 1.16, -2.16, 0.2)), ...flip(pair('heel', 'shin', 1.16, -2.575, -0.5)), ...flip(pair('foot', 'heel', 1.16, -3.37, 0.1))]
  const bone = (id) => BONES.findIndex((b) => b[0] === id)
  const which = (name, y, z, x) => {
    if (/hands/.test(name)) {
      if (/^Cylinder(\.0(0[1-9]|1[12]))?_/.test(name)) return 'barrel'
      if (/^(Cube\.011|Cylinder\.0(23|24|26|27|28|29|30|31|32))/.test(name) && y > 0.3) return 'pod'
      return Math.abs(x) < 1.25 || y > -0.1 && Math.abs(x) < 1.34 ? 'chest' : 'arm'
    }
    if (/body/.test(name)) return y < -0.55 && z < 0.4 ? 'hips' : 'chest'
    if (/^(Cylinder\.055|Cube\.0(25|40|41|43|47|48)|Cylinder\.0(58|60|62|63|64)|Plane\.005)/.test(name)) return 'thigh'
    if (/^(Cube\.038|Cube\.049|Cylinder\.065|Cylinder\.056)/.test(name)) return 'shin'
    return y > -3.4 && !/^(Plane\.009|Cylinder\.066)/.test(name) ? 'heel' : 'foot'
  }
  const sets = new Map()
  for (const m of d.getRoot().listMaterials()) {
    const id = m.getName(), mat = all.createMaterial(id).setMetallicFactor(1).setRoughnessFactor(1).setBaseColorFactor([0.8, 0.8, 0.8, 1])
    const size = id === 'legs' ? 1024 : 2048
    mat.setBaseColorTexture(await picture(`robot-${id}`, m.getBaseColorTexture(), size, 80)).setNormalTexture(await picture(`robot-${id}-n`, m.getNormalTexture(), 1024, 84)).setMetallicRoughnessTexture(await picture(`robot-${id}-m`, m.getMetallicRoughnessTexture(), 512, 80))
    const glow = m.getEmissiveTexture()
    if (glow) mat.setEmissiveTexture(await picture(`robot-${id}-e`, glow, 512, 84)).setEmissiveFactor([1, 1, 1])
    sets.set(m, { mat, P: [], N: [], U: [], J: [], W: [], F: [], I: [] })
  }
  const seen = {}
  for (const node of d.getRoot().listNodes()) {
    const mesh = node.getMesh()
    if (!mesh) continue
    for (const p of mesh.listPrimitives()) {
      const s = sets.get(p.getMaterial()), m = new Matrix4().fromArray(node.getWorldMatrix()), turn = new Matrix4().copy(m).invert().transpose()
      for (const k of p.listSemantics()) if (!['POSITION', 'NORMAL', 'TEXCOORD_0'].includes(k)) p.setAttribute(k, null)
      weldPrimitive(p)
      const count = p.getIndices().getCount() / 3
      if (count > 150) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: count > 2000 ? 0.22 : 0.42, error: 0.02 })
      const pos = p.getAttribute('POSITION'), nor = p.getAttribute('NORMAL'), uv = p.getAttribute('TEXCOORD_0'), ix = p.getIndices().getArray(), e = [], w = []
      for (let i = 0; i < pos.getCount(); i++) w.push(new Vector3().fromArray(pos.getElement(i, e)).applyMatrix4(m))
      const lo = new Vector3(1e9, 1e9, 1e9), hi = lo.clone().negate(); for (const i of ix) { lo.min(w[i]); hi.max(w[i]) }
      const both = lo.x < -0.02 && hi.x > 0.02, groups = new Map()
      for (let t = 0; t < ix.length; t += 3) {
        const x = (w[ix[t]].x + w[ix[t + 1]].x + w[ix[t + 2]].x) / 3, side = both ? Math.sign(x) || 1 : 1
        if (!groups.has(side)) groups.set(side, [])
        groups.get(side).push(ix[t], ix[t + 1], ix[t + 2])
      }
      for (const [side, list] of groups) {
        const a = new Vector3(1e9, 1e9, 1e9), b = a.clone().negate(); for (const i of list) { a.min(w[i]); b.max(w[i]) }
        const mid = a.clone().add(b).multiplyScalar(0.5), kind = which(node.getName(), mid.y, mid.z, mid.x), id = bone(kind) >= 0 ? kind : `${kind}${mid.x < 0 ? 'R' : 'L'}`, j = bone(id)
        if (j < 0) throw new Error(`${node.getName()} ${id}`)
        ;(seen[id] ??= []).push(node.getName().replace('_Low', '').replace(/_(hands|body|legs)_0/, ''))
        const c = mid.clone().applyMatrix4(place), map = new Map(), late = Math.min(1, mid.distanceTo(new Vector3(0, -0.4, -0.3)) / 3.8)
        for (const i of list) {
          if (!map.has(i)) {
            map.set(i, s.P.length / 3)
            s.P.push(...w[i].clone().applyMatrix4(place).toArray())
            s.N.push(...new Vector3().fromArray(nor.getElement(i, e)).applyMatrix4(turn).multiply(new Vector3(-1, 1, -1)).normalize().toArray())
            s.U.push(...uv.getElement(i, e).slice(0, 2)); s.J.push(j, 0, 0, 0); s.W.push(1, 0, 0, 0); s.F.push(c.x, c.y, c.z, late)
          }
          s.I.push(map.get(i))
        }
      }
    }
  }
  if (process.argv[3]) console.log(seen)
  body('robot', BONES, place, [...sets.values()], credit(d))
}

/* The monster: one scan-like body with its head at +x. */
{
  const d = await io.read(`${DIR}/monster.glb`), K = 32, FEET = -0.3245
  const place = new Matrix4().makeScale(K, K, K).multiply(new Matrix4().makeRotationY(Math.PI / 2)).multiply(new Matrix4().makeTranslation(0, -FEET, 0))
  const BONES = [['body', '', 0, -0.05, 0], ['neck', 'body', 0.3, -0.075, 0], ['head', 'neck', 0.385, -0.07, 0], ['tail1', 'body', -0.17, -0.15, 0], ['tail2', 'tail1', -0.29, -0.19, 0], ['tail3', 'tail2', -0.4, -0.18, 0],
    ['foreL', 'body', 0.24, -0.09, -0.165], ['foreR', 'body', 0.24, -0.09, 0.165], ['pawL', 'foreL', 0.285, -0.25, -0.185], ['pawR', 'foreR', 0.285, -0.25, 0.185],
    ['hindL', 'body', -0.03, -0.12, -0.15], ['hindR', 'body', -0.03, -0.12, 0.15], ['solL', 'hindL', -0.065, -0.25, -0.17], ['solR', 'hindR', -0.065, -0.25, 0.17]]
  const bone = (id) => BONES.findIndex((b) => b[0] === id)
  // The file cuts it into pieces of 65,000 corners. Here it becomes one again
  const e = [], at = [], extra = [], F = [], seen = new Map()
  let src
  for (const node of d.getRoot().listNodes()) for (const p of node.getMesh()?.listPrimitives() ?? []) {
    const m = new Matrix4().fromArray(node.getWorldMatrix()), turn = new Matrix4().copy(m).invert().transpose(), pos = p.getAttribute('POSITION'), nor = p.getAttribute('NORMAL'), uv = p.getAttribute('TEXCOORD_0'), to = []
    src = p.getMaterial()
    for (let i = 0; i < pos.getCount(); i++) {
      const v = new Vector3().fromArray(pos.getElement(i, e)).applyMatrix4(m), n = new Vector3().fromArray(nor.getElement(i, e)).applyMatrix4(turn).normalize(), [s, t] = uv.getElement(i, e), key = [v.x, v.y, v.z, s, t].map((x) => Math.round(x * 1e5)).join()
      if (!seen.has(key)) { seen.set(key, at.length / 3); at.push(v.x, v.y, v.z); extra.push(n.x, n.y, n.z, s, t) }
      to.push(seen.get(key))
    }
    for (const i of p.getIndices().getArray()) F.push(to[i])
  }
  const [ix, off] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(F), new Float32Array(at), 3, new Float32Array(extra), 5, [0.25, 0.25, 0.25, 1, 1], null, 42000 * 3, 0.02, [])
  console.log('monster', F.length / 3, 'off by', off.toFixed(4))
  const s = { mat: all.createMaterial('hide').setMetallicFactor(0).setRoughnessFactor(1), P: [], N: [], U: [], J: [], W: [], I: [] }, map = new Map()
  s.mat.setBaseColorTexture(await picture('monster', src.getBaseColorTexture(), 2048, 80)).setNormalTexture(await picture('monster-n', src.getNormalTexture(), 2048, 82)).setMetallicRoughnessTexture(await picture('monster-m', src.getMetallicRoughnessTexture(), 512, 80))
  for (const i of ix) {
    if (!map.has(i)) {
      map.set(i, s.P.length / 3)
      const v = new Vector3().fromArray(at, i * 3), { x, y, z } = v, a = Math.abs(z), R = z > 0 ? 'R' : 'L'
      s.P.push(...v.clone().applyMatrix4(place).toArray()); const q = new Vector3().fromArray(extra, i * 5); s.N.push(q.z, q.y, -q.x); s.U.push(extra[i * 5 + 3], extra[i * 5 + 4])
      // Everything under the rim of the shell can move
      const under = -0.105 + 0.28 * x - y, w = []
      const fore = Math.max(step(0.005, 0.06, under) * step(0.085, 0.125, a) * step(0.12, 0.19, x), step(0.24, 0.27, x) * step(-0.19, -0.215, y)), hind = step(0.005, 0.06, under) * step(0.075, 0.115, a) * step(-0.17, -0.13, x) * (1 - step(0.07, 0.12, x)), sole = step(-0.215, -0.265, y)
      const neck = step(-0.205, -0.17, y) * step(0.3, 0.36, x) * (1 - step(0, 0.02, y)) * (1 - step(0.09, 0.12, a)), head = step(0.37, 0.42, x)
      const tail = step(-0.17, -0.23, x) * (1 - step(-0.095, -0.08, y)), t2 = step(-0.26, -0.32, x), t3 = step(-0.37, -0.43, x)
      if (fore > 0.001) w.push([`fore${R}`, fore * (1 - sole)], [`paw${R}`, fore * sole], ['body', 1 - fore])
      else if (hind > 0.001) w.push([`hind${R}`, hind * (1 - sole)], [`sol${R}`, hind * sole], ['body', 1 - hind])
      else if (neck > 0.001) w.push(['neck', neck * (1 - head)], ['head', neck * head], ['body', 1 - neck])
      else if (tail > 0.001) w.push(['tail1', tail * (1 - t2)], ['tail2', tail * t2 * (1 - t3)], ['tail3', tail * t3], ['body', 1 - tail])
      else w.push(['body', 1])
      while (w.length < 4) w.push(['body', 0])
      s.J.push(...w.map(([id]) => bone(id))); s.W.push(...w.map((o) => o[1]))
    }
    s.I.push(map.get(i))
  }
  body('monster', BONES, place, [s], credit(d))
}

all.getRoot().setDefaultScene(scene)
Object.assign(all.getRoot().getAsset(), { generator: 'la-driving-school/scripts/build-giants.mjs', copyright: scene.listChildren().map((n) => { const e = n.getExtras(); return `"${e.title}" by ${e.author}, ${e.license}` }).join('; ') })
await all.transform(reorder({ encoder: MeshoptEncoder }))
all.createExtension(KHRMeshQuantization).setRequired(true)
for (const m of all.getRoot().listMeshes()) for (const p of m.listPrimitives()) { const n = p.getAttribute('NORMAL'); n.setArray(Int8Array.from(n.getArray(), (x) => Math.round(x * 127))).setNormalized(true) }
all.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
const bin = await io.writeBinary(all)
writeFileSync('public/models/giants.glb', bin)
console.log((bin.length / 1e3).toFixed(0), 'kB', all.getRoot().listTextures().map((t) => `${t.getName()} ${(t.getImage().length / 1e3).toFixed(0)}`).join(', '))
