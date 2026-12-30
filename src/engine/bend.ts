import { BufferAttribute, BufferGeometry, type InterleavedBufferAttribute, type Matrix4 } from 'three'
import { shared } from './shared'

/**
 * Bends the whole city along its avenues, in the shaders alone. North of `FROM` the ground curls up, over, and back
 * above the south. For the rest of the game the city stays flat: cars, people and light know nothing about it.
 * The picture is turned with the car, so that the street under its wheels is always the floor.
 */
const FROM = 150, LONG = 408
/** How high the street hangs above the street, once it is all the way over. */
export const OVERHEAD = (2 * LONG) / Math.PI
/** Where a place on the ceiling hangs over the flat part, counted along z. */
export const under = (z: number) => -(FROM - (-z - FROM - LONG))
/** How far around it is at a place, in radians. */
export const angleAt = (z: number, k: number) => Math.min(LONG, Math.max(0, -z - FROM)) * k * Math.PI / LONG

/** `k` is 0 for flat and 1 for all the way over. `z` is where the car is. Returns the angle there. */
export function bend(k: number, z: number) {
  const s = -z, a = s - FROM, arc = Math.min(LONG, Math.max(0, a)), t = angleAt(z, k), rest = Math.max(0, a - LONG), q = Math.max(t, 1e-6)
  const h = a <= 0 ? s : FROM + (arc * Math.sin(q)) / q + rest * Math.cos(t), v = a <= 0 ? 0 : (arc * (1 - Math.cos(q))) / q + rest * Math.sin(t)
  shared.uFold.value.set(k, (k * Math.PI) / LONG, s, 0)
  shared.uHinge.value.set(h, v, Math.cos(t), Math.sin(t))
  return t
}

const read = (a: BufferAttribute | InterleavedBufferAttribute) => 'data' in a && 'offset' in a
  ? { from: a.data.array, step: a.data.stride, at: a.offset } : { from: (a as BufferAttribute).array, step: a.itemSize, at: 0 }

/** Cuts long triangles into slices along z, because a straight edge cannot bend. Null when nothing is long. */
export function sliced(g: BufferGeometry, world: Matrix4, gap = 6, long = 9): BufferGeometry | null {
  const P = g.getAttribute('position'), m = world.elements, count = P.count, z = new Float32Array(count)
  for (let i = 0; i < count; i++) z[i] = m[2] * P.getX(i) + m[6] * P.getY(i) + m[10] * P.getZ(i) + m[14]
  const old = g.index?.array, total = old ? old.length : count, corner = (i: number) => (old ? old[i] : i)
  const span = (t: number) => { const a = z[corner(t)], b = z[corner(t + 1)], c = z[corner(t + 2)]; return Math.max(a, b, c) - Math.min(a, b, c) }
  let any = false
  for (let t = 0; t < total && !any; t += 3) any = span(t) > long
  if (!any) return null

  const names = Object.keys(g.attributes), sources = names.map((n) => read(g.getAttribute(n))), sizes = names.map((n) => g.getAttribute(n).itemSize)
  const extra: number[][] = names.map(() => []), index: number[] = [], groups: { start: number; count: number; materialIndex?: number }[] = []
  let next = count
  /** A corner of a slice, as shares of the three corners of its triangle. */
  type Mix = [number, number, number]
  const cut = (list: Mix[], depth: (p: Mix) => number) => {
    const out: Mix[] = []
    list.forEach((p, i) => {
      const q = list[(i + 1) % list.length], a = depth(p), b = depth(q)
      if (a >= 0) out.push(p)
      if (a >= 0 !== b >= 0) { const k = a / (a - b); out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]) }
    })
    return out
  }
  for (const part of g.groups.length ? g.groups : [{ start: 0, count: total, materialIndex: 0 }]) {
    const start = index.length
    for (let t = part.start; t < Math.min(total, part.start + part.count); t += 3) {
      const c = [corner(t), corner(t + 1), corner(t + 2)]
      if (span(t) <= long) { index.push(...c); continue }
      const [z0, z1, z2] = c.map((i) => z[i]), at = (p: Mix) => p[0] * z0 + p[1] * z1 + p[2] * z2
      for (let k = Math.floor(Math.min(z0, z1, z2) / gap); k * gap < Math.max(z0, z1, z2); k++) {
        const slice = cut(cut([[1, 0, 0], [0, 1, 0], [0, 0, 1]], (p) => at(p) - k * gap), (p) => (k + 1) * gap - at(p))
        if (slice.length < 3) continue
        for (const p of slice) names.forEach((_, n) => {
          const { from, step, at: o } = sources[n]
          for (let j = 0; j < sizes[n]; j++) extra[n].push(p[0] * from[c[0] * step + o + j] + p[1] * from[c[1] * step + o + j] + p[2] * from[c[2] * step + o + j])
        })
        for (let j = 1; j < slice.length - 1; j++) index.push(next, next + j, next + j + 1)
        next += slice.length
      }
    }
    groups.push({ start, count: index.length - start, materialIndex: part.materialIndex })
  }
  const out = new BufferGeometry()
  names.forEach((name, n) => {
    const { from, step, at } = sources[n], size = sizes[n], Kind = from.constructor as new (n: number) => Float32Array, data = new Kind(next * size), whole = !(from instanceof Float32Array)
    for (let i = 0; i < count; i++) for (let j = 0; j < size; j++) data[i * size + j] = from[i * step + at + j]
    extra[n].forEach((v, i) => { data[count * size + i] = whole ? Math.round(v) : v })
    out.setAttribute(name, new BufferAttribute(data, size, g.getAttribute(name).normalized))
  })
  out.setIndex(new BufferAttribute(new Uint32Array(index), 1))
  if (g.groups.length) for (const p of groups) out.addGroup(p.start, p.count, p.materialIndex)
  out.boundingBox = g.boundingBox
  out.boundingSphere = g.boundingSphere
  Object.assign(out.userData, g.userData)
  return out
}
