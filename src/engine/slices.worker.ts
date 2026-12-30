/**
 * Cuts long triangles into slices along z, because a straight edge cannot bend. This happens away from the game:
 * the whole city takes about a second, and nobody should feel that while driving.
 */
export type Numbers = Float32Array | Int16Array | Uint16Array | Int8Array | Uint8Array
export interface Span { start: number; count: number; materialIndex?: number }
export interface Whole { id: number; parts: { from: Numbers; step: number; at: number; size: number; normalized: boolean }[]; index: Uint16Array | Uint32Array | null; count: number; groups: Span[]; world: number[]; gap: number; long: number }
/** Without `cut` when nothing in it is long. */
export interface Sliced { id: number; cut?: { parts: Numbers[]; index: Uint32Array; groups: Span[] } }

/** A corner of a slice, as shares of the three corners of its triangle. */
type Mix = [number, number, number]

function slice({ parts, index: old, count, groups: spans, world: m, gap, long }: Whole): Sliced['cut'] {
  const P = parts[0], unit = !P.normalized ? 1 : P.from instanceof Int16Array ? 1 / 32767 : P.from instanceof Uint16Array ? 1 / 65535 : P.from instanceof Int8Array ? 1 / 127 : 1 / 255
  const z = new Float32Array(count)
  for (let i = 0; i < count; i++) { const o = i * P.step + P.at; z[i] = (m[2] * P.from[o] + m[6] * P.from[o + 1] + m[10] * P.from[o + 2]) * unit + m[14] }
  const total = old ? old.length : count, corner = (i: number) => (old ? old[i] : i)
  const span = (t: number) => { const a = z[corner(t)], b = z[corner(t + 1)], c = z[corner(t + 2)]; return Math.max(a, b, c) - Math.min(a, b, c) }
  let any = false
  for (let t = 0; t < total && !any; t += 3) any = span(t) > long
  if (!any) return undefined

  const extra: number[][] = parts.map(() => []), index: number[] = [], groups: Span[] = []
  let next = count
  const cut = (list: Mix[], depth: (p: Mix) => number) => {
    const out: Mix[] = []
    list.forEach((p, i) => {
      const q = list[(i + 1) % list.length], a = depth(p), b = depth(q)
      if (a >= 0) out.push(p)
      if (a >= 0 !== b >= 0) { const k = a / (a - b); out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]) }
    })
    return out
  }
  for (const part of spans.length ? spans : [{ start: 0, count: total, materialIndex: 0 }]) {
    const start = index.length
    for (let t = part.start; t < Math.min(total, part.start + part.count); t += 3) {
      const c = [corner(t), corner(t + 1), corner(t + 2)]
      if (span(t) <= long) { index.push(...c); continue }
      const [z0, z1, z2] = c.map((i) => z[i]), at = (p: Mix) => p[0] * z0 + p[1] * z1 + p[2] * z2
      for (let k = Math.floor(Math.min(z0, z1, z2) / gap); k * gap < Math.max(z0, z1, z2); k++) {
        const flat = cut(cut([[1, 0, 0], [0, 1, 0], [0, 0, 1]], (p) => at(p) - k * gap), (p) => (k + 1) * gap - at(p))
        if (flat.length < 3) continue
        for (const p of flat) parts.forEach(({ from, step, at: o, size }, n) => {
          for (let j = 0; j < size; j++) extra[n].push(p[0] * from[c[0] * step + o + j] + p[1] * from[c[1] * step + o + j] + p[2] * from[c[2] * step + o + j])
        })
        for (let j = 1; j < flat.length - 1; j++) index.push(next, next + j, next + j + 1)
        next += flat.length
      }
    }
    groups.push({ start, count: index.length - start, materialIndex: part.materialIndex })
  }
  const out = parts.map(({ from, step, at, size }, n) => {
    const Kind = from.constructor as new (n: number) => Numbers, data = new Kind(next * size), whole = !(from instanceof Float32Array)
    for (let i = 0; i < count; i++) for (let j = 0; j < size; j++) data[i * size + j] = from[i * step + at + j]
    extra[n].forEach((v, i) => { data[count * size + i] = whole ? Math.round(v) : v })
    return data
  })
  return { parts: out, index: new Uint32Array(index), groups: spans.length ? groups : [] }
}

onmessage = ({ data }: MessageEvent<Whole>) => {
  const cut = slice(data), answer: Sliced = { id: data.id, cut }
  postMessage(answer, { transfer: cut ? [...cut.parts.map((p) => p.buffer), cut.index.buffer] : [] })
}
