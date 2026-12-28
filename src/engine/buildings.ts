import {
  BufferAttribute, BufferGeometry, DataArrayTexture, Group, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace,
} from 'three'
import { Builder, canvas, fitText, pick, printed, seeded } from './build'
import { BLOCK_X, BLOCK_Z, BOARDS, CLEAR, NORTH, type Rect } from './map'
import { world } from './materials'

/* ----------------------------------------------------------------- facades */

/** Tiles of the facade sheet: eight upper floors, two blank walls, six shop fronts. */
export const T = { stucco: 0, french: 1, brick: 2, ribbon: 3, curtain: 4, deco: 5, spanish: 6, grid: 7, blank: 8, blankBrick: 9, cafe: 10, clothes: 11, market: 12, shutter: 13, lobby: 14, diner: 15 }
export const FLOOR = 3.3, SHOP = 4.2, BAY = 4, FRONT = 5

/** Cuts a sheet of 4 x 4 tiles into the layers of an array texture, so every tile can repeat on its own. */
async function sheet(url: string, color: boolean) {
  const image = await createImageBitmap(await (await fetch(url)).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
  const n = image.width / 4, data = new Uint8Array(n * n * 4 * 16)
  // Reading pixels back through WebGL keeps the hidden color under transparent ones, which a 2D canvas would lose
  const gl = document.createElement('canvas').getContext('webgl2')!, tex = gl.createTexture(), fbo = gl.createFramebuffer()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
  const part = new Uint8Array(n * n * 4)
  for (let i = 0; i < 16; i++) {
    gl.readPixels((i % 4) * n, Math.floor(i / 4) * n, n, n, gl.RGBA, gl.UNSIGNED_BYTE, part)
    data.set(part, i * n * n * 4)
  }
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  image.close()
  const t = new DataArrayTexture(data, n, n, 16)
  t.wrapS = t.wrapT = RepeatWrapping
  t.minFilter = LinearMipmapLinearFilter
  t.magFilter = LinearFilter
  t.generateMipmaps = true
  t.anisotropy = 8
  if (color) t.colorSpace = SRGBColorSpace
  t.needsUpdate = true
  return t
}
export const loadFacades = async (base: string) => Promise.all([sheet(`${base}textures/facade-color.webp`, true), sheet(`${base}textures/facade-shape.webp`, false)])
export type Facades = Awaited<ReturnType<typeof loadFacades>>

export function facadeMaterial([color, shape]: Facades, air = 1) {
  return world(new MeshStandardMaterial(), `facade${air}`, {
    air,
    uniforms: { tColor: { value: color }, tShape: { value: shape } },
    both: 'varying vec3 vT; varying vec4 vF; varying vec3 vNw;',
    vertexHead: 'attribute vec3 aTint; attribute vec4 aFace;',
    vertex: 'vT = aTint; vF = aFace; vNw = normal;',
    head: /* glsl */ `
      uniform highp sampler2DArray tColor, tShape;
      vec4 facade; vec4 relief; float pane, room;`,
    // aFace is (tiles across, tiles up from the pavement, layer, building number)
    albedo: /* glsl */ `
      vec2 fuv = vec2(vF.x, -vF.y);
      float layer = floor(vF.z + 0.5);
      relief = texture(tShape, vec3(fuv, layer));
      facade = texture(tColor, vec3(fuv, layer));
      pane = smoothstep(0.75, 1.0, facade.a); room = smoothstep(0.3, 0.5, facade.a);
      vec3 fn = normalize(vNw), right = vec3(fn.z, 0.0, -fn.x), eyeW = normalize(vW - cameraPosition);
      if (pane > 0.5) {
        // The room lies behind the wall: look at it from where the eye is
        vec2 slip = vec2(dot(eyeW, right), eyeW.y) / max(-dot(eyeW, fn), 0.25) * (layer > 9.5 ? 0.11 : 0.05);
        vec4 deep = textureGrad(tColor, vec3(fuv + clamp(vec2(slip.x, -slip.y), -0.14, 0.14), layer), dFdx(fuv), dFdy(fuv));
        if (deep.a > 0.4) facade.rgb = deep.rgb;
      }
      vec3 wall = facade.rgb * mix(vec3(1.0), vT * 1.3, relief.a);
      // Streets leave their mark low on the walls and under the roof
      float grime = texture2D(tNoise, vec2(vF.x * 0.6 + vF.w * 0.37, vW.y * 0.07)).r;
      wall *= 0.8 + 0.34 * grime * smoothstep(-0.4, 1.4, vW.y);
      diffuseColor.rgb = mix(wall, vec3(0.32, 0.37, 0.4), pane);
      diffuseColor.rgb = mix(diffuseColor.rgb, facade.rgb, room * (1.0 - pane));`,
    surface: 'roughnessFactor = mix(relief.b, 0.045, pane); metalnessFactor = pane * 0.42 + (relief.b > 0.4 && relief.b < 0.5 ? 0.5 : 0.0);',
    normal: /* glsl */ `
      vec2 bend = (relief.rg * 2.0 - 1.0) * (1.0 - pane);
      // Old glass is never quite flat
      bend += pane * (texture2D(tNoise, vW.xy * 0.05 + vW.z * 0.05 + vF.w).rg - 0.5) * 0.035;
      N = normalize(fn * sqrt(max(0.05, 1.0 - dot(bend, bend))) + right * bend.x + vec3(0.0, bend.y, 0.0));
      normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);`,
    light: /* glsl */ `
      reflectedLight.indirectDiffuse *= 0.5 + 0.5 * smoothstep(0.0, 9.0, vW.y);
      reflectedLight.directDiffuse *= 1.0 - pane;
      reflectedLight.indirectDiffuse *= 1.0 - pane;
      float shopfront = step(9.5, layer), own = hash(floor(vec2(vF.x * (shopfront > 0.5 ? 1.0 : 2.0), vF.y)) + floor(vF.w * 100.0 + 0.5) * 0.071);
      float on = shopfront > 0.5 ? 1.0 : step(0.56, own);
      vec3 inside = facade.rgb * (shopfront > 0.5 ? 1.0 : 0.4 + own) * mix(shopfront > 0.5 ? 0.42 : 0.16, on * 1.05 + 0.015, smoothstep(0.02, 0.5, uNight));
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
  quad(ax: number, az: number, bx: number, bz: number, y0: number, y1: number, across: number, up: number, layer: number, tint: number[], id: number, from = 0) {
    const l = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / l, nz = (bx - ax) / l, v = this.p.length / 3
    this.p.push(ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y1, az)
    for (const [u, w] of [[from, 0], [from + across, 0], [from + across, up], [from, up]]) { this.n.push(nx, 0, nz); this.tint.push(...tint); this.face.push(u, w, layer, id) }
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

const PAINT = ['#efe3cf', '#e7cba9', '#dba98a', '#f3efe6', '#c98f78', '#cfd6cf', '#e9d7b4', '#b9c6cc', '#d8b7a6', '#f0dcd0', '#a9b8a6']
const STONE = ['#cfcac0', '#b9b5ad', '#dcd6ca', '#a7a39c']
const AWNING = ['#8a2620', '#1f4a3f', '#27406b', '#b5762a', '#2a2a2e', '#7a3f5c']

interface Side { north: boolean; south: boolean; east: boolean; west: boolean }

export function createBuildings(facades: Facades, solids: Rect[]) {
  const rand = seeded(20413), group = new Group(), material = facadeMaterial(facades), names = printed(nameSheet(), 0.9)
  const cells = new Map<string, { walls: Walls; trim: Builder; names: Names; named: boolean }>()
  const cell = (x: number, z: number) => {
    const key = `${Math.floor(x / 80)}|${Math.floor(z / 100)}`
    if (!cells.has(key)) cells.set(key, { walls: new Walls(), trim: new Builder(), names: new Names(), named: false })
    return cells.get(key)!
  }
  const rgb = (hex: string) => { const v = parseInt(hex.slice(1), 16); return [v >> 16, (v >> 8) & 255, v & 255].map((c) => (c / 255) ** 2.2) }
  let id = 0

  /** One building. `street` says which sides people see up close; those get shops and real windows. */
  const building = (r: Rect, floors: number, style: number, street: Side, shops = true) => {
    const meets = (c: Rect) => r.x1 > c.x0 && r.x0 < c.x1 && r.z1 > c.z0 && r.z0 < c.z1
    if (CLEAR.some((c) => c.tall && meets(c.r))) return
    // A billboard needs a low roof to stand on
    if (BOARDS.some((c) => meets({ x0: c.x - 8, x1: c.x + 8, z0: c.z - 7, z1: c.z + 22 }))) floors = 0
    const own = cell((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2), { walls, trim: b } = own
    id++
    solids.push(r)
    const brick = style === T.brick, glassy = style === T.curtain || style === T.ribbon || style === T.grid
    const hex = glassy ? pick(STONE, rand) : pick(PAINT, rand), tint = brick ? [1, 0.92, 0.86].map((c) => c * (0.72 + rand() * 0.2)) : rgb(hex)
    const top = SHOP + floors * FLOOR, plain = brick ? T.blankBrick : T.blank
    const sides: [number, number, number, number, boolean, number, number][] = [
      [r.x0, r.z1, r.x1, r.z1, street.south, 0, 1], [r.x1, r.z1, r.x1, r.z0, street.east, 1, 0],
      [r.x1, r.z0, r.x0, r.z0, street.north, 0, -1], [r.x0, r.z0, r.x0, r.z1, street.west, -1, 0],
    ]
    for (const [ax, az, bx, bz, open, nx, nz] of sides) {
      const w = Math.hypot(bx - ax, bz - az), bays = Math.max(1, Math.round(w / BAY)), n = Math.max(1, Math.round(w / FRONT))
      const at = (k: number): [number, number] => [ax + (bx - ax) * k, az + (bz - az) * k]
      if (floors) walls.quad(ax, az, bx, bz, SHOP, top, bays, floors, open || glassy || rand() < 0.35 ? style : plain, tint, id)
      if (!open || !shops) { walls.quad(ax, az, bx, bz, 0, SHOP, bays, SHOP / FLOOR, glassy && open ? style : plain, tint, id); continue }
      // A row of shops: neighbors share a name when they are the same shop
      let shop = pick([T.cafe, T.clothes, T.market, T.diner, T.lobby, T.shutter], rand), left = 0
      for (let i = 0; i < n; i++) {
        if (!left--) { shop = pick([T.cafe, T.clothes, T.market, T.diner, T.cafe, T.clothes, floors > 1 ? T.lobby : T.market, T.shutter], rand); left = rand() < 0.3 ? 1 : 0 }
        const [x0, z0] = at(i / n), [x1, z1] = at((i + 1) / n), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, wide = w / n
        walls.quad(x0, z0, x1, z1, 0, SHOP, 1, 1, shop, shop === T.shutter && !brick ? [1, 0.95, 0.9] : tint, id + i * 0.13, i)
        if (shop === T.lobby || shop === T.shutter) continue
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
    }
    b.home()
    // Roof: parapet, cornice, gravel and the machines that keep the rooms cool
    const edge = brick ? '#9a8a78' : glassy ? '#8d8a85' : hex, hang = glassy ? 0.05 : 0.16
    b.box(r.x0 - hang, r.x1 + hang, top - 0.02, top + 0.16, r.z0 - hang, r.z1 + hang, edge)
    if (!glassy && rand() < 0.7) b.box(r.x0 - 0.26, r.x1 + 0.26, top + 0.16, top + 0.3, r.z0 - 0.26, r.z1 + 0.26, edge)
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

  const LOW = [T.stucco, T.brick, T.spanish, T.deco, T.french], TALL = [T.grid, T.curtain, T.ribbon, T.deco]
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
  const low = () => Math.floor(rand() * 3.4), mid = () => 1 + Math.floor(rand() * 4), high = () => 3 + Math.floor(rand() * rand() * 12)
  const S = 15.2
  for (const c of [0, 1]) for (const k of [0, 1, 2]) {
    const x0 = (c - 1) * BLOCK_X, x1 = c * BLOCK_X, z1 = -BLOCK_Z * k, z0 = z1 - BLOCK_Z
    // The avenue sides run the whole block, the street sides fill in between
    line(true, x0 + S, 1, z0 + S, z1 - S, 14, c === 0 ? mid : low)
    line(true, x1 - S, -1, z0 + S, z1 - S, 14, c === 1 ? mid : low)
    line(false, z1 - S, -1, x0 + S + 16, x1 - S - 16, 13, mid)
    line(false, z0 + S, 1, x0 + S + 16, x1 - S - 16, 13, mid)
    for (let i = 0; i < 6; i++) {
      const w = 16 + rand() * 9, x = x0 + 56 + (i % 2) * 30 + rand() * 6, z = z1 - 48 - Math.floor(i / 2) * 38 - rand() * 8
      const f = c === 0 ? 5 + Math.floor(rand() * rand() * 16) : 2 + Math.floor(rand() * 5)
      building({ x0: x - w / 2, x1: x + w / 2, z0: z - w / 2, z1: z + w / 2 }, f, f > 5 ? pick(TALL, rand) : pick(LOW, rand), { north: true, south: true, east: true, west: true }, false)
    }
  }
  // Across the outer streets the city goes on
  for (const side of [-1, 1]) {
    const x = side * (BLOCK_X + S), z = side > 0 ? S : NORTH - S
    line(true, x, side, NORTH - 26, 26, 14, side < 0 ? high : mid)
    line(false, z, side, -BLOCK_X - 14, BLOCK_X + 14, 14, side > 0 ? high : low)
    line(true, x + side * 20, side, NORTH - 40, 40, 18, () => (side < 0 ? 6 : 3) + Math.floor(rand() * rand() * 14))
    if (side > 0) line(false, z + 20, side, -BLOCK_X - 30, BLOCK_X + 30, 18, () => 5 + Math.floor(rand() * 9))
  }

  for (const c of cells.values()) {
    if (!c.walls.empty) group.add(c.walls.mesh(material))
    if (!c.trim.empty) group.add(c.trim.mesh())
    if (c.named) { const m = new Mesh(c.names.geometry(), names); m.receiveShadow = true; group.add(m) }
  }
  return group
}
