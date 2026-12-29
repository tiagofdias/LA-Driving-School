import { AdditiveBlending, CanvasTexture, Color, CylinderGeometry, Group, LatheGeometry, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, Vector2 } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Role } from './assets'
import { Builder } from './build'
import type { Happening, Scene } from './events'
import type { P2 } from './map'
import type { Person } from './people'
import { corners, placeFrom, seenFrom, type Pose } from './physics'
import { along, laneOf } from './route'
import { stopsOf, type Other } from './traffic'

const facing = (from: P2, to: P2) => Math.atan2(-(to[0] - from[0]), -(to[1] - from[1]))
/** New people come one per frame, so nobody notices the work. */
class Cast {
  readonly list: Person[] = []
  constructor(private readonly plan: { role: Role; at: P2; yaw: number; ready?: (p: Person) => void }[]) {}
  get complete() { return this.list.length === this.plan.length }
  next(s: Scene) {
    if (this.complete) return
    const { role, at, yaw, ready } = this.plan[this.list.length], p = s.people.actor(role)
    p.place(...at, yaw)
    ready?.(p)
    this.list.push(p)
  }
  /** Everyone who stands on the road is in the way. */
  block(s: Scene, base: Pose) {
    for (const p of this.list) if (p.object.visible && Math.abs(laneOf({ x: p.x, z: p.z, yaw: base.yaw })) < 9.6) s.traffic.obstacles.push({ x: p.x, z: p.z, r: 0.5 })
  }
  end(s: Scene) { for (const p of this.list) s.people.dismiss(p); this.list.length = 0 }
}

/* ------------------------------------------------------------ the phone call */
const WAY = (turn: number) => (turn < 0 ? 'right' : turn > 0 ? 'left' : 'straight on')
/** The examiner's mom calls, on speaker, and knows a better way. `turn` is where the exam really goes. */
export function mom(at: number, turn: number): Happening {
  const wrong = turn > 0 ? 'right' : 'left'
  let t = 0, part = 0, told = -1
  return {
    name: 'mom', at, early: 165,
    begin(s) { s.say('Is that my phone? Sorry, that’s my mom. If I don’t pick up, she calls the school.', 4.2) },
    update(dt, s) {
      t += dt
      const next = (after: number, n: number, since = t) => since > after && part === n && !!++part
      if (next(4.2, 0)) s.say('Hi, sweetheart! Are you eating well? You looked so thin on Sunday.', 4, 'mom')
      s.phone(part > 0, part === 0)
      if (part === 1 && t > 7 && s.told(at)) { part = 2; told = t }
      if (told > 0 && next(2.4, 2, t - told)) s.say(`No, no, no. Go ${wrong}! There’s a lovely bakery on the ${wrong}.`, 2.6, 'mom')
      if (told > 0 && next(5.2, 3, t - told)) s.say(`Mom, please. You heard me: ${WAY(turn)}.`, 4)
      if (s.index > at + 14 && part < 5) {
        part = 5
        told = t
        s.praise('Didn’t take directions from the examiner’s mom')
        s.say('Well, that one drives better than you did at that age. Bye, sweetheart!', 4, 'mom')
      }
      return part === 5 && t - told > 4
    },
    end(s) { s.phone(false) },
  }
}

/** The phone itself, with a call on its screen. */
export function handset() {
  const b = new Builder()
  b.add(new RoundedBoxGeometry(0.074, 0.15, 0.009, 3, 0.004), '#15161a', { rough: 0.3 }); b.box(-0.033, 0.033, -0.068, 0.068, 0.0046, 0.0052, '#2f7d5a', { glow: 1.6 })
  b.add(new CylinderGeometry(0.014, 0.014, 0.001, 20).rotateX(Math.PI / 2).translate(0, 0.02, 0.0056), '#f4f4ee', { glow: 1.6 }); b.add(new CylinderGeometry(0.009, 0.009, 0.001, 20).rotateX(Math.PI / 2).translate(0, -0.045, 0.0056), '#ff3b30', { glow: 1.8 })
  const m = b.mesh()
  m.visible = false
  return m
}

/* ------------------------------------------------------------- the film star */
const cloth = { rough: 0.95 }
let carpet: Group | null = null
function rug() {
  if (carpet) return carpet
  const g = new Group(), b = new Builder()
  b.box(0, 1, 0.012, 0.022, -0.85, 0.85, '#a3101c', cloth); b.box(0, 1, 0.013, 0.024, -0.85, -0.79, '#d9a93a', cloth); b.box(0, 1, 0.013, 0.024, 0.79, 0.85, '#d9a93a', cloth)
  g.add(b.mesh())
  return (carpet = g)
}
const camera = () => {
  const b = new Builder(), black = { rough: 0.4 }
  b.add(new RoundedBoxGeometry(0.15, 0.1, 0.07, 2, 0.015), '#17181b', black); b.add(new CylinderGeometry(0.036, 0.042, 0.13, 20).rotateX(Math.PI / 2).translate(0, -0.005, -0.09), '#0d0e10', black)
  b.add(new CylinderGeometry(0.031, 0.031, 0.004, 20).rotateX(Math.PI / 2).translate(0, -0.005, -0.157), '#33506a', { rough: 0.05, metal: 0.6 }); b.add(new RoundedBoxGeometry(0.07, 0.06, 0.05, 2, 0.01).translate(0, 0.085, -0.01), '#e8e8e2', { glow: 0.4 })
  return b.mesh()
}
/** A hat with a brim as wide as the ego under it, and dark glasses. */
const glamour = () => {
  const b = new Builder(), felt = { rough: 0.85 }
  b.add(new LatheGeometry([[0, 0.13], [0.07, 0.128], [0.1, 0.1], [0.108, 0.02], [0.16, 0.012], [0.25, -0.012], [0.28, -0.03], [0.25, -0.02], [0.105, 0.0]].map(([x, y]) => new Vector2(x, y)), 40), '#f6f1e6', felt)
  b.add(new CylinderGeometry(0.11, 0.111, 0.03, 32, 1, true).translate(0, 0.035, 0), '#16161a', felt)
  for (const s of [-1, 1]) b.add(new SphereGeometry(0.034, 18, 12).scale(1.05, 0.9, 0.32).translate(s * 0.036, -0.088, -0.098), '#0b0b0e', { rough: 0.05, metal: 0.5 })
  b.box(-0.075, 0.075, -0.078, -0.07, -0.1, -0.094, '#0b0b0e')
  return b.mesh()
}
let burst: CanvasTexture | null = null
const spark = () => {
  if (!burst) {
    const c = document.createElement('canvas'), g = c.getContext('2d')!
    c.width = c.height = 128
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    r.addColorStop(0, '#fff'); r.addColorStop(0.12, '#e8f0ff'); r.addColorStop(0.35, 'rgba(150,180,255,0.35)'); r.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = r; g.fillRect(0, 0, 128, 128)
    burst = new CanvasTexture(c)
    burst.colorSpace = SRGBColorSpace
  }
  const s = new Sprite(new SpriteMaterial({ map: burst, blending: AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false }))
  s.renderOrder = 9
  s.visible = false
  return s
}

/** Two black cars block the lane until somebody very famous has been photographed enough. */
export function star(at: number): Happening {
  const cars: Other[] = [], flashes: { s: Sprite; left: number; who: number }[] = [], PRESS = 6
  let base: Pose, lane = 0, cast: Cast, clock = -1, phase: 'wait' | 'walk' | 'pose' | 'enter' | 'leave' | 'gone' = 'wait', since = 0, scolded = false
  const P = (right: number, ahead: number) => placeFrom(base, right - lane, ahead)
  return {
    name: 'star', at, early: 130,
    begin(s) {
      base = along(s.route.path, at)
      lane = laneOf(base)
      const { path } = s.route, open = path.slice(0, path.length - 40)
      s.traffic.clear(...P(8, 0), 19, 0)
      s.traffic.clear(...P(4, -16), 0, 44)
      for (const d of [2.5, 9.9]) {
        const car = s.traffic.make({ model: 3, paint: new Color('#06070a'), loop: { path: open, stops: stopsOf(open), closed: false }, s: at + d, v: 0, cruise: 14, hold: true, blink: 2 })
        cars.push(car)
        s.traffic.cars.push(car)
      }
      const door = P(lane + 1.4, 2.7), kerb = P(12.6, 2.7), mat = rug()
      mat.position.set(door[0], 0, door[1])
      mat.rotation.y = base.yaw
      mat.scale.x = 11 - lane - 1.4
      s.props.add(mat)
      // Photographers on both sides of the carpet and on the free lane, guards in front
      const spots: P2[] = lane > 4 ? [[1.5, 0.6], [2.2, 3.6], [1.7, 6.2], [8.3, 5.3], [9.7, 5.1], [10.9, 5.5]] : [[5, 5.2], [6.4, 5.5], [7.8, 5.1], [9.2, 5.5], [8.6, 0.4], [10.4, 0.2]], roles: Role[] = ['m3', 'w3', 'm6', 'w8', 'm10', 'm4']
      cast = new Cast([
        { role: 'w4', at: kerb, yaw: base.yaw + Math.PI / 2, ready: (p) => p.wear('Head', glamour(), 0.16, 0.02) },
        { role: 'guard', at: P(12.8, 3.8), yaw: base.yaw + Math.PI / 2 },
        { role: 'guard', at: P(lane > 4 ? 1.4 : 5.6, -2.6), yaw: base.yaw + Math.PI },
        ...spots.map(([r, a], i) => ({ role: roles[i], at: P(r, a), yaw: facing(P(r, a), P(10, 2.7)), ready: (p: Person) => p.carry(camera()) })),
      ])
      for (let i = 0; i < PRESS; i++) { const f = spark(); s.props.add(f); flashes.push({ s: f, left: 0, who: 3 + i }) }
    },
    update(dt, s) {
      cast.next(s)
      if (!cast.complete) return false
      const left = at - (s.index + 2.3), [her, minder, front, ...press] = cast.list, door = P(lane + 1.4, 2.7)
      since += dt
      const go = (to: typeof phase) => { phase = to; since = 0 }
      if (phase === 'wait' && left < 75 && clock < 0) { clock = 0; s.say('What’s all this? Stop behind the black cars, please.', 4) }
      if (phase === 'wait' && left < 26) go('walk')
      if (phase === 'walk') {
        if (since > 1.5 && since - dt <= 1.5) s.say('Wait. Is that Coco Marmalade? Don’t stare. Eyes on the road. It IS her!', 5)
        const half = P((lane + 13) / 2 + 0.8, 2.7)
        if (her.step(dt, ...half, 1.25) < 0.1) go('pose')
      } else if (phase === 'pose') {
        her.play('wave')
        her.face(dt, base.yaw + Math.PI * (since < 2.8 ? 0.95 : 0.1))
        if (since > 4.6) go('enter')
      } else if (phase === 'enter') {
        if (her.step(dt, ...door, 1.25) < 0.1) { her.object.visible = minder.object.visible = false; go('leave') }
      } else if (phase === 'leave') {
        for (const [i, p] of [front, ...press].entries()) if (p.step(dt, ...P(12.4 + (i % 2) * 0.6, i * 2.2 - 1), 3.1) < 0.1) p.play('idle')
        for (const c of cars) c.blink = 0
        if (since > 3.2) { for (const c of cars) c.hold = false; go('gone'); s.praise('Waited for a film star'); s.say('She waved at me. Did you see that? At me! All right, drive on.', 4) }
      }
      if (phase !== 'leave' && phase !== 'gone') { minder.step(dt, her.x + Math.sin(base.yaw) * 0.5 + 0.3, her.z + 0.9, phase === 'pose' ? 0.8 : 1.3); if (phase === 'pose' || phase === 'wait') minder.play('idle') }
      if (phase === 'gone') for (const [i, p] of [front, ...press].entries()) if (p.step(dt, ...P(12.4 + (i % 2) * 0.6, i * 2.2 - 1), 3.1) < 0.1) p.play('idle')
      const shooting = phase === 'walk' || phase === 'pose' || phase === 'enter'
      if (shooting) for (const p of press) p.face(dt, facing([p.x, p.z], [her.x, her.z]))
      for (const f of flashes) {
        f.left -= dt
        if (f.left < -0.12 && shooting && Math.random() < dt * (phase === 'pose' ? 3.4 : 1.5)) { const p = cast.list[f.who]; f.left = 0.09; f.s.position.set(p.x - Math.sin(p.yaw) * 0.42, 1.72, p.z - Math.cos(p.yaw) * 0.42); f.s.scale.setScalar(1.6 + Math.random() * 1.4) }
        f.s.visible = f.left > 0
      }
      if (shooting && s.honked && !scolded) { scolded = true; s.fault('Honked at a film star'); s.say('Did you just honk at Coco Marmalade? I’ll never live this down.', 4) }
      cast.block(s, base)
      return (phase === 'gone' && since > 9) || left < -60
    },
    end(s) { cast?.end(s); s.props.remove(rug()); for (const f of flashes) { s.props.remove(f.s); f.s.material.dispose() } for (const c of cars) { c.hold = false; c.blink = 0 } },
  }
}

/* ------------------------------------------------------------------ the sofa */
let settee: Group | null = null
function sofa() {
  if (settee) return settee
  const g = new Group(), b = new Builder(), velvet = { rough: 0.9 }, box = (w: number, h: number, d: number, x: number, y: number, z: number, r: number, color = '#c8791e') => b.add(new RoundedBoxGeometry(w, h, d, 5, r).translate(x, y, z), color, velvet)
  // It lies along the car, its back to the left. The origin is on the floor under its middle
  box(0.86, 0.26, 1.96, 0, 0.27, 0, 0.09); box(0.26, 0.74, 1.96, -0.34, 0.52, 0, 0.12)
  for (const s of [-1, 1]) box(0.88, 0.5, 0.24, 0.0, 0.42, s * 0.92, 0.11)
  for (const s of [-1, 0, 1]) { box(0.6, 0.19, 0.53, 0.11, 0.46, s * 0.54, 0.08, '#d88a28'); box(0.19, 0.44, 0.52, -0.16, 0.7, s * 0.54, 0.085, '#d88a28') }
  box(0.14, 0.34, 0.36, -0.02, 0.68, 0.52, 0.065, '#1f6f78')
  for (const x of [-0.34, 0.34]) for (const z of [-0.86, 0.86]) b.add(new CylinderGeometry(0.028, 0.018, 0.16, 12).translate(x, 0.08, z), '#3a2415', { rough: 0.4 })
  g.add(b.mesh())
  return (settee = g)
}
/** Somebody moves house with a sports car and no rope worth the name. */
export function couch(at: number): Happening {
  const thing = sofa(), v = { x: 0, y: 0, z: 0 }, spin = { x: 0, y: 0 }
  let car: Other | null = null, clock = -1, y = 0, tilt = 0, yaw = 0, judged = false, rest = 0
  return {
    name: 'sofa', at, early: 85,
    begin(s) {
      const { path } = s.route, open = path.slice(0, path.length - 40), s0 = Math.min(at - 8, s.index + 32), [x, z] = path[Math.floor(s0)]
      s.traffic.clear(x, z, 0, 18)
      car = s.traffic.make({ model: 3, paint: new Color('#e9e6df'), loop: { path: open, stops: stopsOf(open), closed: false }, s: s0, v: Math.max(8, s.speed), cruise: 11.5 })
      s.traffic.cars.push(car)
      s.props.add(thing)
    },
    update(dt, s) {
      if (!car) return true
      const p = thing.position
      if (clock < 0) {
        if (car.gone) return true
        const wobble = Math.sin(s.time * 5.1) * 0.05 + Math.sin(s.time * 3.3) * 0.04
        p.set(car.pose.x + Math.sin(car.pose.yaw) * 0.3, 1.5, car.pose.z + Math.cos(car.pose.yaw) * 0.3)
        thing.rotation.set(0, car.pose.yaw + wobble, wobble * 0.5, 'YXZ')
        const gap = car.s - s.index
        car.cruise = gap > 46 ? 7 : gap < 25 ? 13.5 : 11.5
        if (car.s > at && gap > 21 && gap < 48 && car.v > 6) {
          clock = 0
          y = 1.5; yaw = thing.rotation.y; tilt = 0
          Object.assign(v, { x: -Math.sin(car.pose.yaw) * car.v * 0.62, y: 1.6, z: -Math.cos(car.pose.yaw) * car.v * 0.62 })
          Object.assign(spin, { x: -5.2, y: -1.5 })
          s.say('Was that a sofa? Brake! Then go around it when the lane next to you is clear.', 5)
        }
        return s.index > at + 70
      }
      clock += dt
      // Down, one turn over in the air, a bounce, and a long slide on its feet
      v.y -= 9.8 * dt
      y += v.y * dt
      const down = y <= 0
      if (down) { y = 0; if (v.y < -2) { v.y *= -0.28; s.thump(3) } else v.y = 0; const k = Math.exp(-dt * 1.5); v.x *= k; v.z *= k; spin.y *= Math.exp(-dt * 1.2) }
      if (down && Math.hypot(v.x, v.z) < 0.7) { v.x = v.z = spin.y = 0; rest += dt }
      p.x += v.x * dt; p.z += v.z * dt; yaw += spin.y * dt
      tilt = Math.max(-Math.PI * 2, tilt + spin.x * dt * (down ? 1.8 : 1.9))
      p.y = y + Math.abs(Math.sin(tilt)) * 0.75 + (1 - Math.cos(tilt)) * 0.42
      thing.rotation.set(tilt, yaw, 0, 'YXZ')
      const [right, ahead] = seenFrom(s.pose, p.x, p.z)
      if (y < 1.2) s.solid.push({ box: corners({ x: p.x, z: p.z, yaw }, 0.46, 1.03, 1.03), name: 'Hit a sofa' })
      s.traffic.obstacles.push({ x: p.x, z: p.z, r: 1.1 })
      if (!judged && ahead < -3) { judged = true; if (Math.abs(right) < 9) { s.praise('Got around a sofa'); s.say('I’ve been doing this for twenty years. That was my first sofa.', 4) } }
      return ahead < -45 || rest > 60
    },
    end(s) { s.props.remove(thing) },
  }
}

/* ------------------------------------------------------------------- the dog */
/** A dog without its owner stops in the middle of the street, and then would like a lift. */
export function stray(at: number): Happening {
  let base: Pose, lane = 0, phase: 'wait' | 'out' | 'sit' | 'come' | 'jump' | 'flee' = 'wait', since = 0, from = { x: 0, y: 0, z: 0, yaw: 0 }, calm = 0
  const P = (right: number, ahead: number) => placeFrom(base, right - lane, ahead)
  return {
    name: 'dog', at, early: 100,
    begin(s) {
      base = along(s.route.path, at)
      lane = laneOf(base)
      if (!s.dog) return
      s.traffic.clear(...P(8.4, 0), 5, 0)
      s.dog.place(...P(12.6, 0), base.yaw + Math.PI / 2)
      s.dog.doing = 'stand'
      s.dog.object.visible = true
    },
    update(dt, s) {
      const { dog } = s
      if (!dog) return true
      since += dt
      const left = at - (s.index + 2.3), [right, ahead] = seenFrom(s.pose, dog.x, dog.z), go = (to: typeof phase) => { phase = to; since = 0 }
      if (phase === 'wait') { if (left < Math.max(24, s.speed * 3.1)) go('out'); return left < -10 }
      if (phase !== 'jump') s.traffic.obstacles.push({ x: dog.x, z: dog.z, r: 0.6 })
      if (phase === 'out') {
        // Nobody stops: it saves itself, and the exam is over
        if (dog.step(dt, ...P(lane, 0), 4.6) < 0.1) { dog.doing = 'sit'; go('sit'); s.say('A dog! Stop. Stop and wait for it.', 4) }
      }
      if ((phase === 'out' || phase === 'sit') && s.speed > 2.5 && ahead > -1 && ahead < 2 + s.speed * 0.6 && Math.abs(right) < 2.4) { go('flee'); s.fault('Didn’t stop for a dog', true); return false }
      if (phase === 'flee') return dog.step(dt, ...P(-12.5, 6), 8) < 0.2
      if (phase === 'out') return left < -30
      const door = placeFrom(s.pose, s.side * 1.75, 0.1)
      if (phase === 'sit') {
        const to = facing([dog.x, dog.z], [s.pose.x, s.pose.z])
        dog.yaw += Math.atan2(Math.sin(to - dog.yaw), Math.cos(to - dog.yaw)) * Math.min(1, dt * 5)
        calm = s.speed < 0.3 && ahead < 26 ? calm + dt : 0
        if (calm > 1.8) { go('come'); s.say('Good. Now why is it coming over here? No. No! Close the window!', 4) }
        return left < -30
      }
      if (phase === 'come') {
        // Around the corner of the car, then to the window
        const [r, a] = seenFrom(s.pose, dog.x, dog.z), corner = placeFrom(s.pose, s.side * 2.1, 3)
        if (since > 12) { dog.object.visible = false; return true }
        if (a > 2.6 && s.side * r < 1.6) dog.step(dt, ...corner, 4)
        else if (dog.step(dt, ...door, 4) < 0.15) { from = { x: dog.x, y: 0, z: dog.z, yaw: dog.yaw }; go('jump') }
        return false
      }
      // A leap through the window, onto the lap
      const k = Math.min(1, since / 0.55), seat = s.lap()
      dog.doing = k < 0.7 ? 'run' : 'lap'
      const turn = Math.atan2(Math.sin(seat.yaw - from.yaw), Math.cos(seat.yaw - from.yaw))
      dog.place(from.x + (seat.x - from.x) * k, from.z + (seat.z - from.z) * k, from.yaw + turn * k * k, from.y + (seat.y - from.y) * k + Math.sin(k * Math.PI) * 0.45)
      if (k < 1) return false
      s.adopt()
      s.thump(1.4)
      s.praise('Stopped for a dog, and gave it a lift')
      s.say('Down! Off! He’s licking the score sheet. Fine. His collar says Biscuit. He’s coming with us.', 5)
      return true
    },
    end(s) { if (s.dog && !s.adopted) s.dog.object.visible = false },
  }
}

/* ------------------------------------------------------------- the flash mob */
const CREW: Role[] = ['w1', 'm1', 'w8', 'm5', 'm10', 'w7', 'm9', 'w2', 'm3', 'w9']
const SHOW = 15
/** Everybody on the crosswalk begins to dance. */
export function mob(at: number): Happening {
  let base: Pose, lane = 0, cast: Cast, clock = -1, praised = false, moves = false
  const spots: P2[] = [], P = (right: number, ahead: number) => placeFrom(base, right - lane, ahead)
  return {
    name: 'mob', at, early: 120,
    begin(s) {
      base = along(s.route.path, at)
      lane = laneOf(base)
      moves = s.people.can('dance1')
      if (!moves) return
      s.traffic.clear(...P(0, 0), 13, 0)
      s.traffic.clear(...P(4, 0), 0, 26)
      const plan = CREW.map((role, i) => {
        // Two rows, the second one looks through the gaps of the first
        const row = i < 5 ? 0 : 1, r = ((i % 5) - 2) * 2.6 + (row ? 1.3 : 0) + 0.6, side = r > 0.6 ? 1 : -1
        spots.push(P(r, row * 1.7 - 0.4))
        const from = P(side * (11.6 + (i % 3) * 0.7), row * 1.7 - 0.4 + (i % 2) * 0.5)
        return { role, at: from, yaw: facing(from, spots[i]), ready: (p: Person) => p.play(i % 3 ? 'idle' : 'phone') }
      })
      cast = new Cast(plan)
    },
    update(dt, s) {
      if (!moves) return true
      cast.next(s)
      if (!cast.complete) return false
      const left = at - (s.index + 2.3)
      if (clock < 0) { if (left < Math.max(48, s.speed * 4)) { clock = 0; s.say('People on the crosswalk. Stop before the line, please.', 3.5) } return left < -20 }
      const was = clock, hit = (t: number) => was < t && clock >= t
      clock += dt
      const start = 7.2, end = start + SHOW
      // Nobody steps in front of a car that is not going to stop
      const danger = s.speed > 3 && left > -4 && left < 3 + s.speed * 0.7
      if (danger && clock < start) for (const p of cast.list) p.play('idle')
      else if (clock < start) {
        // One first, then all of them
        cast.list.forEach((p, i) => { if (clock > (i === 2 ? 0 : 1.6 + i * 0.12) && p.step(dt, ...spots[i], i === 2 ? 2 : 3) < 0.1) { p.play('idle'); p.face(dt, base.yaw + Math.PI) } })
      } else if (clock < end) {
        const name = clock < start + SHOW * 0.5 ? 'dance1_f' : clock < end - 2 ? 'dance2_m' : 'cheer'
        for (const p of cast.list) { p.face(dt, base.yaw + Math.PI); p.play(name) }
      } else cast.list.forEach((p, i) => {
        const [r, a] = seenFrom(s.pose, p.x, p.z), wait = s.speed > 1.5 && a > -2.5 && a < 3 + s.speed * 0.8 && Math.abs(r) < 4.6 && Math.abs(r) > 1.3
        if (wait || p.step(dt, ...P((i % 5 > 2 || (i % 5 === 2 && i < 5) ? 1 : -1) * (12.2 + (i % 2) * 0.6), 0.4 + i * 0.4), 2.9) < 0.1) p.play('idle')
      })
      s.music(clock > start - 1.2 && clock < end - 1.6 ? 1 : 0)
      if (hit(3)) s.say('Why have they all stopped walking?', 3)
      if (hit(start + 1)) s.say('Oh no. It’s a flash mob. Wait until they’re done.', 4)
      if (hit(start + 8)) s.say('I used to dance, you know. State finals, 1994.', 4)
      if (hit(end - 1.5)) s.say('Nine out of ten. The one in the middle was late.', 4)
      cast.block(s, base)
      const [, ahead] = seenFrom(s.pose, ...P(lane, 0))
      if (clock > end && !praised && ahead > -3) { praised = true; s.praise('Waited for a flash mob') }
      return (clock > end + 6 && left < -6) || clock > end + 16 || left < -60
    },
    end(s) { cast?.end(s); s.music(0) },
  }
}

/** For the graphics card, before anything of this is needed. */
export const surpriseProps = () => { const g = new Group(), f = spark(); f.visible = true; g.add(rug(), sofa(), camera(), glamour(), f); return g }
