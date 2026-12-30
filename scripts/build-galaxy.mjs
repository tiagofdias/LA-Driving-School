/**
 * The galaxy over the Moon exam: public/models/galaxy.bin and public/textures/galaxy.webp.
 *
 *   npm run galaxy -- <need_some_space.glb>
 *
 * Source: "Need some space?" by Loïc Norgeot, CC BY 4.0,
 * https://sketchfab.com/3d-models/need-some-space-d6521362b37b48e3a82bce4911409303
 *
 * The model is 50,000 stars, each a place and a color. They are laid flat, with the core in the middle and an edge at 1.
 * The file has all places first (3 x int16, 32767 is 1.25), then all colors (3 x uint8).
 * The picture is the light of all the stars too small to see: the same stars seen from above, blurred. Its edge is 1.25.
 */
import { readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const EDGE = 1.25, RADIUS = 150, SIZE = 1024
const glb = await readFile(process.argv[2]), length = glb.readUInt32LE(12), json = JSON.parse(glb.subarray(20, 20 + length)), bin = glb.subarray(28 + length)
const read = (index, parts) => {
  const a = json.accessors[index], v = json.bufferViews[a.bufferView], from = (v.byteOffset ?? 0) + (a.byteOffset ?? 0), step = v.byteStride ?? parts * 4
  return Array.from({ length: a.count }, (_, i) => Array.from({ length: parts }, (_, k) => bin.readFloatLE(from + i * step + k * 4)))
}
const { POSITION, COLOR_0 } = json.meshes[0].primitives[0].attributes, places = read(POSITION, 3), colors = read(COLOR_0, 4)
// Most stars are in the core, so the middle star of each direction is in the middle of the galaxy
const middle = [0, 1, 2].map((k) => places.map((p) => p[k]).sort((a, b) => a - b)[places.length >> 1])
const mean = [0, 1, 2].map((k) => colors.reduce((s, c) => s + c[k], 0) / colors.length)
const stars = places.map((p, i) => {
  const at = p.map((v, k) => (v - middle[k]) / RADIUS), r = Math.hypot(at[0], at[1])
  // The colors of the model are close to white. Differences are made larger, the core warmer and the arms bluer
  const warm = Math.exp(-((r / 0.24) ** 2)), tint = [0.5 + 0.5 * warm, 0.67 + 0.17 * warm, 1 - 0.42 * warm]
  return { at, color: tint.map((t, k) => Math.max(0, Math.min(1, t * (1 + (colors[i][k] / mean[k] - 1) * 1.6)))) }
}).filter(({ at }) => at.every((v) => Math.abs(v) < EDGE) && Math.hypot(...at) < EDGE)

const out = Buffer.alloc(stars.length * 9)
stars.forEach(({ at, color }, i) => { for (let k = 0; k < 3; k++) { out.writeInt16LE(Math.round((at[k] / EDGE) * 32767), i * 6 + k * 2); out[stars.length * 6 + i * 3 + k] = Math.round(color[k] * 255) } })
await writeFile('public/models/galaxy.bin', out)

const light = new Float32Array(SIZE * SIZE * 3)
/** Spreads the light of all stars over a few pixels. Three box blurs in a row look like a soft one. */
const spread = (r, power) => {
  let a = new Float32Array(SIZE * SIZE * 3)
  for (const { at, color } of stars) { const x = Math.floor((at[0] / EDGE + 1) * SIZE / 2), y = Math.floor((1 - at[1] / EDGE) * SIZE / 2); if (x >= 0 && y >= 0 && x < SIZE && y < SIZE) for (let k = 0; k < 3; k++) a[(y * SIZE + x) * 3 + k] += color[k] }
  for (let pass = 0; pass < 6; pass++) {
    const b = new Float32Array(a.length), step = pass % 2 ? SIZE * 3 : 3, line = pass % 2 ? 3 : SIZE * 3
    for (let l = 0; l < SIZE; l++) for (let k = 0; k < 3; k++) { let sum = 0; const o = l * line + k; for (let i = -r; i < SIZE; i++) { if (i + r < SIZE) sum += a[o + (i + r) * step]; if (i - r - 1 >= 0) sum -= a[o + (i - r - 1) * step]; if (i >= 0) b[o + i * step] = sum / (2 * r + 1) } }
    a = b
  }
  for (let i = 0; i < a.length; i++) light[i] += a[i] * power
}
spread(5, 0.5); spread(14, 1); spread(40, 1.2)
const picture = Buffer.from(light.map((v) => 255 * Math.sqrt(1 - Math.exp(-v * 1.1))))
const { size } = await sharp(picture, { raw: { width: SIZE, height: SIZE, channels: 3 } }).webp({ quality: 82, effort: 6, smartSubsample: true }).toFile('public/textures/galaxy.webp')
console.log(stars.length, 'stars', out.length, 'bytes, picture', size)
