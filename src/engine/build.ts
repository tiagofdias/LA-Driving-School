import {
  BoxGeometry, BufferAttribute, CanvasTexture, Color, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Quaternion, SRGBColorSpace, Texture, Vector3,
  type BufferGeometry, type Material,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { KERB } from './ground'
import { built, builtMany, world } from './materials'
import { picture } from './pictures'

/** Small seeded generator, so the city looks the same on every visit. */
export function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}
export type Rand = () => number
export const pick = <T>(list: readonly T[], rand: Rand): T => list[Math.floor(rand() * list.length) % list.length]

const UP = new Vector3(0, 1, 0)
export const place = (x: number, y: number, z: number, yaw = 0, sx = 1, sy = sx, sz = sx) =>
  new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromAxisAngle(UP, yaw), new Vector3(sx, sy, sz))

export function instanced(geometry: BufferGeometry, material: Material, matrices: Matrix4[]) {
  const mesh = new InstancedMesh(geometry, material === built ? builtMany : material, matrices.length)
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m))
  mesh.computeBoundingSphere()
  return mesh
}

export interface Finish { glow?: number; rough?: number; metal?: number }
const STEEL: Finish = { rough: 0.4, metal: 0.8 }

/** Collects simple shapes into one mesh. `at` moves everything that follows. */
export class Builder {
  private readonly parts: BufferGeometry[] = []
  private readonly matrix = new Matrix4()
  indoors = 0

  at(x: number, y: number, z: number, yaw = 0) { this.matrix.copy(place(x, y, z, yaw)); return this }
  home() { this.matrix.identity(); return this }

  add(g: BufferGeometry, color: string, finish: Finish | number = 0) {
    const f = typeof finish === 'number' ? { glow: finish } : finish
    const flat = g.index ? g.toNonIndexed() : g, n = flat.getAttribute('position').count
    const c = new Color(color), rgb = new Float32Array(n * 3), fx = new Float32Array(n * 4)
    for (let i = 0; i < n; i++) { rgb.set([c.r, c.g, c.b], i * 3); fx.set([f.glow ?? 0, this.indoors, f.rough ?? 0.75, f.metal ?? 0], i * 4) }
    flat.deleteAttribute('uv')
    flat.setAttribute('aColor', new BufferAttribute(rgb, 3))
    flat.setAttribute('aFx', new BufferAttribute(fx, 4))
    flat.applyMatrix4(this.matrix)
    this.parts.push(flat)
  }
  /** A box by its limits: x0, x1, y0, y1, z0, z1. */
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, color: string, finish: Finish | number = 0) {
    this.add(new BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), color, finish)
  }
  /** An upright post, or a rod between two points when `to` is given. */
  rod(x: number, y: number, z: number, r: number, h: number, color: string, finish: Finish | number = STEEL, sides = 8, top = r) {
    this.add(new CylinderGeometry(top, r, h, sides).translate(x, y + h / 2, z), color, finish)
  }
  beam(a: [number, number, number], b: [number, number, number], r: number, color: string, finish: Finish | number = STEEL, sides = 6) {
    const A = new Vector3(...a), d = new Vector3(...b).sub(A), l = d.length()
    const m = new Matrix4().compose(A.addScaledVector(d, 0.5), new Quaternion().setFromUnitVectors(UP, d.normalize()), new Vector3(1, 1, 1))
    this.add(new CylinderGeometry(r, r, l, sides).applyMatrix4(m), color, finish)
  }
  get empty() { return !this.parts.length }
  mesh(material: Material = built) {
    const m = new Mesh(mergeGeometries(this.parts), material)
    m.castShadow = m.receiveShadow = true
    return m
  }
}

/** Everything small is merged per stretch of street, so what lies behind the camera costs nothing. */
export class Chunks {
  private readonly cells = new Map<string, Builder>()
  at(x: number, z: number, yaw = 0, y = KERB) {
    const key = `${Math.floor((x + 80) / 160)}|${Math.floor(z / 130)}`
    let b = this.cells.get(key)
    if (!b) this.cells.set(key, b = new Builder())
    return b.at(x, y, z, yaw)
  }
  group() { const g = new Group(); for (const b of this.cells.values()) if (!b.empty) g.add(b.mesh()); return g }
}

/** A picture that is opened away from the game, so that it costs nothing until it goes to the graphics card. */
export async function photo(name: string) {
  const t = new Texture(await picture(await (await fetch(`${import.meta.env.BASE_URL}textures/${name}.webp`)).arrayBuffer(), 'image/webp', true))
  t.flipY = false
  t.needsUpdate = true
  return t
}
/** A photo of something painted: see scripts/build-paint.mjs. */
export async function painting(name: string) {
  const t = await photo(name)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 8
  return t
}

let rested = 0
/** The next picture. A window nobody looks at gets hardly any, and the city should still be ready when they come back. */
export const nextFrame = () => new Promise<void>((done) => { requestAnimationFrame(() => done()); setTimeout(done, 60) })
/**
 * Big things are built a little in every frame while the visitor drives by. Ask for a breath between two steps:
 * nothing happens until this frame has given a few milliseconds, then the work goes on in the next one.
 */
export async function breathe(ms = 4) {
  if (performance.now() - rested < ms) return
  await nextFrame()
  rested = performance.now()
}

/** The same idea for things drawn many times. */
export function scattered(list: Matrix4[], make: (cell: Matrix4[]) => (Mesh | InstancedMesh)[]) {
  const cells = new Map<string, Matrix4[]>(), group = new Group()
  for (const m of list) {
    const key = `${Math.floor((m.elements[12] + 80) / 160)}|${Math.floor(m.elements[14] / 100)}`
    cells.set(key, [...(cells.get(key) ?? []), m])
  }
  for (const cell of cells.values()) for (const m of make(cell)) { m.castShadow = m.receiveShadow = true; group.add(m) }
  return group
}

/* ------------------------------------------------------------ painted signs */

export function canvas(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  draw(el.getContext('2d')!)
  const t = new CanvasTexture(el)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 8
  return t
}
export const FONT = '"Overpass Variable", Overpass, sans-serif'

export function wrapText(c: CanvasRenderingContext2D, text: string, width: number) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const next = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word
    if (c.measureText(next).width > width && lines[lines.length - 1]) lines.push(word)
    else lines[lines.length - 1] = next
  }
  return lines
}

/** Draws one line of text and makes it smaller until it fits. Nothing painted in the city may run off its sign. */
export function fitText(c: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, size: number, weight = 800) {
  do c.font = `${weight} ${size}px ${FONT}`
  while (c.measureText(text).width > width && (size -= 2) > 10)
  c.fillText(text, x, y)
  return size
}

/** A printed surface outdoors. `lit` is how brightly it shines once the lamps are on. */
export const printed = (map: Texture, lit: number) => world(new MeshStandardMaterial({ map, roughness: 0.55 }), 'printed', {
  uniforms: { uLit: { value: lit } }, head: 'uniform float uLit;',
  light: 'totalEmissiveRadiance += diffuseColor.rgb * uLit * uNight;',
})
