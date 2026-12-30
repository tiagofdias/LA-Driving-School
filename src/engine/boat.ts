import { BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DoubleSide, Group, Mesh, MeshPhysicalMaterial, PlaneGeometry, SphereGeometry, TorusGeometry, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { canvas, fitText, printed } from './build'
import { world } from './materials'

/** The hull reaches from the bow at z = -4.9 to the transom at 3.7. The wheels of the car would stand at y = 0. */
const BOW = -4.9, STERN = 3.7, DECK = 0.56
const clamp = (v: number) => Math.min(1, Math.max(0, v))
/** Half the width of the deck, half that of the chine, and the heights of keel, chine and deck, from bow to stern. */
const beam = (t: number) => 1.56 * (1 - (1 - clamp(t / 0.5)) ** 2.3) ** 0.72 * (1 - 0.07 * clamp((t - 0.7) / 0.3)) + 0.02
const chine = (t: number) => beam(t) * (0.5 + 0.36 * clamp(t / 0.6))
const keel = (t: number) => -0.42 + 1.05 * (1 - clamp(t / 0.42)) ** 2.4
const chineY = (t: number) => keel(t) + (0.24 + 0.1 * (1 - t))
const deckY = (t: number) => DECK + 0.42 * (1 - clamp(t / 0.62)) ** 1.7

/** How the parts come out: folded flat against the car, then one after the other out, round their hinge, and with a click into place. */
const FOLD = {
  vertexHead: 'attribute vec4 aFold; attribute vec4 aTone; attribute vec2 aGloss; uniform float uUnfold; varying vec4 vTone; varying vec2 vGloss;',
  vertex: `vTone = aTone; vGloss = aGloss;
    if (uUnfold < 1.0) {
      float k = clamp(uUnfold * 3.4 - aFold.w * 2.4, 0.0, 1.0), e = 1.0 - pow(1.0 - k, 3.0), o = 1.0 - e, side = aFold.x < 0.0 ? -1.0 : 1.0;
      e += 0.09 * sin(k * 3.14159) * k;
      // The big parts swing up over the tail, the plates open like the wing cases of a beetle
      bool big = aFold.w > 0.7;
      float a = big ? -2.3 * o : side * 2.5 * o, c = cos(a), n = sin(a);
      vec3 q = (transformed - aFold.xyz) * (big ? vec3(mix(0.35, 1.0, e)) : vec3(1.0, 1.0, mix(0.7, 1.0, e)));
      q = big ? vec3(q.x, c * q.y - n * q.z, n * q.y + c * q.z) : vec3(c * q.x - n * q.y, n * q.x + c * q.y, q.z);
      vec3 from = big ? vec3(aFold.x * 0.3, 0.45, clamp(aFold.z, -1.6, 1.5)) : vec3(clamp(aFold.x * 0.55, -0.62, 0.62), 0.42, clamp(aFold.z * 0.62, -1.7, 1.7));
      transformed = q * smoothstep(0.0, 0.16, k) + mix(from, aFold.xyz, e) + vec3(side * (big ? 0.15 : 0.55), big ? 0.9 : 0.35, 0.0) * sin(k * 3.14159) * o;
    }`,
}

/** Both sides are drawn, so each triangle has to turn the way its light falls. */
const wind = (f: BufferGeometry) => {
  const p = f.getAttribute('position'), l = f.getAttribute('normal'), v = [0, 1, 2].map(() => new Vector3()), light = new Vector3()
  for (let i = 0; i < p.count; i += 3) {
    for (let j = 0; j < 3; j++) v[j].fromBufferAttribute(p, i + j)
    light.fromBufferAttribute(l, i + 1)
    if (v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).dot(light) >= 0) continue
    light.fromBufferAttribute(l, i + 2)
    p.setXYZ(i + 1, v[2].x, v[2].y, v[2].z); p.setXYZ(i + 2, v[1].x, v[1].y, v[1].z)
    const a = [l.getX(i + 1), l.getY(i + 1), l.getZ(i + 1)]
    l.setXYZ(i + 1, light.x, light.y, light.z); l.setXYZ(i + 2, a[0], a[1], a[2])
  }
}

export class Boat {
  readonly group = new Group()
  /** 0 to 1, how much of it is out. */
  readonly out = { value: 0 }
  private readonly fans: Mesh[] = []
  private readonly paint: MeshPhysicalMaterial

  constructor() {
    const parts: BufferGeometry[] = [], white = new Color('#ffffff')
    /** `share` is how much of the color is the paint of the car. */
    const add = (g: BufferGeometry, color: string, share: number, rough: number, metal: number, late: number, mid?: Vector3) => {
      const f = g.index ? g.toNonIndexed() : g, n = f.getAttribute('position').count, c = share ? white : new Color(color), fold = new Float32Array(n * 4), tone = new Float32Array(n * 4), gloss = new Float32Array(n * 2)
      f.computeBoundingBox()
      const m = mid ?? f.boundingBox!.getCenter(new Vector3())
      for (let i = 0; i < n; i++) { fold.set([m.x, m.y, m.z, late], i * 4); tone.set([c.r, c.g, c.b, share], i * 4); gloss.set([rough, metal], i * 2) }
      f.deleteAttribute('uv')
      wind(f)
      for (const [name, a, size] of [['aFold', fold, 4], ['aTone', tone, 4], ['aGloss', gloss, 2]] as const) f.setAttribute(name, new BufferAttribute(a, size))
      parts.push(f)
    }
    const at = (t: number) => BOW + (STERN - BOW) * t
    /** A curved plate between two lines of the hull, with the light falling on it as on one smooth surface. */
    const plate = (t0: number, t1: number, line: (t: number) => [number, number], next: (t: number) => [number, number], side: number, color: string, share: number, late: number, rough = 0.28, metal = 0.25) => {
      const N = 3, p: number[] = [], nor: number[] = [], P = (t: number, k: number) => { const a = line(t), b = next(t); return new Vector3(side * (a[0] + (b[0] - a[0]) * k), a[1] + (b[1] - a[1]) * k, at(t)) }
      const push = (t: number, k: number) => { const v = P(t, k), n = P(t + 0.004, k).sub(P(t - 0.004, k)).cross(P(t, k + 0.02).sub(P(t, k - 0.02))).normalize(); if (n.x * side < 0 && Math.abs(n.x) > 0.05) n.negate(); else if (Math.abs(n.x) <= 0.05 && n.y < 0 && color !== 'keel') n.negate(); p.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z) }
      for (let i = 0; i < N; i++) for (let j = 0; j < 2; j++) { const a = t0 + ((t1 - t0) * i) / N, b = t0 + ((t1 - t0) * (i + 1)) / N, k = j / 2, l = (j + 1) / 2; for (const [t, q] of [[a, k], [b, k], [b, l], [a, k], [b, l], [a, l]]) push(t, q) }
      const g = new BufferGeometry()
      g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3))
      add(g, color, share, rough, metal, late)
    }
    const M = 18
    for (const side of [-1, 1]) for (let i = 0; i < M; i++) {
      const a = 0.004 + (i / M) * 0.996, b = 0.004 + ((i + 1) / M) * 0.996, late = 0.02 + 0.4 * Math.abs(i / M - 0.45) * 2, mix = (t: number, k: number): [number, number] => [chine(t) + (beam(t) - chine(t)) * k ** 0.7, chineY(t) + (deckY(t) - chineY(t)) * k]
      plate(a, b, (t) => [0, keel(t)], (t) => [chine(t), chineY(t)], side, '#15171b', 0, late, 0.4, 0.1)
      plate(a, b, (t) => mix(t, 0), (t) => mix(t, 0.2), side, '#f2f0ea', 0, late + 0.06, 0.25, 0)
      plate(a, b, (t) => mix(t, 0.2), (t) => mix(t, 0.88), side, '', 1, late + 0.12)
      plate(a, b, (t) => mix(t, 0.88), (t) => [beam(t) + 0.035, deckY(t) + 0.05], side, '#1c1e22', 0, late + 0.18, 0.5, 0.1)
      // The deck leaves the middle to the car
      const inner = (t: number) => { const z = at(t); return z > -2.1 && z < 2.05 ? 0.86 : 0 }, z0 = at(a), z1 = at(b), cut = [z0, -2.1, 2.05, z1].filter((z) => z >= z0 && z <= z1).sort((x, y) => x - y)
      for (let k = 1; k < cut.length; k++) { if (cut[k] - cut[k - 1] < 0.01) continue; const t0 = (cut[k - 1] - BOW) / (STERN - BOW) + 1e-4, t1 = (cut[k] - BOW) / (STERN - BOW) - 1e-4, edge = inner((t0 + t1) / 2); plate(t0, t1, () => [edge, 0], (t) => [beam(t), 0], side, '#8f6339', 0, late + 0.24, 0.45, 0); const last = parts[parts.length - 1], p = last.getAttribute('position'), n = last.getAttribute('normal'), f = last.getAttribute('aFold'); let mid = 0; for (let q = 0; q < p.count; q++) { const t = (p.getZ(q) - BOW) / (STERN - BOW), x = Math.abs(p.getX(q)) / beam(t); p.setY(q, deckY(t) + 0.03 + 0.05 * (1 - x * x)); n.setXYZ(q, 0.06 * p.getX(q), 1, 0); mid += p.getY(q) / p.count }
        wind(last)
        for (let q = 0; q < f.count; q++) f.setY(q, mid) }
    }
    // The transom, two turbines, a wing between them, and rails
    add(new BoxGeometry(2.86, 0.92, 0.1).translate(0, 0.12, STERN - 0.02), '#15171b', 0, 0.4, 0.1, 0.55)
    const steel = '#b9bec4', dark = '#1a1c20'
    for (const side of [-1, 1]) {
      const x = side * 1.12, y = 1.12, z = 3.05, late = 0.72 + (side > 0 ? 0.06 : 0)
      add(new CylinderGeometry(0.46, 0.4, 1.5, 32, 1, true).rotateX(Math.PI / 2).translate(x, y, z), '', 1, 0.28, 0.25, late)
      add(new TorusGeometry(0.46, 0.055, 12, 36).translate(x, y, z - 0.75), steel, 0, 0.18, 0.95, late + 0.04)
      add(new CylinderGeometry(0.4, 0.28, 0.42, 28, 1, true).rotateX(Math.PI / 2).translate(x, y, z + 0.94), '#5a4a42', 0, 0.35, 0.9, late + 0.06)
      add(new CylinderGeometry(0.36, 0.36, 0.02, 24).rotateX(Math.PI / 2).translate(x, y, z + 0.72), '#d8380a', 0, 0.9, -1, late + 0.06)
      add(new SphereGeometry(0.22, 18, 12).scale(1, 1, 0.5).translate(x, y, z + 0.72), '#ff9a48', 0, 0.9, -1, late + 0.06)
      add(new BoxGeometry(0.16, 0.6, 0.9).rotateZ(side * 0.2).translate(side * 1.0, 0.78, z), dark, 0, 0.4, 0.5, late)
      add(new BoxGeometry(0.08, 0.72, 0.5).rotateX(-0.3).translate(side * 0.62, 1.62, z + 0.35), dark, 0, 0.35, 0.3, 0.84)
      // Handrails up to the bow
      const N = 7, rail = (k: number) => { const t = 0.045 + k * 0.27; return new Vector3(side * (beam(t) - 0.1), deckY(t) + 0.42 - 0.12 * k, at(t)) }
      for (let i = 0; i < N; i++) { const p = rail(i / N), q = rail((i + 1) / N), d = q.clone().sub(p), l = d.length(); add(new CylinderGeometry(0.022, 0.022, l, 8).rotateX(Math.PI / 2).lookAt(d).translate(...p.clone().add(q).multiplyScalar(0.5).toArray()), steel, 0, 0.15, 1, 0.8); if (i % 2 === 0) add(new CylinderGeometry(0.018, 0.018, 0.4, 8).translate(p.x, p.y - 0.2, p.z), steel, 0, 0.15, 1, 0.8) }
      add(new SphereGeometry(0.07, 14, 10).scale(1, 0.8, 1.8).translate(side * (beam(0.12) - 0.05), deckY(0.12) + 0.12, at(0.12)), side < 0 ? '#ff2a1a' : '#22e06a', 0, 0.3, -1, 0.9)
      // Fenders, as on any boat of a school
      for (const z2 of [-1.4, 0.9]) { const t = (z2 - BOW) / (STERN - BOW); add(new CylinderGeometry(0.13, 0.13, 0.5, 14).translate(side * (beam(t) + 0.09), 0.3, z2), '#22252a', 0, 0.6, 0, 0.93) }
    }
    add(new BoxGeometry(1.9, 0.05, 0.62).rotateX(0.1).translate(0, 1.98, 3.5), '', 1, 0.28, 0.25, 0.9)
    add(new CylinderGeometry(0.03, 0.05, 0.24, 12).translate(0, deckY(0.06) + 0.14, at(0.06)), steel, 0, 0.15, 1, 0.92)
    this.paint = new MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.06, side: DoubleSide })
    world(this.paint, 'boat', {
      uniforms: { uUnfold: this.out }, ...FOLD, head: 'varying vec4 vTone; varying vec2 vGloss;',
      albedo: 'diffuseColor.rgb = mix(vTone.rgb, diffuseColor.rgb, vTone.a);',
      surface: 'roughnessFactor = vGloss.x; metalnessFactor = max(0.0, vGloss.y);',
      // Teak has seams
      normal: 'if (vTone.r > 0.2 && vTone.g < 0.2 && vTone.a < 0.5 && vGloss.y >= 0.0 && N.y > 0.5) diffuseColor.rgb *= 0.7 + 0.5 * texture2D(tNoise, vW.xz * vec2(1.7, 0.3)).r;',
      light: 'if (vGloss.y < 0.0) totalEmissiveRadiance += vTone.rgb * (1.4 + 2.6 * uNight);',
    })
    const hull = new Mesh(mergeGeometries(parts), this.paint)
    hull.castShadow = hull.receiveShadow = true
    hull.frustumCulled = false
    this.group.add(hull)
    // Blades that turn, and the name on the transom
    const blade = mergeGeometries(Array.from({ length: 14 }, (_, i) => new BoxGeometry(0.09, 0.4, 0.015).rotateY(0.6).translate(0, 0.21, 0).rotateZ((i / 14) * Math.PI * 2)))
    const metal = printed(canvas(8, 8, (c) => { c.fillStyle = '#7d848b'; c.fillRect(0, 0, 8, 8) }), 0.05)
    for (const side of [-1, 1]) { const f = new Mesh(blade, metal); f.position.set(side * 1.12, 1.12, 2.45); this.fans.push(f); this.group.add(f) }
    const name = new Mesh(new PlaneGeometry(1.7, 0.5), printed(canvas(1024, 300, (c) => { c.fillStyle = '#15171b'; c.fillRect(0, 0, 1024, 300); c.fillStyle = '#ffc629'; c.textAlign = 'center'; fitText(c, 'S.S. STUDENT DRIVER', 512, 150, 960, 130, 850); c.fillStyle = '#f2f0ea'; fitText(c, 'Los Angeles', 512, 250, 600, 84, 650) }), 0.7))
    name.position.set(0, 0.2, STERN + 0.035)
    this.group.add(name)
    this.set(0)
  }
  color(paint: string) { this.paint.color.set(paint) }
  /** 0 is a car with nothing on it, 1 a boat. */
  set(k: number) {
    this.out.value = k
    this.group.visible = k > 0
    for (const o of this.group.children.slice(1)) o.visible = k >= 0.97
  }
  spin(angle: number) { for (const [i, f] of this.fans.entries()) f.rotation.z = i ? angle : -angle }
}
