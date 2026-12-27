import {
  AdditiveBlending, Color, CylinderGeometry, ExtrudeGeometry, Group, InstancedBufferAttribute, Matrix4, Mesh, PlaneGeometry, ShaderMaterial, Shape,
  type InstancedMesh,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { instanced, place, seeded } from './city'
import { BLOCK_X, BLOCK_Z, layLanes, offset, SCHOOL, signal, type P2 } from './map'
import { corners, type Pose } from './physics'
import { COMMON, END, shared } from './shared'

interface Loop { path: P2[]; stops: { at: number; row: number; ns: boolean; lights: boolean }[] }
interface Other { loop: Loop | null; s: number; v: number; pose: Pose; waited: number; cleared: number; stunned: number }

/** A lap around some blocks that only ever turns right. */
function lap(c0: number, c1: number, r0: number, r1: number): Loop {
  const W = c0 * BLOCK_X, E = c1 * BLOCK_X, S = r0 * BLOCK_Z, N = r1 * BLOCK_Z, mid = S - BLOCK_Z * 0.5
  const path = layLanes([[W, mid], [W, N], [E, N], [E, S], [W, S], [W, mid]], 5.35)
  const stops: Loop['stops'] = []
  for (let i = 1; i < path.length; i++) {
    const [ax, az] = offset(...path[i - 1]), [bx, bz] = offset(...path[i])
    const ns = Math.abs(ax) < 7 && Math.abs(az) >= 17.6 && Math.abs(bz) < 17.6
    const ew = Math.abs(az) < 7 && Math.abs(ax) >= 17.6 && Math.abs(bx) < 17.6
    if (!ns && !ew) continue
    const col = Math.round(path[i][0] / BLOCK_X)
    stops.push({ at: i, row: Math.round(path[i][1] / BLOCK_Z), ns, lights: col === 0 })
  }
  return { path, stops }
}

const COUNT = 22
/** Parked outside the school, nose in. */
const PARKED: Pose[] = [{ x: 37, z: SCHOOL.door.z + 16.1, yaw: -Math.PI / 2 }, { x: 37, z: SCHOOL.door.z - 9.6, yaw: Math.PI / 2 }, { x: 37, z: SCHOOL.door.z - 16, yaw: -Math.PI / 2 }]

/** The speed that keeps a safe distance to something `gap` metres ahead. */
const follow = (gap: number) => Math.max(0, gap - 6.8) * 0.9

export class Traffic {
  readonly group = new Group()
  /** Footprints of every other car, for collisions. */
  readonly boxes: P2[][] = []
  readonly cars: Other[] = []
  private readonly meshes: InstancedMesh[]
  private readonly m = new Matrix4()

  constructor() {
    const rand = seeded(991)
    const loops = [lap(0, 1, 0, -1), lap(-1, 0, 0, -1), lap(0, 1, -1, -2), lap(-1, 0, -1, -2), lap(0, 1, -2, -3), lap(-1, 0, -2, -3), lap(-1, 1, 0, -3), lap(-1, 0, 0, -3)]
    for (let i = 0; i < COUNT; i++) {
      const loop = loops[i % loops.length], n = Math.floor(i / loops.length)
      this.cars.push({ loop, s: ((n + 0.35 + rand() * 0.4) / 3) * loop.path.length, v: 9, pose: { x: 0, z: 0, yaw: 0 }, waited: 0, cleared: -1, stunned: 0 })
    }
    // Nobody starts inside another car
    const spot = (c: Other) => c.loop!.path[Math.floor(c.s) % c.loop!.path.length]
    this.cars.forEach((c, i) => {
      for (let k = 0; k < 40 && this.cars.slice(0, i).some((o) => Math.hypot(spot(o)[0] - spot(c)[0], spot(o)[1] - spot(c)[1]) < 14); k++) c.s += 6
    })
    for (const pose of PARKED) this.cars.push({ loop: null, s: 0, v: 0, pose, waited: 0, cleared: -1, stunned: 0 })

    // A sedan, cut out from its side profile
    const side = new Shape()
    side.moveTo(-2.2, 0.32)
    for (const [x, y] of [[-2.25, 0.72], [-1.9, 0.95], [-1.15, 1.02], [-0.55, 1.42], [0.75, 1.45], [1.4, 1.02], [2.1, 0.86], [2.28, 0.6], [2.2, 0.3]]) side.lineTo(x, y)
    const shell = new ExtrudeGeometry(side, { depth: 1.5, bevelSize: 0.13, bevelThickness: 0.14, bevelSegments: 2 }).translate(0, 0, -0.75).rotateY(-Math.PI / 2)
    const wheel = (x: number, z: number) => new CylinderGeometry(0.33, 0.33, 0.24, 14).rotateZ(Math.PI / 2).translate(x, 0.33, z).toNonIndexed()
    const geometry = mergeGeometries([shell, wheel(0.8, 1.4), wheel(-0.8, 1.4), wheel(0.8, -1.4), wheel(-0.8, -1.4)])
    const colors = ['#c9ccd1', '#23262d', '#8b1f24', '#1f3f73', '#e9e6df', '#4b5058', '#0f5a4a'].map((c) => new Color(c))
    geometry.setAttribute('aTint', new InstancedBufferAttribute(new Float32Array(this.cars.flatMap(() => { const c = colors[Math.floor(rand() * colors.length)]; return [c.r, c.g, c.b] })), 3))
    const start = this.cars.map(() => place(0, -50, 0))
    const body = instanced(geometry, new ShaderMaterial({
      uniforms: shared,
      vertexShader: `${COMMON} attribute vec3 aTint; varying vec3 vWorld, vN, vP, vT; void main() { vN = mat3(instanceMatrix) * normal; vP = position; vT = aTint; vWorld = (instanceMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0); }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec3 vWorld, vN, vP, vT;
        void main() {
          vec3 n = normalize(vN), v = normalize(vWorld - cameraPosition), r = reflect(v, n);
          vec3 sky = mix(uHorizon, uMid, clamp(r.y * 3.0, 0.0, 1.0));
          float edge = 0.06 + 0.94 * pow(1.0 - max(dot(-v, n), 0.0), 4.0);
          vec3 c = vT * (uAmbient * (0.4 + 0.5 * n.y) + uSun * uSunPower * 0.18 * max(dot(n, uSunDir), 0.0) + vec3(1.0, 0.7, 0.42) * uNight * max(n.y, 0.0) * 0.28);
          c += sky * edge * 0.55;
          float shell = step(0.72, abs(vP.x));
          float glass = step(1.05, vP.y) * step(vP.y, 1.38) * (shell > 0.5 ? step(vP.z, 0.95 - (vP.y - 1.05) * 1.1) * step(-1.05 + (vP.y - 1.05) * 1.1, vP.z) * step(0.045, abs(vP.z + 0.02)) : 1.0);
          c = mix(c, vec3(0.012) + sky * (0.12 + edge * 0.7), glass);
          float dark = step(vP.y, 0.4);
          vec2 wheel = vec2(abs(vP.z) - 1.4, vP.y - 0.33);
          float tyre = step(length(wheel), 0.36) * shell;
          c = mix(c, vec3(0.012) + vec3(0.12) * step(length(wheel), 0.2) * uAmbient, max(dark, tyre));
          float lamp = smoothstep(0.42, 0.5, abs(vP.x)) * step(0.6, vP.y) * step(vP.y, 0.76);
          c += lamp * step(2.12, vP.z) * vec3(1.0, 0.9, 0.75) * 4.0;
          c += lamp * step(vP.z, -2.1) * vec3(1.0, 0.06, 0.05) * 2.0;
          gl_FragColor = vec4(haze(c, vWorld), 1.0);
          ${END}
        }`,
    }), start)
    const flare = instanced(new PlaneGeometry(1, 1), new ShaderMaterial({
      uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying vec3 vC; varying float vSpread;
        void main() {
          vUv = uv - 0.5;
          vec3 at = (instanceMatrix * vec4(0.0, 0.68, 0.0, 1.0)).xyz, nose = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, 1.0));
          vec3 eye = normalize(cameraPosition - at);
          float face = dot(nose, eye), front = step(0.0, face);
          at += nose * (front > 0.5 ? 2.3 : -2.3);
          vec4 v = viewMatrix * vec4(at, 1.0);
          vSpread = 0.7 * abs(face);
          vC = mix(vec3(0.9, 0.06, 0.05), vec3(1.0, 0.86, 0.68), front) * (0.2 + 0.8 * uNight) * exp(v.z * 0.008) * smoothstep(0.25, 0.8, abs(face));
          v.xy += position.xy * vec2(4.6, 2.4);
          gl_Position = projectionMatrix * v;
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying vec3 vC; varying float vSpread;
        void main() {
          vec2 p = vUv * vec2(4.6, 2.4), o = vec2(vSpread, 0.0);
          float a = exp(-length(p - o) * 4.5) + exp(-length(p + o) * 4.5);
          gl_FragColor = vec4(vC * a * 1.3 * smoothstep(0.5, 0.3, max(abs(vUv.x), abs(vUv.y))), 1.0);
          ${END}
        }`,
    }), start)
    flare.count = COUNT
    flare.renderOrder = 6
    this.meshes = [body, flare]
    this.group.add(body as Mesh, flare as Mesh)
    this.update(0, 0, { x: 0, z: 999, yaw: 0 })
  }

  /** Someone drove into car i. */
  bump(at: Pose) {
    for (const c of this.cars) if (c.loop && Math.hypot(c.pose.x - at.x, c.pose.z - at.z) < 5.5) { c.v = 0; c.stunned = 2.5 }
  }

  update(dt: number, time: number, player: Pose) {
    for (const c of this.cars) if (c.loop) this.move(c, c.loop, dt, time, player)
    this.boxes.length = 0
    this.cars.forEach((c, i) => {
      this.m.makeRotationY(c.pose.yaw + Math.PI).setPosition(c.pose.x, 0, c.pose.z)
      this.meshes[0].setMatrixAt(i, this.m)
      if (c.loop) this.meshes[1].setMatrixAt(i, this.m)
      if (Math.hypot(c.pose.x - player.x, c.pose.z - player.z) < 16) this.boxes.push(corners(c.pose, 0.88, 2.28, 2.28))
    })
    for (const m of this.meshes) m.instanceMatrix.needsUpdate = true
  }

  /** How far along its own path car c would meet something at p. */
  private gap({ loop, s, pose }: Other, p: Pose) {
    if (!loop || Math.abs(p.x - pose.x) > 22 || Math.abs(p.z - pose.z) > 22) return Infinity
    for (let k = 3; k <= 20; k += 1.5) {
      const [x, z] = loop.path[Math.floor(s + k) % loop.path.length]
      if (Math.hypot(p.x - x, p.z - z) < 1.9) return k + 1.5
    }
    return Infinity
  }

  private move(c: Other, loop: Loop, dt: number, time: number, player: Pose) {
    const { path, stops } = loop, n = path.length
    const at = (s: number): P2 => { const i = Math.floor(s), k = s - i, a = path[i % n], b = path[(i + 1) % n]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] }
    const fx = -Math.sin(c.pose.yaw), fz = -Math.cos(c.pose.yaw)
    let want = 10.5
    const [x4, z4] = at(c.s + 9)
    const bend = Math.abs((x4 - c.pose.x) * -fz + (z4 - c.pose.z) * fx)
    if (bend > 1) want = 6

    for (const s of stops) {
      const gap = (s.at - (c.s + 2.3) + n) % n
      if (gap > 26 || c.cleared === s.at) continue
      const closed = s.lights ? signal(s.row, s.ns, time) !== 'go' && !(signal(s.row, s.ns, time) === 'slow' && gap < 7) : true
      if (!closed) continue
      want = Math.min(want, Math.sqrt(Math.max(0, gap - 0.5) * 2 * 3.2))
      if (!s.lights && gap < 1.4 && c.v < 0.5) { c.waited += dt; if (c.waited > 1.1) { c.cleared = s.at; c.waited = 0 } }
    }
    if (c.cleared >= 0 && ((c.s - c.cleared + n) % n) > 30 && ((c.s - c.cleared + n) % n) < 60) c.cleared = -1

    // The player is a car like any other, except that everyone gives way to them.
    want = Math.min(want, follow(this.gap(c, player)))
    this.cars.forEach((o, i) => {
      if (o === c) return
      const gap = this.gap(c, o.pose)
      // Two cars that meet at a corner both see each other. The one listed first goes.
      if (gap < Infinity && !(o.loop && i > this.cars.indexOf(c) && this.gap(o, c.pose) < Infinity)) want = Math.min(want, follow(gap))
    })
    c.stunned = Math.max(0, c.stunned - dt)
    if (c.stunned) want = 0
    c.v += Math.max(-9 * dt, Math.min(3 * dt, want - c.v))
    c.s = (c.s + Math.max(0, c.v) * dt) % n
    const [x, z] = at(c.s), [bx, bz] = at(c.s + 1.4 + n - 2.8), [ex, ez] = at(c.s + 1.4)
    c.pose = { x, z, yaw: Math.atan2(-(ex - bx), -(ez - bz)) }
  }
}
