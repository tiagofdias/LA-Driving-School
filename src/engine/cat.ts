import { Group, Mesh, MeshStandardMaterial, Quaternion, type SkinnedMesh, Sphere, SphereGeometry, Vector3, type Bone, type Object3D } from 'three'
import { canvas, seeded } from './build'
import { cloth } from './materials'
import { aim, turn } from './people'

/** How it holds itself. Lengths are in metres of a real cat. */
interface Hold {
  /** How high its hips and its shoulders are, and how far its body is moved forward over the paws. */
  hip: number
  chest: number
  shift: number
  /** Bends the back up. */
  arch: number
  /** Lets its neck down. */
  neck: number
  /** Where the paws are, from the middle, and how far they stand apart. */
  front: number
  back: number
  wide: number
  /** The tail: how it starts, how it goes on, and to which side. */
  tail: number
  curl: number
  wrap: number
  lids: number
}
const HOLDS = {
  stand: { hip: 0.247, chest: 0.222, shift: 0, arch: 0, neck: 0, front: 0.14, back: -0.115, wide: 1, tail: -0.1, curl: 0.15, wrap: 0, lids: 0.12 },
  stalk: { hip: 0.178, chest: 0.158, shift: 0.02, arch: -0.05, neck: 0.75, front: 0.16, back: -0.13, wide: 1.1, tail: 0.1, curl: 0.12, wrap: 0, lids: 0 },
  crouch: { hip: 0.158, chest: 0.122, shift: -0.025, arch: -0.02, neck: 0.85, front: 0.175, back: -0.12, wide: 1.25, tail: 0.15, curl: 0.05, wrap: 0, lids: 0 },
  run: { hip: 0.225, chest: 0.205, shift: 0, arch: 0, neck: 0.4, front: 0.14, back: -0.12, wide: 0.9, tail: 0.35, curl: 0.05, wrap: 0, lids: 0 },
  sit: { hip: 0.112, chest: 0.228, shift: 0.075, arch: 0.1, neck: -0.1, front: 0.125, back: 0.02, wide: 1.1, tail: 0.5, curl: 0.03, wrap: 0.75, lids: 0.1 },
  loaf: { hip: 0.096, chest: 0.078, shift: 0, arch: 0.08, neck: 0.7, front: 0.185, back: -0.08, wide: 1.2, tail: 0.32, curl: 0.1, wrap: 0.8, lids: 1 },
  /** With its back up, for things that hum and move by themselves. */
  scared: { hip: 0.262, chest: 0.232, shift: 0, arch: 0.62, neck: 0.25, front: 0.1, back: -0.08, wide: 0.8, tail: 1.5, curl: -0.12, wrap: 0, lids: 0 },
} satisfies Record<string, Hold>
export type Pose = keyof typeof HOLDS
const KEYS = Object.keys(HOLDS.stand) as (keyof Hold)[]
const RIGHT = new Vector3(), UP = new Vector3(), AHEAD = new Vector3(), q = new Quaternion(), a = new Vector3(), b = new Vector3(), c = new Vector3(), d = new Vector3(), e = new Vector3(), f = new Vector3()
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v)), smooth = (k: number) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k) }
/** When each paw leaves the ground: front left, front right, back left, back right. */
const WALK = [0.25, 0.75, 0, 0.5], BOUND = [0.5, 0.6, 0, 0.1]

/** Short hairs from the brow down, down to the dark line where a closed eye meets. Without it a sleeping cat has two holes in its face. */
const lidFur = () => canvas(1024, 256, (g) => {
  const W = 1024, H = 256, rand = seeded(4)
  g.fillStyle = '#8b5a40'; g.fillRect(0, 0, W, H)
  for (let i = 0; i < 9000; i++) {
    const x = rand() * W, y = rand() * H - 10
    g.strokeStyle = ['#55301e', '#b4794f', '#70422a', '#d8a47a'][i % 4]; g.globalAlpha = 0.45; g.lineWidth = 0.7 + rand() * 0.9
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rand() - 0.5) * 6, y + 14 + rand() * 18); g.stroke()
  }
  g.globalAlpha = 1
  const edge = g.createLinearGradient(0, H * 0.72, 0, H)
  edge.addColorStop(0, 'rgba(24,10,5,0)'); edge.addColorStop(0.6, 'rgba(24,10,5,.55)'); edge.addColorStop(0.72, '#140904'); edge.addColorStop(1, '#140904')
  g.fillStyle = edge; g.fillRect(0, 0, W, H)
})

/** The school's cat. There are no clips: paws are put on the ground, and the legs follow. Yaw 0 looks north, like the cars. */
export class Cat {
  readonly object = new Group()
  x = 0
  y = 0
  z = 0
  yaw = 0
  pose: Pose = 'stand'
  /** Metres per second in the world, for the legs. */
  speed = 0
  /** How far it is stretched out in a leap, 0 to 1, and how it is tilted then. */
  leap = 0
  tilt = 0
  /** Shakes its behind before it jumps. */
  wiggle = 0
  /** What it looks at. */
  readonly eye = new Vector3()
  /** 0 to 1, how much it does so. */
  watch = 0
  /** A front paw that goes where it has to: -1 its left one, 1 its right one, 0 none. */
  paw = 0
  reach = 0
  readonly at = new Vector3()
  /** Where its mouth and that paw are now. */
  readonly mouth = new Vector3()
  readonly claw = new Vector3()
  readonly head = new Vector3()
  /** Winks, 0 to 1 closed, or -1 to leave its lids alone. */
  lid = -1
  private phase = 0
  private clock = 0
  private readonly now: Hold = { ...HOLDS.stand }
  private readonly bones: Record<string, Bone> = {}
  private readonly rest: [Bone, Quaternion, Vector3][] = []
  private readonly lids: Object3D[] = []

  constructor(body: Object3D, private scale: number, dress = true) {
    const inner = new Group()
    inner.rotation.y = Math.PI
    inner.add(body)
    body.traverse((o) => {
      if ((o as Bone).isBone) { this.bones[o.name] = o as Bone; this.rest.push([o as Bone, o.quaternion.clone(), o.position.clone()]) }
      const m = o as Mesh, was = m.material as MeshStandardMaterial
      if (!m.isMesh) return
      if (dress) m.material = cloth(was.map, was.normalMap, was.name === 'material' ? 0.12 : 0.8)
      m.castShadow = m.receiveShadow = true
      if ((m as unknown as SkinnedMesh).isSkinnedMesh) (m as unknown as SkinnedMesh).boundingSphere = new Sphere(new Vector3(0, 0.2, 0), 1.2)
    })
    // Eyelids: the model has none, but a cat that never blinks is not a cat
    const skull = this.bones.Neck_Top, skin = dress ? cloth(lidFur(), null, 0.85) : new MeshStandardMaterial()
    inner.updateMatrixWorld(true)
    for (const s of [-1, 1]) {
      const hinge = new Group()
      // One from above and one from below, a little under it
      for (const r of [0.0171, 0.0169]) {
        const lid = new Mesh(new SphereGeometry(r, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.47), skin)
        if (r < 0.017) lid.rotation.z = Math.PI
        hinge.add(lid)
        this.lids.push(lid)
      }
      hinge.position.set(s * 0.0202, 0.3052, -0.2628)
      hinge.rotation.set(0, -s * 0.42, s * 0.1)
      this.object.add(hinge)
      hinge.updateMatrixWorld(true)
      skull.attach(hinge)
    }
    this.object.add(inner)
    this.object.scale.setScalar(scale)
  }
  place(x: number, z: number, yaw: number, y = 0) { this.x = x; this.z = z; this.yaw = yaw; this.y = y; return this }
  resize(scale: number) { this.scale = scale; this.object.scale.setScalar(scale) }
  /** Takes a pose at once. */
  settle(pose: Pose) { this.pose = pose; Object.assign(this.now, HOLDS[pose]); return this }

  update(dt: number) {
    const { object, bones, now, scale } = this, want: Hold = HOLDS[this.pose], k = 1 - Math.exp(-dt * (this.pose === 'loaf' ? 3 : 7))
    this.clock += dt
    const t = this.clock, slow = Math.abs(this.speed) / scale
    for (const n of KEYS) now[n] += (want[n] - now[n]) * k
    // Lids that were held go on from where they are, or they would shut once more
    if (this.lid >= 0) now.lids = this.lid
    for (const [bone, r, p] of this.rest) { bone.quaternion.copy(r); bone.position.copy(p) }
    object.position.set(this.x, this.y, this.z)
    object.rotation.set(this.tilt, this.yaw, 0, 'YXZ')
    object.updateMatrixWorld(true)
    RIGHT.set(1, 0, 0).applyQuaternion(object.quaternion); UP.set(0, 1, 0).applyQuaternion(object.quaternion); AHEAD.set(0, 0, -1).applyQuaternion(object.quaternion)
    /** A place in the cat: metres to its right, up and ahead. */
    const spot = (out: Vector3, r: number, u: number, f: number) => out.copy(object.position).addScaledVector(RIGHT, r * scale).addScaledVector(UP, u * scale).addScaledVector(AHEAD, f * scale)
    /** Positive lifts what lies ahead. */
    const pitch = (n: string, v: number) => turn(bones[n], q.setFromAxisAngle(RIGHT, v)), side = (n: string, v: number) => turn(bones[n], q.setFromAxisAngle(UP, v))
    const put = (bone: Bone, to: Vector3) => { bone.parent!.worldToLocal(bone.position.copy(to)); bone.updateMatrixWorld(true) }

    /* Legs: how far each paw is on its way */
    const bound = this.pose === 'run', stride = bound ? 0.62 : this.pose === 'stalk' ? 0.25 : 0.3, stance = bound ? 0.36 : 0.66, going = smooth(slow / 0.12) * (1 - this.leap)
    this.phase = (this.phase + (slow / stride) * dt) % 1
    const wave = this.phase * Math.PI * 2, breath = Math.sin(t * (this.pose === 'loaf' ? 1.5 : 2.4)) * 0.0022
    const bob = bound ? Math.sin(wave + 1) * 0.03 * going : Math.sin(wave * 2) * 0.004 * going, rock = bound ? Math.sin(wave - 0.4) * 0.045 * going : 0, stretch = this.leap

    /* Body */
    const hip = now.hip + bob - rock * 0.7 + breath - stretch * 0.01, chest = now.chest + bob + rock * 0.7 + breath * 1.6 + stretch * 0.02, sway = this.wiggle * Math.sin(t * 21) * 0.011 + Math.sin(wave) * 0.004 * going * (bound ? 0 : 1)
    put(bones.ROOT, spot(a, sway, hip, -0.123 + now.shift))
    const lean = Math.asin(clamp((chest - hip + 0.024) / 0.262, -0.95, 0.95)), arch = now.arch + (bound ? Math.sin(wave + 2.2) * 0.2 * going : 0) - stretch * 0.16
    pitch('ROOT', lean + arch)
    pitch('Spine_02', -arch * 0.7); pitch('Spine_04', -arch * 0.9)
    if (this.wiggle) side('Spine_02', -sway * 6)

    /* Legs */
    const leg = (i: number) => {
      const front = i < 2, s = i % 2 ? 1 : -1, n = `${s < 0 ? 'l' : 'r'}_${front ? 'Front' : 'Hind'}Leg_`, off = (bound ? BOUND : WALK)[i], ph = (this.phase + 1 - off) % 1
      const reach = (stride * stance) / 2
      let ahead: number, lift = 0, toe: number
      if (ph < stance) { const u = ph / stance; ahead = reach * (1 - 2 * u); toe = -0.75 * smooth((u - 0.62) / 0.38) } else { const u = (ph - stance) / (1 - stance); ahead = reach * (2 * smooth(u) - 1); lift = Math.sin(u * Math.PI) * (bound ? 0.06 : this.pose === 'stalk' ? 0.045 : 0.036); toe = -0.95 * Math.sin(u * Math.PI) * (1 - u * 0.4) }
      ahead *= going; lift *= going; toe *= going
      let r = s * (front ? 0.034 : 0.05) * now.wide, u = lift, z = (front ? now.front : now.back) + ahead
      // Stretched out in the air
      if (stretch > 0) { r *= 1 + 0.15 * stretch; z += stretch * (front ? 0.13 + (s > 0 ? 0.02 : 0) : -0.13); u += stretch * (front ? 0.1 : 0.05); toe += stretch * (front ? 0.35 : -1.2) }
      spot(a, r, u, z)
      const mine = front && this.paw === s ? smooth(this.reach) : 0
      if (mine) { a.lerp(this.at, mine); toe = toe * (1 - mine) + 0.15 * mine }
      // `a` is where the ball of the paw goes. The joint above follows from how the paw is held
      if (front) {
        b.copy(a).addScaledVector(UP, scale * (0.013 + 0.036 * Math.cos(toe))).addScaledVector(AHEAD, scale * (-0.012 - 0.036 * Math.sin(-toe) * 0.6))
        this.bend(bones[`${n}Hip`], bones[`${n}Knee`], bones[`${n}Ankle`], b, -1)
        aim(bones[`${n}Ankle`], bones[`${n}Ball`], c.copy(a).addScaledVector(UP, scale * 0.013))
        this.flat(bones[`${n}Ball`], bones[`${n}Toe`], toe * 0.55)
        if (mine) bones[`${n}Ball`].getWorldPosition(this.claw)
      } else {
        // The long hind foot stands up while the leg is straight, and lies down when it sits
        const low = clamp((0.2 - now.hip) / 0.09, 0, 1), ang = 0.75 + 0.62 * low + toe * 0.55, y = Math.cos(ang) * 0.092, back = Math.sin(ang) * 0.092
        b.copy(a).addScaledVector(UP, scale * (y + 0.004)).addScaledVector(AHEAD, -scale * back)
        this.bend(bones[`${n}Hip`], bones[`${n}Knee1`], bones[`${n}Knee2`], b, 1)
        aim(bones[`${n}Knee2`], bones[`${n}Ball`], c.copy(a).addScaledVector(UP, scale * 0.002))
        this.flat(bones[`${n}Ball`], bones[`${n}Toe`], toe * 0.6)
      }
    }
    for (let i = 0; i < 4; i++) leg(i)

    /* Neck and head */
    const down = now.neck * (1 - stretch * 0.5)
    pitch('Neck_01', -down - lean - arch * 0.4 + this.leapNeck())
    const skull = bones.Neck_Top, face = bones.Head_Jaw
    pitch('Neck_Top', down * 0.85)
    if (this.watch > 0.001) {
      skull.getWorldPosition(a)
      d.copy(this.eye).sub(a).normalize()
      // As far as a neck turns
      const ahead = d.dot(AHEAD), right = d.dot(RIGHT), up = d.dot(UP), yaw = clamp(Math.atan2(right, ahead), -1, 1) * this.watch * (ahead < -0.3 ? 0.6 : 1), nod = clamp(Math.asin(clamp(up, -1, 1)), -0.95, 0.75) * this.watch
      side('Neck_01', -yaw * 0.35); side('Neck_02', -yaw * 0.2); side('Neck_Top', -yaw * 0.45)
      e.copy(RIGHT).applyAxisAngle(UP, -yaw)
      turn(bones.Neck_01, q.setFromAxisAngle(e, nod * 0.3)); turn(skull, q.setFromAxisAngle(e, nod * 0.6))
    }
    skull.getWorldPosition(this.head)
    face.getWorldPosition(this.mouth)

    /* Tail */
    const lash = this.pose === 'crouch' || this.pose === 'stalk' ? 0.3 : this.pose === 'loaf' ? 0.05 : 0.14
    ;['Tail_02', 'Tail_03', 'Tail_04', 'Tail_05'].forEach((n, i) => {
      // The hips take the tail along when they are lifted, so that comes off again
      pitch(n, i ? -now.curl : -now.tail - lean * 0.8)
      side(n, now.wrap * (i ? 0.95 : 0.8) + lash * Math.sin(t * (this.pose === 'crouch' ? 5 : 2.2) - i * 0.9) * (0.4 + i * 0.3))
    })

    this.blink(this.lid >= 0 ? this.lid : Math.max(now.lids, smooth((Math.sin(t * 0.9) - 0.985) / 0.012)))
  }
  private leapNeck() { return this.leap * 0.15 }

  /** Two bones that reach for a point. `way` is 1 if the joint in the middle points ahead. */
  private bend(top: Bone, middle: Bone, end: Bone, to: Vector3, way: number) {
    top.getWorldPosition(d); middle.getWorldPosition(e); end.getWorldPosition(f)
    const l1 = d.distanceTo(e), l2 = e.distanceTo(f), dir = c.copy(to).sub(d), l = clamp(dir.length(), Math.abs(l1 - l2) * 1.05 + 1e-4, (l1 + l2) * 0.998)
    dir.normalize()
    const along = (l1 * l1 + l * l - l2 * l2) / (2 * l), out = Math.sqrt(Math.max(0, l1 * l1 - along * along))
    // The middle joint leaves the line at a right angle, ahead or behind
    f.copy(AHEAD).multiplyScalar(way).addScaledVector(dir, -way * AHEAD.dot(dir)).normalize()
    e.copy(d).addScaledVector(dir, along).addScaledVector(f, out)
    f.copy(d).addScaledVector(dir, l)
    const knee = e.clone(), foot = f.clone()
    aim(top, middle, knee)
    aim(middle, end, foot)
  }
  /** Lays the toes on the ground, or tips them. */
  private flat(ball: Bone, toe: Bone, tip: number) {
    ball.getWorldPosition(d)
    aim(ball, toe, e.copy(d).addScaledVector(AHEAD, Math.cos(tip) * this.scale * 0.04).addScaledVector(UP, Math.sin(tip) * this.scale * 0.04 - this.scale * 0.004))
  }
  private blink(k: number) { this.lids.forEach((l, i) => { l.rotation.x = i % 2 ? k * 0.68 - 0.78 : 0.45 - k * 0.79; l.visible = k > 0.02 }) }
}
