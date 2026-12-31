import { AdditiveBlending, CylinderGeometry, DoubleSide, Group, Mesh, PlaneGeometry, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three'
import { Builder } from './build'
import { own, X, type Beam } from './palace'
import { COMMON, END, shared } from './shared'

/** How far the lens is in front of the pole. */
const HEAD = 0.075

const air = (uniforms: Record<string, { value: unknown }>, vertex: string, fragment: string) => new ShaderMaterial({
  uniforms: { ...shared, ...uniforms }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
  vertexShader: `${COMMON} varying vec2 vUv; varying vec3 vW; varying float vFar; uniform vec3 uA, uB; void main() { vUv = uv; ${vertex} }`,
  fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vW; varying float vFar; uniform vec3 uA, uB; void main() { ${fragment} ${END} }`,
})
/**
 * A beam is a thread of light. It can only be seen because of the dust in the air, so it is brighter where more of it floats, and
 * it never gets thinner than a pixel. The glass of the lens and the spot at the other end are much brighter.
 */
const thread = () => air({ uA: { value: new Vector3() }, uB: { value: new Vector3() } }, /* glsl */ `
  vec3 at = mix(uA, uB, position.y + 0.5), eye = cameraPosition - at; vFar = length(eye);
  vec3 side = normalize(cross(uB - uA, eye)) * max(0.017, vFar * 0.0042);
  vW = at + side * position.x * 2.0; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);`, /* glsl */ `
  float r = abs(vUv.x - 0.5) * 2.0, l = length(uB - uA), s = vUv.y * l;
  vec2 q = vec2(s * 0.55, vW.x * 0.2 + vW.z * 0.2);
  float motes = texture2D(tNoise, q + vec2(uTime * 0.013, uTime * 0.021)).r, grain = texture2D(tNoise, vec2(s * 3.1 - uTime * 0.05, 0.37 + uTime * 0.02)).g;
  float dusty = 0.42 + 0.85 * smoothstep(0.25, 0.8, motes) + 1.5 * smoothstep(0.66, 0.9, grain), ends = exp(-s * 5.0) + exp(-(l - s) * 5.0);
  float core = exp(-r * r * 46.0), halo = exp(-r * 4.6) * (1.0 - r);
  gl_FragColor = vec4((vec3(1.0, 0.08, 0.05) * core * 1.5 + vec3(1.0, 0.45, 0.35) * core * core * 0.5 + vec3(0.8, 0.01, 0.008) * halo * 0.34) * (dusty + ends), 1.0);`)
/** Where a beam starts and ends: a hot point with a soft star around it. */
const spark = () => air({ uA: { value: new Vector3() }, uB: { value: new Vector3() } }, /* glsl */ `
  vec4 v = viewMatrix * vec4(uA, 1.0); vFar = -v.z; v.z += 0.03; v.xy += position.xy * (0.11 + vFar * 0.012); vW = uA; gl_Position = projectionMatrix * v;`, /* glsl */ `
  vec2 q = vUv * 2.0 - 1.0; float r = length(q);
  float hot = exp(-r * r * 190.0), glow = exp(-r * 9.0) * smoothstep(1.0, 0.5, r), ray = exp(-abs(q.y) * 60.0) * exp(-abs(q.x) * 7.0) * smoothstep(1.0, 0.6, abs(q.x));
  gl_FragColor = vec4(vec3(1.0, 0.07, 0.05) * (glow * 0.5 + ray * 0.35) * (0.93 + 0.07 * sin(uTime * 31.0)) + vec3(1.0, 0.6, 0.5) * hot * 2.4, 1.0);`)

const BLACK = { rough: 0.38, metal: 0.55 }, STEEL = { rough: 0.28, metal: 0.85 }
/** A slim stand with a light eye at the height of the beam: one sends it, and one across the room receives it. */
function stand(y: number, sends: boolean) {
  const g = new Group(), b = new Builder()
  b.add(new CylinderGeometry(0.125, 0.14, 0.018, 40).translate(0, 0.009, 0), '#17181b', BLACK)
  b.add(new CylinderGeometry(0.03, 0.04, 0.05, 24).translate(0, 0.04, 0), '#17181b', BLACK)
  b.add(new CylinderGeometry(0.016, 0.016, y - 0.1, 20).translate(0, (y - 0.1) / 2 + 0.03, 0), '#9298a0', STEEL)
  b.add(new CylinderGeometry(0.021, 0.021, 0.035, 20).translate(0, y - 0.115, 0), '#17181b', BLACK)
  // The head looks along +x: a housing with cooling ribs, a dark tube, and the ring around the lens
  b.box(-0.075, 0.05, y - 0.045, y + 0.045, -0.034, 0.034, '#1c1e22', BLACK)
  b.box(-0.02, 0.02, y - 0.09, y - 0.045, -0.013, 0.013, '#26292e', BLACK)
  for (let i = 0; i < 5; i++) b.box(-0.066 + i * 0.014, -0.06 + i * 0.014, y + 0.045, y + 0.055, -0.03, 0.03, '#1c1e22', BLACK)
  b.add(new CylinderGeometry(0.024, 0.027, 0.03, 28, 1, true).rotateZ(-Math.PI / 2).translate(0.06, y, 0), '#0d0e10', BLACK)
  b.add(new TorusGeometry(0.0235, 0.0035, 12, 32).rotateY(Math.PI / 2).translate(HEAD, y, 0), '#aab0b8', STEEL)
  b.add(new CylinderGeometry(0.021, 0.021, 0.003, 28).rotateZ(Math.PI / 2).translate(0.062, y, 0), sends ? '#ff2a1a' : '#5a0906', sends ? 3 : { rough: 0.1, metal: 0.2, glow: 0.5 })
  b.add(new SphereGeometry(0.0035, 10, 8).translate(-0.045, y + 0.03, 0.035), sends ? '#ff3018' : '#35ff5a', 5)
  // The cable leaves behind the foot and lies on the floor
  for (let i = 0; i < 9; i++) { const p = (k: number): [number, number, number] => [-0.11 - k * 0.035, 0.006, Math.sin(k * 0.8) * 0.05]; b.beam(p(i), p(i + 1), 0.005, '#0c0c0d', { rough: 0.7 }, 8) }
  g.add(b.mesh())
  return g
}
/** A motor under the ceiling with a head that swings from side to side. */
function scanner() {
  const g = new Group(), head = new Group(), b = new Builder(), h = new Builder()
  b.add(new CylinderGeometry(0.1, 0.1, 0.03, 40).translate(0, -0.015, 0), '#1c1e22', BLACK)
  b.add(new CylinderGeometry(0.02, 0.02, 0.16, 20).translate(0, -0.1, 0), '#9298a0', STEEL)
  for (const s of [-1, 1]) b.box(-0.02, 0.02, -0.32, -0.17, s * 0.07 - 0.006, s * 0.07 + 0.006, '#1c1e22', BLACK)
  b.box(-0.022, 0.022, -0.185, -0.165, -0.076, 0.076, '#1c1e22', BLACK)
  h.add(new CylinderGeometry(0.045, 0.052, 0.13, 32).translate(0, -0.01, 0), '#202327', BLACK)
  h.add(new SphereGeometry(0.045, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.055, 0), '#202327', BLACK)
  h.add(new CylinderGeometry(0.012, 0.012, 0.14, 16).rotateX(Math.PI / 2), '#9298a0', STEEL)
  h.add(new TorusGeometry(0.041, 0.005, 12, 36).rotateX(Math.PI / 2).translate(0, -0.076, 0), '#aab0b8', STEEL)
  h.add(new CylinderGeometry(0.038, 0.038, 0.004, 32).translate(0, -0.072, 0), '#ff2a1a', 3)
  h.add(new SphereGeometry(0.005, 10, 8).translate(0.05, 0.03, 0), '#ff3018', 5)
  head.position.y = -0.29
  head.add(h.mesh())
  g.add(b.mesh(), head)
  return { g, head }
}

interface Line { beam: Beam; thread: Mesh; a: Mesh; b: Mesh; gear: Group; head: Group | null; from: Vector3; to: Vector3 }
/** All beams of one room, with the devices that make them. Built once for each room that has any. */
export class Lasers {
  readonly group = new Group()
  private readonly lines: Line[] = []
  on = false
  constructor(beams: Beam[]) {
    for (const beam of beams) {
      const ribbon = new Mesh(new PlaneGeometry(1, 1), thread()), a = new Mesh(new PlaneGeometry(2, 2), spark()), b = new Mesh(new PlaneGeometry(2, 2), spark()), gear = new Group(), up = beam.a[1] > 2
      for (const m of [ribbon, a, b]) { m.frustumCulled = false; m.renderOrder = 8 }
      let head: Group | null = null
      if (up) { const s = scanner(); gear.add(s.g); s.g.position.set(X + beam.a[0], beam.a[1], beam.a[2]); head = s.head } else {
        const s = stand(beam.a[1], true), r = stand(beam.b[1], false)
        s.position.set(X + beam.a[0], 0, beam.a[2]); r.position.set(X + beam.b[0], 0, beam.b[2]); r.rotation.y = Math.PI
        gear.add(s, r)
      }
      this.lines.push({ beam, thread: ribbon, a, b, gear, head, from: new Vector3(), to: new Vector3() })
      this.group.add(gear, ribbon, a, b)
    }
  }
  /** Places on the floor where a stand is in the way. */
  static feet(beams: Beam[]) { return beams.filter((b) => b.a[1] <= 2).flatMap((b) => [b.a, b.b]).map((p) => [p[0], p[2]] as const) }

  /** Moves the beams, and says whether one of them touches somebody who stands at x, z and is `high`. */
  sweep(time: number, x: number, z: number, high: number) {
    let hit = false
    const d = new Vector3()
    this.lines.forEach(({ beam, thread, a, b, head, from, to }, i) => {
      from.set(...beam.a); to.set(...beam.b)
      if (head) {
        const [, far, speed, start] = beam.swing!, angle = Math.sin(time * speed + start * Math.PI * 2) * far, y = from.y - 0.29
        // The lens turns around the axis of the motor
        to.set(from.x + angle, 0.01, from.z)
        d.copy(to).setY(0).sub(from).setY(-y).normalize()
        head.rotation.z = Math.atan2(d.x, -d.y)
        from.y = y
        from.addScaledVector(d, 0.076)
        for (let h = 0.05; h < high; h += 0.15) { const k = 1 - h / from.y; hit ||= Math.hypot(from.x + (to.x - from.x) * k - x, from.z - z) < 0.2 }
      } else {
        from.x += HEAD; to.x -= HEAD
        hit ||= Math.abs(z - from.z) < 0.17 && x > from.x - 0.1 && x < to.x + 0.1 && from.y < high
      }
      from.x += X; to.x += X
      for (const m of [thread, a, b]) { const u = (m.material as ShaderMaterial).uniforms; (u.uA.value as Vector3).copy(m === b ? to : from); (u.uB.value as Vector3).copy(to) }
      own.uSpots.value[i].set(to.x, to.y, to.z, head ? 1 : 0.35)
    })
    for (let i = this.lines.length; i < own.uSpots.value.length; i++) own.uSpots.value[i].w = 0
    own.uSpotted.value = 1
    return hit && this.on
  }
  /** Lights off: the devices stay where they are. */
  set(on: boolean) {
    this.on = on
    for (const l of this.lines) l.thread.visible = l.a.visible = l.b.visible = on
    if (!on) own.uSpotted.value = 0
  }
}
