import { AdditiveBlending, BackSide, BoxGeometry, ConeGeometry, CylinderGeometry, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, Object3D, PlaneGeometry, Quaternion, ShaderMaterial, Vector3, type Bone } from 'three'
import { Adventure, ease, type Host, type Now } from './adventure'
import { breathe, Builder, canvas, fitText, printed } from './build'
import type { Era } from './era'
import { Lasers } from './lasers'
import { reach, twist } from './limbs'
import { Bag, lamp, loadStatue, pedestal } from './loot'
import { BLOCK_X, CUSTOMS, layLanes, nearest, OUTER, SCHOOL, type P2 } from './map'
import { Pack } from './pack'
import { dust, loadRoom, notice, own, PLANS, PRIZE, shine, STAIRS, X, type Post, type Room } from './palace'
import type { People, Person } from './people'
import type { Drive, Pose } from './physics'
import type { Shot } from './quake'
import { COMMON, END, shared } from './shared'
import { Cord, loadThief, Thief, type Side } from './thief'
import type { Other, Traffic } from './traffic'

type Phase = 'call' | 'wait' | 'intro' | 'sneak' | 'caught' | 'take' | 'leap' | 'drop' | 'flee' | 'run' | 'bust' | 'in' | 'past' | 'gift'
/** The phone that rings on Broadway, next to the curb. */
const PHONE = { x: 11.5, z: -381 }
const WALK = 1.65, RUN = 3.5, SNEAK = 1.05, GUARD = 0.95, HUNT = 2.95
/** How far a guard sees, and half the angle of what they see. */
const FAR = 6.6, ANGLE = 0.44
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const E = BLOCK_X, W = -BLOCK_X
/** From Hill Street to LA Customs, past the school, with as many corners as the police deserve. */
const LANES: P2[] = [...layLanes([[W, -592], [W, -400], [0, -400], [0, -200], [E, -200], [E, 0], [0, 0], [0, CUSTOMS.door.z + 14]], OUTER), [7, CUSTOMS.door.z + 7], [10.5, CUSTOMS.door.z + 2.4], [15, CUSTOMS.door.z], [26, CUSTOMS.door.z]]
const START: Pose = { x: W - 3, z: -560, yaw: Math.PI }
const AGAIN: Pose[] = [START, { x: -44, z: -397, yaw: -Math.PI / 2 }, { x: 40, z: -197, yaw: -Math.PI / 2 }, { x: E - 34, z: -3, yaw: Math.PI / 2 }]
/** Police cars that stand across half of a street. */
const HALVES: Pose[] = [
  { x: -78, z: -393.4, yaw: 0.1 }, { x: -77.4, z: -398.3, yaw: Math.PI + 0.06 },
  { x: -7.4, z: -345, yaw: Math.PI / 2 }, { x: -2.6, z: -344.4, yaw: -Math.PI / 2 + 0.1 },
  { x: E - 7.4, z: -96, yaw: Math.PI / 2 }, { x: E - 2.6, z: -96.6, yaw: -Math.PI / 2 },
  { x: 78, z: -7.2, yaw: 0.07 }, { x: 78.5, z: -2.4, yaw: Math.PI },
]
/** The line on the street leads around those cars, on the other half. */
const WAY: P2[] = LANES.map(([x, z], i): P2 => {
  const [a, b] = [LANES[Math.max(0, i - 1)], LANES[Math.min(LANES.length - 1, i + 1)]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  let k = 0
  for (let j = 0; j < HALVES.length; j += 2) k = Math.max(k, 1 - ease((Math.hypot(x - (HALVES[j].x + HALVES[j + 1].x) / 2, z - (HALVES[j].z + HALVES[j + 1].z) / 2) - 9) / 17))
  return [x + ((b[1] - a[1]) / l) * k * 9.5, z - ((b[0] - a[0]) / l) * k * 9.5]
})
/** Where she stands in the school in the end: against the east wall of the hall. */
const HOME = { x: SCHOOL.hall.x1 - 0.75, z: -117.2 }
/** The last film in the gallery starts here when it has been seen before. */
const KNEEL = 5, ALARM = 9.6

interface Guard {
  who: Person
  torch: Group
  cone: Mesh
  ring: Mesh
  post: Post
  /** Which place on the way is next, seconds left to stand there, and seconds until the way is worked out again. */
  i: number
  rest: number
  due: number
  goal: P2
  /** 0 to 1, how much of the thief has been noticed, and where. */
  seen: number
  spot: P2 | null
  look: number
  mood: 'walk' | 'stand' | 'doze' | 'check' | 'hunt'
  /** Seconds until they come through the door. */
  late: number
  clock: number
}

/** Metal, a lens that glows, and a grip. */
function flashlight() {
  const g = new Group(), b = new Builder(), steel = { rough: 0.3, metal: 0.7 }
  b.add(new CylinderGeometry(0.017, 0.017, 0.17, 14).rotateX(Math.PI / 2).translate(0, 0, 0.03), '#1b1d21', steel)
  b.add(new CylinderGeometry(0.017, 0.029, 0.06, 18).rotateX(-Math.PI / 2).translate(0, 0, -0.085), '#26292e', steel)
  b.add(new CylinderGeometry(0.024, 0.024, 0.004, 18).rotateX(Math.PI / 2).translate(0, 0, -0.117), '#fff2d2', 9)
  g.add(b.mesh())
  return g
}
/** Where the handset hangs. */
const CRADLE = new Vector3(-0.09, 1.47, 0.18)
/** A public phone under a small roof, with a lamp and a sign. */
function booth() {
  const g = new Group(), b = new Builder(), steel = { rough: 0.35, metal: 0.75 }, dark = { rough: 0.5, metal: 0.3 }
  b.box(-0.05, 0.05, 0, 2.2, -0.05, 0.05, '#6d7278', steel); b.box(-0.2, 0.2, 0, 0.03, -0.2, 0.2, '#54595f', steel)
  b.box(-0.36, 0.36, 0.86, 2.02, -0.04, 0, '#1d3f86', dark)
  // Short steel wings with a bright edge, so that a face can be seen from the side
  for (const s of [-1, 1]) {
    b.box(s * 0.36 - 0.012, s * 0.36 + 0.012, 1.12, 2.02, 0, 0.24, '#1d3f86', dark)
    b.box(s * 0.36 - 0.015, s * 0.36 + 0.015, 1.12, 2.02, 0.24, 0.252, '#b9bfc5', steel); b.box(s * 0.36 - 0.015, s * 0.36 + 0.015, 1.108, 1.12, 0, 0.252, '#b9bfc5', steel)
  }
  b.box(-0.4, 0.4, 2.02, 2.1, -0.06, 0.48, '#1d3f86', dark); b.box(-0.3, 0.3, 2, 2.02, 0.08, 0.36, '#fff1d0', 5)
  // The phone itself: a steel box, a cradle, a slot for coins, twelve keys, and a cord
  b.box(-0.17, 0.17, 1.16, 1.74, 0, 0.15, '#22252a', { rough: 0.4, metal: 0.5 }); b.box(-0.155, 0.155, 1.18, 1.72, 0.15, 0.156, '#b9bfc5', steel)
  for (let i = 0; i < 12; i++) b.box(0.015 + (i % 3) * 0.04, 0.045 + (i % 3) * 0.04, 1.52 - Math.floor(i / 3) * 0.042, 1.55 - Math.floor(i / 3) * 0.042, 0.156, 0.164, '#eef0f1', { rough: 0.4, metal: 0.3 })
  b.box(0.02, 0.13, 1.62, 1.68, 0.156, 0.158, '#ffd34d', 1.2); b.box(0.05, 0.1, 1.24, 1.31, 0.156, 0.16, '#33373c', steel)
  const hand = new Builder()
  hand.add(new CylinderGeometry(0.02, 0.02, 0.2, 12).translate(0, 0, 0.03), '#141518', dark)
  for (const s of [-1, 1]) hand.add(new CylinderGeometry(0.034, 0.03, 0.045, 16).rotateX(Math.PI / 2).translate(0, s * 0.1, 0.012), '#141518', dark)
  g.add(b.mesh())
  const phone = new Group()
  phone.add(hand.mesh()); phone.position.copy(CRADLE)
  const cord = new Cord(22, 0.0055)
  g.add(phone, cord.mesh)
  const sign = new Mesh(new PlaneGeometry(0.8, 0.17), printed(canvas(512, 108, (c) => { c.fillStyle = '#1d3f86'; c.fillRect(0, 0, 512, 108); c.fillStyle = '#fff'; c.textAlign = 'center'; fitText(c, 'PHONE', 256, 82, 440, 84, 850) }), 1.5))
  sign.position.set(0, 2.2, 0.484)
  g.add(sign)
  b.home()
  return { g, phone, cord }
}
/** Pieces of a window that fly about. */
class Glass {
  readonly mesh: InstancedMesh
  private readonly bits = Array.from({ length: 260 }, () => ({ at: new Vector3(), v: new Vector3(), spin: new Vector3(), q: new Quaternion(), size: 0 }))
  constructor() {
    const g = new PlaneGeometry(1, 1.4)
    this.mesh = new InstancedMesh(g, new ShaderMaterial({
      side: DoubleSide, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: 'varying vec3 vN, vV; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vN = mat3(modelMatrix) * mat3(instanceMatrix) * normal; vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'varying vec3 vN, vV; void main() { float k = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(0.55, 0.75, 1.0) * (0.14 + 2.2 * pow(k, 12.0) + 0.5 * pow(1.0 - k, 3.0)), 1.0); }',
    }), this.bits.length)
    this.mesh.frustumCulled = false
    this.mesh.visible = false
  }
  smash(x: number, y: number, z: number) {
    for (const b of this.bits) {
      b.at.set(x, y + (Math.random() - 0.5) * 1.9, z + (Math.random() - 0.5) * 1)
      b.v.set(-0.8 + Math.random() * 4.4, (Math.random() - 0.25) * 2.6, (Math.random() - 0.5) * 3)
      b.spin.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(14)
      b.size = 0.02 + Math.random() ** 2 * 0.2
    }
    this.mesh.visible = true
  }
  update(dt: number) {
    if (!this.mesh.visible) return
    const m = new Matrix4(), q = new Quaternion(), s = new Vector3()
    this.bits.forEach((b, i) => {
      if (b.at.y > 0.01) { b.v.y -= 9.8 * dt; b.at.addScaledVector(b.v, dt); b.q.premultiply(q.setFromAxisAngle(s.copy(b.spin).normalize(), b.spin.length() * dt)) }
      this.mesh.setMatrixAt(i, m.compose(b.at, b.q, s.setScalar(b.size)))
    })
    this.mesh.instanceMatrix.needsUpdate = true
  }
}

/** Answer the phone on Broadway, and get one statue out of a mansion before the sun comes up. */
export class Heist extends Adventure {
  private phase: Phase | null = null
  private t = 0
  /** Which room it is. */
  private at = 0
  private readonly rooms = new Map<number, Promise<Room>>()
  private room: Room | null = null
  private readonly set = new Group()
  private readonly era: Era = { id: 'palace', year: 0, look: 10, group: this.set, still: new Group(), ground: [], box: { x0: X - 12, x1: X + 12, z0: -12, z1: 12, top: 6 }, start: { x: X, z: 0, yaw: 0 }, stop: { x: X, z: 0, yaw: 0 }, solids: [], close: [], update: (dt) => this.live(dt) }
  /** The thief: which way the camera looks, how low they are, and how high they jump. */
  private hero: Thief | null = null
  private cam = 0
  private low = 0
  private down = false
  private pressed = false
  private v = 0
  private stride = 0
  private guards: Guard[] = []
  private readonly spare: Guard[] = []
  /** The lasers of the rooms that have any, and those of the room where the thief is. */
  private readonly rays = new Map<number, Lasers>()
  private beams: Lasers | null = null
  /** The statue is in the bag. Then the alarm is on. */
  private taken = false
  private falls = 0
  private loud = 0
  /** This film has been seen before, so it is shorter now. */
  private known = false
  private bag!: Bag
  /** Where the bag hangs on the back. */
  private readonly worn = new Object3D()
  private statue!: Object3D
  private readonly column = pedestal(PRIZE.y)
  private readonly glass = new Glass()
  /** What can be seen through the window of the last room: the moon over the hills, and the lights of the city. */
  private readonly outside = new Mesh(new PlaneGeometry(26, 14), new ShaderMaterial({
    uniforms: shared, vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${COMMON} varying vec2 vP; void main() {
      vec2 p = vP; float hill = -2.1 + 0.9 * texture2D(tNoise, vec2(p.x * 0.03, 0.4)).r + 0.25 * texture2D(tNoise, vec2(p.x * 0.17, 0.1)).r, m = length(p - vec2(-1.6, 0.9));
      vec3 c = mix(vec3(0.1, 0.17, 0.36), vec3(0.02, 0.04, 0.12), smoothstep(-2.0, 5.0, p.y)) + vec3(0.7, 0.8, 1.0) * (smoothstep(0.42, 0.4, m) * (0.8 + 0.5 * texture2D(tNoise, p * 0.5).r) + 0.16 * exp(-m * 1.1));
      if (p.y < hill) { vec2 g = p * vec2(7.0, 11.0), f = fract(g) - 0.5; float h = fract(sin(dot(floor(g), vec2(12.9898, 78.233))) * 43758.5453); c = vec3(0.012, 0.018, 0.035) + mix(vec3(1.0, 0.62, 0.25), vec3(0.9, 0.95, 1.0), fract(h * 7.0)) * step(0.7, h) * smoothstep(0.2, 0.05, length(f)) * smoothstep(0.0, 0.7, hill - p.y); }
      gl_FragColor = vec4(c, 1.0); ${END} }`,
  }))
  private readonly booth = booth()
  private readonly hang = new Group()
  private readonly pack: Pack
  private readonly units: Other[] = []
  private way = 0
  private still = 0
  private stars = 0
  private dwell = 0
  private asked = false
  private crew: { examiner: Person } | null = null
  private told = 0
  private ready = false
  /** How far the camera is behind the thief: less where a wall is close. */
  private boom = 2.35
  readonly peek = { yaw: 0, pitch: 0 }

  constructor(private readonly people: People, private readonly traffic: Traffic, private readonly show: (thing: Object3D) => Promise<void>, private readonly cast: () => Promise<void>) {
    super()
    this.pack = new Pack(traffic)
    this.booth.g.position.set(PHONE.x, 0.14, PHONE.z)
    this.booth.g.rotation.y = -Math.PI / 2
    this.solid = [[[PHONE.x - 0.3, PHONE.z - 0.4], [PHONE.x + 0.3, PHONE.z - 0.4], [PHONE.x + 0.3, PHONE.z + 0.4], [PHONE.x - 0.3, PHONE.z + 0.4]]]
    this.hang.visible = false
    this.group.add(this.booth.g, this.hang)
    // Nothing but the dark outside of the walls
    const dark = new Mesh(new BoxGeometry(60, 30, 60), new ShaderMaterial({ side: BackSide, vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); }' }))
    dark.position.x = X
    this.outside.position.set(X + 9, 3, 0)
    this.outside.rotation.y = -Math.PI / 2
    this.column.g.position.set(X + PRIZE.x, 0, PRIZE.z)
    this.column.g.rotation.y = -Math.PI / 2
    this.column.g.visible = false
    this.set.add(dark, this.outside, this.column.g, this.glass.mesh)
  }

  /* --------------------------------------------------------------- getting it here */

  private fetch(i: number) {
    let job = this.rooms.get(i)
    if (!job && PLANS[i]) {
      job = loadRoom(PLANS[i].id).then(async (room) => { room.group.visible = true; await this.show(room.group); room.group.visible = false; return room })
      job.catch(() => this.rooms.delete(i))
      this.rooms.set(i, job)
    }
    return job
  }
  private leave(i: number) { const job = this.rooms.get(i); this.rooms.delete(i); void job?.then((r) => r.free()).catch(() => {}) }

  /** The first room, the statue and everyone who takes part, while somebody drives up to the phone. */
  private prepare() {
    if (this.asked) return
    this.asked = true
    void (async () => {
      const [statue, thief] = await Promise.all([loadStatue(), loadThief(), this.cast()])
      this.statue = statue
      await breathe()
      const hero = this.hero = new Thief(thief.scene, thief.clips)
      hero.after = () => this.move(hero)
      await breathe()
      this.bag = new Bag(thief.weave)
      this.worn.rotation.z = -0.3
      hero.wear('Spine', this.worn, -0.135, -0.235)
      await breathe()
      for (let i = 0; i < 2; i++) this.spare.push(this.hire())
      const extra = new Group()
      extra.add(this.hero.object, ...this.spare.flatMap((g) => [g.who.object, g.torch, g.cone, g.ring]))
      for (const i of [4, 5]) { const l = new Lasers(PLANS[i].beams); this.rays.set(i, l); extra.add(l.group); await breathe() }
      extra.add(this.statue, this.bag.group, this.column.g)
      // The same statue on the same column stands in the school from the end of the story on
      const home = this.column.g.clone(), she = this.statue.clone()
      home.position.set(0, 0, 0); home.rotation.y = 0; home.visible = true
      she.position.y = PRIZE.y
      this.hang.add(home, she)
      this.hang.position.set(HOME.x, 0, HOME.z)
      this.hang.rotation.y = -Math.PI / 2
      await this.show(extra)
      this.set.add(...extra.children)
      for (const l of this.rays.values()) l.group.visible = false
      this.column.g.visible = this.statue.visible = this.bag.group.visible = false
      await this.fetch(0)
      this.ready = true
    })().catch((error) => { this.asked = false; console.warn('The mansion is closed.', error) })
  }
  /** The bag on the back of the thief. */
  private shoulder() {
    const g = this.bag.group
    this.worn.add(g)
    g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.visible = true
    this.bag.open = 0; this.bag.zip = 1; this.bag.full = this.taken ? 1 : 0
    this.bag.update()
    this.hero!.strap(true)
  }
  /** What the thief's body does beyond the recorded movement. */
  private pose: ((b: Record<string, Bone>) => void) | null = null
  private move(p: Thief) {
    if (this.pose) { const b = p.arms(); p.object.updateMatrixWorld(true); this.pose(b) }
    if (this.low > 0.01) this.crouch(p, this.low)
  }
  private crouch(p: Person, k: number) {
    const b = p.bend('Spine', 'Spine1', 'Neck', 'L_Thigh', 'L_Calf', 'L_Foot', 'R_Thigh', 'R_Calf', 'R_Foot'), o = p.object, was: [Vector3, Quaternion][] = []
    o.updateMatrixWorld(true)
    for (const s of ['L', 'R']) was.push([b[`${s}_Foot`].getWorldPosition(new Vector3()), b[`${s}_Foot`].getWorldQuaternion(new Quaternion())])
    o.position.y -= 0.36 * k
    o.updateMatrixWorld(true)
    const right = new Vector3(1, 0, 0).applyQuaternion(o.quaternion), ahead = new Vector3(0, 0.2, -1).applyQuaternion(o.quaternion), q = new Quaternion()
    twist(b.Spine, q.setFromAxisAngle(right, -0.42 * k)); twist(b.Spine1, q.setFromAxisAngle(right, -0.24 * k)); twist(b.Neck, q.setFromAxisAngle(right, 0.46 * k))
    ;['L', 'R'].forEach((s, i) => {
      reach(b[`${s}_Thigh`], b[`${s}_Calf`], b[`${s}_Foot`], was[i][0], ahead)
      twist(b[`${s}_Foot`], q.copy(was[i][1]).multiply(b[`${s}_Foot`].getWorldQuaternion(new Quaternion()).invert()))
    })
  }
  private hire(): Guard {
    const who = this.people.guest('guard', new Group()), g: Guard = {
      who, torch: flashlight(), cone: new Mesh(new ConeGeometry(Math.tan(0.4) * 5, 5, 40, 1, true).translate(0, -2.5, 0).rotateX(Math.PI / 2), dust()), ring: new Mesh(new PlaneGeometry(0.34, 0.34), notice()),
      post: { way: [] }, i: 0, rest: 0, due: 0, goal: [0, 0], seen: 0, spot: null, look: 0, mood: 'walk', clock: 0, late: 0,
    }
    g.ring.renderOrder = 12
    g.ring.frustumCulled = g.cone.frustumCulled = false
    g.cone.renderOrder = 9
    who.y = 0
    who.after = () => this.point(g)
    return g
  }
  /** The arm that holds the flashlight, and the light itself. */
  private point(g: Guard) {
    const { who, torch, cone } = g, o = who.object
    if (g.mood === 'doze') { torch.visible = cone.visible = false; return }
    const b = who.bend('R_UpperArm', 'R_Forearm', 'R_Hand', 'Head'), hand = b.R_Hand, side = turnTo(who.yaw, this.aims(g)), q = new Quaternion()
    o.updateMatrixWorld(true)
    const high = g.mood === 'hunt' ? 1.26 : 1.16, to = o.localToWorld(new Vector3(0.2 - Math.sin(side) * 0.3, high, -0.4))
    reach(b.R_UpperArm, b.R_Forearm, hand, to, new Vector3(0.7, -1, 0.2).applyQuaternion(o.quaternion))
    twist(b.Head, q.setFromAxisAngle(new Vector3(0, 1, 0), side * 0.8))
    torch.visible = true
    cone.visible = this.phase !== 'leap' && this.phase !== 'caught'
    hand.getWorldPosition(torch.position)
    torch.rotation.set(-0.16, this.aims(g), 0, 'YXZ')
    torch.position.add(new Vector3(0, 0, -0.08).applyQuaternion(torch.quaternion))
    cone.position.copy(torch.position); cone.quaternion.copy(torch.quaternion)
  }
  /** Which way somebody looks and points: ahead, and a little from side to side. */
  private aims(g: Guard) {
    const p = this.hero!
    if (g.mood === 'hunt' || (g.seen > 0.3 && g.spot)) { const [x, z] = g.mood === 'hunt' ? [p.x, p.z] : g.spot!; return g.who.yaw + clamp(turnTo(g.who.yaw, Math.atan2(g.who.x - x, g.who.z - z)), -0.9, 0.9) }
    return g.who.yaw + Math.sin(g.clock * (g.mood === 'stand' ? 0.9 : 1.3)) * (g.mood === 'stand' ? 0.75 : 0.2)
  }

  /* ------------------------------------------------------------------- before it starts */

  override present(free: boolean, x: number, z: number) {
    const near = Math.hypot(x - PHONE.x, z - PHONE.z)
    this.booth.g.visible = this.phase === null || this.phase === 'call' ? x < 1000 && near < 260 : false
    this.hang.visible = this.hang.children.length > 0 && (this.told > 90 || this.phase === 'gift') && x < 1000 && Math.abs(z + 110) < 60
    if (this.phase === null) {
      if (free && near < 150) this.prepare()
      this.rings = free && this.ready && near < 48
      this.jingle()
    }
  }
  private jingle() {
    const t = shared.uTime.value, on = this.rings && t % 1.9 < 0.9
    this.booth.phone.position.copy(CRADLE)
    this.booth.phone.rotation.set(0, 0, on ? Math.sin(t * 60) * 0.05 : 0)
    this.booth.cord.hang(new Vector3(0.08, 1.19, 0.14), new Vector3(-0.09, 1.355, 0.19), 0.3)
  }
  watch(dt: number, d: Drive, now: Now) {
    const p = d.pose, here = this.ready && !now.timed && p.x > 3.5 && p.x < 10.5 && Math.abs(p.z - PHONE.z) < 7.5 && Math.abs(d.speed) < 0.5
    this.dwell = here ? this.dwell + dt : 0
    return this.dwell > 0.9
  }
  begin(host: Host) {
    this.phase = 'call'
    this.t = this.falls = this.told = this.dwell = 0
    this.taken = false
    this.rings = false
    this.own = this.holds = true
    this.known = false
    host.film(true)
    // The driver has got out and stands at the phone
    host.fade(() => {
      const hero = this.hero!, d = host.drive
      this.t = 0
      host.evacuate()
      d.speed = 0
      d.place({ x: 6.6, z: PHONE.z - 0.6, yaw: 0 })
      this.vacant = true
      this.group.add(hero.object)
      this.bag.group.visible = false
      hero.wearing('plain')
      hero.object.visible = true
      hero.y = null
      hero.place(PHONE.x - 0.68, PHONE.z + 0.03, -Math.PI / 2)
      hero.play('listen')
      this.pose = (b) => this.phone(b)
      hero.update(0.5)
      host.tell('A voice on the phone', '“I have seen you drive. I need you tonight. One mansion, one statue, no questions.”', 7)
    })
    void this.fetch(1)
  }
  /** The handset goes from its cradle to the ear, with a hand around it. */
  private phone(b: Record<string, Bone>) {
    const hero = this.hero!, { phone, cord, g } = this.booth, k = ease((this.t - 0.55) / 0.85), at = new Vector3(), q = new Quaternion(), up = new Vector3(0, 1, 0)
    g.updateMatrixWorld(true)
    const inv = g.getWorldQuaternion(new Quaternion()).invert()
    hero.ear.getWorldPosition(at); hero.ear.getWorldQuaternion(q)
    g.worldToLocal(at)
    phone.position.copy(CRADLE).lerp(at, k)
    phone.position.z += Math.sin(k * Math.PI) * 0.1
    phone.quaternion.identity().slerp(inv.clone().multiply(q), k)
    phone.updateMatrixWorld(true)
    const hand = phone.getWorldPosition(new Vector3()), back = new Vector3(0, 0, 1).applyQuaternion(phone.getWorldQuaternion(new Quaternion())), along = up.applyQuaternion(phone.getWorldQuaternion(new Quaternion()))
    // The palm lies on the back of the handset, and the fingers close around it
    const tips = new Vector3().crossVectors(along, back), arm = ease((this.t + 0.1) / 0.6)
    hero.hand(b, 'R', hand.addScaledVector(back, -0.022), tips.addScaledVector(along, 0.35), back, 0.62, new Vector3(0.2, -1, 0.5).applyQuaternion(hero.object.quaternion), arm)
    const end = phone.localToWorld(new Vector3(0, -0.125, 0.012))
    cord.hang(new Vector3(0.08, 1.19, 0.14), g.worldToLocal(end), 0.3 - 0.13 * k)
  }

  /* -------------------------------------------------------------------------- the mansion */

  private go(phase: Phase) { this.phase = phase; this.t = 0 }
  /** Into a room, from its beginning. */
  private async enter(i: number, host: Host, film = false) {
    const room = await this.fetch(i)!, plan = PLANS[i], hero = this.hero!
    if (this.phase === null) return
    if (this.room && this.room !== room) this.room.group.visible = false
    this.at = i
    this.room = room
    this.set.add(room.group)
    room.group.visible = true
    this.set.add(hero.object)
    this.pose = null
    hero.wearing('masked')
    const [x, z] = room.floor.clear(plan.enter.x, plan.enter.z)
    hero.y = 0
    hero.place(X + x, z, plan.enter.yaw)
    hero.play('idle')
    hero.object.visible = true
    this.cam = plan.enter.yaw
    this.down = false
    this.low = this.v = this.loud = 0
    this.peek.yaw = this.peek.pitch = 0
    this.taken = i > 5
    this.shoulder()
    this.column.g.visible = this.statue.visible = i === 5
    lamp.value = i === 5 ? 0.72 : 0
    if (i === 5) { this.column.alarm(false); this.upright(X + PRIZE.x, PRIZE.y, PRIZE.z); room.floor.put(PRIZE.x, PRIZE.z, 0.3) }
    this.glass.mesh.visible = false
    own.uSmash.value = 0
    this.outside.visible = i === 7
    this.dismiss()
    // One of those who chase comes in behind the thief, a moment later
    plan.guards.forEach((p) => { this.place(p, i > 5 ? 'hunt' : p.doze !== undefined ? 'doze' : 'walk').late = i > 5 ? p.wait ?? 0 : 0 })
    for (const l of this.rays.values()) l.group.visible = false
    this.beams = this.rays.get(i) ?? null
    if (this.beams) { this.beams.group.visible = true; this.beams.set(true); for (const [px, pz] of Lasers.feet(plan.beams)) room.floor.put(px, pz, 0.16) } else own.uSpotted.value = 0
    shared.uAlarm.value = i > 5 ? 1 : 0
    this.rings = i > 5
    this.go(film ? 'intro' : 'sneak')
    this.pace = 1
    this.holds = this.own = this.bare = true
    this.vacant = false
    if (!film) { host.film(false); host.hint(plan.hint) }
    void this.fetch(i + 1)
    if (i > 0) this.leave(i - 1)
    this.live(1 / 60)
  }
  private place(post: Post, mood: Guard['mood'], from = post.way[0]) {
    const g = this.spare.pop() ?? this.hire(), [x, z] = mood === 'doze' ? from : this.room!.floor.clear(...from), next = post.way[1] ?? post.way[0]
    Object.assign(g, { post, i: post.way.length > 1 ? 1 : 0, rest: 0, due: 0, goal: [x, z], seen: 0, spot: null, look: 0, mood, late: 0, clock: mood === 'hunt' ? 0 : this.guards.length * 1.7 })
    g.who.y = mood === 'doze' ? -0.03 : 0
    g.who.place(X + x, z, mood === 'doze' ? post.doze! : mood === 'hunt' ? Math.atan2(X + x - this.hero!.x, z - this.hero!.z) : Math.atan2(x - next[0], z - next[1]))
    g.who.play(mood === 'doze' ? 'sit' : 'walk', GUARD)
    for (const o of [g.who.object, g.torch, g.cone, g.ring]) { o.visible = true; this.set.add(o) }
    this.guards.push(g)
    return g
  }
  private dismiss() { for (const g of this.guards.splice(0)) { this.spare.push(g); for (const o of [g.who.object, g.torch, g.cone, g.ring]) o.visible = false } }
  /** Moves the beams, and says whether one of them touches the thief. */
  private sweep(time: number) { const p = this.hero!; return this.beams?.sweep(time, p.x - X, p.z, 1.76 - this.low * 0.6) ?? false }
  /** The statue on her feet, looking to the west. */
  private upright(x: number, y: number, z: number) {
    this.set.add(this.statue)
    this.statue.position.set(x, y, z)
    this.statue.rotation.set(0, -Math.PI / 2, 0)
    this.statue.visible = true
  }

  /** People and light, once per picture. */
  private live(dt: number) {
    const { hero, room } = this
    if (!hero || !room || !this.bare) return
    dt *= this.pace
    hero.object.position.y = hero.y ?? 0
    hero.update(dt)
    const feet = own.uFeet.value
    feet.forEach((f) => f.set(1e5, 0))
    if ((hero.y ?? 0) < 0.3) feet[0].set(hero.x, hero.z)
    for (let i = 0; i < 4; i++) {
      const g = this.guards[i], ring = g?.ring.material as ShaderMaterial
      if (!g) { shared.uTorch.value[i].w = 0; continue }
      if (g.late > 0) { g.late -= dt; g.clock = 0; for (const o of [g.who.object, g.torch, g.cone, g.ring]) o.visible = g.late <= 0; if (g.late > 0) { shared.uTorch.value[i].w = 0; continue } }
      g.clock += dt
      g.who.object.position.y = g.who.y ?? 0
      g.who.update(dt)
      feet[i + 1].set(g.who.x, g.who.z)
      if (g.mood === 'doze') shared.uTorch.value[i].w = 0
      else shine(i, g.torch.position, this.aims(g), 0.16, 1.7, room.floor)
      const story = this.phase !== 'sneak' && this.phase !== 'caught'
      ring.uniforms.uAt.value.set(g.who.x, g.mood === 'doze' ? 1.62 : 2.12, g.who.z, g.mood === 'hunt' ? 1 : g.seen)
      g.ring.visible = !story && (g.seen > 0.02 || g.mood === 'hunt')
    }
    own.uHero.value.set(hero.x, 1.1 - this.low * 0.35 + (hero.y ?? 0), hero.z)
    const plan = PLANS[this.at], out = this.at === 5 && this.taken ? STAIRS : plan.exit
    // During the jump nothing is cut away for the camera
    if (this.phase === 'leap' || this.phase === 'drop') own.uHero.value.set(X - 0.3, 1.55, 1.3)
    own.uExit.value.set(X + out.x, out.z, this.phase === 'sneak' ? (this.at === 5 && !this.taken ? 0.5 : 0.95) : 0)
    this.glass.update(dt)
  }

  /** The thief goes where the keys say, seen from the camera. */
  private walk(dt: number, now: Now) {
    const hero = this.hero!, floor = this.room!.floor
    if (now.hand && !this.pressed) this.down = !this.down
    this.pressed = now.hand
    if (now.fire && (now.gas || now.left || now.right || now.brake)) this.down = false
    this.low += ((this.down ? 1 : 0) - this.low) * Math.min(1, dt * 9)
    const f = (now.gas ? 1 : 0) - (now.brake ? 1 : 0), s = (now.right ? 1 : 0) - (now.left ? 1 : 0), l = Math.hypot(f, s), a = this.cam + this.peek.yaw
    const want = l ? (now.fire ? RUN : this.down ? SNEAK : WALK) : 0
    this.v += clamp(want - this.v, -14 * dt, 9 * dt)
    if (l) {
      const dx = (-Math.sin(a) * f + Math.cos(a) * s) / l, dz = (-Math.cos(a) * f - Math.sin(a) * s) / l, to = Math.atan2(-dx, -dz), diff = turnTo(hero.yaw, to)
      hero.yaw += diff * Math.min(1, dt * 11)
      const k = this.v * dt * (Math.abs(diff) > 1.5 ? 0.4 : 1), [x, z] = floor.slide(hero.x - X, hero.z, dx * k, dz * k), gone = Math.hypot(x - (hero.x - X), z - hero.z)
      hero.x = X + x; hero.z = z
      this.stride += gone
      if (s || f > 0) this.cam += turnTo(this.cam, hero.yaw) * Math.min(1, dt * (now.fire ? 2.3 : 1.7) * Math.abs(Math.sin(turnTo(this.cam, hero.yaw) / 2)) * 1.6)
      hero.play(this.v > 2.3 ? 'run' : 'walk', Math.max(0.5, this.v))
      const step = this.v > 2.3 ? 1.25 : 0.72
      if (this.stride > step) { this.stride = 0; if (!this.down) this.cry = 'step' }
    } else hero.play(this.taken && this.at > 4 ? 'look' : 'idle')
    // How far away the steps can be heard
    this.loud = l ? (now.fire ? 4.6 : this.down ? 0 : 1.35) : 0
    return Math.hypot(hero.x, hero.z)
  }

  private watchOut(g: Guard, dt: number) {
    const p = this.hero!, w = g.who, floor = this.room!.floor, d = Math.hypot(p.x - w.x, p.z - w.z), hard = Math.max(0.42, 0.82 ** this.falls) * (this.at ? 1 : 0.65)
    if (g.late > 0) return false
    if (g.mood === 'hunt') {
      g.due -= dt
      if (g.due < 0) { g.due = 0.3; g.goal = floor.step(w.x - X, w.z, p.x - X, p.z) }
      if (g.clock > 0.2) w.step(dt, X + g.goal[0], g.goal[1], Math.min(HUNT, 1.2 + g.clock * 1.6) * (0.9 + 0.1 * hard))
      return d < 0.75
    }
    const off = Math.abs(turnTo(this.aims(g), Math.atan2(w.x - p.x, w.z - p.z))), awake = g.mood !== 'doze'
    const sees = awake && (d < 0.95 || (d < FAR && off < ANGLE + (d < 2.2 ? 0.25 : 0))) && floor.sees(w.x - X, w.z, p.x - X, p.z, this.low > 0.6), hears = d < this.loud && (awake || d < Math.max(this.loud * 0.75, 1.3))
    // Nobody looks at the door in the first moment
    if (this.t < 1.4) return false
    if (sees) { g.seen += dt * hard * (0.55 + 2.4 * (1 - clamp(d / FAR, 0, 1)) ** 1.4) * (this.low > 0.6 ? 0.62 : 1); g.spot = [p.x, p.z] } else if (hears) { g.seen += dt * hard * (awake ? 0.75 : 2.3); g.spot = [p.x, p.z] } else g.seen = Math.max(0, g.seen - dt * 0.3)
    if (hears && !sees) g.seen = Math.min(g.seen, awake ? 0.6 : 1)
    if (g.seen >= 1) return true
    if (!awake) return false
    if (g.seen > 0.32 && g.mood !== 'check') { g.mood = 'check'; g.rest = 1.1; this.cry = 'huh' }
    if (g.mood === 'check') {
      const [x, z] = g.spot!
      if (g.rest > 0) { g.rest -= dt; w.play('idle'); w.face(dt, Math.atan2(w.x - x, w.z - z)); return false }
      g.due -= dt
      if (g.due < 0) { g.due = 0.3; g.goal = floor.step(w.x - X, w.z, x - X, z) }
      const left = w.step(dt, X + g.goal[0], g.goal[1], GUARD * 1.15)
      if (left < 0.1 && Math.hypot(w.x - x, w.z - z) < 0.75 || (g.look += dt) > 7) { g.mood = 'stand'; g.rest = 2.2; g.look = 0; g.spot = null }
      return false
    }
    if (g.mood === 'stand') { w.play('look'); g.rest -= dt; if (g.rest <= 0) { g.mood = 'walk'; g.due = 0 } return false }
    const { way } = g.post, [tx, tz] = way[g.i]
    g.due -= dt
    if (g.due < 0) { g.due = 0.4; g.goal = floor.step(w.x - X, w.z, tx, tz) }
    const left = w.step(dt, X + g.goal[0], g.goal[1], GUARD)
    if (left < 0.06) { g.due = 0; const [cx, cz] = floor.clear(tx, tz); if (Math.hypot(w.x - X - cx, w.z - cz) < 0.14) { g.i = (g.i + 1) % way.length; g.mood = 'stand'; g.rest = g.post.wait ?? 1 } }
    return false
  }

  private caught(host: Host, title: string, text: string, by?: Guard) {
    this.falls++
    this.go('caught')
    this.cry = 'hey'
    shared.uAlarm.value = 1
    this.rings = true
    const p = this.hero!
    if (by) { by.mood = 'hunt'; by.who.y = 0; by.who.play('idle'); by.seen = 1; by.who.yaw = Math.atan2(by.who.x - p.x, by.who.z - p.z); p.yaw = Math.atan2(p.x - by.who.x, p.z - by.who.z) }
    for (const g of this.guards) g.who.play('idle')
    p.play('idle')
    // Hands up
    this.pose = (b) => { const k = ease((this.t - 0.25) / 0.5), o = p.object; for (const [side, s] of [['L', -1], ['R', 1]] as [Side, number][]) p.hand(b, side, o.localToWorld(new Vector3(s * 0.36, 1.78, -0.14)), new Vector3(s * 0.12, 1, 0).applyQuaternion(o.quaternion), new Vector3(0, 0.05, -1).applyQuaternion(o.quaternion), 0.08, new Vector3(s, -0.5, 0.15).applyQuaternion(o.quaternion), k) }
    this.down = false
    host.hint(null)
    host.film(true)
    host.tell(title, text, 4)
  }

  private sneak(dt: number, now: Now, host: Host) {
    const hero = this.hero!, plan = PLANS[this.at]
    this.walk(dt, now)
    const cut = this.sweep(now.time)
    if (cut) return this.caught(host, 'The alarm is on', this.falls ? 'Follow the red spots on the floor. They move, and you do not have to.' : 'You touched a laser. Half of Bel Air is awake now.')
    for (const g of this.guards) if (this.watchOut(g, dt)) return this.caught(host, 'Caught', this.taken ? 'They have the statue, and they have you.' : g.post.doze !== undefined ? 'Never wake a guard who has just found a comfortable chair.' : ['“The museum opens at ten.”', '“Do you have a ticket?”', '“Hands where I can see them. Ten and two.”'][this.falls % 3], g)
    const inGallery = this.at === 5, out = inGallery && this.taken ? STAIRS : plan.exit
    if (Math.hypot(hero.x - X - out.x, hero.z - out.z) > out.r) return
    if (inGallery && !this.taken) return this.grab(host)
    if (this.at === 7) return this.jump(host)
    // Through the door. The next room is there already, unless the connection is slow
    this.go('wait')
    this.cry = 'door'
    this.down = false
    host.hint(null)
    this.handle = Math.atan2(hero.x - X - out.x, hero.z - out.z)
    const next = this.at + 1
    void this.fetch(next)!.then(() => { if (this.phase === 'wait') this.then = () => host.fade(() => { void this.enter(next, host) }) }).catch(() => { this.phase = 'sneak' })
  }

  /** Which way the door is that the thief opens, and what happens once it is open. */
  private handle = 0
  private then: (() => void) | null = null
  private door(dt: number) {
    const hero = this.hero!
    this.low = Math.max(0, this.low - dt * 4)
    if (hero.object.parent !== this.set) return
    hero.yaw += turnTo(hero.yaw, this.handle) * Math.min(1, dt * 9)
    hero.hold('door', 1.1 + Math.min(this.t, 1) * 1.7)
    if (this.t > 0.7 && this.then) { this.then(); this.then = null }
  }

  /** The thief gets up behind a crate, listens, and looks around. */
  private intro(host: Host) {
    const hero = this.hero!, { t } = this
    if (t < 2.3) hero.play('crouch'); else hero.hold('rise', (t - 2.3) * 1.55)
    this.pose = (b) => {
      const q = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.sin(ease((t - 0.7) / 0.5) * Math.PI / 2) * 0.75 * (1 - ease((t - 1.7) / 0.6)) - 0.5 * ease((t - 2.5) / 0.5) * (1 - ease((t - 3.4) / 0.6)))
      hero.bend('Head')
      twist(b.Head, q)
    }
    for (const g of this.guards) g.seen = 0
    if (t > 4.2) { this.pose = null; hero.play('idle'); this.go('sneak'); host.film(false); host.hint(PLANS[this.at].hint) }
  }

  private grab(host: Host) {
    this.go('take')
    this.down = false
    this.low = 0
    host.hint(null)
    host.film(true)
    this.beams?.set(false)
    if (this.known) this.t = KNEEL
    else host.tell('The Dancer with the Scarf', 'French porcelain, about 1900. She has not moved since then, and her arm is still up.', 5)
    this.known = true
    this.stage(X + PRIZE.x, PRIZE.z)
  }
  /** Everything about the statue happens around one column, in the mansion and in the school. */
  private column0: P2 = [0, 0]
  private stage(x: number, z: number) {
    const hero = this.hero!
    this.column0 = [x, z]
    this.pose = null
    hero.strap(false)
    hero.place(x - 0.56, z, -Math.PI / 2)
    this.bag.group.visible = false
  }
  /** Two hands on the statue as she stands: on the left and on the right of her waist. */
  private hold(b: Record<string, Bone>, k: number, curl = 0.42) {
    const { statue } = this, hero = this.hero!, at = (x: number, y: number, z: number) => statue.localToWorld(new Vector3(x, y, z)), way = (x: number, y: number, z: number) => new Vector3(x, y, z).applyQuaternion(statue.quaternion)
    statue.updateMatrixWorld(true)
    for (const [side, s, y] of [['L', -1, 0.24], ['R', 1, 0.13]] as [Side, number, number][]) hero.hand(b, side, at(s * 0.062, y, 0.012), way(-s * 0.25, 0.3, -1), way(-s, 0, 0), curl, new Vector3(0.1, -1, s * 0.6), k)
  }
  /** Two hands under the statue as she lies. */
  private cradle(b: Record<string, Bone>, k: number, away = 0) {
    const { statue } = this, hero = this.hero!, at = (x: number, y: number, z: number) => statue.localToWorld(new Vector3(x, y, z)), way = (x: number, y: number, z: number) => new Vector3(x, y, z).applyQuaternion(statue.quaternion)
    statue.updateMatrixWorld(true)
    for (const [side, s, y] of [['L', -1, 0.3], ['R', 1, 0.12]] as [Side, number, number][]) hero.hand(b, side, at(-0.035 - away * 0.12, y, -0.055 + away * 0.2), way(1, 0, 0.1), way(0, 0, 1), 0.3, new Vector3(-0.3, -0.6, s), k)
  }
  /** On the floor next to the column: the statue goes into the bag, and the bag gets closed. `t` runs from 0 to 4.2. Backwards, she comes out. */
  private stow(t: number) {
    const hero = this.hero!, { bag, statue } = this, [x, z] = this.column0, bx = x - 0.72, bz = z + 0.95, g = bag.group
    if (g.parent !== hero.object.parent) hero.object.parent!.add(g)
    g.visible = true
    g.position.set(bx, 0, bz); g.rotation.set(0, Math.PI / 2 - 0.12, 0)
    const down = ease((t - 0.1) / 1.5), shut = ease((t - 2.75) / 1.1)
    bag.open = 1; bag.zip = shut; bag.full = 0.25 + 0.75 * ease((t - 0.9) / 0.9)
    bag.update()
    // She lies on her back with her head to the left of the thief
    hero.object.parent!.add(statue)
    statue.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(1, 0, 0), new Vector3(0, 0, -1), new Vector3(0, 1, 0))).premultiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 0.5 * (1 - ease(down * 1.4))))
    statue.position.set(bx - 0.005 - 0.1 * (1 - down), 0.115 + 0.42 * (1 - down), bz + 0.215)
    statue.visible = shut < 0.98
    hero.place(bx - 0.47, bz + 0.02, -Math.PI / 2)
    hero.play('crouch')
    this.pose = (b) => {
      const lean = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -0.2 - 0.12 * down), out = ease((t - 1.65) / 0.6)
      hero.bend('Spine', 'Neck')
      twist(b.Spine, lean); twist(b.Neck, new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -0.3))
      if (out < 1) this.cradle(b, 1 - ease((out - 0.55) / 0.45), out)
      // One hand holds the end of the bag, and the other one pulls the zipper
      const hand = ease((t - 2.05) / 0.6), at = g.localToWorld(bag.handle().add(new Vector3(0.055, 0.03, 0)))
      if (hand > 0) {
        hero.hand(b, 'R', at, new Vector3(0.75, -0.75, -0.35), new Vector3(-0.35, -0.6, -0.7), 0.75, new Vector3(-0.3, -0.5, 1), hand)
        hero.hand(b, 'L', g.localToWorld(new Vector3(0.262, 0.235, 0.01)), new Vector3(1, -0.25, -0.1), new Vector3(0.1, -1, 0.1), 0.3, new Vector3(-0.3, -0.5, -1), hand)
      }
    }
  }
  private take(host: Host) {
    const hero = this.hero!, { t } = this, [x, z] = this.column0
    for (const g of this.guards) { g.who.play('idle'); g.seen = 0 }
    if (t < KNEEL) {
      hero.hold('idle', 0.4 + t * 0.6)
      const lift = ease((t - 2.5) / 1.1), near = ease((t - 3.3) / 1.2)
      this.upright(x - near * 0.17, PRIZE.y + lift * 0.1 + near * 0.03, z)
      if (lift > 0.03 && this.told < 1) { this.told = 1; this.column.alarm(true); this.cry = 'beep' }
      this.pose = (b) => {
        hero.bend('Spine', 'Neck')
        twist(b.Spine, new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -0.13 * ease(t / 1.2) + 0.1 * near)); twist(b.Neck, new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -0.12 - 0.3 * ease((t - 3.7) / 0.6)))
        this.hold(b, ease((t - 0.35) / 1.25), 0.12 + 0.3 * ease((t - 1.3) / 0.6))
      }
    } else if (t < ALARM) {
      this.told = Math.max(this.told, 1)
      this.column.alarm(true)
      this.stow(t - KNEEL)
      if (t > KNEEL + 2.75 && this.told < 2) { this.told = 2; this.cry = 'zip' }
    } else {
      if (!this.taken) {
        this.taken = true
        this.rings = true
        this.pose = null
        this.statue.visible = false
        this.shoulder()
        this.told = 0
        host.tell('She was standing on the alarm', 'Up the stairs on the other side. Now you may run.', 5)
      }
      // A look over the shoulder, and up
      const k = t - ALARM
      hero.hold('rise', 0.25 + k * 1.9)
      this.pose = (b) => { hero.bend('Head'); twist(b.Head, new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), 0.95 * ease(k / 0.22) * (1 - ease((k - 0.9) / 0.5)))) }
      shared.uAlarm.value = ease(k / 0.35)
    }
    if (t > ALARM + 1.6) {
      this.pose = null
      this.go('sneak')
      // They all come from the south, away from the stairs
      this.dismiss()
      for (const at of [[-1.9, 4.4], [0.5, 8.1]] as P2[]) this.place({ way: [at] }, 'hunt').late = 0.3
      this.cam = 0.5
      host.film(false)
      host.hint('Run with Shift, to the stairs on the left')
      this.cry = 'hey'
    }
  }
  private jump(host: Host) {
    this.go('leap')
    this.low = 0
    host.hint(null)
    host.film(true)
  }
  private leap(dt: number, host: Host) {
    const hero = this.hero!, { t } = this, was = hero.x
    this.pace = t < 0.32 ? 1 : 0.3
    hero.yaw += turnTo(hero.yaw, -Math.PI / 2) * Math.min(1, dt * 14)
    hero.x += dt * 4.4
    hero.z += (0.05 - hero.z) * Math.min(1, dt * 6)
    hero.y = Math.max(0, Math.sin(clamp((t - 0.05) / 0.66, 0, 1) * Math.PI) * 0.6)
    hero.play('sprint', 4.6)
    // Arms in front of the face, and the body follows them through the glass
    this.pose = (b) => {
      const o = hero.object, k = ease((t - 0.12) / 0.22), dir = (x: number, y: number, z: number) => new Vector3(x, y, z).applyQuaternion(o.quaternion)
      hero.bend('Spine', 'Neck')
      twist(b.Spine, new Quaternion().setFromAxisAngle(dir(1, 0, 0), -0.3 * k)); twist(b.Neck, new Quaternion().setFromAxisAngle(dir(1, 0, 0), -0.25 * k))
      for (const [side, s] of [['L', -1], ['R', 1]] as [Side, number][]) hero.hand(b, side, b.Head.getWorldPosition(new Vector3()).add(dir(-s * 0.06, 0.06 + s * 0.05, -0.24 - s * 0.03)), dir(-s, 0.35, 0), dir(0, 0, 1), 0.8, dir(s, -0.5, -0.8), k)
    }
    if (was < X + 2.75 && hero.x >= X + 2.75) { this.glass.smash(X + 2.85, 1.45, 0.05); own.uSmash.value = 1; this.cry = 'glass'; host.shake(0.5) }
    for (const g of this.guards) { g.mood = 'hunt'; g.who.step(dt, hero.x - 1.6, g.who.z > 0 ? 1.1 : -1.1, 2) }
    if (t > 0.78 && this.phase === 'leap') { this.go('drop'); host.fade(() => this.street(host, 0, true)) }
  }

  /* --------------------------------------------------------------------- the way home */

  /** Down the street with the bag, around the car, and in. */
  private getaway(host: Host, p: Pose) {
    const hero = this.hero!, d = host.drive
    d.place(p)
    d.speed = 0
    this.vacant = this.own = this.holds = true
    this.pace = 1
    this.pose = null
    this.group.add(hero.object)
    hero.object.visible = true
    hero.y = null
    hero.place(p.x + 3.4, p.z + 10.5, 0)
    hero.update(0.1)
    this.shoulder()
    this.go('flee')
    host.film(true)
    host.tell('Your car is where you left it', 'The statue is on the back seat, in a duffel bag, and it is wearing a seat belt.', 6)
  }
  private flee(dt: number, now: Now, host: Host) {
    const hero = this.hero!, p = START, { t } = this, door = { x: p.x + 1.32, z: p.z + 0.35 }, d = Math.hypot(hero.x - door.x, hero.z - door.z)
    if (this.told < 10) {
      const pace = 4.6 * Math.min(1, 0.4 + d * 0.3)
      hero.yaw += turnTo(hero.yaw, Math.atan2(hero.x - door.x, hero.z - door.z)) * Math.min(1, dt * 7)
      hero.x += ((door.x - hero.x) / d) * pace * dt; hero.z += ((door.z - hero.z) / d) * pace * dt
      hero.play(pace > 3 ? 'sprint' : 'run', pace)
      if (d < 0.5) { this.told = 10; this.t = 0 }
    } else {
      // Facing the door: a hand goes to its handle
      hero.x += (door.x - hero.x) * Math.min(1, dt * 7); hero.z += (door.z - hero.z) * Math.min(1, dt * 7)
      hero.yaw += turnTo(hero.yaw, Math.PI / 2) * Math.min(1, dt * 9)
      hero.hold('door', 1.1 + t * 1.8)
      if (t > 0.55 && this.told === 10) { this.told = 11; this.cry = 'door' }
      if (t > 1 && !now.veil && this.told === 11) { this.told = 12; host.fade(() => { this.told = 0; this.vacant = false; shared.uFilm.value.w = 0; hero.object.visible = this.bag.group.visible = false; this.street(host, 0) }) }
    }
    hero.update(dt)
  }
  private street(host: Host, i: number, first = false) {
    const p = AGAIN[i], d = host.drive
    if (first) {
      this.close()
      host.travel(null, p)
      host.light(3)
      host.evacuate()
      this.stars = 0
      this.getaway(host, p)
      return
    }
    if (!this.units.length) { this.units.push(...HALVES.map((h) => this.pack.unit(h))); this.traffic.cars.push(...this.units) }
    for (const h of HALVES) this.traffic.clear(h.x, h.z, 6, 0)
    d.place(p)
    d.speed = 15
    this.way = nearest(WAY, p.x, p.z)[0]
    this.own = this.holds = this.bare = false
    this.pace = 1
    this.still = 0
    this.pack.call()
    this.pack.hunt(p, 3, 18)
    host.guide(WAY)
    host.film(false)
    host.wanted(Math.max(this.stars, 2))
    this.stars = Math.max(this.stars, 2)
    host.hint('Lose the police. Follow the line to LA Customs')
    this.go('run')
  }
  private star(host: Host, n: number, title: string, text: string) {
    if (this.stars >= n) return
    this.stars = n
    host.wanted(n)
    host.tell(title, text, 4.5)
  }
  private run(dt: number, host: Host) {
    const d = host.drive, p = d.pose
    this.pack.follow(dt, p, Math.abs(d.speed), 'run')
    const [i, off] = nearest(WAY, p.x, p.z, Math.max(0, this.way - 25), 110)
    this.way = Math.max(this.way, i)
    const done = this.way / WAY.length
    if (done > 0.24) this.star(host, 3, 'Three stars', 'The radio describes a driver in a ski mask who still uses the turn signal.')
    if (done > 0.52) this.star(host, 4, 'Four stars', 'You have now driven past your own driving school. Nobody waved.')
    if (p.x > 21 && Math.abs(p.z - CUSTOMS.door.z) < 5 && p.x < 40) {
      this.go('in')
      this.own = this.holds = true
      host.guide(null)
      host.hint(null)
      return host.film(true)
    }
    this.still = Math.abs(d.speed) < 1.6 && this.t > 2 ? this.still + dt : 0
    if (this.still > 2.4 || (off > 34 && this.t > 3)) {
      this.go('bust')
      this.holds = true
      host.hint(null)
      host.film(true)
      host.tell('Busted', this.still > 2.4 ? 'You stopped next to the police with a stolen statue. That is parking, but not as we teach it.' : 'You took a wrong turn, right into a police station. Follow the line.', 5)
    }
  }
  /** Everything after the wheel has left the visitor's hands. */
  private film(dt: number, now: Now, host: Host) {
    const d = host.drive, { t } = this
    if (this.phase === 'in') {
      d.speed = clamp(d.speed, 2.5, 7)
      const p = d.pose
      d.pose = { x: Math.min(27, p.x + d.speed * dt), z: p.z + (CUSTOMS.door.z - p.z) * Math.min(1, dt * 3), yaw: p.yaw + turnTo(p.yaw, -Math.PI / 2) * Math.min(1, dt * 5) }
      this.pack.follow(dt, { x: 5, z: Math.min(-300, -300 - t * 5), yaw: 0 }, 12, null)
      if (d.pose.x > 25.4 && !now.veil) {
        this.go('past')
        host.fade(() => {
          this.t = 0
          this.told = 1
          d.speed = 0
          // Behind the building, where nobody looks
          d.place({ x: 74, z: CUSTOMS.door.z, yaw: 0 })
          this.pack.call()
          this.cars = [0, 1, 2, 3].map((k) => { const car = this.pack.unit({ x: k % 2 ? 2.2 : 5.6, z: -232 + k * 9.5, yaw: 0 }); this.traffic.cars.push(car); return car })
          host.wanted(4)
        })
      }
    } else if (this.phase === 'past') {
      if (now.veil && this.told < 1) return
      for (const c of this.cars) { c.v = 21; c.pose.z -= 21 * dt; c.roll = (c.roll - (21 * dt) / 0.34) % (Math.PI * 2) }
      if (t > 3.2 && this.told === 1) { this.told = 2; host.wanted(0); host.tell('Fresh paint', 'They were looking for a car in another color. LA Customs does not ask questions either.', 5) }
      if (t > 6.2 && !now.veil && this.told === 2) { this.told = 3; host.fade(() => this.gift(host)) }
    } else if (this.phase === 'gift') {
      this.ending(dt, now, host)
    }
  }
  private cars: Other[] = []
  private gift(host: Host) {
    for (const c of this.cars.splice(0)) this.traffic.drop(c)
    this.go('gift')
    this.told = 4
    host.paint('#2f6f8f')
    host.drive.place({ x: 30.5, z: -103.4, yaw: -Math.PI / 2 })
    const examiner = this.people.actor('examiner'), hero = this.hero!
    examiner.place(HOME.x - 2.4, HOME.z - 1.9, -2.2)
    this.crew = { examiner }
    this.vacant = true
    this.group.add(hero.object)
    hero.object.visible = true
    hero.y = 0
    hero.wearing('plain')
    this.taken = true
    this.stage(HOME.x, HOME.z)
    this.hang.children[1].visible = false
    lamp.value = 0
    host.light(5)
    host.tell('The voice on the phone', 'It was your examiner. “Five stars for the driving. I saw no turn signal, but it was dark.”', 6)
  }
  /** In the hall of the school: she comes out of the bag and gets a column of her own. */
  private ending(dt: number, now: Now, host: Host) {
    const { t } = this, hero = this.hero!, { examiner } = this.crew!, [x, z] = this.column0, set = 4.6
    if (t < set) this.stow(Math.max(0, 4 - t * 0.95))
    else {
      const k = ease((t - set) / 1.4), off = ease((t - set - 1.7) / 0.7)
      if (this.told === 4) { this.told = 5; hero.place(x - 0.56, z, -Math.PI / 2); this.bag.open = 0.6; this.bag.zip = 0; this.bag.full = 0.1; this.bag.update() }
      this.upright(x - 0.2 * (1 - k), PRIZE.y + 0.14 * (1 - k), z)
      this.group.add(this.statue)
      hero.x = x - 0.56 - off * 0.55; hero.z = z + off * 0.6
      hero.yaw = -Math.PI / 2 + off * 0.1
      if (off <= 0) hero.hold('idle', 1); else hero.play(off < 1 ? 'walk' : t > 15 ? 'nervous' : 'idle', 0.6)
      this.pose = off < 1 ? (b) => { this.hold(b, 1 - ease((t - set - 1.45) / 0.45)) } : null
    }
    examiner.play(t < 5 || (t > 7.5 && t < 16) ? 'talk' : 'idle')
    hero.update(dt)
    if (t > 7.5 && this.told === 5) { this.told = 6; examiner.place(x - 1.15, z - 1.05, -2.2); host.tell('Not stolen. Returned', '“My great-great-grandmother was the model. The museum borrowed her in 1905 and forgot to bring her back. Here is the receipt.”', 7) }
    if (t > 14.8 && this.told === 6) { this.told = 7; host.tell('Look at her arm', '“Arm up is the hand signal for a right turn. But with the left arm! She failed her test twice. From today she stands here, as a warning to others.”', 8.5) }
    if (t > 23 && !now.veil && this.told === 7) { this.told = 8; host.fade(() => { host.over(); this.told = 99 }) }
  }

  /* ----------------------------------------------------------------------------- all of it */

  update(dt: number, now: Now, host: Host) {
    this.t += dt
    if (this.phase === 'call') {
      if (!this.vacant) { this.jingle(); this.t = 0; return }
      this.hero!.update(dt)
      if (this.t > 7.2 && !now.veil) {
        this.go('wait')
        host.fade(() => {
          this.jingle()
          host.travel(this.era, this.era.start)
          this.bare = true
          void this.enter(0, host, true).then(() => host.tell('Bel Air, two in the morning', 'You came through the stables. The statue stands in the gallery, five rooms from here.', 7))
        })
      }
      return
    }
    if (this.phase === 'sneak') { if (!now.veil) this.sneak(dt, now, host) } else if (this.phase === 'take') this.take(host)
    else if (this.phase === 'intro') { if (now.veil && this.t < 1) this.t = 0; this.intro(host) } else if (this.phase === 'wait') this.door(dt)
    else if (this.phase === 'flee') this.flee(dt, now, host)
    else if (this.phase === 'leap' || this.phase === 'drop') this.leap(dt, host)
    else if (this.phase === 'caught') {
      this.sweep(now.time)
      if (this.t > 2.9 && !now.veil) { this.t = -9; host.fade(() => { void this.enter(this.at, host) }) }
    } else if (this.phase === 'run') { if (!now.veil) this.run(dt, host); else this.pack.follow(dt, host.drive.pose, Math.abs(host.drive.speed), null) } else if (this.phase === 'bust') {
      this.pack.follow(dt, host.drive.pose, 0, null)
      if (this.t > 3.6 && !now.veil) { this.t = -9; const i = AGAIN.reduce((best, a, k) => (nearest(WAY, a.x, a.z)[0] <= this.way + 4 ? k : best), 0); host.fade(() => this.street(host, i)) }
    } else if (this.phase) this.film(dt, now, host)
    if (this.bare && this.hero) {
      const d = host.drive
      d.speed = 0
      d.pose = { x: this.hero.x, z: this.hero.z, yaw: this.cam }
    }
  }

  /** The films on Broadway and on Hill Street. */
  private town(tall: boolean): Shot | null {
    const { phase, t } = this, wide = (v: number) => v + (tall ? 14 : 0)
    if (phase === 'call' || (phase === 'wait' && !this.bare)) {
      if (!this.vacant) return null
      if (t < 1.9) { const k = ease(t / 2.4); return { eye: [PHONE.x - 0.95 - k * 0.12, 1.5 + k * 0.05, PHONE.z + 1.75 - k * 0.2], look: [PHONE.x - 0.3, 1.44, PHONE.z], fov: wide(40) } }
      if (t < 4.7) { const k = (t - 1.9) / 2.8; return { eye: [PHONE.x - 0.12 - k * 0.05, 1.7, PHONE.z - 0.86 + k * 0.1], look: [PHONE.x - 0.56, 1.655, PHONE.z + 0.03], fov: wide(31) } }
      const k = (t - 4.7) / 3
      return { eye: [PHONE.x - 3.3 + k * 0.4, 1.35, PHONE.z + 3.4 - k * 0.4], look: [PHONE.x - 0.4, 1.35, PHONE.z], fov: wide(34) }
    }
    if (phase === 'flee') {
      if (this.told < 10) return { eye: [START.x + 2.5, 0.62, START.z - 2.6], look: [START.x + 1.9, 1.05, START.z + 2.6], fov: wide(44) }
      return { eye: [START.x + 3.3 - t * 0.15, 1.5, START.z + 2.2], look: [START.x + 0.9, 1.15, START.z + 0.2], fov: wide(42) }
    }
    return null
  }
  shot(_pose: Pose, tall: boolean): Shot | null {
    const { phase, t } = this, wide = (v: number) => v + (tall ? 14 : 0), film = shared.uFilm.value
    const city = this.town(tall)
    if (city) { film.set(city.eye[0], city.eye[1] + 0.6, city.eye[2], phase === 'flee' ? 2.2 : t < 4.7 && t > 1.9 ? 0.5 : 1); return city }
    if (phase === 'past') { const k = clamp(t / 6, 0, 1); return { eye: [-7.6, 1.05 + k * 0.3, CUSTOMS.door.z + 9 - k * 2], look: [17, 2.2, CUSTOMS.door.z - 1], fov: wide(56) } }
    if (phase === 'gift') {
      const [x, z] = this.column0
      if (t < 4.6) { const k = t / 4.6; return { eye: [x - 0.05, 0.62 + k * 0.12, z + 0.05 + k * 0.1], look: [x - 0.98, 0.42 + k * 0.12, z + 0.95], fov: wide(44) } }
      if (t < 7.5) { const k = (t - 4.6) / 2.9; return { eye: [x - 0.95 - k * 0.1, 1.5, z - 1.35], look: [x - 0.2, 1.33, z], fov: wide(40) } }
      if (t < 14.8) { const k = (t - 7.5) / 7.3; return { eye: [x - 3.3 + k * 0.35, 1.55, z + 0.35 - k * 0.35], look: [x - 0.4, 1.28, z - 0.1], fov: wide(40) } }
      const k = ease((t - 14.8) / 8)
      return { eye: [x - 0.95 + k * 0.1, 1.42 + k * 0.06, z + 0.42 - k * 0.8], look: [x, 1.33, z], fov: wide(30) }
    }
    if (phase === 'in') return { eye: [9.5, 1.5, CUSTOMS.door.z + 6.6], look: [30, 1.4, CUSTOMS.door.z], fov: wide(52) }
    const hero = this.hero
    if (!this.bare || !hero || !this.room) return null
    let shot: Shot
    if (phase === 'take') {
      const [x, z] = this.column0
      if (t < 2.3) { const k = ease(t / 2.6); shot = { eye: [x + 0.4, 1.4 + k * 0.03, z - 0.5 + k * 0.14], look: [x - 0.35, 1.46, z + 0.02], fov: wide(40) } }
      else if (t < KNEEL) { const k = (t - 2.3) / 2.7; shot = { eye: [x - 0.75 + k * 0.1, 1.28 + k * 0.1, z - 1.25], look: [x - 0.12, 1.26 + k * 0.06, z], fov: wide(36) } }
      else if (t < ALARM) { const k = (t - KNEEL) / 4.6; shot = { eye: [x + 0.02 - k * 0.12, 0.72 - k * 0.12, z + 0.3 - k * 0.1], look: [x - 0.95, 0.5 - k * 0.12, z + 0.98], fov: wide(50) } }
      else { const k = ease((t - ALARM) / 1.6); shot = { eye: [x - 0.35 + k * 0.1, 0.82 + k * 0.6, z + 0.35], look: [x - 1.2, 0.86 + k * 0.62, z + 0.96], fov: wide(44) } }
    } else if (phase === 'intro') {
      const k = ease(t / 2.4), h = ease((t - 2.5) / 1.7), a = Math.PI * 1.15 - k * 0.25 - h * 0.12, far = 1.35 + h * 0.15
      shot = { eye: [hero.x - Math.sin(hero.yaw + a - Math.PI) * far, 0.8 + h * 0.75, hero.z - Math.cos(hero.yaw + a - Math.PI) * far], look: [hero.x, 0.95 + h * 0.55, hero.z], fov: wide(44) }
    } else if (phase === 'leap' || phase === 'drop') shot = { eye: [X - 0.35, 1.55, 1.35], look: [Math.min(hero.x, X + 3), 1.25 + (hero.y ?? 0) * 0.4, 0.1], fov: wide(60) }
    else {
      const a = this.cam + this.peek.yaw, far = tall ? 2.75 : 2.35, high = 1.78 - this.low * 0.42 + clamp(this.peek.pitch * 5, -1.1, 1.3), side = tall ? 0.12 : 0.32, near = phase === 'caught' ? 1 - 0.22 * ease(t / 1.2) : 1
      const cx = Math.cos(a), sx = Math.sin(a), wall = clamp(this.room.floor.reach(hero.x - X, hero.z, sx, cx, far + 0.3) - 0.3, 1.35, far)
      this.boom += (wall - this.boom) * (wall < this.boom ? 0.16 : 0.05)
      const back = Math.min(far, this.boom) * near
      shot = { eye: [hero.x + sx * back + cx * side * near, high, hero.z + cx * back - sx * side * near], look: [hero.x - sx * 1.5 + cx * side * 0.6, 1.2 - this.low * 0.36, hero.z - cx * 1.5 - sx * side * 0.6], fov: wide(62) }
    }
    film.set(shot.eye[0], shot.eye[1] + 0.5, shot.eye[2], phase === 'take' || phase === 'caught' || phase === 'intro' ? 0.95 : 0.7)
    return shot
  }

  /** Leaves the mansion. */
  private close() {
    this.bare = false
    this.rings = false
    shared.uAlarm.value = shared.uFilm.value.w = 0
    for (const t of shared.uTorch.value) t.w = 0
    this.dismiss()
    this.glass.mesh.visible = false
    own.uSmash.value = own.uSpotted.value = lamp.value = 0
    this.pose = this.then = null
    this.beams = null
    this.column.g.visible = false
    for (const i of [...this.rooms.keys()]) if (i > 0 || this.phase === null) this.leave(i)
    this.room = null
  }
  override reset() {
    super.reset()
    this.phase = null
    this.close()
    this.pack.call()
    for (const c of [...this.units.splice(0), ...this.cars.splice(0)]) this.traffic.drop(c)
    if (this.crew) { this.people.dismiss(this.crew.examiner); this.crew = null }
    if (this.hero) for (const o of [this.hero.object, this.statue, this.bag.group]) { this.set.add(o); o.visible = false }
    if (this.hang.children[1]) this.hang.children[1].visible = true
    this.ground = []
    this.taken = false
    // The first room again, for the next call
    this.ready = false
    if (this.asked && this.hero) void this.fetch(0)!.then(() => { this.ready = true }).catch(() => {})
  }
}
