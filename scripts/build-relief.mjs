/**
 * Cuts the shapes that build-facades.py leaves behind down to a few hundred triangles each, for the walls near the car.
 *
 *   node scripts/build-relief.mjs <folder with relief-0.bin to relief-7.bin> public/models/relief.bin
 *
 * The file is a list of 16 bit numbers: how many corners each of the eight shapes has, then their x, y and z in
 * millimetres. x runs from 0 to the width of the bay, z points out of the wall.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { MeshoptSimplifier } from 'meshoptimizer'

await MeshoptSimplifier.ready
const [, , from, to] = process.argv, WIDE = [3, 3, 3, 3, 3, 3, 4, 4], HIGH = [3, 3, 3, 3, 3, 3, 3.3, 3.3]
const counts = [], all = []
for (let i = 0; i < 8; i++) {
  const buf = readFileSync(`${from}/relief-${i}.bin`), raw = new Float32Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length))
  const ids = new Map(), at = [], index = []
  for (let t = 0; t < raw.length; t += 9) {
    const [a, b, c] = [0, 3, 6].map((k) => raw.subarray(t + k, t + k + 3))
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n)
    // What faces the room or lies deep inside is never seen from the street
    if (!l || n[2] / l < -0.05 || Math.max(a[2], b[2], c[2]) < -0.27) continue
    for (const p of [a, b, c]) {
      const key = [...p].map((x) => Math.round(x * 500)).join()
      if (!ids.has(key)) { ids.set(key, at.length / 3); at.push(...p) }
      index.push(ids.get(key))
    }
  }
  const P = new Float32Array(at), scale = MeshoptSimplifier.getScale(P, 3)
  let best = new Uint32Array(index)
  for (const error of [0.004, 0.01, 0.018, 0.028, 0.04]) {
    ;[best] = MeshoptSimplifier.simplify(best, P, 3, 0, error / scale, ['Prune'])
    if (best.length < 3 * 340) break
  }
  const out = []
  for (const k of best) out.push(P[k * 3], P[k * 3 + 1], P[k * 3 + 2])
  // Closed edges, so a wall that ends does not look like a sheet of paper
  const w = WIDE[i], h = HIGH[i], D = -0.25, quad = (a, b, c, d) => out.push(...a, ...b, ...c, ...a, ...c, ...d)
  quad([0, 0, D], [0, 0, 0], [0, h, 0], [0, h, D]); quad([w, 0, 0], [w, 0, D], [w, h, D], [w, h, 0])
  quad([0, h, 0], [w, h, 0], [w, h, D], [0, h, D]); quad([0, 0, D], [w, 0, D], [w, 0, 0], [0, 0, 0])
  counts.push(out.length / 3); all.push(...out.map((x) => Math.round(x * 1000)))
  console.log(i, index.length / 3, '->', out.length / 9)
}
writeFileSync(to, Buffer.from(new Int16Array([...counts, ...all]).buffer))
