/**
 * The Earth over the Moon exam: public/textures/earth.webp and earth-air.webp.
 *
 * Source: "TERRA-X PLANET EARTH IN 3D" by Arif | 3D Assets, CC BY 4.0,
 * https://sketchfab.com/3d-models/terra-x-planet-earth-in-3d-b48fffecf5984478b1fb943df6ec92d1
 *
 * node scripts/build-earth.mjs terra-x__planet_earth_in_3d.glb
 *
 * The model is a globe with 8K maps, 90 MB in all. From the Moon it is a few hundred pixels wide,
 * so its maps are made smaller and go on a plain sphere: the surface, with its relief shaded in,
 * and a second picture with the clouds (red), the lights of the cities (green) and the sea (blue).
 */
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const W = 2048, H = 1024, glb = await readFile(process.argv[2]), length = glb.readUInt32LE(12)
const json = JSON.parse(glb.subarray(20, 20 + length)), bin = glb.subarray(28 + length)
const [surface, night, clouds] = json.materials
const map = async (index, ...channels) => {
  const view = json.bufferViews[json.images[json.textures[index].source].bufferView], from = view.byteOffset ?? 0
  const { data, info } = await sharp(bin.subarray(from, from + view.byteLength), { limitInputPixels: false }).resize(W, H, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true })
  return (i, c) => data[i * info.channels + (channels[c] ?? c)]
}
const day = await map(surface.pbrMetallicRoughness.baseColorTexture.index), bumps = await map(surface.normalTexture.index)
const shine = await map(surface.extensions.KHR_materials_specular.specularTexture.index, 3), cities = await map(night.emissiveTexture.index), air = await map(clouds.pbrMetallicRoughness.baseColorTexture.index, 3)
const color = Buffer.alloc(W * H * 3), rest = Buffer.alloc(W * H * 3)
for (let i = 0; i < W * H; i++) {
  const slope = 1 + ((bumps(i, 0) - 128) * 0.9 + (bumps(i, 1) - 128) * 0.5) / 60
  for (let c = 0; c < 3; c++) color[i * 3 + c] = Math.max(0, Math.min(255, day(i, c) * slope))
  rest[i * 3] = air(i, 0)
  rest[i * 3 + 1] = cities(i, 0)
  rest[i * 3 + 2] = shine(i, 0)
}
const raw = { raw: { width: W, height: H, channels: 3 } }
for (const [name, data, quality] of [['earth', color, 84], ['earth-air', rest, 78]]) console.log(name, (await sharp(data, raw).webp({ quality, effort: 6, smartSubsample: true }).toFile(`public/textures/${name}.webp`)).size)
