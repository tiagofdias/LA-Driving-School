import { BufferAttribute, BufferGeometry, DataTexture, LinearSRGBColorSpace, Matrix3, Mesh, MeshStandardMaterial, NearestFilter, SRGBColorSpace, Vector3, type Object3D } from 'three'
import { isPlain } from './materials'

const byte = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255)
const toned = (v: number) => byte(v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)

/** Whether a material is nothing but one color. */
function simple(m: unknown): m is MeshStandardMaterial {
  return m instanceof MeshStandardMaterial && !('clearcoat' in m) && !m.transparent && m.opacity === 1 && !m.vertexColors && m.emissive.r + m.emissive.g + m.emissive.b === 0
    && [m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.aoMap].every(isPlain) && Math.max(m.color.r, m.color.g, m.color.b) <= 1
}

/**
 * Cars arrive with up to forty materials, and many are only one color. Each costs a call of its own in every picture. Here all
 * of them in a part that moves as one become a single mesh, and their colors a row of pixels.
 */
export function fuse(parts: Object3D[], keep: (m: MeshStandardMaterial) => boolean, dress: (m: MeshStandardMaterial) => MeshStandardMaterial) {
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
  const material = dress(new MeshStandardMaterial({ map, roughnessMap: shine, metalnessMap: shine, roughness: 1, metalness: 1 })), v = new Vector3(), turn = new Matrix3()
  parts.forEach((part, k) => {
    const list = lists[k]
    if (list.length < 2) return
    const total = list.reduce((s, o) => s + o.geometry.getAttribute('position').count, 0), at = new Float32Array(total * 3), normal = new Float32Array(total * 3), uv = new Float32Array(total * 2), index: number[] = []
    let from = 0
    for (const o of list) {
      const g = o.geometry, P = g.getAttribute('position'), N = g.getAttribute('normal'), I = g.index, rel = part.matrixWorld.clone().invert().multiply(o.matrixWorld), u = (looks.indexOf(o.material) + 0.5) / n
      turn.getNormalMatrix(rel)
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(rel).toArray(at, (from + i) * 3)
        v.fromBufferAttribute(N, i).applyMatrix3(turn).normalize().toArray(normal, (from + i) * 3)
        uv[(from + i) * 2] = u
        uv[(from + i) * 2 + 1] = 0.5
      }
      // A mirrored part would show its inside
      const flip = rel.determinant() < 0, count = I ? I.count : P.count, corner = (i: number) => from + (I ? I.getX(i) : i)
      for (let i = 0; i + 2 < count; i += 3) index.push(corner(i), corner(flip ? i + 2 : i + 1), corner(flip ? i + 1 : i + 2))
      from += P.count
      o.removeFromParent()
    }
    const g = new BufferGeometry(), where = new BufferAttribute(uv, 2)
    g.setAttribute('position', new BufferAttribute(at, 3))
    g.setAttribute('normal', new BufferAttribute(normal, 3))
    for (const name of ['uv', 'uv1', 'uv2']) g.setAttribute(name, where)
    g.setIndex(total > 65535 ? new BufferAttribute(new Uint32Array(index), 1) : new BufferAttribute(new Uint16Array(index), 1))
    part.add(new Mesh(g, material))
  })
}
