import { BufferAttribute, BufferGeometry, DataTexture, LinearSRGBColorSpace, InterleavedBufferAttribute, Matrix3, Matrix4, Mesh, MeshStandardMaterial, NearestFilter, SRGBColorSpace, type Object3D } from 'three'
import { breathe } from './build'
import { isPlain } from './materials'

const byte = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255)
const toned = (v: number) => byte(v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)

/** Whether a material is nothing but one color. */
function simple(m: unknown): m is MeshStandardMaterial {
  return m instanceof MeshStandardMaterial && !('clearcoat' in m) && !m.transparent && m.opacity === 1 && !m.vertexColors && m.emissive.r + m.emissive.g + m.emissive.b === 0
    && [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.aoMap].every(isPlain) && Math.max(m.color.r, m.color.g, m.color.b) <= 1
}

/** Copies places or directions, moved by a matrix of three or four columns. Directions keep the length of one. */
function moved(a: BufferAttribute | InterleavedBufferAttribute, out: Float32Array, from: number, m: number[], w: 3 | 4) {
  const lent = a instanceof InterleavedBufferAttribute, data = a.array, step = lent ? a.data.stride : a.itemSize, first = lent ? a.offset : 0
  const unit = !a.normalized ? 1 : data instanceof Int8Array ? 1 / 127 : data instanceof Int16Array ? 1 / 32767 : data instanceof Uint16Array ? 1 / 65535 : data instanceof Uint8Array ? 1 / 255 : 1
  const [tx, ty, tz] = w === 4 ? [m[12], m[13], m[14]] : [0, 0, 0]
  for (let i = 0, p = first, q = from * 3; i < a.count; i++, p += step, q += 3) {
    const x = data[p] * unit, y = data[p + 1] * unit, z = data[p + 2] * unit
    const X = m[0] * x + m[w] * y + m[2 * w] * z + tx, Y = m[1] * x + m[w + 1] * y + m[2 * w + 1] * z + ty, Z = m[2] * x + m[w + 2] * y + m[2 * w + 2] * z + tz
    const l = w === 4 ? 1 : 1 / (Math.hypot(X, Y, Z) || 1)
    out[q] = X * l; out[q + 1] = Y * l; out[q + 2] = Z * l
  }
}

/**
 * Cars arrive with up to forty materials, and many are only one color. Each costs a call of its own in every picture. Here all
 * of them in a part that moves as one become a single mesh, and their colors a row of pixels. It happens while somebody
 * may be driving, so it works on the bare numbers and stops for the next picture now and then.
 */
export async function fuse(parts: Object3D[], keep: (m: MeshStandardMaterial) => boolean, dress: (m: MeshStandardMaterial) => MeshStandardMaterial) {
  const lists = parts.map((part) => {
    const list: Mesh<BufferGeometry, MeshStandardMaterial>[] = []
    part.updateWorldMatrix(true, true)
    const visit = (o: Object3D) => { for (const c of o.children) if (!parts.includes(c)) { if (c instanceof Mesh && c.visible && !c.children.length && simple(c.material) && !keep(c.material)) list.push(c); else visit(c) } }
    visit(part)
    return list
  }), looks = [...new Set(lists.filter((l) => l.length > 1).flat().map((o) => o.material))], n = looks.length
  if (!n) return
  const color = new Uint8Array(n * 4), gloss = new Uint8Array(n * 4)
  looks.forEach((m, i) => { color.set([toned(m.color.r), toned(m.color.g), toned(m.color.b), 255], i * 4); gloss.set([255, byte(m.roughness), byte(m.metalness), 255], i * 4) })
  const [map, shine] = [color, gloss].map((data, i) => { const t = new DataTexture(data, n, 1); t.colorSpace = i ? LinearSRGBColorSpace : SRGBColorSpace; t.minFilter = t.magFilter = NearestFilter; t.channel = i * 2; t.needsUpdate = true; return t })
  const back = new Matrix4(), turn = new Matrix3(), material = dress(new MeshStandardMaterial({ map, roughnessMap: shine, metalnessMap: shine, roughness: 1, metalness: 1 }))
  for (const [k, part] of parts.entries()) {
    const list = lists[k]
    if (list.length < 2) continue
    const sizes = list.map((o) => (o.geometry.index ?? o.geometry.getAttribute('position')).count), total = list.reduce((s, o) => s + o.geometry.getAttribute('position').count, 0)
    const at = new Float32Array(total * 3), normal = new Float32Array(total * 3), uv = new Float32Array(total * 2), index = new (total > 65535 ? Uint32Array : Uint16Array)(sizes.reduce((s, c) => s + c - (c % 3), 0))
    let from = 0, next = 0
    for (const o of list) {
      await breathe()
      const g = o.geometry, { count } = g.getAttribute('position'), I = g.index?.array, rel = back.copy(part.matrixWorld).invert().multiply(o.matrixWorld)
      moved(g.getAttribute('position'), at, from, rel.elements, 4)
      moved(g.getAttribute('normal'), normal, from, turn.getNormalMatrix(rel).elements, 3)
      for (let i = from; i < from + count; i++) { uv[i * 2] = (looks.indexOf(o.material) + 0.5) / n; uv[i * 2 + 1] = 0.5 }
      // A mirrored part would show its inside
      const flip = rel.determinant() < 0 ? 1 : 0, size = g.index?.count ?? count
      for (let i = 0; i + 2 < size; i += 3) for (const c of [i, i + 1 + flip, i + 2 - flip]) index[next++] = from + (I ? I[c] : c)
      from += count
    }
    const g = new BufferGeometry(), where = new BufferAttribute(uv, 2)
    g.setAttribute('position', new BufferAttribute(at, 3))
    g.setAttribute('normal', new BufferAttribute(normal, 3))
    for (const name of ['uv', 'uv1', 'uv2']) g.setAttribute(name, where)
    g.setIndex(new BufferAttribute(index, 1))
    for (const o of list) o.removeFromParent()
    part.add(new Mesh(g, material))
  }
}
