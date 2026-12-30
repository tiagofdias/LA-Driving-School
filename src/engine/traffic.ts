import {
  AdditiveBlending, Color, DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, Vector3,
} from 'three'
import type { TrafficModel } from './assets'
import { Builder, pick, seeded } from './build'
import { BLOCK_X, BLOCK_Z, broken, byHydrant, COLS, DONUT, SET, isClear, layLanes, MID_AVENUE, MID_STREET, offset, PARK_Z, ROWS, SCHOOL, signal, type P2 } from './map'
import { world } from './materials'
import { corners, seenFrom, type Pose } from './physics'
import { COMMON, END, FOLD, FOLD_ALONE, shared } from './shared'

interface Line { at: number; row: number; ns: boolean; lights: boolean }
export interface Loop { path: P2[]; stops: Line[]; closed: boolean }
/** Another car on the road, or standing next to it. */
export interface Other {
  model: number
  paint: Color
  loop: Loop | null
  /** Place along the loop, in metres. */
  s: number
  v: number
  pose: Pose
  roll: number
  brake: number
  waited: number
  cleared: number
  stunned: number
  /** Metres to the left of its lane, now and wanted. */
  shift: number
  shiftTo: number
  cruise: number
  /** -1 blinks right, 1 blinks left, 2 is the hazard lights. */
  blink: number
  /** Black and white, with a bar of lights on the roof. */
  police?: boolean
  /** How high it stands. */
  y?: number
  /** Emergency cars stop for nobody. */
  siren?: boolean
  /** Told to stand still by an event. */
  hold?: boolean
  /** Waits for the visitor to finish a maneuver. */
  yields?: boolean
  /** Has pulled over for a siren. */
  aside?: boolean
  gone?: boolean
  /** Something very heavy has rolled over it: 0 to 1. */
  flat?: number
}
export interface Obstacle { x: number; z: number; r: number }

/** Where a path meets the lines of the crossings on its way. */
export function stopsOf(path: P2[]): Line[] {
  const stops: Line[] = []
  for (let i = 1; i < path.length; i++) {
    const [ax, az] = offset(...path[i - 1]), [bx, bz] = offset(...path[i])
    const ns = Math.abs(ax) < 7.4 && Math.abs(az) >= 17.6 && Math.abs(bz) < 17.6
    const ew = Math.abs(az) < 7.4 && Math.abs(ax) >= 17.6 && Math.abs(bx) < 17.6
    if (ns || ew) stops.push({ at: i, row: Math.round(path[i][1] / BLOCK_Z), ns, lights: Math.round(path[i][0] / BLOCK_X) === 0 })
  }
  return stops
}
/** The point in the middle of the street next to someone, on a street that runs along `yaw`. */
const middle = (p: Pose, yaw: number) => { const [dx, dz] = offset(p.x, p.z); return Math.abs(Math.cos(yaw)) > 0.7 ? { x: p.x - dx, z: p.z } : { x: p.x, z: p.z - dz } }
/** A lap around some blocks that only ever turns right. */
function lap(c0: number, c1: number, r0: number, r1: number): Loop {
  const W = c0 * BLOCK_X, E = c1 * BLOCK_X, S = r0 * BLOCK_Z, N = r1 * BLOCK_Z, mid = S - BLOCK_Z * 0.5
  const path = layLanes([[W, mid], [W, N], [E, N], [E, S], [W, S], [W, mid]], 5.35)
  return { path, stops: stopsOf(path), closed: true }
}

const PAINTS = ['#c9ccd1', '#1b1d22', '#8b1f24', '#1f3f73', '#e9e6df', '#4b5058', '#0f4f41', '#b98a2e', '#6e7175', '#33373d', '#dadcd8', '#7b2f1c'].map((c) => new Color(c))
const MOVING = 18, ROOM = 34, SEEN = 360, NEAR = 60
/** The speed that keeps a safe distance to something `gap` metres ahead. */
const follow = (gap: number) => Math.max(0, gap - 6.6) * 0.9

/** What drives around: mclaren, aventador, centenario, ghost and porsche, in the order of the file. */
const MIX = [0, 0, 1, 1, 2, 3, 3, 3, 4, 4, 4, 4]

export class Traffic {
  readonly group = new Group()
  /** Footprints of the cars close to the visitor, for collisions. */
  readonly boxes: P2[][] = []
  readonly cars: Other[] = []
  readonly parked: Other[] = []
  /** People and things on the road that everyone brakes for. */
  obstacles: Obstacle[] = []
  /** A closed stretch of a right lane. Cars pass it on the left. */
  works: { x: number; z: number; ns: boolean; dir: number } | null = null
  /** Is this place in the picture right now? */
  seen: (x: number, z: number) => boolean = () => false
  /** Cars taken off the road while the visitor needs it. */
  private readonly away: Other[] = []
  private readonly rand = seeded(991)
  private readonly bodies: { mesh: InstancedMesh; paint: InstancedBufferAttribute; state: InstancedBufferAttribute; n: number }[]
  private readonly flare: InstancedMesh
  private readonly blob: InstancedMesh
  private readonly bar: { body: InstancedMesh; glow: InstancedMesh }
  private readonly m = new Matrix4()
  private readonly size = new Vector3()

  constructor(models: TrafficModel[]) {
    // First the cars close by, then the same ones for the distance
    const materials = models.map((t) => this.material(t))
    this.bodies = [...models, ...models].map((t, i) => {
      const far = i >= models.length, geometry = far ? t.far : t.geometry
      const mesh = new InstancedMesh(geometry, materials[i % models.length], ROOM * 2)
      const paint = new InstancedBufferAttribute(new Float32Array(ROOM * 8), 4), state = new InstancedBufferAttribute(new Float32Array(ROOM * 8), 4)
      for (const a of [paint, state, mesh.instanceMatrix]) a.setUsage(DynamicDrawUsage)
      geometry.setAttribute('aPaint', paint)
      geometry.setAttribute('aState', state)
      // The simple cars also throw the shadows of the detailed ones, which follow them in the list
      mesh.castShadow = far
      if (far) {
        mesh.onBeforeShadow = () => { mesh.count = this.bodies[i].n + this.bodies[i - models.length].n }
        mesh.onAfterShadow = () => { mesh.count = this.bodies[i].n }
      }
      mesh.receiveShadow = true
      mesh.frustumCulled = false
      this.group.add(mesh)
      return { mesh, paint, state, n: 0 }
    })
    this.flare = this.flares()
    this.blob = this.blobs()
    this.bar = this.lightBar()
    this.group.add(this.flare, this.blob, this.bar.body, this.bar.glow)
    this.park()
    this.populate()
  }

  private material(t: TrafficModel) {
    return world(new MeshStandardMaterial({ map: t.map, roughness: 0.4 }), 'traffic', {
      both: 'varying vec4 vC, vFx, vPaint, vState; varying vec3 vL;',
      vertexHead: 'attribute vec4 color; attribute vec4 _fx; attribute vec3 _axle; attribute vec4 aPaint, aState;',
      vertex: /* glsl */ `
        vC = color; vFx = _fx; vPaint = aPaint; vState = aState; vL = position;
        if (_axle.x > 0.5) { float c = cos(aState.x), s = sin(aState.x); vec2 q = transformed.yz - _axle.yz; transformed.yz = _axle.yz + vec2(c * q.x - s * q.y, s * q.x + c * q.y); }`,
      albedo: /* glsl */ `
        vec3 coat = vPaint.rgb;
        // Black and white for the police
        if (vPaint.a > 0.5) coat = abs(vL.z + 0.1) < 1.0 && vL.y < 1.0 ? vec3(0.85) : vec3(0.012);
        diffuseColor.rgb *= vC.rgb;
        diffuseColor.rgb = mix(diffuseColor.rgb, coat, vC.a);`,
      surface: 'roughnessFactor = mix(vFx.x, 0.3, vC.a); metalnessFactor = mix(vFx.y, 0.25, vC.a);',
      light: /* glsl */ `
        // Clear coat
        float edge = pow(1.0 - max(dot(N, normalize(cameraPosition - vW)), 0.0), 5.0);
        reflectedLight.indirectSpecular += mix(uHorizon, uMid, clamp(reflect(normalize(vW - cameraPosition), N).y * 3.0, 0.0, 1.0)) * (0.02 + 0.55 * edge) * vC.a;
        float blink = step(0.5, fract(uTime * 1.4)), side = vL.x > 0.0 ? vState.w : vState.z;
        totalEmissiveRadiance += vec3(1.0, 0.03, 0.015) * vFx.z * (0.12 + 0.7 * uNight + 3.2 * vState.y);
        totalEmissiveRadiance += vec3(1.0, 0.93, 0.8) * vFx.w * (0.5 + 3.0 * uNight);
        totalEmissiveRadiance += vec3(1.0, 0.42, 0.02) * max(vFx.z, vFx.w) * side * blink * 4.0 * step(0.35, abs(vL.x));`,
    })
  }

  private flares() {
    const mesh = new InstancedMesh(new PlaneGeometry(1, 1), new ShaderMaterial({
      uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: /* glsl */ `
        ${COMMON} ${FOLD} varying vec2 vUv; varying vec3 vC; varying float vSpread;
        void main() {
          vUv = uv - 0.5;
          vec3 at = (instanceMatrix * vec4(0.0, 0.66, 0.0, 1.0)).xyz, nose = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, -1.0));
          vec3 eye = normalize(cameraPosition - at);
          float face = dot(nose, eye), front = step(0.0, face);
          at += nose * (front > 0.5 ? 2.2 : -2.3);
          vec4 v = seen(at);
          vSpread = 0.7 * abs(face);
          vC = mix(vec3(0.9, 0.06, 0.05), vec3(1.0, 0.88, 0.7), front) * uNight * exp(v.z * 0.008) * smoothstep(0.25, 0.8, abs(face));
          v.xy += position.xy * vec2(4.6, 2.4);
          gl_Position = uNight < 0.05 ? vec4(2.0) : projectionMatrix * v;
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying vec3 vC; varying float vSpread;
        void main() {
          vec2 p = vUv * vec2(4.6, 2.4), o = vec2(vSpread, 0.0);
          float a = exp(-length(p - o) * 5.0) + exp(-length(p + o) * 5.0);
          gl_FragColor = vec4(vC * a * smoothstep(0.5, 0.3, max(abs(vUv.x), abs(vUv.y))), 1.0);
          ${END}
        }`,
    }), ROOM * 3)
    mesh.renderOrder = 6
    mesh.frustumCulled = false
    return mesh
  }
  /** The dark patch under every car that no shadow map gets right. */
  private blobs() {
    const mesh = new InstancedMesh(new PlaneGeometry(2.7, 5.4).rotateX(-Math.PI / 2).translate(0, 0.015, 0), new ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
      uniforms: shared,
      vertexShader: `${FOLD_ALONE} varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * seen((instanceMatrix * vec4(position, 1.0)).xyz); }`,
      fragmentShader: 'varying vec2 vP; void main() { vec2 q = abs(vP) - vec2(0.62, 1.95); float d = length(max(q, 0.0)); gl_FragColor = vec4(0.0, 0.0, 0.0, 0.82 * smoothstep(0.7, 0.0, d)); }',
    }), ROOM * 3)
    mesh.frustumCulled = false
    return mesh
  }
  private lightBar() {
    const b = new Builder()
    b.box(-0.56, 0.56, 1.2, 1.26, -0.14, 0.14, '#15161a')
    b.box(-0.55, -0.1, 1.26, 1.36, -0.12, 0.12, '#1030ff', 1.6)
    b.box(0.1, 0.55, 1.26, 1.36, -0.12, 0.12, '#ff1408', 1.6)
    b.box(-0.1, 0.1, 1.26, 1.34, -0.11, 0.11, '#dfe3e8')
    const glow = new InstancedMesh(new PlaneGeometry(1, 1), new ShaderMaterial({
      uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `${COMMON} ${FOLD} varying vec2 vUv; varying vec3 vC; void main() { vUv = uv - 0.5; float n = floor(float(gl_InstanceID) * 0.5), s = float(gl_InstanceID) - n * 2.0, beat = uTime + n * 0.37; s = s * 2.0 - 1.0; float on = step(0.5, fract(beat * 2.6 + s * 0.25)) * step(0.35, fract(beat * 10.4)); vC = (s < 0.0 ? vec3(0.1, 0.25, 1.0) : vec3(1.0, 0.08, 0.05)) * on * 2.0; vec4 v = seen((instanceMatrix * vec4(s * 0.33, 1.32, 0.0, 1.0)).xyz); v.xy += position.xy * 2.6; gl_Position = projectionMatrix * v; }`,
      fragmentShader: `${COMMON} varying vec2 vUv; varying vec3 vC; void main() { float d = length(vUv) * 2.0; gl_FragColor = vec4(vC * (exp(-d * 6.0) + smoothstep(0.12, 0.0, d)) * smoothstep(1.0, 0.7, d), 1.0); ${END} }`,
    }), ROOM * 2)
    glow.frustumCulled = false
    glow.renderOrder = 7
    const { geometry, material } = b.mesh(), body = new InstancedMesh(geometry, material, ROOM)
    body.frustumCulled = false
    return { body, glow }
  }

  make(change: Partial<Other>): Other {
    return {
      model: pick(MIX, this.rand), paint: pick(PAINTS, this.rand), loop: null, s: 0, v: 0, pose: { x: 0, z: 0, yaw: 0 }, roll: 0, brake: 0, waited: 0, cleared: -1, stunned: 0,
      shift: 0, shiftTo: 0, cruise: 9.5 + this.rand() * 2.2, blink: 0, ...change,
    }
  }

  /** Cars left at the curb, inside the painted spaces. */
  private park() {
    const r = this.rand, near = (v: number, size: number) => Math.abs(v - Math.round(v / size) * size)
    const add = (pose: Pose) => this.parked.push(this.make({ pose }))
    for (const c of COLS) for (const side of [-1, 1]) for (let z = PARK_Z - 98; z < 0; z += 7) {
      const x = c * BLOCK_X + side * 8.4
      if (near(z, BLOCK_Z) < 27 || MID_AVENUE.some((m) => Math.abs(z - m) < 15) || !isClear(x + side * 2, z) || byHydrant(x, z) || r() > (c === 0 ? 0.42 : 0.55)) continue
      if (c === 0 && side > 0 && Math.abs(z - PARK_Z) < 30) continue
      // The way into the doughnut shop
      if (c === 0 && side > 0 && z > DONUT.z0 - 6 && z < DONUT.z1 + 6) continue
      const pose = { x: x + (r() - 0.5) * 0.16, z: z + (r() - 0.5) * 0.9, yaw: (side > 0 ? 0 : Math.PI) + (r() - 0.5) * 0.05 }
      if (c < 0 && side > 0 && z > SET.z0 - 6 && z < SET.z1 + 12) continue
      add(pose)
    }
    for (const row of ROWS) for (const side of [-1, 1]) for (let x = -BLOCK_X + 27; x < BLOCK_X; x += 7) {
      const z = row * BLOCK_Z + side * 8.4
      if (near(x, BLOCK_X) < 27 || MID_STREET.some((m) => Math.abs(x - m) < 15) || !isClear(x, z + side * 2) || byHydrant(x, z) || r() > 0.5) continue
      add({ x: x + (r() - 0.5) * 0.9, z: z + (r() - 0.5) * 0.16, yaw: (side > 0 ? -1 : 1) * (Math.PI / 2) + (r() - 0.5) * 0.05 })
    }
    // Around the practice space, and outside the school
    for (const o of NEIGHBOURS) add({ ...o })
    for (const [z, way] of [[16.1, -1], [-9.6, 1], [-16, -1]]) add({ x: 37, z: SCHOOL.door.z + z, yaw: (way * Math.PI) / 2 })
  }

  private populate() {
    const loops = [lap(0, 1, 0, -1), lap(-1, 0, 0, -1), lap(0, 1, -1, -2), lap(-1, 0, -1, -2), lap(0, 1, -2, -3), lap(-1, 0, -2, -3), lap(-1, 1, 0, -3), lap(-1, 0, 0, -3)]
    for (let i = 0; i < MOVING; i++) {
      const loop = loops[i % loops.length], n = Math.floor(i / loops.length)
      this.cars.push(this.make({ loop, s: ((n + 0.35 + this.rand() * 0.4) / 3) * loop.path.length, v: 9 }))
    }
    // Nobody starts inside another car
    const spot = (c: Other) => c.loop!.path[Math.floor(c.s) % c.loop!.path.length]
    this.cars.forEach((c, i) => {
      for (let k = 0; k < 60 && this.cars.slice(0, i).some((o) => Math.hypot(spot(o)[0] - spot(c)[0], spot(o)[1] - spot(c)[1]) < 14); k++) c.s += 6
    })
  }

  /** Takes parked cars away from a stretch, and moving ones a little further along their way. */
  clear(x: number, z: number, r: number, moving = r) {
    for (let i = this.parked.length; i--;) if (Math.hypot(this.parked[i].pose.x - x, this.parked[i].pose.z - z) < r) this.parked.splice(i, 1)
    for (const c of this.cars) for (let k = 0; c.loop && k < 40; k++) {
      const p = c.loop.path[Math.floor(c.s) % c.loop.path.length]
      if (Math.hypot(p[0] - x, p[1] - z) > moving) break
      c.s = (c.s + 8) % c.loop.path.length
    }
  }
  /** Everyone has left the streets. They come back like those who made room. */
  evacuate() { for (let i = this.cars.length; i--;) if (this.cars[i].loop?.closed) this.away.push(...this.cars.splice(i, 1)) }
  /** Back to an ordinary day: no events, all parked cars in their places. */
  reset() {
    this.works = null
    this.obstacles = []
    this.parked.length = 0
    this.park()
    this.cars.push(...this.away.splice(0))
    for (let i = this.cars.length; i--;) if (!this.cars[i].loop?.closed) this.cars.splice(i, 1)
    for (const c of this.cars) c.shiftTo = 0
  }

  /**
   * Keeps the visitor's side of the street free behind them, so there is room to reverse.
   * Cars nobody can see are taken away, others wait at a distance. `yaw` is the way the street runs.
   */
  makeRoom(player: Pose, yaw: number, all = false, oncoming = false) {
    const street = { ...player, yaw }
    for (let i = this.cars.length; i--;) {
      const c = this.cars[i]
      if (!oncoming) c.yields = false
      if (!c.loop?.closed || Math.cos(c.pose.yaw - yaw) < 0.5) continue
      const [right, ahead] = seenFrom(street, c.pose.x, c.pose.z), side = seenFrom({ ...middle(player, yaw), yaw }, c.pose.x, c.pose.z)[0]
      if (Math.abs(right) > 12 || side < 0.4 || ahead < -80 || ahead > (all ? 45 : 5)) continue
      if (all || !this.seen(c.pose.x, c.pose.z)) this.away.push(...this.cars.splice(i, 1))
      // Oncoming cars that are already close drive past
      else c.yields = ahead < (oncoming ? -24 : -5)
    }
  }
  /** Parked cars that belong to a lesson. They replace those of the last one. */
  setGuests(poses: Pose[]) {
    for (const g of this.guests) { const i = this.parked.indexOf(g); if (i >= 0) this.parked.splice(i, 1) }
    this.guests = poses.map((pose, i) => this.make({ pose: { ...pose }, model: i % 3 === 2 ? 1 : i % 3 }))
    this.parked.push(...this.guests)
  }
  private guests: Other[] = []

  /** The maneuver is over. Cars come back where nobody is looking. */
  giveBack(player: Pose) {
    for (const c of this.cars) c.yields = false
    for (let i = this.away.length; i--;) {
      const c = this.away[i], { x, z } = c.pose
      if (Math.hypot(x - player.x, z - player.z) < 60 || this.seen(x, z) || this.cars.some((o) => Math.hypot(o.pose.x - x, o.pose.z - z) < 16)) continue
      c.v = Math.min(c.v, 6)
      this.cars.push(...this.away.splice(i, 1))
    }
  }

  /** Someone drove into a car. */
  bump(at: Pose) {
    for (const c of this.cars) if (Math.hypot(c.pose.x - at.x, c.pose.z - at.z) < 5.5) { c.v = 0; c.stunned = 2.5 }
  }

  /** Nobody sets off from a stop sign while the visitor is on the crossing. A visitor who waits there may go first. */
  private playerMoves = false
  private last: P2 = [0, 0]

  update(dt: number, time: number, player: Pose) {
    this.playerMoves = Math.hypot(player.x - this.last[0], player.z - this.last[1]) > dt * 0.8
    this.last = [player.x, player.z]
    for (const c of this.cars) if (c.loop) this.move(c, c.loop, dt, time, player)
    for (let i = this.cars.length; i--;) if (this.cars[i].gone) this.cars.splice(i, 1)
    this.boxes.length = 0
    for (const list of [this.cars, this.parked]) for (const c of list) if (!c.flat && Math.abs(c.pose.x - player.x) < 16 && Math.abs(c.pose.z - player.z) < 16) this.boxes.push(corners(c.pose, 0.94, 2.24, 2.24))
  }

  /** Hands the cars around a point to the renderer. */
  draw(x: number, z: number) {
    for (const b of this.bodies) b.n = 0
    let all = 0, lit = 0, bars = 0, sirens = 0
    // The nearest come first, in case there are more than the renderer has room for
    const seen: { c: Other; d: number }[] = []
    for (const list of [this.cars, this.parked]) for (const c of list) {
      const d = Math.hypot(c.pose.x - x, c.pose.z - z)
      // A car right behind the visitor's would fill the picture
      // Cars out of the picture only matter for the shadows they throw into it
      if (d < SEEN && d > (c.police ? 1.6 : 3.4) && (d < 24 || this.seen(c.pose.x, c.pose.z))) seen.push({ c, d })
    }
    seen.sort((a, b) => a.d - b.d)
    for (const { c, d } of seen) {
      const { pose } = c
      const b = this.bodies[c.model + (d > NEAR ? this.bodies.length / 2 : 0)], i = b.n
      if (i >= ROOM) continue
      b.n++
      this.m.makeRotationY(pose.yaw).setPosition(pose.x, c.y ?? 0, pose.z)
      if (c.flat) { c.flat = Math.min(1, c.flat + 0.2); this.m.scale(this.size.set(1 + c.flat * 0.13, 1 - c.flat * 0.8, 1 + c.flat * 0.06)) }
      b.mesh.setMatrixAt(i, this.m)
      b.paint.setXYZW(i, c.paint.r, c.paint.g, c.paint.b, c.siren || c.police ? 1 : 0)
      b.state.setXYZW(i, c.roll, c.brake, c.blink === 1 || c.blink === 2 ? 1 : 0, c.blink === -1 || c.blink === 2 ? 1 : 0)
      this.blob.setMatrixAt(all++, this.m)
      if (c.loop || c.siren) this.flare.setMatrixAt(lit++, this.m)
      if (c.siren || c.police) this.bar.body.setMatrixAt(bars++, this.m)
      if (c.siren) for (let k = 0; k < 2; k++) this.bar.glow.setMatrixAt(sirens++, this.m)
    }
    const half = this.bodies.length / 2
    for (let k = 0; k < half; k++) {
      const near = this.bodies[k], far = this.bodies[k + half]
      for (let i = 0; i < near.n; i++) { near.mesh.getMatrixAt(i, this.m); far.mesh.setMatrixAt(far.n + i, this.m) }
    }
    for (const b of this.bodies) { b.mesh.count = b.n; for (const a of [b.mesh.instanceMatrix, b.paint, b.state]) a.needsUpdate = true }
    this.blob.count = all
    this.flare.count = lit
    this.bar.body.count = bars
    this.bar.glow.count = sirens
    this.bar.body.instanceMatrix.needsUpdate = this.bar.glow.instanceMatrix.needsUpdate = true
    this.blob.instanceMatrix.needsUpdate = this.flare.instanceMatrix.needsUpdate = true
  }

  /** How far along its own path car c would meet something at a point. */
  private gap(c: Other, x: number, z: number, r = 1.9) {
    const { loop, s, pose } = c
    if (!loop || Math.abs(x - pose.x) > 24 || Math.abs(z - pose.z) > 24) return Infinity
    const n = loop.path.length
    for (let k = 3; k <= 21; k += 1.2) {
      const i = Math.floor(s + k)
      if (!loop.closed && i >= n - 1) break
      const [ax, az] = loop.path[i % n], [bx, bz] = loop.path[(i + 1) % n], l = Math.hypot(bx - ax, bz - az) || 1
      const px = ax + ((bz - az) / l) * c.shift, pz = az - ((bx - ax) / l) * c.shift
      if (Math.hypot(x - px, z - pz) < r) return k + 1.2
    }
    return Infinity
  }

  /**
   * Is a car coming from the left, in the way of a right turn? `x, z` is at the line and `fx, fz` points over the crossing.
   * With `time`, a car that stands at a light counts too when it is green, or will be in a moment.
   */
  fromLeft(x: number, z: number, fx: number, fz: number, far: number, time?: number, except?: Other, player?: Pose) {
    const [ox, oz] = offset(x + fx * 14, z + fz * 14), cx = x + fx * 14 - ox, cz = z + fz * 14 - oz
    const comes = (p: Pose) => {
      const dx = p.x - cx, dz = p.z - cz, along = dx * -fz + dz * fx
      return along > -far && along < 8 && Math.abs(dx * fx + dz * fz) < 10 && Math.sin(p.yaw) * fz - Math.cos(p.yaw) * fx > 0.7
    }
    const green = time !== undefined && [0, 3].some((s) => signal(Math.round(cz / BLOCK_Z), Math.abs(fx) > 0.7, time + s) === 'go')
    return this.cars.some((o) => o !== except && (green || o.v > 1) && comes(o.pose)) || !!(player && (green || this.playerMoves) && comes(player))
  }

  private move(c: Other, loop: Loop, dt: number, time: number, player: Pose) {
    const { path, stops, closed } = loop, n = path.length
    if (!closed && c.s > n - 3) { c.gone = true; return }
    const wrap = (i: number) => (closed ? ((i % n) + n) % n : Math.min(n - 1, Math.max(0, i)))
    const at = (s: number): P2 => { const i = Math.floor(s), k = s - i, a = path[wrap(i)], b = path[wrap(i + 1)]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] }
    const [x0, z0] = at(c.s), [x1, z1] = at(c.s + 1), run = Math.hypot(x1 - x0, z1 - z0) || 1, fx = (x1 - x0) / run, fz = (z1 - z0) / run
    let want = c.cruise
    const [x4, z4] = at(c.s + 9), bend = (x4 - x0) * -fz + (z4 - z0) * fx
    if (Math.abs(bend) > 1) want = Math.min(want, 6)
    if (c.blink !== 2 && closed) { const [x8, z8] = at(c.s + 24), turn = (x8 - x0) * -fz + (z8 - z0) * fx; c.blink = turn > 5 ? -1 : turn < -5 ? 1 : 0 }

    if (!c.siren) for (const s of stops) {
      const gap = closed ? (s.at - (c.s + 2.3) + n) % n : s.at - (c.s + 2.3)
      if (gap > 28 || gap < -0.5 || c.cleared === s.at) continue
      const lamp = signal(s.row, s.ns, time), working = s.lights && broken.row !== s.row
      if (working && (lamp === 'go' || (lamp === 'slow' && gap < 7))) { c.waited = 0; continue }
      want = Math.min(want, Math.sqrt(Math.max(0, gap - 0.5) * 2 * 3.2))
      // California lets cars turn right on red after a full stop, when nobody is coming
      const may = !working || (lamp === 'stop' && c.blink === -1 && !this.fromLeft(c.pose.x, c.pose.z, fx, fz, 60, time, c, player))
      // At a stop sign they take turns: nobody sets off while another car is still on the crossing
      const taken = () => { const [ox, oz] = offset(c.pose.x, c.pose.z), x = c.pose.x - ox, z = c.pose.z - oz; return !working && (((this.playerMoves || c.waited < 4.5) && Math.hypot(player.x - x, player.z - z) < 24) || this.cars.some((o) => o !== c && (o.cleared >= 0 || o.v > 3) && Math.hypot(o.pose.x - x, o.pose.z - z) < 23)) }
      if (may && gap < 1.4 && c.v < 0.5) { c.waited += dt; if (c.waited > 1.1 && !taken()) { c.cleared = s.at; c.waited = 0 } }
    }
    if (c.cleared >= 0) { const past = closed ? (c.s - c.cleared + n) % n : c.s - c.cleared; if (past > 30 && past < 60) c.cleared = -1 }

    // Around a closed lane
    if (this.works && closed) {
      const w = this.works, along = w.ns ? (w.z - c.pose.z) * w.dir : (w.x - c.pose.x) * w.dir, across = w.ns ? Math.abs(c.pose.x - w.x) : Math.abs(c.pose.z - w.z)
      c.shiftTo = across < 5 && (w.ns ? fz : fx) * w.dir > 0.9 && along < 34 && along > -14 ? 3.5 : 0
    }
    // Everyone drives to the right and stops for a siren behind them, but never on a crossing
    if (closed) {
      const [ox, oz] = offset(c.pose.x, c.pose.z)
      const siren = Math.max(Math.abs(ox), Math.abs(oz)) > 19 && this.cars.some((o) => { if (!o.siren || Math.cos(o.pose.yaw - c.pose.yaw) < 0.7) return false; const [right, ahead] = seenFrom(o.pose, c.pose.x, c.pose.z); return Math.abs(right) < 12 && ahead > -6 && ahead < 60 })
      if (siren) { c.aside = true; c.shiftTo = -0.9; want = Math.min(want, c.shift < -0.7 ? 0 : 3) } else if (c.aside) { c.aside = false; c.shiftTo = 0 }
    }
    c.shift += Math.max(-1.9 * dt, Math.min(1.9 * dt, c.shiftTo - c.shift)) * Math.min(1, c.v / 4)

    // The visitor is a car like any other, except that everyone gives way to them
    const [px, pz] = [player.x, player.z]
    want = Math.min(want, follow(this.gap(c, px, pz)))
    for (const o of this.obstacles) want = Math.min(want, follow(this.gap(c, o.x, o.z, o.r + 1.1) + 2.4))
    if (!c.siren) this.cars.forEach((o, i) => {
      if (o === c) return
      const gap = this.gap(c, o.pose.x, o.pose.z)
      // Two cars that meet at a corner both see each other. The one listed first goes.
      if (gap < Infinity && !(i > this.cars.indexOf(c) && this.gap(o, c.pose.x, c.pose.z) < Infinity)) want = Math.min(want, follow(gap))
    })
    c.stunned = Math.max(0, c.stunned - dt)
    if (c.stunned || c.hold || c.yields) want = 0
    const dv = Math.max(-9 * dt, Math.min(3 * dt, want - c.v))
    c.v = Math.max(0, c.v + dv)
    c.brake += ((dv < -1.2 * dt || c.v < 0.2 ? 1 : 0) - c.brake) * Math.min(1, dt * 12)
    c.roll = (c.roll - (c.v * dt) / 0.34) % (Math.PI * 2)
    c.s = closed ? (c.s + c.v * dt) % n : c.s + c.v * dt
    const [x, z] = at(c.s), [bx, bz] = at(c.s - 1.4), [ex, ez] = at(c.s + 1.4), l = Math.hypot(ex - bx, ez - bz) || 1, dx = (ex - bx) / l, dz = (ez - bz) / l
    const lean = Math.max(-0.12, Math.min(0.12, (c.shiftTo - c.shift) * 0.08))
    c.pose = { x: x + dz * c.shift, z: z - dx * c.shift, yaw: Math.atan2(-dx, -dz) + lean }
  }
}

/** The cars around the practice space. */
export const NEIGHBOURS: Pose[] = [{ x: 8.42, z: PARK_Z - 7.3, yaw: 0.02 }, { x: 8.38, z: PARK_Z + 7, yaw: -0.015 }]
