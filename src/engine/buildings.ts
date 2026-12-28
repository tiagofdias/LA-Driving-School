import {
  BufferAttribute, BufferGeometry, DataArrayTexture, Group, InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, Vector2, Vector3, type WebGLRenderer,
} from 'three'
import { Builder, canvas, fitText, pick, place, printed, seeded } from './build'
import { roofOf, type House, type Wall } from './downtown'
import { BLOCK_X, BLOCK_Z, BOARDS, CLEAR, NORTH, type Rect } from './map'
import { crown } from './landmarks'
import { world } from './materials'

/* ----------------------------------------------------------------- facades */

/** Tiles of the facade sheet: eight upper floors with real depth, two blank walls, six towers, seven shop fronts. */
export const T = {
  wide: 0, pair: 1, long: 2, arch: 3, loft: 4, slim: 5, spanish: 6, deco: 7, blank: 8, blankBrick: 9,
  glass: 10, ribbon: 11, grid: 12, fins: 13, office: 14, slab: 15, cafe: 16, clothes: 17, market: 18, diner: 19, lobby: 20, shutter: 21, garage: 22,
}
export const FLOOR = 3.3, SHOP = 4.2, FRONT = 5
const isTower = (layer: number) => layer >= T.glass && layer <= T.slab
const isBrick = (layer: number) => layer === T.arch || layer === T.loft || layer === T.slim || layer === T.blankBrick
/** How wide a tile is in metres, how many floors it holds, and how many windows and floors light up on their own. */
const TILE: Record<number, [number, number, number, number]> = {
  [T.spanish]: [4, 1, 2, 1], [T.deco]: [4, 1, 2, 1], [T.pair]: [3, 1, 2, 1], [T.long]: [3, 1, 2, 1], [T.slim]: [3, 1, 2, 1],
  [T.glass]: [24, 10, 16, 10], [T.ribbon]: [21, 8, 14, 8], [T.grid]: [24, 6, 6, 6], [T.fins]: [32, 12, 16, 12], [T.office]: [36, 12, 12, 12], [T.slab]: [32, 12, 8, 12],
}
export const tile = (layer: number) => TILE[layer] ?? [3, 1, 1, 1]
const CELLS = Array.from({ length: 24 }, (_, i) => { const t = tile(i); return `vec2(${t[2]}.0, ${t[3]}.0)` }).join(', ')

const RAW = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' } as const
/** Opens a sheet of 6 x 4 tiles. Each one becomes a layer of an array texture, so it can repeat on its own. */
async function sheet(url: string) {
  // Not .blob(): Chrome fails on that when the preload of a big file is still on its way
  const file = new Blob([await (await fetch(url)).arrayBuffer()], { type: 'image/webp' })
  return createImageBitmap(file, RAW)
}
function layers(data: Uint8Array | null, n: number, color: boolean) {
  const t = new DataArrayTexture(data, n, n, 24)
  t.wrapS = t.wrapT = RepeatWrapping
  t.minFilter = LinearMipmapLinearFilter
  t.magFilter = LinearFilter
  t.generateMipmaps = true
  t.anisotropy = 16
  if (color) t.colorSpace = SRGBColorSpace
  t.needsUpdate = true
  return t
}
/** A quarter of the full picture, enough for the first look down the street. */
async function draft(url: string, color: boolean) {
  const image = await sheet(url), n = image.width / 6, size = n * n * 4, data = new Uint8Array(size * 24)
  // Reading pixels back through WebGL keeps the hidden color under transparent ones, which a 2D canvas would lose
  const gl = document.createElement('canvas').getContext('webgl2')!, tex = gl.createTexture(), fbo = gl.createFramebuffer()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
  for (let i = 0; i < 24; i++) gl.readPixels((i % 6) * n, Math.floor(i / 6) * n, n, n, gl.RGBA, gl.UNSIGNED_BYTE, data.subarray(i * size, (i + 1) * size))
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  image.close()
  return { value: layers(data, n, color) }
}
/** Swaps the drafts for the full pictures while the visitor is already driving. One tile per frame goes straight to the graphics card. */
export async function sharpenFacades(base: string, [color, shape]: Facades, renderer: WebGLRenderer, pause: () => Promise<boolean>) {
  const gl = renderer.getContext() as WebGL2RenderingContext, { state, properties } = renderer, full: DataArrayTexture[] = []
  const sheets = ['color', 'shape'].map((name) => sheet(`${base}textures/facade-${name}.webp`))
  for (const [k, job] of sheets.entries()) {
    const image = await job, n = image.width / 6, t = layers(null, n, k === 0)
    if (!await pause()) return
    // Only makes room. Three.js would send all layers at once.
    t.source.dataReady = false
    renderer.initTexture(t)
    const { __webglTexture: tex } = properties.get(t) as { __webglTexture: WebGLTexture }
    const bind = () => state.bindTexture(gl.TEXTURE_2D_ARRAY, tex)
    for (let i = 0; i < 24; i++) {
      const one = await createImageBitmap(image, (i % 6) * n, Math.floor(i / 6) * n, n, n, RAW)
      if (!await pause()) return
      bind()
      state.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
      state.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
      state.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, n, n, 1, gl.RGBA, gl.UNSIGNED_BYTE, one)
      one.close()
    }
    if (!await pause()) return
    bind()
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
    state.unbindTexture()
    image.close()
    full.push(t)
  }
  if (!await pause()) return;
  [color, shape].forEach((u, k) => { const old = u.value; u.value = full[k]; old.dispose() })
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
export const loadFacades = async (base: string) => Promise.all([draft(`${base}textures/facade-color-small.webp`, true), draft(`${base}textures/facade-shape-small.webp`, false), shapes(`${base}models/relief.bin`)])
export type Facades = Awaited<ReturnType<typeof loadFacades>>

/** How far windows have depth, and how deep. */
const FAR = 100, DEEP = 0.25, STEP = 10
/** Cosines: how far the camera turns before the windows are picked again, and how far to the side they are picked. */
const TURN = 0.97, WIDE = 0.31

export function facadeMaterial([color, shape]: Facades, air = 1, deep = false) {
  return world(new MeshStandardMaterial(), `facade${air}${deep}`, {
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
      vec4 facade; vec4 relief; float pane, room, photo;`,
    // aFace is (tiles across, tiles up from the pavement, layer, building number)
    albedo: /* glsl */ `
      vec2 fuv = vec2(vF.x, -vF.y);
      float layer = floor(vF.z + 0.5);
      relief = texture(tShape, vec3(fuv, layer));
      facade = texture(tColor, vec3(fuv, layer));
      pane = smoothstep(0.75, 1.0, facade.a); room = smoothstep(0.3, 0.5, facade.a);
      photo = step(9.5, layer) * step(layer, 15.5);
      if (vSide < 0.6) { pane = 0.0; room = 0.0; }
      vec3 fn = normalize(vNw), right = vec3(fn.z, 0.0, -fn.x), eyeW = normalize(vW - cameraPosition);
      if (pane > 0.5 && photo < 0.5) {
        // The room lies behind the wall: look at it from where the eye is
        vec2 slip = vec2(dot(eyeW, right), eyeW.y) / max(-dot(eyeW, fn), 0.25) * (layer > 15.5 ? 0.11 : 0.05);
        vec4 deep = textureGrad(tColor, vec3(fuv + clamp(vec2(slip.x, -slip.y), -0.14, 0.14), layer), dFdx(fuv), dFdy(fuv));
        if (deep.a > 0.4) facade.rgb = deep.rgb;
      }
      vec3 wall = facade.rgb * mix(vec3(1.0), vT * 1.3, smoothstep(0.6, 1.0, relief.a));
      // Window frames have a color of their own in every building
      float paint = hash(vec2(floor(vF.w + 0.5), 7.0)), frame = 1.0 - smoothstep(0.1, 0.4, abs(relief.a - 0.5));
      wall *= mix(vec3(1.0), paint < 0.45 ? vec3(1.5, 1.45, 1.35) : paint < 0.8 ? vec3(0.1, 0.1, 0.11) : vec3(0.13, 0.25, 0.22), frame);
      // Streets leave their mark low on the walls and under the roof
      float grime = texture2D(tNoise, vec2(vF.x * 0.6 + vF.w * 0.37, vW.y * 0.07)).r;
      wall *= 0.8 + 0.34 * grime * smoothstep(-0.4, 1.4, vW.y);
      diffuseColor.rgb = mix(wall, mix(vec3(0.32, 0.37, 0.4), facade.rgb * 1.6 * (0.6 + 0.5 * vT) + vec3(0.05, 0.065, 0.08), photo), pane);
      diffuseColor.rgb = mix(diffuseColor.rgb, facade.rgb, room * (1.0 - pane) * (1.0 - photo));`,
    surface: 'roughnessFactor = mix(relief.b, 0.045, pane); metalnessFactor = pane * 0.42 + (relief.b > 0.4 && relief.b < 0.5 ? 0.5 : 0.0);',
    normal: /* glsl */ `
      vec2 bend = (relief.rg * 2.0 - 1.0) * (1.0 - pane);
      // Old glass is never quite flat
      bend += pane * (texture2D(tNoise, vW.xy * 0.05 + vW.z * 0.05 + vF.w).rg - 0.5) * 0.035;
      if (vSide > 0.6) N = normalize(fn * sqrt(max(0.05, 1.0 - dot(bend, bend))) + right * bend.x + vec3(0.0, bend.y, 0.0));
      normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);`,
    light: /* glsl */ `
      reflectedLight.indirectDiffuse *= 0.5 + 0.5 * smoothstep(0.0, 9.0, vW.y);
      reflectedLight.directDiffuse *= 1.0 - pane;
      reflectedLight.indirectDiffuse *= 1.0 - pane;
      float shopfront = step(15.5, layer), own = hash(floor(vF.xy * CELLS[int(layer)]) + floor(vF.w * 100.0 + 0.5) * 0.071);
      float on = shopfront > 0.5 ? 1.0 : step(0.56, own);
      vec3 inside = facade.rgb * (shopfront > 0.5 ? 1.0 : 0.4 + own) * mix(shopfront > 0.5 ? 0.42 : 0.16, on * 1.05 + 0.015, smoothstep(0.02, 0.5, uNight));
      // At night every lit room has its own lamp, brightest near the ceiling
      vec3 lamp = mix(vec3(1.0, 0.62, 0.3), vec3(0.75, 0.86, 1.0), step(0.86, fract(own * 17.0))) * (0.25 + 0.75 * fract(own * 7.0));
      if (photo > 0.5) inside = (facade.rgb * 0.8 + 0.12) * lamp * 0.85 * on * (0.55 + 0.45 * fract(vF.y * CELLS[int(layer)].y)) * smoothstep(0.02, 0.5, uNight);
      else if (shopfront < 0.5) inside *= mix(vec3(1.0), lamp * 1.15, smoothstep(0.02, 0.5, uNight));
      totalEmissiveRadiance += inside * room;`,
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
const INKS = ['#fff6e2', '#ffd36b', '#ffffff', '#ffe9c9']
const COLUMNS = 4, ROWS_ = NAMES.length / COLUMNS

const nameSheet = () => canvas(2048, 1024, (c) => {
  const w = 2048 / COLUMNS, h = 1024 / ROWS_
  c.textAlign = 'center'
  NAMES.forEach((name, i) => {
    const x = (i % COLUMNS) * w, y = Math.floor(i / COLUMNS) * h
    c.fillStyle = ['#17362f', '#1c1d22', '#7e1d18', '#1f3355', '#5b3218', '#33213f'][i % 6]
    c.fillRect(x, y, w, h)
    c.fillStyle = INKS[i % INKS.length]
    fitText(c, name, x + w / 2, y + h * 0.7, w - 56, 78, [800, 650, 850, 500][i % 4])
  })
})

class Names {
  private readonly p: number[] = []
  private readonly n: number[] = []
  private readonly uv: number[] = []
  private readonly index: number[] = []
  add(x: number, y: number, z: number, nx: number, nz: number, w: number, h: number, name: number) {
    const v = this.p.length / 3, rx = nz, rz = -nx, u = (name % COLUMNS) / COLUMNS, t = 1 - Math.floor(name / COLUMNS) / ROWS_
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      this.p.push(x + (rx * a * w) / 2, y + (b * h) / 2, z + (rz * a * w) / 2)
      this.n.push(nx, 0, nz)
      this.uv.push(u + ((a + 1) / 2) / COLUMNS, t - (1 - (b + 1) / 2) / ROWS_)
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

/** Sun-bleached stucco: mostly white, cream and sand, now and then a pink or a turquoise one. */
const PAINT = ['#f2ead9', '#efe3cf', '#f5f1e8', '#e9d9bd', '#dcc39f', '#f3efe6', '#e3b79a', '#d99f86', '#efd3c4', '#b9d0cb', '#cfd6cf', '#ead9b0', '#c9b79c', '#f0c9b8']
/** Towers are photos of dark facades. These bring them up to the pale concrete and bronze glass of downtown. */
const STONE = [[1.7, 1.6, 1.42], [1.35, 1.32, 1.28], [1.9, 1.86, 1.76], [1.45, 1.22, 1.0], [1.15, 1.3, 1.42]]
const AWNING = ['#8a2620', '#1f4a3f', '#27406b', '#b5762a', '#2a2a2e', '#7a3f5c']

interface Side { north: boolean; south: boolean; east: boolean; west: boolean }

export function createBuildings(facades: Facades, solids: Rect[], houses: House[]) {
  const rand = seeded(20413), group = new Group(), relief = new Relief(), material = facadeMaterial(facades), names = printed(nameSheet(), 0.9)
  const cells = new Map<string, { walls: Walls; trim: Builder; names: Names; named: boolean }>()
  const cell = (x: number, z: number) => {
    const key = `${Math.floor(x / 80)}|${Math.floor(z / 100)}`
    if (!cells.has(key)) cells.set(key, { walls: new Walls(), trim: new Builder(), names: new Names(), named: false })
    return cells.get(key)!
  }
  const rgb = (hex: string) => { const v = parseInt(hex.slice(1), 16); return [v >> 16, (v >> 8) & 255, v & 255].map((c) => (c / 255) ** 2.2) }
  let id = 0

  type Cell = ReturnType<typeof cell>
  /** The ground floor along a street, one shop next to the other. `at` finds a place along the wall. */
  const shopRow = (own: Cell, at: (k: number) => [number, number], w: number, n: number, nx: number, nz: number, brick: boolean, floors: number, tint: number[], id: number) => {
    const { walls, trim: b } = own
    // A row of shops: neighbors share a name when they are the same shop
    const closed = brick ? [T.shutter, T.garage] : [T.lobby]
    let shop = pick([T.cafe, T.clothes, T.market, T.diner, T.lobby], rand), left = 0
    for (let i = 0; i < n; i++) {
      if (!left--) { shop = pick([T.cafe, T.clothes, T.market, T.diner, T.cafe, T.clothes, floors > 1 ? T.lobby : T.market, ...closed], rand); left = rand() < 0.3 ? 1 : 0 }
      const [x0, z0] = at(i / n), [x1, z1] = at((i + 1) / n), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, wide = w / n
      walls.quad(x0, z0, x1, z1, 0, SHOP, 1, 1, shop, tint, id + i * 0.13, i)
      if (shop === T.lobby || shop === T.shutter || shop === T.garage) continue
      const name = Math.floor(rand() * NAMES.length)
      own.named = true
      own.names.add(mx + nx * 0.09, 3.46, mz + nz * 0.09, nx, nz, Math.min(3.6, wide * 0.72), 0.6, name)
      const yaw = Math.atan2(nx, nz)
      if (rand() < 0.42) {
        // A canvas awning: sloped top, short valance, thin arms
        const color = pick(AWNING, rand), half = wide / 2 - 0.35
        b.at(mx, 0, mz, yaw)
        const g = new BufferGeometry()
        const P = [[-half, 3.02, 0.03], [half, 3.02, 0.03], [half, 2.5, 1.25], [-half, 2.5, 1.25], [half, 2.26, 1.27], [-half, 2.26, 1.27]]
        g.setAttribute('position', new BufferAttribute(new Float32Array([0, 3, 2, 0, 2, 1, 3, 5, 4, 3, 4, 2, 0, 2, 3, 0, 1, 2, 3, 4, 5, 3, 2, 4].flatMap((k) => P[k])), 3))
        g.computeVertexNormals()
        b.add(g, color, { rough: 0.95 })
        for (const s of [-1, 1]) b.beam([s * half, 2.5, 1.22], [s * half, 2.62, 0.05], 0.015, '#222428')
      } else if (rand() < 0.3) {
        // A sign that sticks out over the pavement
        b.at(mx + nx * 0.62, 0, mz + nz * 0.62, yaw)
        b.box(-0.05, 0.05, 3.9, 4.75, -0.42, 0.42, '#1c1d22', { rough: 0.5 })
        b.home()
        for (const s of [-1, 1]) own.names.add(mx + nx * 0.62 + nz * s * 0.06, 4.32, mz + nz * 0.62 - nx * s * 0.06, nz * s, -nx * s, 0.8, 0.5, name)
      }
    }
    b.home()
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
    const hex = glassy ? '#a7a39c' : pick(PAINT, rand), tint = glassy ? pick(STONE, rand) : brick ? [1, 0.9 + rand() * 0.1, 0.84 + rand() * 0.14].map((c) => c * (0.7 + rand() * 0.25)) : rgb(hex)
    const top = SHOP + floors * FLOOR, plain = brick ? T.blankBrick : T.blank
    const sides: [number, number, number, number, boolean, number, number][] = [
      [r.x0, r.z1, r.x1, r.z1, street.south, 0, 1], [r.x1, r.z1, r.x1, r.z0, street.east, 1, 0],
      [r.x1, r.z0, r.x0, r.z0, street.north, 0, -1], [r.x0, r.z0, r.x0, r.z1, street.west, -1, 0],
    ]
    for (const [ax, az, bx, bz, open, nx, nz] of sides) {
      const w = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(w / FRONT)), [wide, storeys, columns] = tile(style)
      // Towers may stop after any window, everything else after a whole bay
      const bays = glassy ? Math.max(1, Math.round((w / wide) * columns)) / columns : Math.max(1, Math.round(w / wide)), flat = Math.max(1, Math.round(w / 3))
      const at = (k: number): [number, number] => [ax + (bx - ax) * k, az + (bz - az) * k]
      const full = open || glassy || rand() < 0.35, from = glassy ? Math.floor(rand() * columns) / columns : 0
      if (floors) {
        if (full) walls.quad(ax, az, bx, bz, SHOP, top, bays, floors / storeys, style, tint, id, from)
        else walls.quad(ax, az, bx, bz, SHOP, top, flat, floors, plain, tint, id)
        if (open && full && !glassy) for (let i = 0; i < bays; i++) for (let k = 0; k < floors; k++) relief.add(...at(i / bays), ...at((i + 1) / bays), SHOP + k * FLOOR, FLOOR, style, tint, [i, k, style, id])
      }
      if (!open || !shops) { walls.quad(ax, az, bx, bz, 0, SHOP, glassy ? bays : flat, glassy ? SHOP / FLOOR / storeys : SHOP / FLOOR, glassy ? style : plain, tint, id); continue }
      shopRow(own, at, w, n, nx, nz, brick, floors, tint, id)
    }
    b.home()
    // Roof: parapet, cornice, gravel and the machines that keep the rooms cool
    const edge = brick ? '#9a8a78' : glassy ? '#8d8a85' : hex, hang = glassy ? 0.05 : 0.34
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
    const brick = isBrick(style), glassy = isTower(style), hex = pick(PAINT, rand), [wide, storeys] = tile(style), plain = brick ? T.blankBrick : T.blank
    const tint = glassy ? pick(STONE, rand).map((v) => v * 1.6) : brick ? [1, 0.9 + rand() * 0.1, 0.84 + rand() * 0.14].map((c) => c * (0.7 + rand() * 0.25)) : rgb(hex), edge = brick ? '#9a8a78' : glassy ? '#8d8a85' : hex
    id++
    for (const w of h.walls) {
      const top = level(w.y1), low = level(w.y0), l = Math.hypot(w.bx - w.ax, w.bz - w.az), nx = -(w.bz - w.az) / l, nz = (w.bx - w.ax) / l
      if (top - low < 0.5) continue
      if (!w.front || l < 3) {
        // Nobody puts windows in a wall that touches the neighbors
        plainWall(walls, w, low, top, w.cut || (!glassy && l > 5 && rand() < 0.4) ? plain : style, tint, id)
        if (w.cut) solids.push({ x0: Math.min(w.ax, w.bx, w.ax - nx * 0.5), x1: Math.max(w.ax, w.bx, w.ax - nx * 0.5), z0: Math.min(w.az, w.bz, w.az - nz * 0.5), z1: Math.max(w.az, w.bz, w.az - nz * 0.5) })
        continue
      }
      solids.push({ x0: Math.min(w.ax, w.bx, w.ax - nx * 3), x1: Math.max(w.ax, w.bx, w.ax - nx * 3), z0: Math.min(w.az, w.bz, w.az - nz * 3), z1: Math.max(w.az, w.bz, w.az - nz * 3) })
      const at = (k: number): [number, number] => [w.ax + (w.bx - w.ax) * k, w.az + (w.bz - w.az) * k], floors = Math.round((top - SHOP) / FLOOR), yaw = Math.atan2(nx, nz)
      if (glassy) plainWall(walls, w, SHOP, top, style, tint, id)
      else if (floors) {
        const bays = Math.max(1, Math.round(l / wide))
        walls.quad(w.ax, w.az, w.bx, w.bz, SHOP, top, bays, floors / storeys, style, tint, id)
        // Real windows as high as anybody can make out their depth
        for (let i = 0; i < bays; i++) for (let k = 0; k < Math.min(floors, 7); k++) relief.add(...at(i / bays), ...at((i + 1) / bays), SHOP + k * FLOOR, FLOOR, style, tint, [i, k, style, id])
      }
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
      b.box(x - 1, x + 1, y, y + t, z - 0.8, z + 0.8, '#a9adb0', { rough: 0.5, metal: 0.4 })
      b.rod(x, y + t, z, 0.42, 0.14, '#4c5054', { rough: 0.6, metal: 0.4 }, 12)
      left--
    }
  }

  const LOW = [T.wide, T.pair, T.long, T.spanish, T.deco, T.arch, T.loft, T.slim, T.wide, T.spanish], TALL = [T.grid, T.glass, T.ribbon, T.fins, T.office, T.slab], OLD = [T.arch, T.loft, T.deco, T.slim, T.pair, T.long, T.arch, T.loft, T.deco, T.slab]
  /** Buildings shoulder to shoulder along a street. `north` lines run in z, the others in x. */
  const line = (north: boolean, face: number, out: number, from: number, to: number, depth: number, storeys: () => number) => {
    // Close up to the places that have to stay open, instead of leaving half a plot empty
    const lo = Math.min(face, face + out * depth), hi = Math.max(face, face + out * depth)
    for (const { r, tall } of CLEAR) {
      const [a, b, c, d] = north ? [r.x0, r.x1, r.z0, r.z1] : [r.z0, r.z1, r.x0, r.x1]
      if (!tall || a >= hi || b <= lo || c >= to || d <= from) continue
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
      if (north) building({ x0: near, x1: far, z0: s, z1: s + w - gap }, floors, style, { west: out > 0, east: out < 0, north: ends.first, south: ends.last })
      else building({ x0: s, x1: s + w - gap, z0: near, z1: far }, floors, style, { north: out > 0, south: out < 0, west: ends.first, east: ends.last })
      s += w
    }
  }
  const S = 15.2, low = () => Math.floor(rand() * 2.4)
  for (const h of houses) if (h.near) real(h)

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
    if (!c.walls.empty) group.add(c.walls.mesh(material))
    if (!c.trim.empty) group.add(c.trim.mesh())
    if (c.named) { const m = new Mesh(c.names.geometry(), names); m.receiveShadow = true; group.add(m) }
  }
  group.add(relief.build(facades).group)
  return { group, relief }
}
