import { BoxGeometry, BufferAttribute, Color, CylinderGeometry, Matrix4, Mesh, MeshStandardMaterial, Quaternion, Vector3, type BufferGeometry, type DataArrayTexture } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { place } from './build'
import { world } from './materials'

/** Tiles of west.webp, in the order of scripts/build-west.py. */
export const W = {
  grey: 0, clap: 1, pale: 2, blue: 3, green: 4, red: 5, logs: 6, dark: 7, slate: 8, raw: 9, painted: 10, worn: 11, dirt: 12, stones: 13, sand: 14, cliff: 15, none: 16,
} as const
export type Wood = (typeof W)[keyof typeof W]
/** Metres that one tile covers. */
const SIZE = [2, 1.15, 1.8, 1.5, 1.4, 2.2, 2.6, 2.2, 1.5, 2.4, 2.2, 1.7, 2, 2, 2, 4, 1]
/** Boards of these run upwards in the picture. */
const UPRIGHT = new Set<number>([W.grey, W.dark, W.slate, W.painted, W.worn])

export interface Look { tint?: string; /** Turns the boards by a quarter. */ turn?: boolean; rough?: number; metal?: number; glow?: number }
const UP = new Vector3(0, 1, 0), WHITE = '#ffffff'

/** Collects beams and boards into one mesh, with the grain running along them. */
export class Timber {
  private readonly parts: BufferGeometry[] = []
  private readonly matrix = new Matrix4()
  /** Which sheet it is cut from: how much each tile covers, and which ones have their boards upright. */
  constructor(private readonly sizes: readonly number[] = SIZE, private readonly upright: ReadonlySet<number> = UPRIGHT) {}
  at(x: number, y: number, z: number, yaw = 0) { this.matrix.copy(place(x, y, z, yaw)); return this }

  add(g: BufferGeometry, wood: number, { tint = WHITE, turn = false, rough = 0.85, metal = 0, glow = 0 }: Look = {}) {
    const flat = g.index ? g.toNonIndexed() : g, pos = flat.getAttribute('position'), nor = flat.getAttribute('normal'), n = pos.count
    const c = new Color(tint), rgb = new Float32Array(n * 3), fx = new Float32Array(n * 4), uv = new Float32Array(n * 2), s = 1 / (this.sizes[wood] ?? 1)
    // A little offset per part, so that no two boards look the same
    const du = (this.parts.length * 0.37) % 1, dv = (this.parts.length * 0.61) % 1
    for (let i = 0; i < n; i += 3) {
      const ax = Math.abs(nor.getX(i)), ay = Math.abs(nor.getY(i)), az = Math.abs(nor.getZ(i))
      for (let k = i; k < i + 3; k++) {
        let u: number, v: number
        if (ay > ax && ay > az) { u = pos.getX(k); v = pos.getZ(k) } else if (ax > az) { u = pos.getZ(k); v = pos.getY(k) } else { u = pos.getX(k); v = pos.getY(k) }
        if (turn) [u, v] = [v, u]
        uv.set([u * s + du, v * s + dv], k * 2)
        rgb.set([c.r, c.g, c.b], k * 3)
        fx.set([glow, wood, rough, metal], k * 4)
      }
    }
    flat.setAttribute('uv', new BufferAttribute(uv, 2))
    flat.setAttribute('aColor', new BufferAttribute(rgb, 3))
    flat.setAttribute('aFx', new BufferAttribute(fx, 4))
    flat.applyMatrix4(this.matrix)
    this.parts.push(flat)
  }
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, wood: number, look?: Look) {
    this.add(new BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), wood, look)
  }
  /** A beam between two points. `w` and `h` are its two sides. The grain follows it. */
  beam(a: [number, number, number], b: [number, number, number], w: number, wood: number, look: Look = {}, h = w) {
    const A = new Vector3(...a), d = new Vector3(...b).sub(A), l = d.length()
    const g = new BoxGeometry(w, l, h)
    this.tilted(g, new Matrix4().compose(A.addScaledVector(d, 0.5), new Quaternion().setFromUnitVectors(UP, d.normalize()), new Vector3(1, 1, 1)), wood, { ...look, turn: !this.upright.has(wood) })
  }
  rod(x: number, y: number, z: number, r: number, h: number, wood: number, look: Look = {}, sides = 10, top = r) {
    this.add(new CylinderGeometry(top, r, h, sides).translate(x, y + h / 2, z), wood, { ...look, turn: !this.upright.has(wood) })
  }
  /** Gives a part its grain first and turns it afterwards. */
  tilted(g: BufferGeometry, by: Matrix4, wood: number, look?: Look) {
    const was = this.matrix.clone()
    this.matrix.multiply(by)
    this.add(g, wood, look)
    this.matrix.copy(was)
  }
  mesh(material: MeshStandardMaterial) {
    const m = new Mesh(mergeGeometries(this.parts), material)
    m.castShadow = m.receiveShadow = true
    return m
  }
}

/** Relief from a height, as in three.js bump mapping. `slope` is how much the height changes along both directions of `uv`, in metres. */
export const BUMP = /* glsl */ `
  vec3 bumped(vec3 n, vec3 at, vec2 slope, vec2 uv) {
    vec3 sx = dFdx(at), sy = dFdy(at), r1 = cross(sy, n), r2 = cross(n, sx);
    float det = dot(sx, r1);
    vec3 g = sign(det) * (dot(slope, dFdx(uv)) * r1 + dot(slope, dFdy(uv)) * r2);
    return normalize(abs(det) * n - g);
  }`

export const timber = (sheet: { value: DataArrayTexture }) => world(new MeshStandardMaterial({ roughness: 0.85 }), 'timber', {
  uniforms: { tWest: sheet },
  both: 'varying vec3 vC; varying vec4 vFx; varying vec2 vBoard;',
  vertexHead: 'attribute vec3 aColor; attribute vec4 aFx;',
  vertex: 'vC = aColor; vFx = aFx; vBoard = uv;',
  head: `precision highp sampler2DArray; uniform sampler2DArray tWest; float high; vec2 slope; ${BUMP}`,
  albedo: /* glsl */ `
    float worn = texture2D(tNoise, vW.xz * 0.09 + vW.y * vec2(0.05, 0.11)).r;
    if (vFx.y < 15.5) {
      vec4 board = texture(tWest, vec3(vBoard, floor(vFx.y + 0.5)));
      high = board.a;
      const float E = 0.004; float leaf = floor(vFx.y + 0.5);
      slope = (vec2(texture(tWest, vec3(vBoard + vec2(E, 0.0), leaf)).a, texture(tWest, vec3(vBoard + vec2(0.0, E), leaf)).a) - high) / E;
      diffuseColor.rgb = board.rgb * vC * (0.8 + 0.4 * worn);
    } else { high = 0.0; diffuseColor.rgb = vC * (0.85 + 0.3 * worn); }
    // The street is made of dust, and so is the lower end of everything next to it
    if (vFx.x < 0.01) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.47, 0.29, 0.155), 0.72 * smoothstep(1.1, 0.0, vW.y - 0.5 * worn) * (1.0 - 0.5 * vFx.w));`,
  surface: 'roughnessFactor = vFx.z; metalnessFactor = vFx.w;',
  normal: 'if (vFx.y < 15.5) { float far = length(vViewPosition); normal = bumped(normal, -vViewPosition, slope * 0.022 * smoothstep(60.0, 12.0, far), vBoard); N = inverseTransformDirection(normal, viewMatrix); }',
  light: 'reflectedLight.indirectDiffuse *= (0.6 + 0.4 * smoothstep(0.0, 5.0, vW.y)) * (vFx.y < 15.5 ? 0.55 + 0.6 * high : 1.0); totalEmissiveRadiance += vC * vFx.x;',
})
