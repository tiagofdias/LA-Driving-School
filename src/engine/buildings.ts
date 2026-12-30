import {
  BufferAttribute, BufferGeometry, CylinderGeometry, DataArrayTexture, Group, InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, MeshStandardMaterial, Quaternion, RepeatWrapping, SRGBColorSpace, TextureLoader, Vector2, Vector3, type Texture, type WebGLRenderer,
} from 'three'
import { breathe, Builder, instanced, pick, place, printed, scattered, seeded } from './build'
import { roofOf, type House, type Wall } from './downtown'
import { BLOCK_X, BLOCK_Z, BOARDS, CLEAR, inside, NORTH, ROOFS, type Rect } from './map'
import { crown } from './landmarks'
import { built, world } from './materials'
import { tiled } from './shared'

/* ----------------------------------------------------------------- facades */

/** Tiles of the facade sheet: eight upper floors with real depth, two side walls, six towers, eight shop fronts. Twelve photos of rooms follow. */
export const T = {
  wide: 0, pair: 1, long: 2, arch: 3, loft: 4, slim: 5, spanish: 6, deco: 7, blank: 8, blankBrick: 9,
  glass: 10, ribbon: 11, grid: 12, fins: 13, office: 14, slab: 15, cafe: 16, clothes: 17, market: 18, diner: 19, lobby: 20, shutter: 21, garage: 22, closed: 23,
}
/** Photos of rooms, for behind the glass. The last four are upstairs. */
const R = { cafe: 0, bar: 1, vintage: 2, phones: 3, wool: 4, restaurant: 5, gym: 6, hall: 7 }
const TILES = 36, ACROSS = 6
export const FLOOR = 3.3, SHOP = 4.2, FRONT = 5
const isTower = (layer: number) => layer >= T.glass && layer <= T.slab
const isBrick = (layer: number) => layer === T.arch || layer === T.loft || layer === T.slim || layer === T.blankBrick
/** How wide a tile is in metres, how many floors it holds, and how many windows and floors light up on their own. */
const TILE: Record<number, [number, number, number, number]> = {
  [T.spanish]: [4, 1, 2, 1], [T.deco]: [4, 1, 2, 1], [T.pair]: [3, 1, 2, 1], [T.long]: [3, 1, 2, 1], [T.slim]: [3, 1, 2, 1], [T.blank]: [9, 3, 2, 3], [T.blankBrick]: [9, 3, 2, 3],
  [T.glass]: [24, 10, 16, 10], [T.ribbon]: [21, 8, 14, 8], [T.grid]: [24, 6, 6, 6], [T.fins]: [32, 12, 16, 12], [T.office]: [36, 12, 12, 12], [T.slab]: [32, 12, 8, 12],
}
export const tile = (layer: number) => TILE[layer] ?? [3, 1, 1, 1]
const CELLS = Array.from({ length: 24 }, (_, i) => { const t = tile(i); return `vec2(${t[2]}.0, ${t[3]}.0)` }).join(', ')

const RAW = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' } as const
/** Opens a sheet of 6 x 6 tiles. Each one becomes a layer of an array texture, so it can repeat on its own. */
async function sheet(url: string) {
  // Not .blob(): Chrome fails on that when the preload of a big file is still on its way
  const file = new Blob([await (await fetch(url)).arrayBuffer()], { type: 'image/webp' })
  return createImageBitmap(file, RAW)
}
function layers(data: Uint8Array | null, n: number, color: boolean, count = TILES) {
  const t = new DataArrayTexture(data, n, n, count)
  t.wrapS = t.wrapT = RepeatWrapping
  t.minFilter = LinearMipmapLinearFilter
  t.magFilter = LinearFilter
  t.generateMipmaps = true
  t.anisotropy = 8
  if (color) t.colorSpace = SRGBColorSpace
  t.needsUpdate = true
  return t
}
/** Opens a sheet of `across` x `across` tiles as an array texture. */
export async function draft(url: string, color: boolean, across = ACROSS) {
  const image = await sheet(url), count = across * across, n = image.width / across, size = n * n * 4, data = new Uint8Array(size * count)
  // Reading pixels back through WebGL keeps the hidden color under transparent ones, which a 2D canvas would lose
  const gl = document.createElement('canvas').getContext('webgl2')!, tex = gl.createTexture(), fbo = gl.createFramebuffer()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
  for (let i = 0; i < count; i++) gl.readPixels((i % across) * n, Math.floor(i / across) * n, n, n, gl.RGBA, gl.UNSIGNED_BYTE, data.subarray(i * size, (i + 1) * size))
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  image.close()
  return { value: layers(data, n, color, count) }
}
type Pause = () => Promise<boolean>
/** Sends a sheet to the graphics card without a detour, one tile per frame. Null if the page is gone by then. */
async function streamed(image: ImageBitmap, color: boolean, across: number, renderer: WebGLRenderer, pause: Pause) {
  const gl = renderer.getContext() as WebGL2RenderingContext, { state, properties } = renderer, count = across * across, n = image.width / across, t = layers(null, n, color, count)
  if (!await pause()) return null
  // Only makes room. Three.js would send all layers at once.
  t.source.dataReady = false
  renderer.initTexture(t)
  const { __webglTexture: tex } = properties.get(t) as { __webglTexture: WebGLTexture }
  const bind = () => state.bindTexture(gl.TEXTURE_2D_ARRAY, tex)
  for (let i = 0; i < count; i++) {
    const one = await createImageBitmap(image, (i % across) * n, Math.floor(i / across) * n, n, n, RAW)
    if (!await pause()) return null
    bind()
    state.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    state.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    state.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, n, n, 1, gl.RGBA, gl.UNSIGNED_BYTE, one)
    one.close()
  }
  if (!await pause()) return null
  bind()
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
  state.unbindTexture()
  image.close()
  return t
}
/** Swaps the drafts for the full pictures while the visitor is already driving. */
export async function sharpenFacades(base: string, [color, shape]: Facades, renderer: WebGLRenderer, pause: Pause) {
  const sheets = ['color', 'shape'].map((name) => sheet(`${base}textures/facade-${name}.webp`)), full: DataArrayTexture[] = []
  for (const [k, job] of sheets.entries()) {
    const t = await streamed(await job, k === 0, ACROSS, renderer, pause)
    if (!t) return
    full.push(t)
  }
  if (!await pause()) return;
  [color, shape].forEach((u, k) => { const old = u.value; u.value = full[k]; old.dispose() })
}
/** The graphics card, for worlds that arrive while somebody drives. The engine fills this in. */
export const card: { renderer?: WebGLRenderer; pause: Pause } = { pause: async () => true }
/** A sheet of colors for such a world. */
export async function late(url: string, across: number) {
  const value = await streamed(await sheet(url), true, across, card.renderer!, card.pause)
  if (!value) throw new Error('The page is gone.')
  return { value }
}
/** The real shape of the first eight tiles, one unit across and one up, for the walls near the car. */
async function shapes(url: string) {
  const all = new Int16Array(await (await fetch(url)).arrayBuffer())
  let from = 8
  return Array.from({ length: 8 }, (_, i) => {
    const n = all[i], p = new Float32Array(n * 3), wide = tile(i)[0] * 1000, high = i < 6 ? 3000 : 3300
    for (let k = 0; k < n; k++) { p[k * 3] = all[from + k * 3] / wide; p[k * 3 + 1] = all[from + k * 3 + 1] / high; p[k * 3 + 2] = all[from + k * 3 + 2] / 1000 }
    from += n * 3
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(p, 3))
    g.computeVertexNormals()
    return g
  })
}
/** The small sheets are a quarter of the full picture, enough for the first look down the street. */
export const loadFacades = async (base: string) => Promise.all([draft(`${base}textures/facade-color-small.webp`, true), draft(`${base}textures/facade-shape-small.webp`, false), shapes(`${base}models/relief.bin`)])
export type Facades = Awaited<ReturnType<typeof loadFacades>>

/** How far windows have depth, and how deep. */
const FAR = 100, DEEP = 0.25, STEP = 10
/** Cosines: how far the camera turns before the windows are picked again, and how far to the side they are picked. */
const TURN = 0.97, WIDE = 0.31

export function facadeMaterial([color, shape]: Facades, air = 1, deep = false) {
  return world(new MeshStandardMaterial(), `facade${deep}`, {
    air,
    uniforms: { tColor: color, tShape: shape },
    both: 'varying vec3 vT; varying vec4 vF; varying vec3 vNw; varying float vSide;',
    vertexHead: 'attribute vec3 aTint; attribute vec4 aFace;',
    vertex: deep
      ? 'vT = aTint; vF = vec4(aFace.xy + position.xy, aFace.zw); vNw = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, 1.0)); vSide = normal.z;' +
        // With distance a window sinks into the flat wall behind it, so nobody sees one replace the other
        `float flatter = smoothstep(${(FAR * 0.4).toFixed(1)}, ${FAR.toFixed(1)}, distance(cameraPosition, instanceMatrix[3].xyz)); transformed.z = mix(position.z, ${(0.02 - DEEP).toFixed(2)} + (position.z + ${DEEP + 0.1}) * 0.04, flatter);`
      : 'vT = aTint; vF = aFace; vNw = normal; vSide = 1.0;',
    head: /* glsl */ `
      uniform highp sampler2DArray tColor, tShape;
      const vec2 CELLS[24] = vec2[24](${CELLS});
      vec4 facade; vec4 relief; vec3 fn, right, eyeW, behind; float pane, photo, front, cloth, own, spot, pixel, fine;
      /** What a window sees: the other side of the street, and the sky above its roofs. */
      vec3 mirrored(vec3 r) {
        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.3, r.y)); sky = mix(sky, uZenith, smoothstep(0.25, 0.9, r.y));
        sky += (uSun * 0.3 * uSunPower - 0.1) * smoothstep(0.5, 0.72, texture2D(tNoise, r.xz / (r.y + 0.35) * 0.08).b) * smoothstep(0.05, 0.3, r.y) * (0.3 + 0.7 * uClouds) * (1.0 - 0.8 * uNight);
        float go = 27.0 / max(dot(r, fn), 0.02);
        vec3 hit = vW + r * go;
        float along = dot(hit, right), plot = floor(along / 17.0), high = 9.0 + 34.0 * hash(vec2(plot, 3.0)), k = 1.0 - smoothstep(60.0, 260.0, go);
        // As soft as the reflection of a pixel is wide
        float wide = (distance(vW, cameraPosition) + go) * pixel, roof = smoothstep(-wide, wide, hit.y - high);
        if (roof > 0.99) return sky;
        if (hit.y < 0.0) return uGround * (0.16 + 0.05 * uSunPower);
        bool low = hit.y < 4.2;
        float other = low ? 16.0 + floor(hash(vec2(plot, 8.0)) * 4.0) : floor(hash(vec2(plot, 5.0)) * 8.0);
        vec4 c = textureLod(tColor, vec3(low ? vec2(along / 5.0, -hit.y / 4.2) : vec2(along / 3.0, -(hit.y - 4.2) / 3.3), other), max(2.5 + go * 0.02, log2(max(wide, 0.001) * 170.0)));
        vec3 light = uSun * uSunPower * 0.3 * max(-dot(fn, uSunDir), 0.0) * step(0.0, uSunDir.y) + uMid * 0.34 + uGround * 0.2;
        vec3 paint = mix(vec3(0.75, 0.68, 0.58), vec3(0.42, 0.26, 0.2), step(0.5, hash(vec2(plot, 6.0))));
        vec3 wall = mix(c.rgb * paint * light, sky * 0.16, c.a) + c.a * uNight * vec3(0.5, 0.33, 0.16) * step(0.5, hash(floor(hit.y / 3.3) + vec2(floor(along / 3.0), 2.0)));
        return mix(mix(uFog * 0.7, wall, k), sky, roof);
      }`,
    // aFace is (tiles across, tiles up from the pavement, layer, building number). A fraction on the layer picks the room behind a shop window.
    albedo: /* glsl */ `
      vec2 fuv = vec2(vF.x, -vF.y), gx = dFdx(fuv), gy = dFdy(fuv);
      float ang = length(dFdx(normalize(vW - cameraPosition))) + length(dFdy(normalize(vW - cameraPosition)));
      float layer = floor(vF.z + 0.5), id = floor(vF.w + 0.5), turned = 0.0;
      if (layer > 7.5 && layer < 9.5) {
        // Side walls repeat the same three floors, so every stretch starts on another one and may be the other way round
        float stretch = floor(vF.x) + id * 3.0;
        turned = step(0.5, hash(vec2(stretch, 2.0)));
        fuv = vec2(mix(fuv.x, -fuv.x, turned), fuv.y + floor(hash(vec2(stretch, 9.0)) * 3.0) / 3.0);
      }
      relief = texture(tShape, vec3(fuv, layer));
      relief.r = mix(relief.r, 1.0 - relief.r, turned);
      facade = texture(tColor, vec3(fuv, layer));
      pixel = ang;
      // Where a window is hardly wider than a pixel, all of them get the same average
      vec2 wide = (abs(gx) + abs(gy)) * CELLS[int(layer)];
      fine = smoothstep(0.7, 0.25, max(wide.x, wide.y));
      photo = step(9.5, layer) * step(layer, 15.5); front = step(15.5, layer);
      // Alpha is how much of the pixel is glass. Anything steeper would give every window frame a jagged edge that blinks.
      // Squared, because the eye sees a half lit pixel as far brighter than half.
      pane = photo > 0.5 ? smoothstep(0.5, 1.0, facade.a) : facade.a * facade.a;
      if (vSide < 0.6) pane = 0.0;
      fn = normalize(vNw); right = vec3(fn.z, 0.0, -fn.x); eyeW = normalize(vW - cameraPosition);
      own = hash(floor(vF.xy * (photo > 0.5 ? CELLS[int(layer)] : vec2(1.0))) + floor(vF.w * 100.0 + 0.5) * 0.071);
      spot = 1.0;
      behind = vec3(0.0); cloth = 0.0;
      if (pane > 0.02 && photo < 0.5) {
        // A photo of a room, pushed back as deep as the room is. No two windows have the same one.
        vec2 at = fract(vF.xy), size = front > 0.5 ? vec2(5.0, 4.2) : vec2(3.0, 3.3);
        float which = front > 0.5 ? floor(fract(vF.z + 0.01) / 0.03) : 8.0 + floor(own * 3.99);
        vec3 into = vec3(dot(eyeW, right) / size.x, eyeW.y / size.y, max(-dot(eyeW, fn), 0.08) / size.x);
        // Seen from far to the side a photo would smear, so the look into the room never gets steeper than this
        into.xy = clamp(into.xy, -0.9 * into.z, 0.9 * into.z);
        vec2 wallAt = (step(vec2(0.0), into.xy) - at) / (into.xy + vec2(1e-5));
        float t = min(min(wallAt.x, wallAt.y), 0.75 / into.z);
        vec2 p = vec2(0.5, 0.4) + (at + into.xy * t - vec2(0.5, 0.4)) * 1.5 / (1.5 + t * into.z);
        if (fract(own * 31.0) > 0.5 && front < 0.5) p.x = 1.0 - p.x;
        behind = textureGrad(tColor, vec3(p.x, 1.0 - p.y, 24.0 + which), gx, gy).rgb;
        if (front < 0.5) {
          // Blinds stop at any height, curtains are drawn to the side
          float how = fract(own * 57.0), edge = fract(own * 13.0), side = abs(fract(at.x * CELLS[int(layer)].x) - 0.5) * 2.0;
          bool curtain = layer == 1.0 || layer == 5.0 || layer == 6.0;
          cloth = curtain ? (how < 0.3 ? 1.0 : how < 0.8 ? smoothstep(-wide.x - 0.001, wide.x + 0.001, side - 0.1 - edge * 0.35) : 0.0) : (how < 0.22 ? 1.0 : how < 0.72 ? smoothstep(-wide.y - 0.001, wide.y + 0.001, (at.y - 0.25 - edge * 0.45) * CELLS[int(layer)].y) : 0.0);
          spot = 0.4 + 0.6 * fract(own * 7.0);
        }
      }
      vec3 wall = facade.rgb * mix(vec3(1.0), vT * 1.3, smoothstep(0.25, 0.5, relief.a));
      // The concrete skeleton of brick side walls is as dirty as the bricks
      if (layer == 9.0) wall *= mix(0.5, 1.0, smoothstep(0.25, 0.5, relief.a));
      // Window frames have a color of their own in every building
      float paint = hash(vec2(id, 7.0)), frame = smoothstep(0.6, 0.95, relief.a);
      wall *= mix(vec3(1.0), paint < 0.4 ? vec3(1.15, 1.08, 0.95) : paint < 0.75 ? vec3(0.13, 0.12, 0.11) : paint < 0.88 ? vec3(0.17, 0.24, 0.2) : vec3(0.3, 0.13, 0.09), frame);
      // Rain, sun and exhaust: large faded patches, streaks from the roof, and soot near the pavement
      float along = dot(vW, right);
      float fade = texture2D(tNoise, vec2(along, vW.y) * 0.021 + id * 0.137).r, streak = texture2D(tNoise, vec2(along * 0.21 + id * 0.37, vW.y * 0.012)).r, grain = texture2D(tNoise, vec2(along, vW.y) * 0.17).g;
      float worn = 0.62 + 0.42 * fade + 0.26 * streak + 0.16 * (grain - 0.5);
      wall *= mix(1.0, worn, 1.0 - 0.6 * photo) * mix(vec3(1.0), vec3(1.05, 0.98, 0.88), smoothstep(0.55, 0.2, streak));
      wall *= 0.62 + 0.38 * smoothstep(-0.2, 1.1, vW.y + (streak - 0.5) * 1.2);
      diffuseColor.rgb = mix(wall, facade.rgb * vec3(1.5, 1.42, 1.28) * cloth * (0.75 + 0.5 * spot) * (1.0 - photo) * (1.0 - front), pane);`,
    surface: 'roughnessFactor = mix(clamp(relief.b + (0.5 - fade) * 0.2, 0.05, 1.0), 0.05, pane); metalnessFactor = (relief.b > 0.4 && relief.b < 0.5 ? 0.35 : 0.0) * (1.0 - pane);',
    normal: /* glsl */ `
      vec2 bend = (relief.rg * 2.0 - 1.0) * (1.0 - pane);
      // Old glass is never quite flat, and no two panes stand quite the same
      vec2 lean = vec2(hash(floor(vF.xy * CELLS[int(layer)] * vec2(1.0, 2.0)) + id), hash(floor(vF.xy * CELLS[int(layer)] * vec2(1.0, 2.0)) + id + 5.0)) - 0.5;
      bend += pane * ((texture2D(tNoise, vW.xy * 0.05 + vW.z * 0.05 + vF.w).rg - 0.5) * 0.03 + lean * 0.022 * fine);
      if (vSide > 0.6) N = normalize(fn * sqrt(max(0.05, 1.0 - dot(bend, bend))) + right * bend.x + vec3(0.0, bend.y, 0.0));
      normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);`,
    light: /* glsl */ `
      reflectedLight.indirectDiffuse *= 0.5 + 0.5 * smoothstep(0.0, 9.0, vW.y);
      if (pane > 0.02) {
        float facing = max(-dot(eyeW, N), 0.0), dark = smoothstep(0.02, 0.5, uNight);
        float shine = (photo > 0.5 ? 0.24 : 0.1) + 0.76 * pow(1.0 - facing, 4.0);
        vec3 lamp = mix(vec3(1.0, 0.62, 0.3), vec3(0.75, 0.86, 1.0), step(0.86, fract(own * 17.0))) * (0.25 + 0.75 * fract(own * 7.0));
        float on = front > 0.5 ? 1.0 : mix(0.44, step(0.56, own), fine);
        vec3 inside;
        if (photo > 0.5) inside = facade.rgb * (0.5 + 0.4 * vT) * 0.35 * (1.0 - dark) + (facade.rgb * 0.8 + 0.12) * lamp * 0.85 * on * (0.55 + 0.45 * fract(vF.y * CELLS[int(layer)].y)) * dark;
        // By day a room is far darker than the street. At night it is the other way round.
        else inside = mix(behind * (front > 0.5 ? 0.42 : 0.24 * spot), behind * (front > 0.5 ? vec3(0.72, 0.68, 0.6) : lamp * 1.7 * on + 0.01), dark) * (1.0 - cloth) + cloth * facade.rgb * lamp * on * dark * 1.3;
        reflectedLight.directDiffuse *= 1.0 - pane * 0.35;
        reflectedLight.indirectSpecular *= 1.0 - pane;
        totalEmissiveRadiance += pane * (inside * (1.0 - shine) + mirrored(reflect(eyeW, N)) * shine);
      }`,
  })
}

export class Walls {
  private readonly p: number[] = []
  private readonly n: number[] = []
  private readonly tint: number[] = []
  private readonly face: number[] = []
  private readonly index: number[] = []

  /** An upright rectangle from a to b, seen with a on the left. Counts tiles from the left and from the bottom. */
  quad(ax: number, az: number, bx: number, bz: number, y0: number, y1: number, across: number, up: number, layer: number, tint: number[], id: number, from = 0, low = 0) {
    const l = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / l, nz = (bx - ax) / l, v = this.p.length / 3
    this.p.push(ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y1, az)
    for (const [u, w] of [[from, low], [from + across, low], [from + across, low + up], [from, low + up]]) { this.n.push(nx, 0, nz); this.tint.push(...tint); this.face.push(u, w, layer, id) }
    this.index.push(v, v + 1, v + 2, v, v + 2, v + 3)
  }
  mesh(material: MeshStandardMaterial) {
    const g = new BufferGeometry()
    const set = (name: string, a: number[], size: number) => g.setAttribute(name, new BufferAttribute(new Float32Array(a), size))
    set('position', this.p, 3); set('normal', this.n, 3); set('aTint', this.tint, 3); set('aFace', this.face, 4)
    g.setIndex(this.index)
    const m = new Mesh(g, material)
    m.castShadow = m.receiveShadow = true
    return m
  }
  get empty() { return !this.p.length }
}

interface Bay { at: Matrix4; x: number; y: number; z: number; nx: number; nz: number; tint: number[]; face: number[] }

/** Walls near the car get real windows, frames and sills. Far away they are flat, with the same picture on it. */
export class Relief {
  readonly group = new Group()
  private readonly bays: Bay[][] = Array.from({ length: 8 }, () => [])
  private readonly meshes: InstancedMesh[] = []
  private readonly last = new Vector3(1e6, 0, 0)
  private readonly ahead = new Vector2()

  add(ax: number, az: number, bx: number, bz: number, y: number, h: number, layer: number, tint: number[], face: number[]) {
    const l = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / l, nz = (bx - ax) / l
    // A hair wider than the bay, so no light shows between two of them
    const at = new Matrix4().makeBasis(new Vector3((bx - ax) * 1.002, 0, (bz - az) * 1.002), new Vector3(0, h, 0), new Vector3(nx, 0, nz)).setPosition(ax + nx * DEEP, y, az + nz * DEEP)
    this.bays[layer].push({ at, x: (ax + bx) / 2, y, z: (az + bz) / 2, nx, nz, tint, face })
  }
  build([color, shape, shapes]: Facades) {
    const material = facadeMaterial([color, shape, shapes], 1, true)
    this.bays.forEach((list, i) => {
      const room = Math.min(list.length, 900), g = shapes[i].clone()
      g.setAttribute('aTint', new InstancedBufferAttribute(new Float32Array(room * 3), 3))
      g.setAttribute('aFace', new InstancedBufferAttribute(new Float32Array(room * 4), 4))
      const m = new InstancedMesh(g, material, room)
      m.frustumCulled = false
      // The flat wall right behind casts the shadow for both
      m.receiveShadow = true
      m.count = 0
      this.meshes.push(m)
      this.group.add(m)
    })
    return this
  }
  /** `view` is where the camera looks. What lies well outside the picture is left out until the camera turns. */
  update(eye: Vector3, view: Vector3) {
    const l = Math.hypot(view.x, view.z) || 1, vx = view.x / l, vz = view.z / l
    if (this.last.distanceToSquared(eye) < STEP * STEP && this.ahead.x * vx + this.ahead.y * vz > TURN) return
    this.last.copy(eye)
    this.ahead.set(vx, vz)
    this.bays.forEach((list, i) => {
      const m = this.meshes[i], room = m.instanceMatrix.count, tint = m.geometry.getAttribute('aTint') as InstancedBufferAttribute, face = m.geometry.getAttribute('aFace') as InstancedBufferAttribute
      const near: [number, Bay][] = []
      for (const b of list) {
        const dx = eye.x - b.x, dz = eye.z - b.z, d = dx * dx + dz * dz
        // Walls that look away from here stay flat
        if (d < (FAR + STEP) ** 2 && dx * b.nx + dz * b.nz > -14 && (d < 900 || -(dx * vx + dz * vz) > WIDE * Math.sqrt(d))) near.push([d, b])
      }
      if (near.length > room) near.sort((a, b) => a[0] - b[0])
      m.count = Math.min(room, near.length)
      for (let k = 0; k < m.count; k++) { const b = near[k][1]; m.setMatrixAt(k, b.at); tint.array.set(b.tint, k * 3); face.array.set(b.face, k * 4) }
      m.instanceMatrix.needsUpdate = tint.needsUpdate = face.needsUpdate = true
    })
  }
}

/* ------------------------------------------------------------------- names */

const NAMES = [
  'Tacos El Sol', 'Echo Records', 'Sunset Laundry', 'Palm Hardware', 'Luna Café', 'Golden Donuts', 'Mateo’s Barbers', 'Pacific Optics', 'Vista Florist', 'Rosa’s Bakery',
  'Silver Lake Books', 'Cali Smoothies', 'Boulevard Shoes', 'Angel City Gym', 'Fig & Olive', 'Corner Market', 'Seoul Kitchen', 'Melrose Vintage', 'Hana Sushi', 'Union Pharmacy',
  'Arts District Coffee', 'Surf & Skate', 'La Brea Tailor', 'Noor Grill', 'Canyon Cycles', 'Mirage Nails', 'Westside Pets', 'Olive Deli', 'Neon Arcade', 'Jazz Room', 'City Phones', 'Garden Thai',
]
const COLUMNS = 4, ROWS_ = NAMES.length / COLUMNS
const named = (...list: string[]) => list.map((n) => NAMES.indexOf(n))
const FOOD = named('Tacos El Sol', 'Luna Café', 'Rosa’s Bakery', 'Cali Smoothies', 'Fig & Olive', 'Seoul Kitchen', 'Hana Sushi', 'Arts District Coffee', 'Noor Grill', 'Olive Deli', 'Garden Thai', 'Golden Donuts')
const OLD_THINGS = named('Echo Records', 'Silver Lake Books', 'Melrose Vintage', 'Vista Florist', 'Mateo’s Barbers', 'Mirage Nails'), CLOTH = named('La Brea Tailor', 'Boulevard Shoes', 'Surf & Skate', 'Canyon Cycles', 'Westside Pets', 'Sunset Laundry')
const GOODS = named('City Phones', 'Pacific Optics', 'Union Pharmacy', 'Corner Market', 'Palm Hardware')
/** What a shop looks like, what can be seen inside, and what it may be called. */
const SHOPS: { front: number; room: number; names: number[] }[] = [
  { front: T.cafe, room: R.cafe, names: FOOD }, { front: T.cafe, room: R.restaurant, names: FOOD }, { front: T.diner, room: R.restaurant, names: FOOD }, { front: T.diner, room: R.bar, names: named('Jazz Room', 'Neon Arcade') },
  { front: T.clothes, room: R.vintage, names: OLD_THINGS }, { front: T.clothes, room: R.wool, names: CLOTH }, { front: T.clothes, room: R.gym, names: named('Angel City Gym') }, { front: T.market, room: R.phones, names: GOODS }, { front: T.market, room: R.vintage, names: OLD_THINGS },
  { front: T.closed, room: 0, names: [...GOODS, ...CLOTH] },
]
const QUIET = { lobby: { front: T.lobby, room: R.hall, names: [] }, shutter: { front: T.shutter, room: 0, names: [] }, garage: { front: T.garage, room: 0, names: [] } }

/** Paint that has been in the sun for a century. */
const faded = (map: Texture) => world(new MeshStandardMaterial({ map, roughness: 0.95, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'faded', {
  albedo: `float gone = texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * 0.05).r * 0.6 + texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * vec2(0.5, 0.16)).g * 0.55;
    diffuseColor.rgb *= 0.62; diffuseColor.a *= 0.8 * smoothstep(0.68, 0.4, gone);`,
})

class Names {
  private readonly p: number[] = []
  private readonly n: number[] = []
  private readonly uv: number[] = []
  private readonly index: number[] = []
  add(x: number, y: number, z: number, nx: number, nz: number, w: number, h: number, name: number) {
    const u = (name % COLUMNS) / COLUMNS, t = 1 - Math.floor(name / COLUMNS) / ROWS_
    this.part(x, y, z, nx, nz, w, h, [u, t - 1 / ROWS_, u + 1 / COLUMNS, t])
  }
  /** Any rectangle of the picture, on a wall that looks along nx, nz. */
  part(x: number, y: number, z: number, nx: number, nz: number, w: number, h: number, uv: number[]) {
    const v = this.p.length / 3
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      this.p.push(x + (nz * a * w) / 2, y + (b * h) / 2, z - (nx * a * w) / 2)
      this.n.push(nx, 0, nz)
      this.uv.push(a < 0 ? uv[0] : uv[2], b < 0 ? uv[1] : uv[3])
    }
    this.index.push(v, v + 1, v + 2, v, v + 2, v + 3)
  }
  geometry() {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3))
    g.setAttribute('normal', new BufferAttribute(new Float32Array(this.n), 3))
    g.setAttribute('uv', new BufferAttribute(new Float32Array(this.uv), 2))
    g.setIndex(this.index)
    return g
  }
}

/* --------------------------------------------------------------- buildings */

/** A profile drawn out along a wall. It starts at x = 0, runs to the right as seen from the street, and points out along z. */
function molding(length: number, profile: [number, number][]) {
  const p: number[] = []
  for (let i = 0; i + 1 < profile.length; i++) {
    const [z0, y0] = profile[i], [z1, y1] = profile[i + 1]
    p.push(0, y0, z0, length, y0, z0, length, y1, z1, 0, y0, z0, length, y1, z1, 0, y1, z1)
  }
  for (let i = 1; i + 1 < profile.length; i++) for (const [x, order] of [[0, [0, i, i + 1]], [length, [0, i + 1, i]]] as const) for (const k of order) p.push(x, profile[k][1], profile[k][0])
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  g.computeVertexNormals()
  return g
}
/** A short roof of clay tiles along the top of a wall. */
function tiles(length: number) {
  const n = Math.max(4, Math.round(length / 0.34)), w = length / n, p: number[] = [], out = 0.85, drop = 0.62
  const strip = (a: number[], b: number[]) => { const c = [b[0], b[1] - drop, b[2] + out], d = [a[0], a[1] - drop, a[2] + out]; p.push(...a, ...d, ...c, ...a, ...c, ...b) }
  for (let i = 0; i < n; i++) {
    const x = i * w, row = [[x, 0, 0], [x + w * 0.16, 0.09, 0], [x + w * 0.4, 0.13, 0], [x + w * 0.64, 0.09, 0], [x + w * 0.8, 0, 0], [x + w, 0, 0]]
    for (let k = 0; k < 5; k++) strip(row[k], row[k + 1])
    // The open end of the clay tube
    for (let k = 1; k < 4; k++) p.push(row[0][0], -drop, out, row[k + 1][0], row[k + 1][1] - drop, out, row[k][0], row[k][1] - drop, out)
  }
  p.push(0, -drop, out, 0, -drop - 0.1, out, length, -drop - 0.1, out, 0, -drop, out, length, -drop - 0.1, out, length, -drop, out)
  p.push(0, -drop - 0.1, out, 0, -drop - 0.1, 0, length, -drop - 0.1, 0, 0, -drop - 0.1, out, length, -drop - 0.1, 0, length, -drop - 0.1, out)
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3))
  g.computeVertexNormals()
  return g
}

/** One floor of the iron stairs that every brick house downtown carries on its front. */
function fireEscape() {
  const b = new Builder(), iron = '#2b2724', f = { rough: 0.7, metal: 0.25 }, W = 1.75, IN = 0.27, OUT = 1.3
  const bar = (a: [number, number, number], c: [number, number, number], r = 0.014) => {
    const A = new Vector3(...a), d = new Vector3(...c).sub(A), l = d.length()
    b.add(new CylinderGeometry(r, r, l, 4, 1, true).applyMatrix4(new Matrix4().compose(A.addScaledVector(d, 0.5), new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()), new Vector3(1, 1, 1))), iron, f)
  }
  for (const z of [IN, OUT]) bar([-W, 0, z], [W, 0, z], 0.035)
  for (let i = 0; i <= 9; i++) bar([-W, 0, IN + ((OUT - IN) * i) / 9], [W, 0, IN + ((OUT - IN) * i) / 9], 0.012)
  for (let i = 0; i <= 6; i++) { const x = -W + (i * W) / 3; bar([x, -0.02, 0], [x, -0.02, OUT], 0.02); if (i % 3 === 0) bar([x, -0.75, 0.24], [x, -0.03, OUT - 0.1], 0.022) }
  for (const y of [0.5, 0.98]) { bar([-W, y, OUT], [W, y, OUT], 0.02); for (const x of [-W, W]) bar([x, y, 0.2], [x, y, OUT], 0.02) }
  for (let i = 0; i <= 26; i++) bar([-W + (i * W) / 13, 0, OUT], [-W + (i * W) / 13, 0.98, OUT], i % 13 ? 0.009 : 0.024)
  for (const x of [-W, W]) for (let i = 1; i < 6; i++) bar([x, 0, IN + ((OUT - IN) * i) / 6], [x, 0.98, IN + ((OUT - IN) * i) / 6], 0.009)
  // Steep stairs to the next floor
  for (const z of [OUT - 0.62, OUT - 0.1]) { bar([-1.2, 0, z], [1.05, FLOOR, z], 0.03); bar([-1.2, 0.85, z], [0.75, 0.85 + 2.86, z], 0.014) }
  for (let i = 1; i < 13; i++) { const k = i / 13; b.box(-1.2 + 2.25 * k - 0.1, -1.2 + 2.25 * k + 0.1, FLOOR * k - 0.012, FLOOR * k + 0.012, OUT - 0.62, OUT - 0.1, iron, f) }
  return b.mesh().geometry
}
/** The machine that hangs out of a window and hums all summer. */
function cooler() {
  const b = new Builder(), f = { rough: 0.6, metal: 0.1 }
  b.box(-0.3, 0.3, 0, 0.4, 0.05, 0.62, '#b9b4a8', f)
  for (let i = 0; i < 7; i++) b.box(-0.26, 0.26, 0.05 + i * 0.047, 0.066 + i * 0.047, 0.615, 0.63, '#57544e', f)
  for (const x of [-0.3, 0.3]) b.box(x - 0.004, x + 0.004, 0.08, 0.32, 0.3, 0.56, '#6d6a62', f)
  return b.mesh().geometry
}

/** Terracotta, limestone and stucco after a hundred years of sun: cream, sand and grey, now and then a faded pink. */
const PAINT = ['#e2dfd6', '#cfc3ad', '#c3c5c4', '#c9b896', '#a9acab', '#e6e1d4', '#b98d72', '#b7b3a9', '#a7b0a2', '#dcd8cc', '#cdb98f', '#9fabb3', '#8f8c86', '#c9a08c']
/** Red, brown, buff and painted brick. */
const BRICK = [[0.5, 0.25, 0.18], [0.42, 0.22, 0.17], [0.34, 0.22, 0.17], [0.74, 0.62, 0.48], [0.56, 0.31, 0.22], [1.05, 1.02, 0.96], [0.5, 0.45, 0.41], [0.46, 0.24, 0.18]]
/** Stone around the shops of a brick building. */
const TRIMS = [[0.55, 0.5, 0.42], [0.42, 0.39, 0.35], [0.62, 0.57, 0.5], [0.3, 0.28, 0.26]]
/** Towers are photos of dark facades. These bring them up to the pale concrete and bronze glass of downtown. */
const STONE = [[1.5, 1.42, 1.28], [1.2, 1.17, 1.12], [1.65, 1.6, 1.5], [1.3, 1.12, 0.94], [1.05, 1.12, 1.18]]
const AWNING = ['#5e231e', '#1f3a33', '#26344d', '#8a6a3c', '#26262a', '#8b857a']
const PLASTERED = [T.wide, T.pair, T.long], BRICKED = [T.arch, T.loft, T.slim]

interface Side { north: boolean; south: boolean; east: boolean; west: boolean }

/** Two walls in the same place, turned the same way, flicker through each other. Only one of them stays. */
function tidy(houses: House[]) {
  const planes = new Map<string, { w: Wall; from: number; to: number; off: number }[]>()
  const list = houses.flatMap((h) => h.walls.map((w) => ({ h, w }))).sort((p, q) => Number(q.w.front) - Number(p.w.front) || q.w.y1 - p.w.y1), gone = new Set<Wall>()
  for (const { w } of list) {
    const l = Math.hypot(w.bx - w.ax, w.bz - w.az), dx = (w.bx - w.ax) / l, dz = (w.bz - w.az) / l
    const off = w.ax * dz - w.az * dx, turn = Math.round(Math.atan2(dz, dx) * 60), start = w.ax * dx + w.az * dz, row = Math.round(off)
    let from = start, to = start + l
    for (const k of [row - 1, row, row + 1]) for (const v of planes.get(`${turn}|${k}`) ?? []) {
      if (Math.abs(v.off - off) > 0.3 || v.from > to - 0.05 || v.to < from + 0.05 || v.w.y0 > w.y0 + 0.5 || v.w.y1 < w.y1 - 3) continue
      if (v.from - from > to - v.to) to = v.from
      else from = v.to
      if (to - from < 0.3) break
    }
    if (to - from < 0.3) { gone.add(w); continue }
    const { ax, az } = w
    if (from > start) { w.ax = ax + dx * (from - start); w.az = az + dz * (from - start) }
    if (to < start + l) { w.bx = ax + dx * (to - start); w.bz = az + dz * (to - start) }
    const key = `${turn}|${row}`
    planes.set(key, [...(planes.get(key) ?? []), { w, from, to, off }])
  }
  for (const h of houses) h.walls = h.walls.filter((w) => !gone.has(w))
}

export async function createBuildings(facades: Facades, solids: Rect[], houses: House[], signs: Texture) {
  const rand = seeded(20413), group = new Group(), relief = new Relief(), material = facadeMaterial(facades), names = printed(signs, 0.9)
  const cells = new Map<string, { walls: Walls; trim: Builder; names: Names; named: boolean }>()
  const cell = (x: number, z: number) => {
    const key = `${Math.floor((x + 80) / 160)}|${Math.floor(z / 130)}`
    if (!cells.has(key)) cells.set(key, { walls: new Walls(), trim: new Builder(), names: new Names(), named: false })
    return cells.get(key)!
  }
  const rgb = (hex: string) => { const v = parseInt(hex.slice(1), 16); return [v >> 16, (v >> 8) & 255, v & 255].map((c) => (c / 255) ** 2.2) }
  let id = 0
  const escapes: Matrix4[] = [], coolers: Matrix4[] = [], ghosts = new Names(), talls = new Names()
  let painted = 0, hung = 0
  /** An old advertisement on a side wall, high enough to look over the neighbors. */
  const ghost = (ax: number, az: number, bx: number, bz: number, low: number, top: number) => {
    const l = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / l, nz = (bx - ax) / l
    if (l < 10 || top - low < 8 || top > 62 || rand() < 0.35) return
    const w = Math.min(12, l - 1.5), h = w / 1.5, k = painted++ % 4, u = (k % 2) * 0.375, v = k < 2 ? 0.5 : 0
    ghosts.part((ax + bx) / 2 + nx * 0.03, top - 1 - h / 2, (az + bz) / 2 + nz * 0.03, nx, nz, w, h, [u, v, u + 0.375, v + 0.5])
  }

  type Cell = ReturnType<typeof cell>
  /** The ground floor along a street, one shop next to the other. `at` finds a place along the wall. */
  // A name comes back only after a few others
  const recent: number[] = []
  const fresh = (names: number[]) => {
    const free = names.filter((k) => !recent.includes(k)), name = pick(free.length ? free : names, rand)
    if (names.length) { recent.push(name); if (recent.length > 14) recent.shift() }
    return name
  }
  const shopRow = (own: Cell, at: (k: number) => [number, number], w: number, n: number, nx: number, nz: number, brick: boolean, floors: number, tint: number[], id: number) => {
    const { walls, trim: b } = own
    // A row of shops: neighbors share a name when they are the same shop
    const front = brick ? pick(TRIMS, rand) : tint
    let shop = pick(SHOPS, rand), left = 0, name = fresh(shop.names), lobby = floors > 1 ? Math.floor(rand() * n) : -1
    if (n < 3) lobby = -1
    for (let i = 0; i < n; i++) {
      if (!left--) { shop = brick && rand() < 0.2 ? pick([QUIET.shutter, QUIET.garage], rand) : pick(SHOPS, rand); left = rand() < 0.35 ? 1 : 0; name = fresh(shop.names) }
      const now = i === lobby ? QUIET.lobby : shop
      const [x0, z0] = at(i / n), [x1, z1] = at((i + 1) / n), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, wide = w / n, bare = now === QUIET.shutter || now === QUIET.garage
      walls.quad(x0, z0, x1, z1, 0, SHOP, 1, 1, now.front + now.room * 0.03, bare ? tint : front, id + i * 0.13, i)
      if (!now.names.length) continue
      own.named = true
      own.names.add(mx + nx * 0.09, 3.42, mz + nz * 0.09, nx, nz, Math.min(3.9, wide * 0.8), 0.65, name)
      // Nothing hangs in front of the tunnel to the river and the car wash
      const yaw = Math.atan2(nx, nz), free = mx > 168 && (Math.abs(mz + 400) < 6 || Math.abs(mz + 200) < 8)
      if (rand() < 0.3 && !(free && mz > -300)) {
        // A canvas awning: sloped top, short valance, thin arms
        const color = pick(AWNING, rand), half = wide / 2 - 0.35
        b.at(mx, 0, mz, yaw)
        const g = new BufferGeometry()
        const P = [[-half, 3.02, 0.03], [half, 3.02, 0.03], [half, 2.5, 1.25], [-half, 2.5, 1.25], [half, 2.26, 1.27], [-half, 2.26, 1.27]]
        g.setAttribute('position', new BufferAttribute(new Float32Array([0, 3, 2, 0, 2, 1, 3, 5, 4, 3, 4, 2, 0, 2, 3, 0, 1, 2, 3, 4, 5, 3, 2, 4].flatMap((k) => P[k])), 3))
        g.computeVertexNormals()
        b.add(g, color, { rough: 0.95 })
        for (const s of [-1, 1]) b.beam([s * half, 2.5, 1.22], [s * half, 2.62, 0.05], 0.015, '#222428')
      } else if (rand() < 0.35 && !free) {
        // A sign that sticks out over the pavement
        b.at(mx + nx * 0.62, 0, mz + nz * 0.62, yaw)
        b.box(-0.05, 0.05, 3.9, 4.75, -0.42, 0.42, '#1c1d22', { rough: 0.5 })
        b.home()
        for (const s of [-1, 1]) own.names.add(mx + nx * 0.62 + nz * s * 0.06, 4.32, mz + nz * 0.62 - nx * s * 0.06, nz * s, -nx * s, 0.8, 0.5, name)
      }
    }
    b.home()
  }

  /** The upper floors of a front. Old houses change their windows above the shops and under the roof. */
  const upper = (own: Cell, at: (k: number) => [number, number], l: number, floors: number, style: number, tint: number[], id: number, nx: number, nz: number, edge: string, deep = 99) => {
    const { walls, trim: b } = own, family = PLASTERED.includes(style) ? PLASTERED : BRICKED.includes(style) ? BRICKED : null, mixed = family && floors > 2 && rand() < 0.75
    const first = mixed ? pick(family, rand) : style, last = mixed ? pick(family, rand) : style, wide = tile(style)[0], bays = Math.max(1, Math.round(l / wide)), [a, c] = [at(0), at(1)]
    const rows: [number, number, number][] = mixed ? [[0, 1, first], [1, floors - 1, style], [floors - 1, floors, last]] : [[0, floors, style]]
    for (const [k0, k1, layer] of rows) {
      walls.quad(a[0], a[1], c[0], c[1], SHOP + k0 * FLOOR, SHOP + k1 * FLOOR, bays, k1 - k0, layer, tint, id, 0, k0)
      // Real windows as high as anybody can make out their depth
      for (let i = 0; i < bays; i++) for (let k = k0; k < Math.min(k1, deep); k++) {
        relief.add(...at(i / bays), ...at((i + 1) / bays), SHOP + k * FLOOR, FLOOR, layer, tint, [i, k, layer, id])
        if (family && layer !== T.loft && layer !== T.arch && rand() < 0.07) { const [x, z] = at((i + (rand() < 0.5 ? 0.26 : 0.74)) / bays); coolers.push(place(x, SHOP + k * FLOOR + (layer === T.slim ? 0.72 : 0.5), z, Math.atan2(nx, nz))) }
      }
    }
    if (!family) return
    const yaw = Math.atan2(nx, nz), top = SHOP + floors * FLOOR
    if (mixed) for (const k of floors > 3 ? [1, floors - 1] : [floors - 1]) b.add(molding(l, [[0, -0.1], [0.36, -0.1], [0.42, 0.0], [0.42, 0.08], [0, 0.14]]).applyMatrix4(place(a[0], SHOP + k * FLOOR, a[1], yaw)), edge)
    // Flat columns between the windows
    if (floors > 3 && rand() < 0.55) {
      const every = bays > 5 ? 2 : 1, half = every > 1 ? 0.3 : 0.2
      for (let i = 0; i <= bays; i += every) { const [x, z] = at(Math.min(1 - half / l, Math.max(half / l, i / bays))); b.at(x, 0, z, yaw); b.box(-half, half, SHOP + 0.1, top - 0.5, 0.1, 0.4, edge); b.box(-half - 0.06, half + 0.06, top - 0.95, top - 0.6, 0.1, 0.46, edge); b.home() }
    } else if (family === BRICKED && floors > 1 && bays > 2) {
      const i = Math.floor(rand() * (bays - 1)) + 0.5
      if (rand() < 0.75) for (let k = 0; k < Math.min(floors, 7); k++) { const [x, z] = at(i / bays); escapes.push(place(x, SHOP + k * FLOOR + 0.28, z, yaw)) }
    }
    // The tall sign of a hotel or a theatre
    if (floors > 3 && l > 12 && rand() < 0.3) {
      const [x, z] = at(rand() < 0.5 ? 0.6 / l : 1 - 0.6 / l), u = 0.75 + (hung++ % 4) / 16, y = SHOP + FLOOR * 2.4, h = 8.4
      b.at(x, 0, z, yaw); b.box(-0.17, 0.17, y - h / 2, y + h / 2, 0.55, 1.6, '#2a2826', { rough: 0.6 })
      for (const k of [-0.4, 0, 0.4]) b.beam([0, y + k * h, 0.2], [0, y + k * h, 0.6], 0.04, '#2a2826')
      b.home()
      for (const s of [-1, 1]) talls.part(x + nx * 1.075 + nz * s * 0.18, y, z + nz * 1.075 - nx * s * 0.18, nz * s, -nx * s, 1.05, h, [u, 0, u + 1 / 16, 1])
    }
    // Rain from the roof
    if (rand() < 0.6) { const [x, z] = at(rand() < 0.5 ? 0.12 / l : 1 - 0.12 / l); b.rod(x + nx * 0.34, 0.1, z + nz * 0.34, 0.055, top - 0.4, '#5d5a55', { rough: 0.6, metal: 0.3 }, 6) }
  }

  /** One building. `street` says which sides people see up close; those get shops and real windows. */
  const building = (r: Rect, floors: number, style: number, street: Side, shops = true) => {
    const meets = (c: Rect) => r.x1 > c.x0 && r.x0 < c.x1 && r.z1 > c.z0 && r.z0 < c.z1
    if (CLEAR.some((c) => c.tall && meets(c.r))) return
    // A billboard needs a low roof to stand on
    if (BOARDS.some((c) => meets({ x0: c.x - 8, x1: c.x + 8, z0: c.z - 7, z1: c.z + 22 }))) floors = 0
    const own = cell((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2), { walls, trim: b } = own
    id++
    solids.push(r)
    const brick = isBrick(style), glassy = isTower(style)
    const hex = glassy ? '#a7a39c' : pick(PAINT, rand), tint = glassy ? pick(STONE, rand) : brick ? pick(BRICK, rand) : rgb(hex)
    const edge = brick ? pick(['#8a7f70', '#a39a8a', '#6f675d'], rand) : glassy ? '#8d8a85' : hex
    const top = SHOP + floors * FLOOR, plain = brick ? T.blankBrick : T.blank
    const sides: [number, number, number, number, boolean, number, number][] = [
      [r.x0, r.z1, r.x1, r.z1, street.south, 0, 1], [r.x1, r.z1, r.x1, r.z0, street.east, 1, 0],
      [r.x1, r.z0, r.x0, r.z0, street.north, 0, -1], [r.x0, r.z0, r.x0, r.z1, street.west, -1, 0],
    ]
    for (const [ax, az, bx, bz, open, nx, nz] of sides) {
      const w = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(w / FRONT)), [wide, storeys, columns] = tile(style)
      // Towers may stop after any window, everything else after a whole bay
      const bays = glassy ? Math.max(1, Math.round((w / wide) * columns)) / columns : Math.max(1, Math.round(w / wide)), flat = w / 9
      const at = (k: number): [number, number] => [ax + (bx - ax) * k, az + (bz - az) * k]
      const full = open || glassy || rand() < 0.35, from = glassy ? Math.floor(rand() * columns) / columns : 0
      if (floors) {
        if (open && !glassy) upper(own, at, w, floors, style, tint, id, nx, nz, edge)
        else if (full) walls.quad(ax, az, bx, bz, SHOP, top, bays, floors / storeys, style, tint, id, from)
        else { walls.quad(ax, az, bx, bz, SHOP, top, flat, floors / 3, plain, tint, id); ghost(ax, az, bx, bz, SHOP, top) }
      }
      if (!open || !shops) { walls.quad(ax, az, bx, bz, 0, SHOP, glassy ? bays : flat, SHOP / FLOOR / (glassy ? storeys : 3), glassy ? style : plain, tint, id); continue }
      shopRow(own, at, w, n, nx, nz, brick, floors, tint, id)
    }
    b.home()
    // Roof: parapet, cornice, gravel and the machines that keep the rooms cool
    const hang = glassy ? 0.05 : 0.34
    b.box(r.x0 - hang, r.x1 + hang, top - 0.02, top + 0.16, r.z0 - hang, r.z1 + hang, edge)
    if (!glassy) {
      const open = [street.south, street.east, street.north, street.west]
      if (floors) {
        // A ledge above the shops, a molding under the roof, and posts where two streets meet
        sides.forEach(([ax, az, bx, bz, , nx, nz], i) => {
          if (!open[i]) return
          b.add(molding(Math.hypot(bx - ax, bz - az), [[0, -0.16], [0.3, -0.16], [0.36, -0.1], [0.36, 0.02], [0.27, 0.1], [0, 0.12]]).applyMatrix4(place(ax, SHOP, az, Math.atan2(nx, nz))), edge)
          b.add(molding(Math.hypot(bx - ax, bz - az), [[0, -0.62], [0.3, -0.62], [0.34, -0.5], [0.34, -0.34], [0.46, -0.24], [0.58, -0.06], [0.62, 0.16], [0, 0.16]]).applyMatrix4(place(ax, top, az, Math.atan2(nx, nz))), edge)
          if (open[(i + 1) % 4]) b.box(bx - 0.3, bx + 0.3, SHOP, top, bz - 0.3, bz + 0.3, edge)
        })
      }
      if (style === T.spanish && floors) sides.forEach(([ax, az, bx, bz, , nx, nz], i) => { if (open[i]) b.add(tiles(Math.hypot(bx - ax, bz - az)).applyMatrix4(place(ax, top + 0.75, az, Math.atan2(nx, nz))), pick(['#b5603c', '#a8553a', '#bd6f48'], rand), { rough: 0.9 }) })
    }
    const P = top + (glassy ? 0.9 : 0.75), t = 0.22
    b.box(r.x0, r.x1, top, P, r.z0, r.z0 + t, edge); b.box(r.x0, r.x1, top, P, r.z1 - t, r.z1, edge)
    b.box(r.x0, r.x0 + t, top, P, r.z0, r.z1, edge); b.box(r.x1 - t, r.x1, top, P, r.z0, r.z1, edge)
    const inner = (v0: number, v1: number) => v0 + 1.2 + rand() * Math.max(0.1, v1 - v0 - 4)
    for (let i = 0; i < 1 + rand() * 3; i++) {
      const x = inner(r.x0, r.x1), z = inner(r.z0, r.z1), h = 0.8 + rand() * 0.8
      b.box(x, x + 1.7, top + 0.15, top + h, z, z + 1.3, '#a9adb0', { rough: 0.5, metal: 0.4 })
      b.rod(x + 0.85, top + h, z + 0.65, 0.42, 0.14, '#4c5054', { rough: 0.6, metal: 0.4 }, 12)
    }
    if (floors > 2 && rand() < 0.5) { const x = inner(r.x0, r.x1), z = inner(r.z0, r.z1); b.box(x, x + 2.6, top, top + 2.6, z, z + 2.6, edge) }
    if (rand() < 0.4) b.rod(inner(r.x0, r.x1), top, inner(r.z0, r.z1), 0.03, 3 + rand() * 3, '#8c9094')
  }

  /** Puts one picture on a wall. Whole windows only, where it is wide enough. */
  const plainWall = (walls: Walls, w: Wall, y0: number, y1: number, layer: number, tint: number[], id: number, from = 0) => {
    const l = Math.hypot(w.bx - w.ax, w.bz - w.az), [wide, storeys, columns] = tile(layer), count = (l / wide) * columns
    walls.quad(w.ax, w.az, w.bx, w.bz, y0, y1, (count < 1 ? count : Math.round(count)) / columns, (y1 - y0) / FLOOR / storeys, layer, tint, id, from, y0 / FLOOR / storeys)
  }
  /** Heights end on a whole floor. */
  const level = (y: number) => (y < 2 ? 0 : SHOP + Math.max(0, Math.round((y - SHOP) / FLOOR)) * FLOOR)

  /** A real building along our streets: its own walls and roofs, with our shops, windows and moldings. */
  const real = (h: House) => {
    const own = cell(h.x, h.z), { walls, trim: b } = own, style = h.height > 62 ? pick(TALL, rand) : h.height > 24 ? pick(OLD, rand) : pick(LOW, rand)
    const brick = isBrick(style), glassy = isTower(style), hex = pick(PAINT, rand), plain = brick ? T.blankBrick : T.blank
    const tint = glassy ? pick(STONE, rand).map((v) => v * 1.6) : brick ? pick(BRICK, rand) : rgb(hex), edge = brick ? pick(['#8a7f70', '#a39a8a', '#6f675d'], rand) : glassy ? '#8d8a85' : hex
    id++
    for (const w of h.walls) {
      const top = level(w.y1), low = level(w.y0), l = Math.hypot(w.bx - w.ax, w.bz - w.az), nx = -(w.bz - w.az) / l, nz = (w.bx - w.ax) / l
      if (top - low < 0.5) continue
      if (!w.front || l < 3) {
        // Nobody puts windows in a wall that touches the neighbors
        const bare = w.cut || (!glassy && l > 5 && rand() < 0.5)
        // but tall houses look out over the roofs next door
        const roofs = bare && !glassy && top - low > 26 ? level(low + 12 + rand() * 10) : top
        plainWall(walls, w, low, roofs, bare ? plain : style, tint, id)
        if (roofs < top) plainWall(walls, w, roofs, top, style, tint, id)
        if (bare && !w.cut && !glassy) ghost(w.ax, w.az, w.bx, w.bz, low, roofs)
        if (w.cut) solids.push({ x0: Math.min(w.ax, w.bx, w.ax - nx * 0.5), x1: Math.max(w.ax, w.bx, w.ax - nx * 0.5), z0: Math.min(w.az, w.bz, w.az - nz * 0.5), z1: Math.max(w.az, w.bz, w.az - nz * 0.5) })
        continue
      }
      solids.push({ x0: Math.min(w.ax, w.bx, w.ax - nx * 3), x1: Math.max(w.ax, w.bx, w.ax - nx * 3), z0: Math.min(w.az, w.bz, w.az - nz * 3), z1: Math.max(w.az, w.bz, w.az - nz * 3) })
      const at = (k: number): [number, number] => [w.ax + (w.bx - w.ax) * k, w.az + (w.bz - w.az) * k], floors = Math.round((top - SHOP) / FLOOR), yaw = Math.atan2(nx, nz)
      if (glassy) plainWall(walls, w, SHOP, top, style, tint, id)
      else if (floors) upper(own, at, l, floors, style, tint, id, nx, nz, edge, 7)
      shopRow(own, at, l, Math.max(1, Math.round(l / FRONT)), nx, nz, brick, floors, tint, id)
      const along = (y: number, profile: [number, number][]) => b.add(molding(l, profile).applyMatrix4(place(w.ax, y, w.az, yaw)), edge)
      if (floors) along(SHOP, [[0, -0.16], [0.3, -0.16], [0.36, -0.1], [0.36, 0.02], [0.27, 0.1], [0, 0.12]])
      // The old houses of Broadway carry heavy cornices, and a second ledge above the base
      const big = glassy ? 0.4 : floors > 7 ? 1.9 : 1
      along(top, [[0, -0.62], [0.3, -0.62], [0.34, -0.5], [0.34, -0.34], [0.46, -0.24], [0.58, -0.06], [0.62, 0.16], [0, 0.16]].map(([z, y]): [number, number] => [z * big, y * big]))
      if (floors > 7 && !glassy) along(SHOP + 2 * FLOOR, [[0, -0.12], [0.22, -0.12], [0.26, 0.06], [0, 0.1]])
    }
    if (!h.roof.length) return
    const g = roofOf(h.roof, level)
    g.computeVertexNormals()
    b.add(g, pick(['#8d8a85', '#a19c92', '#77746f', '#b5b0a6'], rand))
    // Machines that keep the rooms cool, on the biggest pieces of roof
    const p = g.getAttribute('position')
    for (let i = 0, left = 4; i < p.count && left; i += 3) {
      const [x, z] = [0, 2].map((k) => (h.roof[i * 3 + k] + h.roof[i * 3 + 3 + k] + h.roof[i * 3 + 6 + k]) / 3), y = p.getY(i)
      const size = Math.abs((h.roof[i * 3 + 3] - h.roof[i * 3]) * (h.roof[i * 3 + 8] - h.roof[i * 3 + 2]) - (h.roof[i * 3 + 6] - h.roof[i * 3]) * (h.roof[i * 3 + 5] - h.roof[i * 3 + 2])) / 2
      if (size < 60) continue
      const t = 0.9 + rand() * 1.4
      left--
      // Two roofs along Broadway stay empty: somebody may want to land there
      if ([ROOFS.west, ROOFS.east].some((r) => inside(r, x, z, 2))) continue
      b.box(x - 1, x + 1, y, y + t, z - 0.8, z + 0.8, '#a9adb0', { rough: 0.5, metal: 0.4 })
      b.rod(x, y + t, z, 0.42, 0.14, '#4c5054', { rough: 0.6, metal: 0.4 }, 12)
    }
  }

  const LOW = [T.wide, T.pair, T.long, T.spanish, T.deco, T.arch, T.loft, T.slim, T.wide, T.spanish], TALL = [T.grid, T.glass, T.ribbon, T.fins, T.office, T.slab], OLD = [T.arch, T.loft, T.deco, T.slim, T.pair, T.long, T.arch, T.loft, T.deco, T.slab]
  /** Buildings shoulder to shoulder along a street. `north` lines run in z, the others in x. */
  const plots: Rect[] = []
  /** The ends of a plot stop where the wall of a real house already closes them. */
  const settle = (r: Rect, north: boolean, out: number) => {
    const [n0, n1, f0, f1]: (keyof Rect)[] = north ? ['z0', 'z1', 'x0', 'x1'] : ['x0', 'x1', 'z0', 'z1'], face = out > 0 ? r[f0] : r[f1], shut = [false, false]
    for (const [i, end] of [n0, n1].entries()) for (const h of houses) if (h.near) for (const w of h.walls) {
      const [a, b, from, to] = north ? [w.az, w.bz, w.ax, w.bx] : [w.ax, w.bx, w.az, w.bz]
      if (w.y0 > SHOP || Math.abs(a - r[end]) > 0.6 || Math.abs(b - r[end]) > 0.6) continue
      // How deep the plot may be before it meets the house
      const near = Math.min((from - face) * out, (to - face) * out), far = Math.max((from - face) * out, (to - face) * out), deep = r[f1] - r[f0]
      if (near > deep - 0.05 || far < 0.05 || shut[i]) continue
      if (near >= 3) { if (out > 0) r[f1] = face + near; else r[f0] = face - near } else { r[end] += i ? -0.45 : 0.45; shut[i] = true }
    }
    return shut
  }
  const line = (north: boolean, face: number, out: number, from: number, to: number, depth: number, storeys: () => number) => {
    // Close up to the places that have to stay open, instead of leaving half a plot empty
    const lo = Math.min(face, face + out * depth), hi = Math.max(face, face + out * depth)
    for (const r of [...CLEAR.filter((c) => c.tall).map((c) => c.r), ...plots]) {
      const [a, b, c, d] = north ? [r.x0, r.x1, r.z0, r.z1] : [r.z0, r.z1, r.x0, r.x1]
      if (a >= hi - 0.01 || b <= lo + 0.01 || c >= to - 0.01 || d <= from + 0.01) continue
      if (c - from > 4) line(north, face, out, from, c, depth, storeys)
      if (to - d > 4) line(north, face, out, d, to, depth, storeys)
      return
    }
    for (let s = from; s < to - 4;) {
      let w = pick([10, 10, 15, 15, 20], rand)
      if (to - s - w < 8) w = to - s
      const ends = { first: s === from, last: s + w >= to - 0.01 }, gap = rand() < 0.16 && !ends.last ? 2.6 : 0
      const floors = storeys(), style = floors > 5 ? pick(TALL, rand) : pick(LOW, rand)
      const a = face, c = face + out * depth, near = Math.min(a, c), far = Math.max(a, c)
      const plot = north ? { x0: near, x1: far, z0: s, z1: s + w - gap } : { x0: s, x1: s + w - gap, z0: near, z1: far }
      const shut = settle(plot, north, out)
      if (shut[0]) ends.first = false
      if (shut[1]) ends.last = false
      plots.push(plot)
      if (north) building(plot, floors, style, { west: out > 0, east: out < 0, north: ends.first, south: ends.last })
      else building(plot, floors, style, { north: out > 0, south: out < 0, west: ends.first, east: ends.last })
      // A narrow strip of wall closes the gap to the house on the corner
      shut.forEach((on, i) => {
        if (!on) return
        const a = i ? s + w - gap - 0.45 : s, own = cell(north ? face : a, north ? a : face).walls, [p, q] = north === out > 0 ? [a, a + 0.45] : [a + 0.45, a]
        if (north) own.quad(face, p, face, q, 0, SHOP, 0.05, 1, T.blank, rgb(PAINT[0]), id)
        else own.quad(p, face, q, face, 0, SHOP, 0.05, 1, T.blank, rgb(PAINT[0]), id)
      })
      s += w
    }
  }
  const S = 15.2, low = () => Math.floor(rand() * 2.4)
  // Where two houses share a stretch of wall, one of them gets it: the one with the shops, or else the taller one.
  // Otherwise both would show through each other, and flicker.
  tidy(houses.filter((h) => h.near))
  tidy(houses.filter((h) => !h.near))
  for (const h of houses) if (h.near) { real(h); await breathe(12) }

  // Where the real blocks have a car park or a street that ends at ours, low shops close the row
  const close = (north: boolean, face: number, out: number, from: number, to: number) => {
    const taken = houses.flatMap((h) => (h.near ? h.walls : [])).filter((w) => w.front && Math.abs((north ? w.ax : w.az) - face) < 0.2 && Math.abs((north ? w.bx : w.bz) - face) < 0.2)
      .map((w) => (north ? [w.az, w.bz] : [w.ax, w.bx]).sort((a, b) => a - b)).sort((a, b) => a[0] - b[0])
    let at = from
    for (const [a, b] of [...taken, [to, to]]) { if (Math.min(a, to) - at > 4) line(north, face, out, at, Math.min(a, to), 12, low); at = Math.max(at, b) }
  }
  for (const c of [0, 1]) for (const k of [0, 1, 2]) {
    const x0 = (c - 1) * BLOCK_X + S, x1 = c * BLOCK_X - S, z1 = -BLOCK_Z * k - S, z0 = -BLOCK_Z * (k + 1) + S
    close(true, x0, 1, z0, z1); close(true, x1, -1, z0, z1)
    close(false, z1, -1, x0, x1); close(false, z0, 1, x0, x1)
    await breathe(12)
  }
  for (const side of [-1, 1]) {
    close(true, side * (BLOCK_X + S), side, NORTH - S, S)
    close(false, side > 0 ? S : NORTH - S, side, -BLOCK_X - S, BLOCK_X + S)
  }

  // The rest of downtown, up to the hills: walls and roofs only
  const far = new Walls(), roofs: number[] = []
  for (const h of houses) {
    if (h.near) continue
    // The tallest is the U.S. Bank Tower, white stone with a glass crown
    const best = h.height > 300, layer = best ? T.slab : h.height > 45 ? pick(TALL, rand) : pick([T.slab, T.office, T.grid, T.ribbon], rand), light = 1.3 + rand() * 1.2, tint = best ? [2.5, 2.4, 2.2] : pick(STONE, rand).map((v) => v * light)
    id++
    for (const w of h.walls) plainWall(far, w, w.y0, w.y1, layer, tint, id)
    await breathe(12)
    for (const v of h.roof) roofs.push(v)
    if (best) {
      const top = h.walls.filter((w) => w.y1 > h.height - 1), middle = (list: number[]) => (Math.min(...list) + Math.max(...list)) / 2
      group.add(crown(middle(top.flatMap((w) => [w.ax, w.bx])), h.height, middle(top.flatMap((w) => [w.az, w.bz])), 15))
    }
  }
  const caps = roofOf(roofs)
  caps.computeVertexNormals()
  const distant = [far.mesh(facadeMaterial(facades, 0.6)), new Mesh(caps, world(new MeshStandardMaterial({ color: '#6a6762', roughness: 1 }), 'far-roof', { air: 0.6, dry: true }))]
  for (const m of distant) { m.castShadow = m.receiveShadow = false; group.add(m) }

  for (const c of cells.values()) {
    await breathe(12)
    if (!c.walls.empty) group.add(c.walls.mesh(material))
    if (!c.trim.empty) group.add(c.trim.mesh())
    if (c.named) { const m = new Mesh(c.names.geometry(), names); m.receiveShadow = true; group.add(m) }
  }
  await breathe(12)
  for (const [g, list] of [[fireEscape(), escapes], [cooler(), coolers]] as const) group.add(scattered(list, (cell) => [instanced(g, built, cell)]))
  // These can wait: nobody misses faded paint in the first second
  const paint = tiled(new TextureLoader().load(`${import.meta.env.BASE_URL}textures/paint.webp`), true)
  for (const [names, m] of [[ghosts, faded(paint)], [talls, printed(paint, 0.8)]] as const) { const o = new Mesh(names.geometry(), m); o.receiveShadow = true; group.add(o) }
  await breathe(12)
  group.add(relief.build(facades).group)
  return { group, relief }
}
