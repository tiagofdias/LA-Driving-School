import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, PlaneGeometry, type Object3D } from 'three'
import { Adventure, Air, ease, glide, type Host, type Now } from './adventure'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Blast, Clutter } from './blast'
import { Builder, canvas, fitText, printed } from './build'
import { BLOCK_X, SET, type P2 } from './map'
import { world } from './materials'
import type { People, Person } from './people'
import { corners, placeFrom, separate, type Drive, type Pose } from './physics'
import type { Shot } from './quake'
import type { Other, Traffic } from './traffic'

/** The set stands on Hill Street, in the parking lane. The scene itself uses the whole street. */
const X = -BLOCK_X, LANE = X + 3.6, GATE = SET.z1 - 3, START = -30, MARK = -452
interface Ramp { z: number; long: number; high: number }
const RAMPS: Ramp[] = [{ z: -120, long: 12, high: 1.9 }, { z: -300, long: 16, high: 3 }]
const CARTONS = -236
/** Three cars side by side after the first ramp. */
const WRECKS = [-136.2, -139.2, -142.2]
/** Where something blows up as the car comes by: x, z, size. */
const BOOMS: [number, number, number][] = [[X - 7, -168, 6], [X + 10.5, -186, 7], [X - 7, -206, 7], [X + 10.5, -222, 6], [X - 6, -268, 7], [X + 11, -284, 7], [LANE, -333, 11], [X - 7, -372, 8], [X + 11, -386, 8], [X - 7, -404, 9]]
const TITLE = 'The Last Left Turn'

const ground = (x: number, z: number) => {
  for (const r of RAMPS) if (Math.abs(x - LANE) < 3.3 && z <= r.z && z > r.z - r.long) return ((r.z - z) / r.long) * r.high
  return 0
}
const board = (w: number, h: number, bg: string, draw: (c: CanvasRenderingContext2D) => void) => canvas(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = '#141414'; c.textAlign = 'center'; draw(c) })

/** The slate in front of the camera. The arm hangs on a hinge. */
function slate() {
  const g = new Group(), arm = new Group()
  const text = (take: number) => board(768, 512, '#17191d', (c) => {
    c.fillStyle = '#f3f1e8'
    fitText(c, TITLE.toUpperCase(), 384, 96, 700, 72)
    c.fillRect(24, 130, 720, 4); c.fillRect(24, 318, 720, 4); c.fillRect(382, 134, 4, 184)
    c.font = '600 30px "Overpass Variable", sans-serif'
    c.fillText('SCENE', 204, 178); c.fillText('TAKE', 564, 178)
    fitText(c, '88', 204, 296, 300, 120); fitText(c, String(take), 564, 296, 300, 120)
    fitText(c, 'Stunts: whoever drove through the barrier', 384, 392, 700, 40, 600)
    fitText(c, 'Los Angeles, Hill Street', 384, 452, 700, 34, 500)
  })
  const stripes = printed(board(768, 80, '#f3f1e8', (c) => { for (let i = -1; i < 9; i++) { c.beginPath(); c.moveTo(i * 96, 0); c.lineTo(i * 96 + 48, 0); c.lineTo(i * 96 + 88, 80); c.lineTo(i * 96 + 40, 80); c.fill() } }), 0.3)
  const face = new Mesh(new PlaneGeometry(0.6, 0.4), printed(text(1), 0.3))
  const lower = new Mesh(new PlaneGeometry(0.6, 0.0625).translate(0, 0.232, 0), stripes), upper = new Mesh(new PlaneGeometry(0.6, 0.0625).translate(0.3, 0.031, 0), stripes)
  arm.position.set(-0.3, 0.264, 0)
  arm.add(upper)
  const b = new Builder()
  b.box(-0.305, 0.305, -0.205, 0.264, -0.02, -0.002, '#101114')
  g.add(face, lower, arm, b.mesh())
  return { g, arm, take: (n: number) => { const m = face.material as MeshStandardMaterial; m.map?.dispose(); m.map = text(n) } }
}

/** What always stands there: the van, lamps, a camera on rails and a chair. Seen from the gate, north is -z. */
function crew() {
  const g = new Group(), b = new Builder(), steel = { rough: 0.35, metal: 0.8 }, x = SET.x
  // The van
  const z = SET.z0 + 5
  b.add(new RoundedBoxGeometry(2.1, 2.2, 4.7, 3, 0.09).translate(x, 1.65, z + 0.75), '#e9e6dd', { rough: 0.4 }); b.add(new RoundedBoxGeometry(2.02, 1.55, 1.8, 4, 0.25).translate(x, 1.28, z - 2.25), '#d9d5c9', { rough: 0.3 })
  b.box(x - 1.03, x + 1.03, 1.25, 1.8, z - 2.7, z - 1.8, '#17202a', { rough: 0.08, metal: 0.5 }); b.box(x - 0.85, x + 0.85, 1.25, 1.82, z - 3.17, z - 2.9, '#17202a', { rough: 0.08, metal: 0.5 }); b.box(x - 1.06, x + 1.06, 0.4, 0.6, z - 3.25, z + 3.15, '#25272b')
  for (const s of [-1, 1]) for (const w of [-2.3, 2]) b.add(new CylinderGeometry(0.4, 0.4, 0.28, 18).rotateZ(Math.PI / 2).translate(x + s * 0.92, 0.4, z + w), '#131416')
  // Lamps on stands, with a white sheet to throw the light back
  for (const [lx, lz] of [[x + 2.7, SET.z0 + 14], [x - 0.2, SET.z0 + 17.5]]) {
    for (let i = 0; i < 3; i++) { const a = (i / 3) * 6.28; b.beam([lx, 0.9, lz], [lx + Math.cos(a) * 0.55, 0.02, lz + Math.sin(a) * 0.55], 0.02, '#2a2c30', steel) }
    b.rod(lx, 0.9, lz, 0.025, 1.7, '#2a2c30', steel); b.box(lx - 0.35, lx + 0.35, 2.45, 3, lz - 0.14, lz + 0.14, '#1b1c20', steel); b.box(lx - 0.31, lx + 0.31, 2.49, 2.96, lz - 0.16, lz - 0.14, '#fff2d0', 3)
  }
  // The camera: a dolly, a column, a magazine of film like two ears
  const cx = x + 0.2, cz = SET.z0 + 12
  for (const s of [-0.45, 0.45]) b.beam([cx + s, 0.05, cz - 2.4], [cx + s, 0.05, cz + 2.4], 0.035, '#c9ccd1', steel)
  b.box(cx - 0.55, cx + 0.55, 0.12, 0.22, cz - 0.6, cz + 0.6, '#33363b'); b.rod(cx, 0.22, cz, 0.08, 1.1, '#3a3d43', steel)
  b.box(cx - 0.17, cx + 0.17, 1.32, 1.72, cz - 0.42, cz + 0.38, '#1a1b1f', { rough: 0.45 }); b.add(new CylinderGeometry(0.1, 0.13, 0.36, 18).rotateX(Math.PI / 2).translate(cx, 1.5, cz - 0.6), '#0d0e10', steel)
  for (const s of [-0.18, 0.22]) b.add(new CylinderGeometry(0.21, 0.21, 0.12, 24).rotateZ(Math.PI / 2).translate(cx, 1.92, cz + s), '#1a1b1f', { rough: 0.45 })
  // A folding chair
  const kx = x + 3.4, kz = SET.z0 + 11
  for (const s of [-0.28, 0.28]) { b.beam([kx + s, 0.02, kz - 0.25], [kx + s, 0.62, kz + 0.25], 0.02, '#9a6b3b', 0); b.beam([kx + s, 0.02, kz + 0.25], [kx + s, 0.62, kz - 0.25], 0.02, '#9a6b3b', 0); b.beam([kx + s, 0.6, kz + 0.25], [kx + s, 1.15, kz + 0.28], 0.02, '#9a6b3b', 0) }
  b.box(kx - 0.28, kx + 0.28, 0.58, 0.62, kz - 0.25, kz + 0.25, '#1d2430'); b.box(kx - 0.3, kx + 0.3, 0.88, 1.12, kz + 0.27, kz + 0.29, '#1d2430')
  g.add(b.mesh())
  const side = printed(board(1024, 384, '#e9e6dd', (c) => { c.fillStyle = '#b8322a'; fitText(c, 'BIG ORANGE', 512, 170, 940, 150, 850); c.fillStyle = '#141414'; fitText(c, 'PICTURES', 512, 290, 640, 90, 700) }), 0.25)
  for (const s of [-1, 1]) { const m = new Mesh(new PlaneGeometry(3.6, 1.35), side); m.position.set(x + s * 1.07, 1.75, z + 0.75); m.rotation.y = (s * Math.PI) / 2; g.add(m) }
  const back = new Mesh(new PlaneGeometry(0.52, 0.2), printed(board(256, 100, '#1d2430', (c) => { c.fillStyle = '#fff'; fitText(c, 'DIRECTOR', 128, 66, 230, 46) }), 0.2))
  back.position.set(kx, 1, kz + 0.295)
  g.add(back)
  return g
}
/** What the scene needs on the street: ramps, and a bus. */
function course() {
  const g = new Group(), b = new Builder(), solid: { box: P2[]; high: number }[] = []
  for (const r of RAMPS) {
    const n = 12
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n, z = r.z - k * r.long, h = k * r.high
      b.at(LANE, h, z)
      const plank = new BoxGeometry(6.4, 0.09, Math.hypot(r.long, r.high) / n - 0.03).rotateX(Math.atan2(r.high, r.long)).translate(0, -0.05, 0)
      b.add(plank, i > n - 3 ? '#d8362c' : i % 2 ? '#b08a56' : '#a37e4c', { rough: 0.85 })
      b.home()
      if (i % 3 === 2) for (const s of [-3, 0, 3]) b.beam([LANE + s, 0, z], [LANE + s, h, z], 0.06, '#6f5a3a', 0)
    }
    for (const s of [-3.1, 3.1]) b.beam([LANE + s, 0, r.z], [LANE + s, r.high, r.z - r.long], 0.07, '#e8e4d8', 0)
  }
  for (const z of WRECKS) solid.push({ box: corners({ x: LANE, z, yaw: Math.PI / 2 }, 0.94, 2.24, 2.24), high: 1.4 })
  // The bus stands across the street
  const z = -324.5, coat = { rough: 0.32 }, glass = { rough: 0.06, metal: 0.55 }, dark = '#15171a', yellow = '#e39417'
  b.add(new RoundedBoxGeometry(11.2, 2.5, 2.5, 4, 0.28).translate(LANE, 1.75, z), yellow, coat)
  b.add(new RoundedBoxGeometry(11, 0.5, 2.3, 3, 0.22).translate(LANE, 2.86, z), '#f4f1e6', coat)
  for (const s of [-1, 1]) {
    const w = z + s * 1.255
    b.box(LANE - 5.3, LANE + 5.3, 1.02, 1.1, w - 0.02, w + 0.02, dark, coat); b.box(LANE - 5.3, LANE + 5.3, 1.3, 1.36, w - 0.02, w + 0.02, dark, coat)
    // Windows in frames, each with a sliding half
    for (let i = 0; i < 9; i++) {
      const cx = LANE - 4.64 + i * 1.16
      b.add(new RoundedBoxGeometry(1.0, 0.86, 0.05, 2, 0.02).translate(cx, 2.08, w), dark, { rough: 0.5 })
      b.box(cx - 0.43, cx + 0.43, 1.71, 2.07, w - 0.035, w + 0.035, '#24313a', glass); b.box(cx - 0.43, cx + 0.43, 2.1, 2.45, w - 0.03, w + 0.03, '#2d3c46', glass)
    }
    for (const x of [-3.5, 3.3]) {
      b.add(new CylinderGeometry(0.62, 0.62, 0.06, 28).rotateX(Math.PI / 2).translate(LANE + x, 0.56, w - s * 0.02), '#0c0d0f')
      b.add(new CylinderGeometry(0.49, 0.49, 0.28, 28).rotateX(Math.PI / 2).translate(LANE + x, 0.49, w - s * 0.1), '#17181b', { rough: 0.9 })
      b.add(new CylinderGeometry(0.27, 0.27, 0.3, 20).rotateX(Math.PI / 2).translate(LANE + x, 0.49, w - s * 0.1), '#b9bdc2', { rough: 0.3, metal: 0.8 })
    }
    // Lamps, bumpers and the windscreen at both ends
    b.box(LANE + s * 5.6 - 0.05, LANE + s * 5.6 + 0.05, 1.5, 2.6, z - 1.05, z + 1.05, '#1b262e', glass); b.box(LANE + s * 5.68 - 0.09, LANE + s * 5.68 + 0.09, 0.5, 0.75, z - 1.2, z + 1.2, dark, { rough: 0.4 })
    for (const k of [-0.85, 0.85]) b.add(new CylinderGeometry(0.13, 0.13, 0.1, 18).rotateZ(Math.PI / 2).translate(LANE + s * 5.6, 1.05, z + k), s > 0 ? '#fff4d8' : '#e02a1c', { glow: 0.8 })
  }
  solid.push({ box: corners({ x: LANE, z, yaw: Math.PI / 2 }, 1.25, 5.6, 5.6), high: 3 })
  g.add(b.mesh())
  // The mark: an X of red tape
  const tape = new Builder()
  for (const s of [-1, 1]) { tape.at(LANE, 0.012, MARK, (s * Math.PI) / 4); tape.box(-1.9, 1.9, 0, 0.006, -0.11, 0.11, '#e5352b', { rough: 0.6, glow: 0.35 }) }
  tape.home()
  g.add(tape.mesh())
  return { g, solid }
}

/** Drives through the barrier of a film set, and gets the part. */
export class Movie extends Adventure {
  private phase: 'bust' | 'slate' | 'run' | 'cut' | 'wrap' | null = null
  private t = 0
  private take = 1
  private readonly air = new Air(9.8, ground)
  private readonly blast = new Blast()
  private readonly slate = slate()
  private readonly set = course()
  private readonly crew = crew()
  private readonly barrier: Clutter
  private readonly cartons: Clutter
  private readonly words: Object3D
  private booms = 0
  private jumps = 0
  private snapped = false
  private slow = 0
  private director?: Person
  private helper?: Person
  private wrecks: Other[] = []

  constructor(private readonly people: People, private readonly traffic: Traffic) {
    super()
    const { x } = SET, planks: (Pose & { y: number })[] = []
    for (const y of [0.45, 0.8, 1.15]) for (const s of [-0.62, 0.62]) planks.push({ x: x + s, z: GATE, yaw: 0, y })
    const wood = world(new MeshStandardMaterial({ roughness: 0.6 }), 'plank', { both: 'varying vec3 vB;', vertex: 'vB = position;', albedo: 'diffuseColor.rgb = fract((vB.x + vB.y) * 1.7) < 0.5 ? vec3(0.75, 0.05, 0.03) : vec3(0.82);' })
    this.barrier = new Clutter(new BoxGeometry(1.22, 0.24, 0.05), wood, planks, 0.12)
    const list: (Pose & { y: number })[] = []
    for (let k = 0; k < 4; k++) for (let i = 0; i < 6 - (k > 2 ? 1 : 0); i++) for (let j = 0; j < 2; j++) list.push({ x: LANE + (i - 2.5 + (k > 2 ? 0.5 : 0)) * 0.98 + ((k * 7 + i * 3 + j) % 5) * 0.02, z: CARTONS - j * 0.98, yaw: ((i * 5 + k * 3 + j) % 7 - 3) * 0.03, y: 0.45 + k * 0.9 })
    const card = world(new MeshStandardMaterial({ roughness: 0.95 }), 'carton', { both: 'varying vec3 vB;', vertex: 'vB = position;', albedo: 'float g = texture2D(tNoise, vB.xy * 0.7 + vB.z).r; diffuseColor.rgb = vec3(0.42, 0.27, 0.15) * (0.75 + 0.5 * g); if (abs(vB.x) < 0.05) diffuseColor.rgb = vec3(0.55, 0.42, 0.26);' })
    this.cartons = new Clutter(new BoxGeometry(0.9, 0.9, 0.9), card, list, 0.45)
    this.words = new Mesh(new PlaneGeometry(2.3, 0.9), printed(board(768, 300, '#ffd21f', (c) => { fitText(c, 'CLOSED SET', 384, 140, 700, 130, 850); fitText(c, 'Filming. Do not drive through.', 384, 232, 700, 52, 650) }), 0.35))
    this.words.position.set(x, 1.72, GATE + 0.04)
    const post = new Builder()
    for (const s of [-1.1, 1.1]) post.rod(x + s, 0, GATE - 0.06, 0.035, 2.15, '#c9ccc9')
    this.crew.add(post.mesh())
    this.group.add(this.crew, this.barrier.mesh, this.words, this.set.g, this.cartons.mesh, this.slate.g, this.blast.mesh)
    this.reset()
  }

  /** Only there when nobody takes an exam. */
  override present(free: boolean, x: number, z: number) {
    const near = free && Math.hypot(x - SET.x, z - GATE) < 330
    this.crew.visible = this.barrier.mesh.visible = near || !!this.phase
    this.words.visible = (near || !!this.phase) && !this.barrier.loose
    if (near && !this.director && Math.hypot(x - SET.x, z - GATE) < 90) {
      this.director = this.people.actor('m5')
      this.helper = this.people.actor('w3')
      this.director.place(SET.x + 3.3, SET.z0 + 13.2, 0.2)
      this.helper.place(SET.x + 1.2, SET.z0 + 12.4, 0.9)
      this.helper.play('phone')
    } else if (this.director && !this.phase && (!free || Math.hypot(x - SET.x, z - GATE) > 130)) {
      this.people.dismiss(this.director); this.people.dismiss(this.helper!)
      this.director = this.helper = undefined
    }
    this.solid = near ? VAN : []
  }

  watch(_dt: number, drive: Drive) {
    const p = drive.pose
    return Math.abs(drive.speed) > 1.5 && corners(p).some(([x, z]) => Math.abs(x - SET.x) < 1.35 && Math.abs(z - GATE) < 0.5)
  }
  begin(host: Host) {
    this.phase = 'bust'
    this.t = 0
    this.take = 1
    this.holds = true
    host.film(true)
    host.bang(5)
    host.tell('Hey! This is a closed set!', 'You. The stunt driver is stuck on the 405, and you just drove through a wall. Can you do that again?', 5)
    this.director?.play('wave')
  }
  private ready(host: Host) {
    this.phase = 'slate'
    this.t = this.booms = this.jumps = this.slow = 0
    this.snapped = false
    this.pace = 1
    this.holds = true
    this.own = false
    this.boxes.length = 0
    this.boxes.push(...this.set.solid.map((s) => s.box))
    this.scrap()
    this.wrecks = WRECKS.map((z, i) => this.traffic.make({ model: [3, 4, 3][i], pose: { x: LANE, z, yaw: (i % 2 ? 1 : -1) * Math.PI / 2 } }))
    this.traffic.parked.push(...this.wrecks)
    this.cartons.reset()
    this.blast.clear()
    this.set.g.visible = this.cartons.mesh.visible = this.slate.g.visible = true
    this.slate.take(this.take)
    host.drive.place({ x: LANE, z: START, yaw: 0 })
    this.air.start(host.drive.pose)
    this.y = this.pitch = 0
    host.film(true)
  }

  private scrap() { for (const c of this.wrecks.splice(0)) { const i = this.traffic.parked.indexOf(c); if (i >= 0) this.traffic.parked.splice(i, 1) } }

  update(dt: number, now: Now, host: Host) {
    this.t += dt
    const { t } = this, d = host.drive, p = d.pose
    this.blast.update(dt)
    if (this.phase === 'bust') {
      this.barrier.update(dt, p, d.speed)
      if (t > 4.6 && !now.veil) { host.evacuate(); host.fade(() => this.ready(host)) }
    } else if (this.phase === 'slate') {
      const { g, arm } = this.slate, [x, z] = placeFrom(p, -1.2, 5.2)
      g.position.set(x, 1.12, z)
      g.rotation.y = Math.PI
      arm.rotation.z = 0.5 * (1 - Math.min(1, Math.max(0, (t - 1.9) / 0.12)))
      if (t > 2 && !this.snapped) { this.snapped = true; host.bang(4) }
      if (t > 2.7) {
        this.phase = 'run'
        this.t = 0
        g.visible = this.holds = false
        host.film(false)
        host.tell('Action!', 'Straight on, foot down, over both ramps. Then stop on the red cross.', 5)
        host.hint('Hold the gas and stay on the ramps')
      }
    } else if (this.phase === 'run') this.run(dt, now, host)
    else if (this.phase === 'cut' || this.phase === 'wrap') {
      this.cartons.update(dt, p, d.speed)
      const rest = this.set.solid.some((s) => separate(corners(p), s.box) && this.y > s.high - 1) ? 1.25 : 0
      this.y = Math.max(Math.min(this.y, rest), this.y - dt * 5)
      this.pitch *= rest ? 1 : Math.exp(-dt * 5)
      if (this.phase === 'cut' && t > 3.4 && !now.veil) { this.take++; host.fade(() => this.ready(host)) }
      if (this.phase === 'wrap' && t > 3.6 && !now.veil) host.fade(() => {
        const { take } = this
        d.place({ x: X + 5.35, z: SET.z0 - 22, yaw: 0 })
        host.over()
        host.tell(take === 1 ? 'One take. One!' : `It took ${take} takes`, take === 1 ? 'The director cried. Look for your name in the credits, right after the caterers.' : 'The director says it was art. The insurance says it was three rentals and a bus.', 9)
      })
    }
  }
  private stop(host: Host, text: string) {
    this.phase = 'cut'
    this.t = 0
    this.pace = 1
    this.holds = true
    this.own = false
    host.hint(null)
    host.film(true)
    host.tell('Cut! Cut!', `${text} Back to one, everybody.`, 5)
  }
  private run(dt: number, now: Now, host: Host) {
    const d = host.drive, { air } = this
    if (this.own) glide(d, dt)
    const p = d.pose, landed = air.update(dt, p, d.speed)
    this.y = air.y
    this.pitch = air.pitch
    this.own = air.time > 0.02
    if (landed) { host.shake(Math.min(1, landed / 7)); if (landed > 2) host.bang(landed); if (landed > 2.5) this.jumps++ }
    const hits = this.cartons.update(dt, p, d.speed, this.y)
    if (hits) { host.shake(0.5); host.bang(3) }
    // Everything that burns goes off just before the car is there
    BOOMS.forEach(([x, z, size], i) => {
      if (this.booms & (1 << i) || p.z > z + (i === 6 ? 24 : 15)) return
      this.booms |= 1 << i
      this.blast.boom(x, z, size)
      host.shake(0.75)
      host.bang(8)
    })
    // The second jump is what the audience came for
    const over = this.own && p.z < -314 && p.z > -345 && this.y > 1.5
    this.pace += ((over ? 0.3 : 1) - this.pace) * Math.min(1, dt * (over ? 14 : 5))
    this.slow = over ? 1 : 0
    const crash = this.set.solid.some((s) => this.y < s.high - 0.35 && separate(corners(p), s.box))
    if (crash || (now.hit && now.hit.speed > 3.5)) { d.speed *= 0.2; host.shake(1); host.bang(9); return this.stop(host, p.z > -200 ? 'Those three were rented.' : p.z > -345 ? 'That bus has to be in Pasadena at five.' : 'The street is wide. Use it.') }
    if (p.z < -130 && p.z > -150 && !this.own && Math.abs(p.x - LANE) > 3.4) return this.stop(host, 'The ramp is in the script. Please drive over it.')
    if (p.z < -318 && p.z > -330 && !this.own && Math.abs(p.x - LANE) > 5.6) return this.stop(host, 'Nobody pays to see someone drive around a bus.')
    if (p.z < -350) host.hint('Stop on the red cross')
    const off = Math.hypot(p.x - LANE, p.z - MARK)
    if (p.z < MARK - 14) return this.stop(host, 'You left the picture. Stop on the cross.')
    if (p.z < -350 && Math.abs(d.speed) < 0.4) {
      if (off > 6) { if (p.z < MARK - 3) this.stop(host, 'You left the picture. Stop on the cross.'); return }
      this.phase = 'wrap'
      this.t = 0
      this.holds = true
      host.hint(null)
      host.film(true)
      host.tell('Cut! That’s the one!', off < 2 ? 'Right on the mark. Somebody get this driver an agent.' : 'Close enough to the mark. We fix the rest in the computer.', 5)
      this.blast.boom(X - 8, MARK + 26, 10); this.blast.boom(X + 10, MARK + 30, 10)
      host.bang(9)
      host.shake(0.6)
    }
  }

  shot(p: Pose, tall: boolean): Shot | null {
    const k = ease(this.t / 4)
    if (this.phase === 'bust') return { eye: [SET.x - 5.4, 1.5 + k * 0.4, SET.z0 + 8], look: [SET.x + 0.6, 1.1, SET.z0 + 15], fov: tall ? 72 : 52 }
    if (this.phase === 'slate') { const [x, z] = placeFrom(p, -1.2, 6.5), [lx, lz] = placeFrom(p, -0.6, 0); return { eye: [x, 1.2, z], look: [lx, 1.06, lz], fov: tall ? 58 : 38 } }
    if (this.phase === 'run' && this.slow) return { eye: [LANE - 8.5, 1.1, -331], look: [p.x, this.y + 0.6, p.z], fov: tall ? 78 : 60 }
    if (this.phase === 'cut') { const [x, z] = placeFrom(p, 4.6, 5); return { eye: [x, 1.5, z], look: [p.x, 0.8 + this.y, p.z], fov: tall ? 66 : 48 } }
    if (this.phase === 'wrap') { const a = 0.5 + k * 0.5; return { eye: [p.x - Math.sin(a) * 6.2, 1 + k, p.z - Math.cos(a) * 6.2], look: [p.x, 0.9, p.z], fov: tall ? 66 : 48 } }
    return null
  }
  override reset() {
    super.reset()
    this.phase = null
    this.scrap()
    this.barrier.reset()
    this.blast.clear()
    this.set.g.visible = this.cartons.mesh.visible = this.slate.g.visible = false
  }
}
const VAN: P2[][] = [corners({ x: SET.x, z: SET.z0 + 5, yaw: 0 }, 1.05, 3.2, 3.1)]
