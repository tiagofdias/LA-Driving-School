import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, DynamicDrawUsage, Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, Quaternion, ShaderMaterial, TorusGeometry, Vector3,
} from 'three'
import type { Assets, Role } from './assets'
import { breathe, Builder, canvas, FONT, pick, place, seeded } from './build'
import type { Era } from './era'
import type { P2 } from './map'
import { built, world } from './materials'
import type { People, Person } from './people'
import { corners, seenFrom, type Pose } from './physics'
import { COMMON, END, shared } from './shared'
import { palmTrees } from './street'

/** As far from the city as the Old West, on the other side. The boulevard runs north like the main avenue. */
const X = -3000, ROAD = 12.5, WALK = 18.5, WALL = 23

/* ------------------------------------------------------------------ towers */

/** x, z, width, height, depth, shape */
interface Tower { x: number; y: number; z: number; w: number; h: number; d: number; yaw: number; kind: number }
/** One unit wide, high and deep, standing on y = 0. */
function shapes() {
  const twist = (g: BufferGeometry, turn: number, thin: number) => {
    const p = g.getAttribute('position') as BufferAttribute
    for (let i = 0; i < p.count; i++) { const t = p.getY(i), a = t * turn, k = 1 - t * thin, x = p.getX(i) * k, z = p.getZ(i) * k; p.setXYZ(i, x * Math.cos(a) - z * Math.sin(a), t, x * Math.sin(a) + z * Math.cos(a)) }
    g.computeVertexNormals()
    return g
  }
  // A box with cut corners
  const c = 0.12, plan: P2[] = [[-0.5 + c, -0.5], [0.5 - c, -0.5], [0.5, -0.5 + c], [0.5, 0.5 - c], [0.5 - c, 0.5], [-0.5 + c, 0.5], [-0.5, 0.5 - c], [-0.5, -0.5 + c]], pos: number[] = []
  plan.forEach(([ax, az], i) => {
    const [bx, bz] = plan[(i + 1) % 8]
    pos.push(ax, 0, az, ax, 1, az, bx, 0, bz, bx, 0, bz, ax, 1, az, bx, 1, bz)
    pos.push(0, 1, 0, bx, 1, bz, ax, 1, az)
  })
  const cut = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pos, 3))
  cut.computeVertexNormals()
  const box = () => new BoxGeometry(1, 1, 1, 1, 1, 1).translate(0, 0.5, 0)
  return [box(), cut, new CylinderGeometry(0.5, 0.5, 1, 36, 1).translate(0, 0.5, 0), twist(new BoxGeometry(1, 1, 1, 1, 36, 1).translate(0, 0.5, 0), 1.35, 0.35), twist(new BoxGeometry(1, 1, 1, 1, 8, 1).translate(0, 0.5, 0), 0, 0.55)]
}

/** Glass towers. The rooms behind lit windows are real: every pixel looks into a box with walls, a floor and a lamp. */
const glass = () => world(new MeshStandardMaterial({ roughness: 0.18, metalness: 0.35 }), 'tower85', {
  air: 0.62,
  both: 'varying vec3 vP, vSize, vFace; flat varying float vSeed;',
  vertexHead: 'attribute vec4 aTower;',
  vertex: 'vSize = aTower.xyz; vSeed = aTower.w; vP = position * aTower.xyz; vFace = normal;',
  head: /* glsl */ `
    vec3 glow; float solid;
    vec3 tint85(float s) { return s < 0.3 ? vec3(0.1, 0.72, 1.0) : s < 0.55 ? vec3(1.0, 0.12, 0.55) : s < 0.75 ? vec3(0.55, 0.28, 1.0) : s < 0.9 ? vec3(1.0, 0.52, 0.14) : vec3(0.2, 1.0, 0.65); }`,
  albedo: /* glsl */ `
    vec3 f = abs(vFace), face = normalize(vFace + 1e-4);
    bool top = f.y > 0.8;
    bool alongZ = f.x > f.z;
    // Round and twisted towers count along their girth
    float u = alongZ ? vP.z : vP.x, v = vP.y;
    float wide = 3.0 + floor(hash(vec2(vSeed, 1.0)) * 3.0) * 0.8, high = 3.7;
    vec2 cell = vec2(u / wide, v / high), id = floor(cell), q = fract(cell);
    vec2 px = fwidth(cell); float blur = smoothstep(0.35, 1.1, max(px.x, px.y));
    float style = hash(vec2(vSeed, 2.0)), side = alongZ ? (vFace.x > 0.0 ? 4.0 : 2.0) : (vFace.z > 0.0 ? 8.0 : 6.0);
    float r = hash(id + vec2(vSeed * 13.0 + side, side * 3.0)), floorLit = step(0.86, hash(vec2(id.y, vSeed + side)));
    float lit = max(step(0.66 + 0.2 * style, r), floorLit) ;
    vec2 edge = smoothstep(vec2(0.02), vec2(0.05) + px, q) * smoothstep(vec2(0.02), vec2(0.05) + px, 1.0 - q);
    float pane = edge.x * edge.y * step(0.12, q.y);
    pane = mix(pane, 0.75, blur);
    glow = vec3(0.0); solid = top ? 1.0 : 1.0 - pane;
    diffuseColor.rgb = mix(vec3(0.02, 0.026, 0.036), vec3(0.075, 0.08, 0.095) * (0.7 + 0.6 * texture2D(tNoise, vec2(u, v) * 0.03).r), solid);
    vec3 warm = r > 0.94 ? tint85(fract(r * 57.0)) : mix(vec3(1.0, 0.7, 0.42), vec3(0.72, 0.86, 1.0), step(0.5, fract(r * 31.0 + style)));
    if (!top && lit > 0.5) {
      vec3 room = vec3(0.32) * warm;
      if (blur < 0.9) {
        // Look into the room
        vec3 d = normalize(vW - cameraPosition), t3 = alongZ ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        vec3 w = vec3(dot(d, t3) , d.y, max(0.05, abs(alongZ ? d.x : d.z))), size = vec3(wide, high, 5.5), p = vec3(q * size.xy, 0.0);
        vec3 far = (step(0.0, w) * size - p) / (w + sign(w + 1e-6) * 1e-5);
        float go = min(far.x, min(far.y, far.z)); vec3 at = (p + w * go) / size;
        vec3 wall = mix(vec3(0.5, 0.46, 0.42), vec3(0.3, 0.34, 0.42), fract(r * 91.0));
        float item = step(at.y, 0.18 + 0.3 * hash(vec2(floor(at.x * 5.0), r * 71.0))) * step(0.99, at.z);
        vec3 seen = go == far.y ? (w.y > 0.0 ? vec3(0.55) + 2.2 * smoothstep(0.2, 0.1, abs(at.x - 0.5)) * step(0.15, at.z) : vec3(0.12, 0.1, 0.09)) : wall * mix(1.0, 0.18, item);
        room = mix(seen * warm * (0.75 - 0.3 * at.z), room, blur);
      }
      glow = room * pane * (0.55 + 0.5 * fract(r * 17.0)) * 1.25;
    }
    // Lines of light along the edges, the floors, or up the middle
    vec3 hue = tint85(hash(vec2(vSeed, 5.0)));
    float half_ = (alongZ ? vSize.z : vSize.x) * 0.5, corner = half_ - abs(u), line = 0.0, w2 = 0.12 + fwidth(u) * 0.8;
    if (!top) {
      if (style < 0.35) line = smoothstep(w2 * 1.6, w2 * 0.6, abs(corner - 0.35));
      else if (style < 0.6) line = smoothstep(0.05 + px.y, 0.02, abs(fract(v / (high * 8.0)) - 0.02) * 8.0) * 0.8;
      else if (style < 0.75) line = smoothstep(w2 * 1.6, w2 * 0.6, abs(abs(u) - half_ * 0.4));
      line += smoothstep(0.9, 0.3, abs(v - vSize.y + 0.8)) * step(0.45, hash(vec2(vSeed, 7.0)));
      // Some have a wall of screens
      float on = step(0.8, hash(vec2(vSeed, 8.0))) * step(abs(u), half_ * 0.72) * step(vSize.y * 0.38, v) * step(v, vSize.y * 0.62);
      if (on > 0.5) {
        vec2 s = vec2(u, v) / 16.0; float n = texture2D(tNoise, s * 0.35 + vec2(uTime * 0.02, -uTime * 0.035)).r, m = texture2D(tNoise, s * 0.8 - vec2(uTime * 0.05, 0.0)).g;
        vec3 show = mix(hue, tint85(hash(vec2(vSeed, 11.0))), smoothstep(0.35, 0.65, n)) * (0.25 + 1.3 * smoothstep(0.4, 0.7, m)) + smoothstep(0.02, 0.0, abs(n - 0.5)) * 1.2;
        vec2 dots = abs(fract(vec2(u, v) * 2.2) - 0.5); float dot_ = mix(smoothstep(0.5, 0.3, max(dots.x, dots.y)), 0.6, smoothstep(0.3, 1.0, fwidth(u) * 2.2));
        glow = show * dot_ * 0.9; diffuseColor.rgb = vec3(0.01); solid = 1.0;
      }
    }
    glow += hue * line * 2.4 + vec3(1.0) * line * line * 0.7;
    if (top) glow += vec3(1.0, 0.06, 0.03) * smoothstep(1.4, 0.4, length(vP.xz)) * step(0.5, fract(uTime * 0.5 + vSeed)) * 3.0;`,
  surface: 'roughnessFactor = mix(0.1, 0.6, solid); metalnessFactor = mix(0.55, 0.2, solid);',
  light: /* glsl */ `
    totalEmissiveRadiance += glow * smoothstep(0.2, 0.9, uNight);
    // The street shines up at the lower floors
    float hueS = texture2D(tNoise, vec2(vW.z * 0.0043, 0.2)).r;
    reflectedLight.directDiffuse += (0.35 + diffuseColor.rgb * 3.0) * mix(mix(vec3(1.0, 0.1, 0.5), vec3(1.0, 0.45, 0.12), hueS), mix(vec3(0.1, 0.7, 1.0), vec3(0.45, 0.25, 1.0), hueS), step(${X.toFixed(1)}, vW.x)) * exp(-abs(vW.y) * 0.05) * 0.06;`,
})

function towers(list: Tower[], material: MeshStandardMaterial) {
  const g = new Group()
  shapes().forEach((shape, kind) => {
    const own = list.filter((t) => t.kind === kind)
    if (!own.length) return
    const size = new Float32Array(own.length * 4), mesh = new InstancedMesh(shape, material, own.length)
    own.forEach((t, i) => { size.set([t.w, t.h, t.d, 1 + Math.floor(Math.abs(t.x * 7.3 + t.z * 3.1 + t.y) % 97)], i * 4); mesh.setMatrixAt(i, place(t.x, t.y, t.z, t.yaw, t.w, t.h, t.d)) })
    shape.setAttribute('aTower', new InstancedBufferAttribute(size, 4))
    mesh.frustumCulled = false
    g.add(mesh)
  })
  return g
}

/* ------------------------------------------------------------------- signs */

const SIGNS: [text: string, hue: string][] = [
  ['LA FLYING SCHOOL', '#ffd21f'], ['NOODLES', '#ff3d6e'], ['HOTEL MARS', '#41c8ff'], ['ROBOT BAR', '#b06bff'], ['HOVER REPAIR', '#4dffb8'], ['OXYGEN', '#7fe3ff'],
  ['SKY PARKING', '#ff8a2b'], ['MEMORIES', '#ff5cc8'], ['ZERO G GYM', '#5affd2'], ['MOON FLIGHTS', '#8fb4ff'], ['CLONE CLINIC', '#ff4a4a'], ['REAL COFFEE', '#ffb65c'],
  ['USED ROBOTS', '#62ff8a'], ['DREAMS', '#d07bff'], ['24 HOURS', '#ff6a3d'], ['VINYL', '#ffe066'],
]
/** Names in light. On the left they lie, on the right half they stand, one letter over the other. */
const signSheet = () => canvas(2048, 2048, (c) => {
  c.fillStyle = '#000'
  c.fillRect(0, 0, 2048, 2048)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  const glowing = (text: string, x: number, y: number, hue: string, size: number, wide: number) => {
    do c.font = `700 ${size}px ${FONT}`
    while (c.measureText(text).width > wide && (size -= 2) > 8)
    c.shadowColor = hue
    c.strokeStyle = hue
    for (const [blur, w] of [[34, 7], [16, 6]]) { c.shadowBlur = blur; c.lineWidth = w; c.strokeText(text, x, y) }
    c.shadowBlur = 0
    c.lineWidth = 2.4
    c.strokeStyle = '#ffffff'
    c.strokeText(text, x, y)
  }
  SIGNS.forEach(([text, hue], i) => {
    glowing(text, 512, i * 128 + 66, hue, 92, 900)
    const x = 1024 + (i % 8) * 128 + 64, y0 = Math.floor(i / 8) * 1024, letters = [...text.replace(/^LA /, '').slice(0, 13)], step = Math.min(118, 940 / letters.length)
    letters.forEach((l, k) => { if (l !== ' ') glowing(l, x, y0 + 512 + (k - (letters.length - 1) / 2) * step, hue, Math.min(96, step * 0.95), 100) })
  })
})
/** A sign as two triangles with its piece of the sheet. */
function sign(out: { pos: number[]; uv: number[]; at: number[] }, i: number, tall: boolean, m: Matrix4, size: number) {
  const w = tall ? size : size * 8, h = tall ? size * 8 : size, u0 = tall ? 0.5 + (i % 8) / 16 : 0, u1 = tall ? u0 + 1 / 16 : 0.5, v1 = tall ? 1 - Math.floor(i / 8) / 2 : 1 - i / 16, v0 = tall ? v1 - 0.5 : v1 - 1 / 16, p = new Vector3()
  for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { p.set((x - 0.5) * w, (y - 0.5) * h, 0).applyMatrix4(m); out.pos.push(p.x, p.y, p.z); out.uv.push(u0 + (u1 - u0) * x, v0 + (v1 - v0) * y); out.at.push(i + (tall ? 0.5 : 0) + p.z * 0.013) }
}

/* ----------------------------------------------------------- flying traffic */

const PAINTS = ['#c9ccd1', '#14161b', '#8b1f24', '#1f3f73', '#e9e6df', '#ff7a1a', '#0f4f41', '#d9b13a', '#5b2a86', '#33373d']
/** Today's cars after a conversion: the wheels have folded flat and carry them. */
const flyer = (map: MeshStandardMaterial['map']) => world(new MeshStandardMaterial({ map, roughness: 0.35 }), 'flyer', {
  both: 'varying vec4 vC, vFx; varying vec3 vPaint, vL; varying float vPad;',
  vertexHead: 'attribute vec4 color; attribute vec4 _fx; attribute vec3 _axle; attribute vec3 aPaint;',
  vertex: /* glsl */ `
    vC = color; vFx = _fx; vPaint = aPaint; vL = position; vPad = 0.0;
    if (_axle.x > 0.5) { float side = sign(position.x); vec3 o = position - vec3(side * 0.82, _axle.y, _axle.z); transformed = vec3(side * 0.82 + o.y * side, _axle.y - 0.08 - o.x * side, _axle.z + o.z); vPad = smoothstep(0.02, -0.06, -abs(o.x) * 0.0 - o.x * side); }`,
  albedo: 'diffuseColor.rgb *= vC.rgb; diffuseColor.rgb = mix(diffuseColor.rgb, vPaint, vC.a);',
  surface: 'roughnessFactor = mix(vFx.x, 0.25, vC.a); metalnessFactor = mix(vFx.y, 0.35, vC.a);',
  light: /* glsl */ `
    totalEmissiveRadiance += vec3(1.0, 0.03, 0.02) * vFx.z * 2.4 + vec3(1.0, 0.94, 0.84) * vFx.w * 3.2;
    totalEmissiveRadiance += vec3(0.25, 0.75, 1.0) * smoothstep(-0.5, -0.95, N.y) * (0.25 + 2.2 * smoothstep(0.35, 0.05, abs(length(vec2(abs(vL.x) - 0.82, abs(vL.z) - 1.3)) - 0.16)));`,
})

/* ------------------------------------------------------------------ the era */

export async function createFuture(assets: Assets, people: People): Promise<Era> {
  const rand = seeded(2085), group = new Group(), still = new Group()
  group.position.x = X

  /* The city: a wall of towers on both sides, then more and more of them behind */
  const list: Tower[] = [], put = (x: number, z: number, w: number, h: number, d: number, kind = Math.floor(rand() * 5), yaw = 0) => {
    list.push({ x, y: 0, z, w, h, d, yaw, kind })
    // Smaller storeys on top
    if (kind < 2 && rand() < 0.7) { const k = 0.55 + rand() * 0.25; list.push({ x, y: h, z, w: w * k, h: h * (0.2 + rand() * 0.4), d: d * k, yaw, kind }) }
  }
  for (const side of [-1, 1]) for (let z = 620; z > -960;) {
    const d = 26 + rand() * 22, w = 26 + rand() * 14, h = 46 + rand() ** 1.6 * 190
    // A base that keeps to the street, and a tower on it
    list.push({ x: side * (WALL + w / 2), y: 0, z: z - d / 2, w, h: 9 + rand() * 9, d: d + 0.5, yaw: 0, kind: rand() < 0.5 ? 0 : 1 })
    put(side * (WALL + 3 + w / 2 + rand() * 5), z - d / 2, w * (0.72 + rand() * 0.2), h, d * (0.72 + rand() * 0.2), undefined, 0)
    z -= d + (rand() < 0.22 ? 13 : 1.5)
  }
  for (let i = 0; i < 190; i++) { const side = i % 2 ? 1 : -1, a = 75 + rand() * 330; put(side * a, 700 - rand() * 1900, 24 + rand() * 30, 60 + rand() * 260 * (0.6 + rand() * 0.6), 24 + rand() * 30, undefined, rand() < 0.3 ? 0.6 : 0) }
  // Straight ahead at both ends
  for (let i = 0; i < 46; i++) { const n = i % 2; put((rand() - 0.5) * 620, n ? -1060 - rand() * 420 : 720 + rand() * 340, 34 + rand() * 40, 130 + rand() * 330, 34 + rand() * 40) }
  put(0, -1010, 60, 430, 60, 3)
  put(0, 690, 54, 330, 54, 4)
  await breathe()
  const wall = glass(), city = towers(list, wall)
  await breathe()

  /* Neon */
  const flat = { pos: [] as number[], uv: [] as number[], at: [] as number[] }, m = new Matrix4()
  for (const side of [-1, 1]) for (let z = 560, i = side > 0 ? 0 : 5; z > -900; z -= 13 + rand() * 13, i++) {
    const n = (i * 7 + (side > 0 ? 3 : 0)) % SIGNS.length, face = place(side * (WALL - 0.25), 5.4 + rand() * 5, z, -side * Math.PI / 2)
    if (rand() < 0.62) sign(flat, n, false, face, 1.1 + rand() * 0.9)
    // Standing out from the wall, so that drivers can read them
    if (rand() < 0.75) { const s = 0.9 + rand() * 1.1, x = side * (WALL - s * 0.6 - 0.2), y = 6.5 + s * 4 + rand() * 9; for (const back of [0, Math.PI]) sign(flat, (n + 3) % SIGNS.length, true, place(x, y, z - 6 + (back ? -0.03 : 0.03), back), s) }
  }
  await breathe()
  const neonG = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(flat.pos, 3)).setAttribute('uv', new Float32BufferAttribute(flat.uv, 2)).setAttribute('aAt', new Float32BufferAttribute(flat.at, 1))
  const neon = new Mesh(neonG, new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { ...shared, map: { value: signSheet() } },
    vertexShader: `${COMMON} attribute float aAt; varying vec2 vUv; varying float vAt; varying vec3 vW; void main() { vUv = uv; vAt = aAt; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      ${COMMON} uniform sampler2D map; varying vec2 vUv; varying float vAt; varying vec3 vW;
      void main() {
        // A few of them have a loose contact
        float bad = step(0.86, hash(vec2(floor(vAt * 2.0), 3.0))), on = mix(1.0, step(0.25, texture2D(tNoise, vec2(uTime * 1.3, vAt)).r + 0.1 * sin(uTime * 40.0)), bad);
        gl_FragColor = vec4(texture2D(map, vUv).rgb * 2.6 * on * exp(-distance(vW, cameraPosition) * 0.0022), 1.0); ${END}
      }`,
  }))
  neon.renderOrder = 4
  await breathe()

  /* Things on and over the street */
  const b = new Builder(), steel = { rough: 0.35, metal: 0.7 }
  for (let z = 540; z > -880; z -= 36) for (const s of [-1, 1]) {
    await breathe()
    b.beam([s * 18.9, 0, z], [s * 17.6, 8.2, z], 0.11, '#5a606c', steel, 10)
    b.beam([s * 17.6, 8.2, z], [s * 9.2, 9.7, z], 0.08, '#5a606c', steel, 10)
    b.box(s * 9 - 1.6, s * 9 + 1.6, 9.52, 9.6, z - 0.16, z + 0.16, '#dff0ff', 5)
    b.box(s * 9 - 1.7, s * 9 + 1.7, 9.6, 9.72, z - 0.22, z + 0.22, '#3a3f49', steel)
  }
  // Bridges between the towers
  for (const [z, y, h] of [[470, 34, 7], [318, 52, 9], [196, 30, 6], [44, 44, 8], [-118, 33, 6], [-246, 58, 10], [-398, 38, 7], [-560, 48, 8], [-742, 35, 7]]) {
    await breathe()
    list.length = 0
    b.box(-WALL - 6, WALL + 6, y - 0.6, y, z - 4, z + 4, '#2a2e37', steel)
    b.box(-WALL - 6, WALL + 6, y + h, y + h + 0.6, z - 4.2, z + 4.2, '#2a2e37', steel)
    for (const s of [-1, 1]) { b.box(-WALL - 6, WALL + 6, y - 0.42, y - 0.18, z + s * 4.02 - 0.05, z + s * 4.02 + 0.05, y % 4 ? '#ff2f86' : '#28c4ff', 4.5); for (let x = -WALL - 4; x <= WALL + 4; x += 3.2) b.box(x - 0.1, x + 0.1, y, y + h, z + s * 4 - 0.1, z + s * 4 + 0.1, '#1d2028', steel) }
    list.push({ x: 0, y, z, w: WALL * 2 + 8, h, d: 7.4, yaw: 0, kind: 0 })
    city.add(...towers(list, wall).children)
  }
  // The track of the maglev, on the right side of the street
  const TRACK = { x: 20.6, y: 13.5 }
  b.box(TRACK.x - 0.7, TRACK.x + 0.7, TRACK.y - 0.9, TRACK.y, -960, 620, '#3a404c', steel)
  for (const s of [-1, 1]) b.box(TRACK.x + s * 0.72 - 0.04, TRACK.x + s * 0.72 + 0.04, TRACK.y - 0.45, TRACK.y - 0.33, -960, 620, '#33d6ff', 3)
  for (let z = 600; z > -950; z -= 48) { await breathe(); b.rod(TRACK.x, 0, z, 0.55, TRACK.y - 0.9, '#444b58', steel, 14, 0.4); b.add(new TorusGeometry(0.56, 0.04, 6, 24).rotateX(Math.PI / 2).translate(TRACK.x, 2.4, z), '#33d6ff', 4) }
  // Edges of the pavement, planters under the palms
  for (const s of [-1, 1]) b.box(s * ROAD - 0.05, s * ROAD + 0.05, 0.01, 0.05, -900, 600, s > 0 ? '#28c4ff' : '#ff2f86', 3.6)
  const greens: Matrix4[] = []
  for (let z = 531; z > -880; z -= 18) for (const s of [-1, 1]) {
    const x = s * 20.9
    if (s > 0) continue
    await breathe()
    greens.push(place(x, 0.4, z, rand() * 6.3, 1, 0.75 + rand() * 0.35, 1))
    b.rod(x, 0, z, 0.85, 0.5, '#23272f', { rough: 0.5 }, 20)
    b.add(new TorusGeometry(0.86, 0.035, 6, 28).rotateX(Math.PI / 2).translate(x, 0.5, z), '#9d5bff', 4)
  }
  await breathe()
  const furniture = b.mesh()
  await breathe()
  furniture.castShadow = false

  /* Everything above also stands upside down below the street. The wet road lets it through, which is all a mirror does. */
  const mirror = new Group()
  mirror.scale.y = -1
  for (const o of city.children) { const c = new InstancedMesh((o as InstancedMesh).geometry, wall, (o as InstancedMesh).count); c.instanceMatrix = (o as InstancedMesh).instanceMatrix; c.frustumCulled = false; mirror.add(c) }
  const below = new Mesh(neonG, neon.material), under = new Mesh(furniture.geometry, built)
  below.renderOrder = -2
  mirror.add(below, under)

  const street = new Mesh(new PlaneGeometry(4000, 5000).rotateX(-Math.PI / 2), world(new MeshStandardMaterial({ roughness: 0.4, transparent: true }), 'street85', {
    head: 'float wet, lane;',
    albedo: /* glsl */ `
      float x = vW.x - ${X.toFixed(1)}, a = abs(x), road = smoothstep(${(ROAD + 0.05).toFixed(2)}, ${(ROAD - 0.05).toFixed(2)}, a);
      float n1 = texture2D(tNoise, vW.xz * 0.013).r, n2 = texture2D(tNoise, vW.xz * 0.071).g, n3 = texture2D(tNoise, vW.xz * 0.9).r;
      wet = smoothstep(0.38, 0.62, n1 * 0.75 + n2 * 0.25);
      vec2 slab = abs(fract(vec2(x, vW.z) / 2.4) - 0.5); float seam = smoothstep(0.485, 0.497, max(slab.x, slab.y)) * (1.0 - road);
      diffuseColor.rgb = mix(vec3(0.075, 0.08, 0.092) * (0.75 + 0.5 * n2) * (1.0 - 0.6 * seam), vec3(0.028, 0.03, 0.036) * (0.6 + 0.8 * n3), road);
      // Lanes of light in the road
      float dash = step(0.45, fract(vW.z / 9.0)), px = fwidth(x) + 0.01;
      lane = road * (smoothstep(0.07 + px, 0.05, abs(a - 6.2)) * dash + smoothstep(0.06 + px, 0.04, abs(a - 0.16)));
      float grazing = pow(1.0 - abs(normalize(cameraPosition - vW).y), 3.0);
      // Only the street is a mirror. Farther away it is just ground.
      diffuseColor.a = a > ${WALL.toFixed(1)} ? 1.0 : 1.0 - mix(0.2, 0.75, grazing) * mix(0.34, 1.0, wet) * mix(0.55, 1.0, road);
      diffuseColor.a = clamp(diffuseColor.a + lane, 0.0, 1.0);`,
    surface: 'roughnessFactor = mix(0.62, 0.16, wet);',
    normal: 'N = normalize(N + (vec3(texture2D(tNoise, vW.xz * 0.35).r, 0.5, texture2D(tNoise, vW.zx * 0.35).r) - 0.5) * 0.12); normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);',
    light: 'totalEmissiveRadiance += (a > 1.0 ? vec3(0.75, 0.9, 1.0) : vec3(1.0, 0.75, 0.2)) * lane * 2.2;',
  }))
  street.receiveShadow = true
  street.renderOrder = -1
  still.add(city, neon, furniture, street, palmTrees(rand, assets.frond, greens))
  group.add(still, mirror)

  await breathe()
  /* A car as big as a house, made of light, over the roof of the school */
  const big = assets.traffic.find((t) => t.name === 'aventador')!, holo = new Group(), film = new ShaderMaterial({
    transparent: true, depthWrite: false, side: 2, blending: AdditiveBlending, uniforms: shared,
    vertexShader: 'varying vec3 vN, vV, vQ; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = cameraPosition - w.xyz; vQ = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
      ${COMMON} varying vec3 vN, vV, vQ;
      void main() {
        float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.6), lines = smoothstep(0.25, 0.5, abs(fract(vQ.y * 2.4 - uTime * 0.7) - 0.5));
        float jump = 1.0 - 0.6 * step(0.985, texture2D(tNoise, vec2(uTime * 0.7, floor(vQ.y * 1.5) * 0.13)).r), sweep = smoothstep(0.6, 0.0, abs(fract(vQ.y * 0.045 - uTime * 0.12) - 0.5) * 8.0);
        gl_FragColor = vec4((mix(vec3(1.0, 0.72, 0.12), vec3(1.0, 0.3, 0.55), smoothstep(28.0, 35.0, vQ.y)) * (rim * 0.42 + 0.015 + sweep * 0.12)) * (0.35 + 0.65 * lines) * jump, 1.0); ${END}
      }`,
  })
  const show = new Mesh(big.far, film), ring = new Mesh(new TorusGeometry(17, 0.16, 6, 90).rotateX(Math.PI / 2), film), ring2 = new Mesh(new TorusGeometry(15.4, 0.08, 6, 90).rotateX(Math.PI / 2), film)
  show.scale.setScalar(5.4)
  show.position.y = 4
  holo.add(show, ring, ring2)
  holo.position.set(0, 25, 232)
  const banner = { pos: [] as number[], uv: [] as number[], at: [] as number[] }
  for (const back of [0, Math.PI]) sign(banner, 0, false, place(0, 14.8, 236.5, back), 2.6)
  const title = new Mesh(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(banner.pos, 3)).setAttribute('uv', new Float32BufferAttribute(banner.uv, 2)).setAttribute('aAt', new Float32BufferAttribute(banner.at.map(() => 0), 1)), neon.material)
  title.renderOrder = 5
  for (const o of [show, ring, ring2]) { o.frustumCulled = false; o.renderOrder = 5 }
  group.add(holo, title)

  /* The train */
  const t = new Builder()
  for (let i = 0; i < 5; i++) {
    const z = i * 19
    await breathe()
    t.add(new CylinderGeometry(1.35, 1.35, 18.4, 28).rotateX(Math.PI / 2).scale(1, 1.05, 1).translate(0, 1.7, z), '#c8d0da', { rough: 0.22, metal: 0.6 })
    for (const s of [-1, 1]) for (let k = 0; k < 9; k++) t.box(s * 1.31 - 0.06, s * 1.31 + 0.06, 1.75, 2.4, z - 8.4 + k * 1.95, z - 6.95 + k * 1.95, '#ffe2b8', 2.2)
    t.box(-1.42, 1.42, 1.28, 1.36, z - 9.1, z + 9.1, '#28c4ff', 3)
  }
  await breathe()
  const train = t.mesh()
  await breathe()
  train.castShadow = false
  train.frustumCulled = false
  group.add(train)

  await breathe()
  /* Cars, most of them in the air */
  const models = ['mclaren', 'aventador', 'centenario', 'porsche'].map((n) => assets.traffic.find((q) => q.name === n)!)
  interface Air { kind: number; x: number; y: number; z: number; v: number; across: boolean; yaw: number; span: number; from: number; low: boolean; lift: number }
  const cars: Air[] = []
  for (const [x, y, dir, n] of [[-7, 17, 1, 7], [7, 17, -1, 7], [-12, 24, 1, 6], [12, 24, -1, 6], [-3.5, 40, 1, 8], [3.5, 40, -1, 8], [-10, 62, 1, 8], [10, 66, -1, 8]]) for (let i = 0; i < n; i++) cars.push({ kind: Math.floor(rand() * 4), x: x + (rand() - 0.5) * 1.6, y: y + (rand() - 0.5) * 2.4, z: 0, v: dir * (20 + rand() * 9), across: false, yaw: dir > 0 ? Math.PI : 0, span: 1500, from: ((i + rand() * 0.7) / n) * 1500, low: false, lift: 0 })
  for (const [z, y] of [[395, 27], [120, 36], [-40, 28], [-180, 46], [-320, 29], [-480, 40], [-650, 30]]) for (const dir of [-1, 1]) for (let i = 0; i < 4; i++) cars.push({ kind: Math.floor(rand() * 4), x: 0, y: y + dir * 2.5, z: z + dir * 4, v: dir * (17 + rand() * 6), across: true, yaw: dir > 0 ? -Math.PI / 2 : Math.PI / 2, span: 420, from: ((i + rand() * 0.6) / 4) * 420, low: false, lift: 0 })
  // A few still use the road, about a hand above it
  for (const [x, dir, n] of [[9.3, -1, 4], [3.2, -1, 3], [-3.2, 1, 3], [-9.3, 1, 4]]) for (let i = 0; i < n; i++) cars.push({ kind: Math.floor(rand() * 4), x, y: 0.28, z: 0, v: dir * (13 + (Math.abs(x) < 5 ? 5 : 0)), across: false, yaw: dir > 0 ? Math.PI : 0, span: 1400, from: ((i + 0.5 * rand()) / n) * 1400 + x * 20, low: true, lift: 0 })
  const fleet = models.flatMap((model, kind) => [false, true].map((far) => {
    const n = cars.filter((c) => c.kind === kind).length, g = (far ? model.far : model.geometry).clone(), mesh = new InstancedMesh(g, flyer(model.map), n), paint = new InstancedBufferAttribute(new Float32Array(n * 3), 3)
    for (const a of [paint, mesh.instanceMatrix]) a.setUsage(DynamicDrawUsage)
    g.setAttribute('aPaint', paint)
    mesh.frustumCulled = false
    mesh.receiveShadow = false
    group.add(mesh)
    return { kind, far, mesh, paint }
  }))
  await breathe()
  const coats = cars.map(() => { const c = pick(PAINTS, rand); return [1, 3, 5].map((i) => (parseInt(c.slice(i, i + 2), 16) / 255) ** 2.2) })
  const flare = new InstancedMesh(new PlaneGeometry(1, 1), new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: shared,
    vertexShader: /* glsl */ `
      ${COMMON} varying vec2 vUv; varying vec3 vC;
      void main() {
        vUv = uv - 0.5; float back = float(gl_InstanceID % 2);
        vec3 at = (modelMatrix * instanceMatrix * vec4(0.0, 0.62, back > 0.5 ? 2.3 : -2.3, 1.0)).xyz, nose = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, back > 0.5 ? 1.0 : -1.0));
        float face = smoothstep(-0.05, 0.5, dot(nose, normalize(cameraPosition - at)));
        vec4 v = viewMatrix * vec4(at, 1.0); float d = -v.z;
        vC = (back > 0.5 ? vec3(1.0, 0.05, 0.04) : vec3(0.95, 0.95, 0.85)) * face * exp(-d * 0.0035);
        v.xy += position.xy * vec2(5.5, 3.0) * (1.0 + d * 0.004);
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vC; void main() { vec2 p = vUv * vec2(5.5, 3.0), o = vec2(0.62, 0.0); float a = exp(-length(p - o) * 4.6) + exp(-length(p + o) * 4.6) + 0.35 * exp(-abs(p.y) * 9.0 - abs(p.x) * 1.1); gl_FragColor = vec4(vC * a * 1.5 * smoothstep(0.5, 0.3, max(abs(vUv.x), abs(vUv.y))), 1.0); ${END} }`,
  }), cars.length * 2)
  flare.frustumCulled = false
  flare.renderOrder = 6
  group.add(flare)

  /* People on the pavement */
  const walkers: { who: Person; way: number; side: number }[] = [], cast = (['w1', 'm1', 'w4', 'm3', 'w5', 'm8', 'w7', 'm10', 'w9', 'm12', 'w2', 'm4'] as Role[]).filter((r) => people.has(r)), life = new Group()
  life.position.x = -X
  group.add(life)
  for (let i = 0; i < 16 && cast.length; i++) {
    await breathe()
    const role = cast[i % cast.length], who = people.guest(role, assets.people.get(role)!), side = i % 2 ? 1 : -1, way = rand() < 0.5 ? 1 : -1
    who.y = 0
    who.place(X + side * (14.6 + rand() * 3), 420 - i * 34 - rand() * 14, way > 0 ? Math.PI : 0)
    if (i % 5 === 3) who.play('phone')
    life.add(who.object)
    walkers.push({ who, way: i % 5 === 3 ? 0 : way, side })
  }

  const at = new Vector3(), turn = new Quaternion(), one = new Vector3(1, 1, 1), up = new Vector3(0, 1, 0), close: P2[][] = [], body: Pose = { x: 0, z: 0, yaw: 0 }
  return {
    id: 'future', year: 2085, look: 7, group, still,
    ground: [{ x0: X - WALK, x1: X + WALK, z0: -880, z1: 560 }],
    box: { x0: X - 40, x1: X + 40, z0: -600, z1: 420, top: 30 },
    start: { x: X + 6.2, z: 430, yaw: 0 }, stop: { x: X + 6.2, z: -520, yaw: 0 },
    solids: [{ x0: X - 400, x1: X - WALL + 0.4, z0: -1200, z1: 800 }, { x0: X + WALL - 0.4, x1: X + 400, z0: -1200, z1: 800 }], close,
    update(dt, time, car, speed, eye) {
      close.length = 0
      holo.rotation.y = time * 0.35
      train.position.set(TRACK.x, TRACK.y - 0.1, 900 - ((time * 62) % 3400))
      cars.forEach((c, i) => {
        const s = (((c.from + c.v * time) % c.span) + c.span) % c.span - c.span / 2, bob = Math.sin(time * 1.3 + i) * (c.low ? 0.03 : 0.35)
        const x = c.across ? s : c.x, z = c.across ? c.z : s - 170
        let y = c.y + bob
        if (c.low) {
          // Whoever is in the way of a car on wheels simply goes over it
          body.x = X + x; body.z = z; body.yaw = c.yaw
          const [right, ahead] = seenFrom(car, body.x, body.z), near = Math.abs(right) < 3.4 && ahead > -9 && ahead < 16 + Math.abs(speed) * 1.7
          c.lift += ((near ? 1 : 0) - c.lift) * Math.min(1, dt * (near ? 2.6 : 0.9))
          y += c.lift * 5.2
          if (c.lift < 0.3 && Math.abs(right) < 9 && Math.abs(ahead) < 9) close.push(corners(body, 0.95, 2.25, 2.25))
        }
        m.compose(at.set(x, y, z), turn.setFromAxisAngle(up, c.yaw), one)
        flare.setMatrixAt(i * 2, m)
        flare.setMatrixAt(i * 2 + 1, m)
        const far = Math.hypot(X + x - eye.x, y - eye.y, z - eye.z) > 42
        const f = fleet[c.kind * 2 + (far ? 1 : 0)], k = f.mesh.userData.n ?? 0
        f.mesh.setMatrixAt(k, m)
        f.paint.setXYZ(k, coats[i][0], coats[i][1], coats[i][2])
        f.mesh.userData.n = k + 1
      })
      for (const f of fleet) { f.mesh.count = f.mesh.userData.n ?? 0; f.mesh.userData.n = 0; f.mesh.visible = f.mesh.count > 0; f.mesh.instanceMatrix.needsUpdate = f.paint.needsUpdate = true }
      flare.instanceMatrix.needsUpdate = true
      for (const w of walkers) {
        const d = Math.hypot(w.who.x - eye.x, w.who.z - eye.z), gap = Math.hypot(w.who.x - car.x, w.who.z - car.z)
        w.who.object.visible = d < 150
        if (w.way) {
          if (w.who.z > 440) w.way = -1
          if (w.who.z < -500) w.way = 1
          // Off the pavement and against the wall when a car comes too close
          const flee = gap < 13 && Math.abs(car.x - X) > ROAD - 2.5 && Math.sign(car.x - X) === w.side
          w.who.step(dt, X + w.side * (flee ? 20.5 : 16.4), w.who.z + w.way * 4, flee ? 3.4 : 1.3)
        }
        if (d < 150) w.who.update(dt)
        if (gap < 6) close.push([[w.who.x - 0.25, w.who.z - 0.25], [w.who.x + 0.25, w.who.z - 0.25], [w.who.x + 0.25, w.who.z + 0.25], [w.who.x - 0.25, w.who.z + 0.25]])
      }
    },
  }
}
