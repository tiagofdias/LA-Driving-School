import { AdditiveBlending, Group, MathUtils, Mesh, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, SphereGeometry, Vector3 } from 'three'
import type { Cry } from './adventure'
import { gltf } from './assets'
import { Beast, loadBeasts, type Kind, type Zoo } from './beasts'
import { breathe, place, seeded } from './build'
import { late } from './buildings'
import type { Era, Tale } from './era'
import { BEACH, coast, createGround, createHills, createPlants, edge, lake, LAKE, plant, SPIT, VALLEY, WAY, X } from './jungle'
import type { P2, Rect } from './map'
import { world } from './materials'
import { corners, MPH, placeFrom, type Pose } from './physics'
import { Props, type PropName } from './props'
import { COMMON, END, shared } from './shared'
import { Drops } from './water'

const { clamp, damp, lerp } = MathUtils
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const ease = (k: number) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k) }
/** Mud keeps a car below the speed of the time machine. The sand of the beach is hard. */
const WALK = 48 / MPH, MUD = 72 / MPH, SAND = 82 / MPH
/** Where the ground begins to tremble, where it steps out, how long that film is, and where the sea takes part. */
const DREAD = -165, OUT = -225, FILM = 5.4, LEAP = SPIT.z + 105
/** The mosasaur's jump: how high it gets, how long it takes from the water to the top, and from the deep to the top. */
const HIGH = 14.5, HANG = Math.sqrt(2 * HIGH / 9.8), RISE = Math.sqrt(2 * (HIGH + 10) / 9.8)

type Phase = 'look' | 'dread' | 'film' | 'chase' | 'sand' | 'free'
let zoo: Promise<{ zoo: Zoo; sheet: Awaited<ReturnType<typeof late>> }> | undefined
const animals = (base: string) => zoo ??= (async () => { const sheet = await late(`${base}textures/jungle.webp`, 3); return { sheet, zoo: await loadBeasts(base, sheet) } })().catch((e) => { zoo = undefined; throw e })

/** Smoke over the mountain, and the reason why nobody should stay long. */
function heavens() {
  const group = new Group()
  const board = (key: 'smoke' | 'star', x: number, y: number, z: number, w: number, h: number) => {
    const m = new Mesh(new PlaneGeometry(w, h), new ShaderMaterial({
      uniforms: { ...shared }, transparent: true, depthWrite: false, ...(key === 'star' ? { blending: AdditiveBlending } : {}),
      vertexShader: 'varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
      fragmentShader: /* glsl */ `${COMMON} varying vec2 vUv; varying vec3 vW;
        void main() {
          ${key === 'smoke' ? /* glsl */ `
          // It rises, spreads and leans with the wind
          float h = vUv.y, lean = h * h * 0.3, x = (vUv.x - 0.24 - lean) / (0.025 + 0.2 * pow(h, 0.8));
          vec2 q = vec2(vUv.x * 0.5 - lean * 0.4, vUv.y * 0.62) - vec2(uTime * 0.0012, uTime * 0.0035);
          float n = texture2D(tNoise, q).r * 0.6 + texture2D(tNoise, q * 2.7 + 0.3).g * 0.3 + texture2D(tNoise, q * 6.1).r * 0.14;
          float a = smoothstep(1.05, 0.25, abs(x) + (n - 0.5) * 1.7) * smoothstep(1.0, 0.55, h) * smoothstep(0.0, 0.02, h);
          vec3 c = mix(vec3(0.12, 0.105, 0.1), vec3(0.62, 0.57, 0.52), clamp(n * 1.3 - 0.2 - x * 0.22, 0.0, 1.0)) * (0.35 + 0.13 * uSunPower);
          c = mix(c, vec3(1.0, 0.3, 0.06) * 1.6, smoothstep(0.09, 0.0, h) * 0.8);
          gl_FragColor = vec4(mix(c, uFog * 0.8, 0.42), a * 0.94);` : /* glsl */ `
          vec2 p = vec2(vUv.x - 0.12, vUv.y - 0.5); float d = length(p * vec2(1.0, 0.36));
          float flame = texture2D(tNoise, vec2(vUv.x * 0.7 - uTime * 0.22, vUv.y * 0.35)).r;
          float tail = smoothstep(0.09 * (1.0 - vUv.x) + 0.012, 0.0, abs(p.y) * 0.5) * step(0.0, p.x) * pow(max(0.0, 1.0 - p.x * 1.15), 2.0) * (0.5 + 0.9 * flame);
          vec3 c = vec3(1.0, 0.95, 0.85) * exp(-d * d * 3800.0) * 5.0 + vec3(1.0, 0.5, 0.18) * (exp(-d * 26.0) * 0.9 + tail * 0.8);
          gl_FragColor = vec4(c * smoothstep(0.5, 0.35, abs(p.y)) * smoothstep(0.0, 0.06, vUv.x), 1.0);`}
          ${END}
        }`,
    }))
    m.position.set(x, y, z)
    m.frustumCulled = false
    m.renderOrder = 3
    group.add(m)
    return m
  }
  board('smoke', -1010, 1480, -3300, 1500, 1500)
  const star = board('star', 760, 1050, -3400, 760, 300)
  star.rotation.z = 0.5
  return { group, star }
}

/** Los Angeles, 66 million years ago, on one of its last days. */
export async function createDino(base: string): Promise<Era> {
  const rand = seeded(66), group = new Group(), still = new Group(), solids: Rect[] = []
  group.position.x = X
  const [{ zoo, sheet }, props] = await Promise.all([animals(base), gltf.loadAsync(`${base}models/jungle.glb`)])
  const block = (x: number, z: number, w: number, d: number) => solids.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 })

  await breathe()
  /* ------------------------------------------------------ rocks and trees */
  const furniture = new Props([]), want = (id: PropName, x: number, y: number, z: number, size: number, yaw = rand() * 6.28) => furniture.set(id, place(X + x, y, z, yaw, size))
  const rock = (x: number, z: number, big: number, hard = true) => { const id = (['mossy', 'slab', 'crag'] as const)[Math.floor(rand() * 3)]; want(id, x, -0.12 * big, z, big); if (hard) block(x, z, 1.7 * big, 1.7 * big) }
  for (let i = 0, k = 0; i < 90 && k < 2000; k++) { const x = -90 + rand() * 150, z = 440 - rand() * 2300, big = 0.7 + rand() * 1.5, d = edge(x, z); if (d < 1.5 + 0.85 * big || d > 10) continue; rock(x, z, big); i++ }
  for (let i = 0; i < 26; i++) { const a = i * 0.27 + rand() * 0.2, x = LAKE.x + Math.cos(a) * LAKE.rx * 1.05, z = LAKE.z + Math.sin(a) * LAKE.rz * 1.05; if (lake(x, z) > 0.97) rock(x, z, 0.5 + rand() * 0.8, false) }
  for (const [x, z, s] of [[-52, 70, 1.6], [-60, -66, 2], [-38, -96, 1.3], [-33, 118, 1.4], [30, -112, 1.5], [-57, 21, 1.1]]) rock(x, z, s)
  // Fallen trees reach into the way, so that it takes some steering
  // Their tips point away from who comes along, so that nobody gets caught behind one.
  const logs = new Map<Rect, P2[]>()
  for (const [x, z, yaw] of [[-12.5, 318, 0.5], [13, 262, -0.55], [12.8, -420, -0.5], [-12.6, -505, 0.55], [13, -590, -0.5], [-12.8, -668, 0.5], [12.8, -752, -0.55], [-13, -842, 0.5]]) {
    want('trunk', x, 0.05, z, 1, yaw)
    const box = corners({ x, z, yaw }, 4.7, 0.6, 0.6), xs = box.map((p) => p[0]), zs = box.map((p) => p[1])
    solids.push({ x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) })
    logs.set(solids[solids.length - 1], box.map(([a, b]) => [X + a, b]))
  }
  for (let z = BEACH.z - 30; z > BEACH.end; z -= 26) { const x = BEACH.x0 - 1 - rand() * 4; if (Math.abs(z - SPIT.z) > 100 && rand() < 0.5) rock(x, z, 0.6 + rand() * 1.1, false); if (rand() < 0.3) want('rubble', coast(z) - 9 - rand() * 4, -0.15, z, 0.7 + rand() * 0.5) }

  await breathe()
  const places = plant(rand, solids)
  await breathe()
  const greens = await createPlants(base, sheet, rand, places)
  await breathe()
  still.add(greens, createGround(sheet), await createHills(sheet, rand))
  await breathe()
  const things = furniture.fill(props.scene)
  things.position.x = -X
  still.add(things)
  await breathe()
  const { group: sky, star } = heavens()
  group.add(still, sky)

  /* ------------------------------------------------------------- who lives here */
  const life = new Group(), drops = new Drops(0)
  life.position.x = -X
  life.add(drops.points)
  group.add(life)
  const add = (kind: Kind, size = 1) => { const b = new Beast(kind, zoo, size); life.add(b.object); return b }
  const flock = Array.from({ length: 6 }, (_, i) => ({ who: add('ptera', 0.85 + rand() * 0.4), i }))
  const eaters = ([[-9.6, 238, 1.9, 1], [10.2, 196, -1.1, 0.9], [-30, 96, 0.6, 1.05], [-44, -52, 2.4, 0.95], [11.5, -356, -0.7, 1]] as const).map(([x, z, yaw, size]) => { const who = add('stego', size); who.place(X + x, z, yaw); return who })
  // One of the giants stands right across the way, high enough for a car
  const giants = ([[1.3, 66, -Math.PI / 2, 1.06], [36, 28, -1.2, 1], [44, -52, -2.2, 0.92], [58, 92, -0.4, 0.96], [31, -20, -1.7, 0.42]] as const).map(([x, z, yaw, size], i) => { const who = add('longneck', size); who.place(X + x, z, yaw); return { who, drinks: i > 0, i } })
  const herd = ([[0, 0, 1], [-8.5, -3.4, 0.95], [-9.5, 3.8, 0.45], [-17, 0.6, 1.04], [-25, -3, 0.96], [-26.5, 2.2, 0.38], [-34, 1, 1]] as const).map(([dx, dz, size]) => ({ who: add('trike', size), dx, dz, size }))
  const rex = add('rex'), mosa = add('mosa', 1.9)

  /* ------------------------------------------------------------------ the plot */
  let phase: Phase = 'look', t = 0, step = 0, bites = 0, bite = 0, rest = 0, side = 0, sideFor = 6, march = false, leap = -1, gone = false, from = 0, thump = 0, told = 0, tired = 0, stuck = 0
  const mouthAt = new Vector3()
  const tale: Tale = {
    cap: WALK, shot: null, mirror: false, gaze: 0, turn: 0, hint: null, shake: 0, cries: [], say: null, push: null,
    begin() {
      phase = 'look'; t = step = bites = bite = rest = side = thump = told = tired = stuck = 0; sideFor = 6; march = gone = false; leap = -1
      Object.assign(tale, { cap: WALK, shot: null, mirror: false, gaze: 0, turn: 0, hint: null, shake: 0, cries: [], say: null, push: null })
      for (const h of herd) { h.who.place(X - 17 + h.dx, -26 + h.dz, -Math.PI / 2 + (rand() - 0.5) * 0.2); h.who.speed = 0; h.who.low = 0.9 }
      rex.object.visible = mosa.object.visible = false
      rex.speed = 0
    },
  }
  const cry = (c: Cry) => { if (tale.cries.length < 3) tale.cries.push(c) }
  const go = (p: Phase) => { phase = p; t = 0; step = 0 }
  tale.begin()

  const boxes = solids.map((s): P2[] => logs.get(s) ?? [[X + s.x0, s.z0], [X + s.x1, s.z0], [X + s.x1, s.z1], [X + s.x0, s.z1]]), close: P2[][] = []
  for (const s of solids) { s.x0 += X; s.x1 += X }
  const body: Pose = { x: 0, z: 0, yaw: 0 }
  const seen = (b: Beast, eye: Vector3, far: number) => { const d = Math.hypot(b.x - eye.x, b.z - eye.z); b.object.visible = d < far; b.far(d); return b.object.visible }
  const solid = (b: Beast, half: number, front: number, back: number) => { body.x = b.x; body.z = b.z; body.yaw = b.yaw; close.push(corners(body, half * b.size, front * b.size, back * b.size)) }
  const splash = (x: number, z: number, n: number, power: number) => { for (let i = 0; i < n; i++) { const a = rand() * 6.28, r = rand() * 2.6; drops.add(x + Math.cos(a) * r, 0.1, z + Math.sin(a) * r, Math.cos(a) * (1 + rand() * 4) * power, (5 + rand() * 9) * power, Math.sin(a) * (1 + rand() * 4) * power, 0.5 + rand() * 0.9, 1.3 + rand() * 1.1) } }

  /** Runs after the car: behind it most of the time, now and then beside it. */
  const hunt = (dt: number, time: number, car: Pose, speed: number) => {
    const v = Math.abs(speed), [right, ahead] = [(rex.x - car.x) * Math.cos(car.yaw) - (rex.z - car.z) * Math.sin(car.yaw), -((rex.x - car.x) * Math.sin(car.yaw) + (rex.z - car.z) * Math.cos(car.yaw))]
    sideFor -= dt
    if (sideFor < 0) { side = side ? 0 : right > 0 ? 1 : -1; sideFor = side ? 2.6 + rand() * 1.2 : 4.5 + rand() * 3; if (side) cry('growl') }
    if (tired > 0) tired -= dt
    const beside = side !== 0 && v > 11 && !tired
    const [tx, tz] = placeFrom(car, beside ? side * 4.3 : clamp(right, -2.4, 2.4) * 0.6, beside ? 1.5 : tired > 0 ? -34 : v < 10 ? -9.2 : -15 - 3 * Math.sin(time * 0.7))
    // Its nose is six metres in front of its hips
    const dx = tx - rex.x, dz = tz - rex.z, d = Math.hypot(dx, dz), lead = ahead > (beside ? 1.5 : -8.5)
    // A car that hardly moves is a meal: straight to it, and stop where the teeth reach it
    const slow = v < 7 && !tired, gap = Math.hypot(car.x - rex.x, car.z - rex.z)
    const heading = slow ? Math.atan2(rex.x - car.x, rex.z - car.z) : d > 5 ? Math.atan2(-dx, -dz) : car.yaw - clamp((beside ? side * 4.3 - right : 0) * 0.12, -0.3, 0.3)
    const to = !slow && v > 4 && Math.abs(turnTo(car.yaw, heading)) > 1.2 ? car.yaw : heading
    rex.yaw += clamp(turnTo(rex.yaw, to), -2.1 * dt, 2.1 * dt)
    const wish = slow ? clamp((gap - 6.6) * 2.2, 0, 11) : clamp((lead ? v * 0.72 : v + clamp(d - 1, -3, 12) * 0.9) * (v < 2 && d < 1.5 ? 0 : 1), 0, 38)
    rex.speed += clamp(wish - rex.speed, -16 * dt, 13 * dt)
    // Snaps when the car is in reach
    const [hx, hz] = placeFrom(rex, 0, 5.4), reach = Math.hypot(hx - car.x, hz - car.z)
    rest = Math.max(0, rest - dt)
    if (!bite && !rest && reach < 4.6 && !tired) { bite = 0.001; cry('growl') }
    if (bite) {
      bite += dt
      if (bite - dt < 0.34 && bite >= 0.34) {
        cry('snap')
        if (reach < 4.4) {
          bites++
          const r = (car.x - rex.x) * Math.cos(car.yaw) - (car.z - rex.z) * Math.sin(car.yaw)
          tale.push = { side: beside ? clamp(r * 0.9, -3.2, 3.2) : 0, ahead: v < 12 ? 13 : 0, bang: 6 }
          tale.shake = 1
          if (bites === 3) { tired = 9; side = 0; sideFor = 7; tale.say = { title: 'It bit the DeLorean', text: 'Stainless steel. It does not seem to like the taste. That gives you a few seconds.', long: 6 } }
        }
      }
      if (bite > 0.75) { bite = 0; rest = 1.5 + rand() * 1.4 }
    }
    const open = bite ? (bite < 0.3 ? bite / 0.3 : Math.max(0, 1 - (bite - 0.3) / 0.08)) : 0.22 + 0.12 * Math.sin(time * 9)
    rex.mouth = damp(rex.mouth, open, bite ? 30 : 8, dt)
    rex.look = damp(rex.look, beside || slow ? clamp(turnTo(rex.yaw, Math.atan2(-(car.x - rex.x), -(car.z - rex.z))), -0.9, 0.9) : clamp(-turnTo(rex.yaw, heading), -0.4, 0.4) * 0.5, 6, dt)
    rex.low = damp(rex.low, bite || beside || slow ? 0.8 : 0.25, 6, dt)
    rex.update(dt, time)
    // Every step shakes the ground, more so nearby
    thump -= dt
    if (rex.speed > 2 && thump < 0) { thump = 0.36; if (d < 30) { cry('stomp'); tale.shake = Math.max(tale.shake, clamp(0.42 - Math.hypot(rex.x - car.x, rex.z - car.z) * 0.014, 0.06, 0.4)) } }
  }

  return {
    id: 'dino', year: -66e6, look: 11, group, still,
    ground: [
      { x0: X - WAY - 1.5, x1: X + WAY + 1.5, z0: BEACH.z - 30, z1: 452 }, { x0: X + VALLEY.x0, x1: X + VALLEY.x1, z0: VALLEY.z0 + 4, z1: VALLEY.z1 - 4 },
      { x0: X + BEACH.x0, x1: X + BEACH.x1 + 4, z0: SPIT.z + 95, z1: BEACH.z - 8 }, { x0: X - 16, x1: X + 17, z0: SPIT.z - 100, z1: SPIT.z + 100 }, { x0: X + BEACH.x0, x1: X + BEACH.x1 + 4, z0: BEACH.end, z1: SPIT.z - 95 },
    ],
    box: { x0: X - 130, x1: X + 180, z0: -1400, z1: 470, top: 36 },
    start: { x: X + 1, z: 404, yaw: 0 }, stop: { x: X + 1, z: BEACH.end + 60, yaw: 0 },
    solids, close, tale,
    update(dt, time, car, speed, eye) {
      close.length = 0
      for (let i = 0; i < solids.length; i++) { const s = solids[i]; if (car.x > s.x0 - 8 && car.x < s.x1 + 8 && car.z > s.z0 - 8 && car.z < s.z1 + 8) close.push(boxes[i]) }
      furniture.update(eye)
      drops.update(dt, time, 0)
      star.scale.setScalar(1 + 0.04 * Math.sin(time * 7))
      t += dt
      const z = car.z, v = Math.abs(speed)

      // The flock circles over the car on its way north
      for (const { who, i } of flock) {
        const a = time * (0.24 + i * 0.013) + i * 1.05, r = 24 + i * 7, y = 17 + i * 3.4 + Math.sin(time * 0.6 + i) * 2, x0 = X + Math.cos(a) * r, z0 = Math.min(eye.z, 380) - 46 + Math.sin(a) * r * 1.5
        const dx = -Math.sin(a) * r, dz = Math.cos(a) * r * 1.5
        who.beat = 0.25 + 0.75 * Math.max(0, Math.sin(time * 0.5 + i * 2))
        who.place(x0, z0, Math.atan2(-dx, -dz), y)
        who.object.rotation.z = -0.32
        who.far(Math.hypot(x0 - eye.x, y - eye.y, z0 - eye.z))
        who.update(dt, time)
      }
      for (const [i, who] of eaters.entries()) {
        if (!seen(who, eye, 240)) continue
        const near = Math.hypot(who.x - car.x, who.z - car.z)
        who.low = damp(who.low, near < 16 ? 0 : 0.85, 2, dt)
        who.look = damp(who.look, near < 24 ? clamp(turnTo(who.yaw, Math.atan2(-(car.x - who.x), -(car.z - who.z))), -0.7, 0.7) : 0.3 * Math.sin(time * 0.4 + i), 2, dt)
        // A tail with spikes swings at whoever comes close
        who.bend = damp(who.bend, near < 9 ? Math.sin(time * 4) * 0.9 : 0, 4, dt)
        who.update(dt, time)
        if (near < 14) solid(who, 0.8, 2.6, 2.6)
      }
      for (const { who, drinks, i } of giants) {
        if (!seen(who, eye, 420)) continue
        who.low = drinks ? 0.5 + 0.5 * Math.sin(time * 0.16 + i * 1.7) : 0.12 + 0.1 * Math.sin(time * 0.2)
        who.look = 0.35 * Math.sin(time * 0.13 + i)
        who.update(dt, time)
        if (Math.hypot(who.x - car.x, who.z - car.z) < 26) for (const f of ['handL', 'handR', 'footL', 'footR']) { const b = who.bones[f]; if (!b) continue; b.getWorldPosition(mouthAt); const r = 0.62 * who.size; close.push([[mouthAt.x - r, mouthAt.z - r], [mouthAt.x + r, mouthAt.z - r], [mouthAt.x + r, mouthAt.z + r], [mouthAt.x - r, mouthAt.z + r]]) }
      }
      if (told < 1 && z < 185) { told = 1; cry('bellow'); tale.say = { title: 'Mind the legs', text: 'The one on the road is 90 feet long. You fit under it. Slowly.', long: 7 } }

      // The herd goes to the lake once somebody comes to see it
      if (!march && z < 135) march = true
      if (told < 2 && z < 52) { told = 2; cry('bellow'); tale.say = { title: 'Yield to the herd', text: 'Triceratops have the right of way. All of them.', long: 6 } }
      for (const { who, dz, size, dx } of herd) {
        if (march) {
          const there = lake(who.x - X, who.z) < 1.12, scared = Math.hypot(who.x - car.x, who.z - car.z) < 12 && v > 7
          const go_ = there ? 0 : (scared ? 5 : 2.9) * (0.92 + 0.02 * ((dx * 7) % 5))
          who.speed += clamp(go_ - who.speed, -2 * dt, 1.6 * dt)
          who.yaw += clamp(turnTo(who.yaw, Math.atan2(-(X + 60 - who.x), -(-6 + dz - who.z))), -0.5 * dt, 0.5 * dt)
          who.low = damp(who.low, there ? 0.95 : 0, 1.4, dt)
        }
        if (!seen(who, eye, 300)) { if (march) { who.x -= Math.sin(who.yaw) * who.speed * dt; who.z -= Math.cos(who.yaw) * who.speed * dt } continue }
        who.look = 0.25 * Math.sin(time * 0.5 + dx)
        who.update(dt, time)
        if (Math.hypot(who.x - car.x, who.z - car.z) < 14) solid(who, 1.05, 4, 2.4 + size * 0.2)
      }

      tale.shot = null
      if (phase === 'look') {
        tale.hint = null
        if (z < DREAD) { go('dread'); thump = 0.3 }
      } else if (phase === 'dread') {
        // Something heavy walks through the trees, step by step
        thump -= dt
        if (thump < 0) { step++; thump = Math.max(0.62, 1.25 - step * 0.09); cry('stomp'); tale.shake = Math.min(0.55, 0.16 + step * 0.05) }
        tale.hint = step > 1 ? 'Did you feel that?' : null
        if (z < OUT) { go('film'); from = z; side = rand() < 0.5 ? -1 : 1; rex.place(car.x + side * 21, z + 4, side * Math.PI / 2 - side * 0.1); rex.object.visible = true; rex.speed = 5.2; rex.low = 0.3; tale.hint = null; cry('stomp') }
      } else if (phase === 'film') {
        const to = t < 1.7 ? side * Math.PI / 2 : side * 0.1
        rex.yaw += clamp(turnTo(rex.yaw, to), -1.9 * dt, 1.9 * dt)
        rex.speed = damp(rex.speed, t < 2.1 ? 5.4 : 0, 4, dt)
        const roar = ease((t - 2.2) / 0.5) * ease((4.7 - t) / 0.5)
        rex.mouth = roar; rex.rear = roar; rex.low = 0.3 * (1 - roar); rex.look = 0.16 * Math.sin(t * 5) * roar
        rex.update(dt, time)
        if (t - dt < 2.35 && t >= 2.35) cry('roar')
        if (roar > 0.3) tale.shake = 0.5 * roar
        else { thump -= dt; if (thump < 0 && t < 2.2) { thump = 0.42; cry('stomp'); tale.shake = 0.45 } }
        // From in front of the car, past its windscreen, to what comes out of the trees behind it
        const k = ease(t / 3.2), north = { x: car.x, z: car.z, yaw: 0 }
        const [ex, ez] = placeFrom(north, -side * (3.3 - k * 0.5), 6.4 - k * 2)
        tale.shot = { eye: [ex, 0.85 + k * 0.1, ez], look: [lerp(car.x + side * 1.5, rex.x, 0.25 + 0.5 * k), 1.5 + k * 1.9, lerp(car.z + 5, rex.z - 4, 0.25 + 0.6 * k)], fov: 56 - k * 6 }
        if (t > FILM) { go('chase'); sideFor = 6; side = 0; rest = 1.5; tale.shot = null; tale.say = { title: 'Go!', text: 'That is a T. rex, and this mud is too deep for 88 mph. North, to the beach!', long: 7 } }
      } else {
        rex.rear = 0
        if (!gone) hunt(dt, time, car, speed)
        if (phase === 'chase') { stuck = v < 1.5 ? stuck + dt : 0; tale.hint = stuck > 5 ? 'Stuck? Reset puts you back on the road' : t > 7.5 ? 'Do not stop' : null; if (z < BEACH.z - 30) { go('sand'); tale.say = { title: 'Hard sand', text: 'Now you can go faster. Watch the water.', long: 5 } } }
        if (phase === 'sand') {
          tale.hint = null
          // The jump begins early enough to see all of it, and to drive through under the tail
          if (leap < 0 && z < LEAP) { leap = 0; from = z - Math.max(v, 14) * RISE - 48; mosa.object.visible = true; cry('splash'); splash(X + coast(from) + 3, from, 130, 1.2) }
          if (t > 40 && leap < 0) tale.hint = 'Drive along the beach'
        }
        if (phase === 'free') tale.hint = v * MPH < 80 ? '88 mph takes you home' : null
      }
      tale.mirror = (phase === 'chase' || phase === 'sand' || phase === 'free') && !(leap >= 0 && leap < RISE + 2.4)
      const jumps = leap >= 0.3 && leap < RISE + 1.7
      tale.gaze = damp(tale.gaze, jumps ? clamp((leap - RISE + 1.3) / 1.2, 0, 1) * 0.9 : 0, 4, dt)
      tale.turn = damp(tale.turn, jumps && leap > 0.8 ? clamp(Math.atan2(car.x - mosa.x, car.z - mosa.z) * 0.8, -0.3, 0.95) : 0, jumps ? 5 : 2.5, dt)
      tale.cap = phase === 'free' ? 99 : z < BEACH.z ? SAND : phase === 'look' || phase === 'dread' ? WALK : MUD

      if (leap >= 0 && leap < 9) {
        // It follows a high arc from deep water to deep water, and each part of its body follows the part in front
        const x0 = coast(from) + 3, x1 = SPIT.x + SPIT.rx - 6, mid = (x0 + x1) / 2, half = (x0 - x1) / 2, was = leap
        leap += dt
        const s = leap - RISE, x = mid - half * s / HANG, height = (x: number) => HIGH * (1 - ((x - mid) / half) ** 2), slope = (x: number) => 2 * HIGH * (x - mid) / half ** 2, y = height(x)
        mosa.way = (ahead) => { let p = x; for (let i = 0; i < 6; i++) p -= ahead / 6 / Math.hypot(1, slope(p)); return Math.atan(slope(p)) }
        mosa.mouth = 0.9 * ease((s + 1.3) / 0.7) * ease((1.3 - s) / 0.6)
        mosa.place(X + x, from, Math.PI / 2, y)
        mosa.update(0, time)
        mosa.object.rotation.set(0, Math.PI / 2, 0); mosa.object.rotateX(mosa.way(0))
        // The sea boils where the body comes out and where it goes in again, for as long as it takes
        const body = 14.5 / (half / HANG), out = s > -HANG - body * 0.7 && s < -HANG + body, back = s > HANG - body && s < HANG + body * 0.7
        if (out) splash(X + x0, from, 9, 1)
        if (back) splash(X + x1, from, 11, 1.1)
        // Water runs off its back and its tail all the way
        if (Math.abs(s) < HANG) for (let i = 0, n = 7 + 9 * clamp(-s / HANG + 0.4, 0, 1); i < n; i++) {
          const far = (rand() - 0.62) * 22, a = mosa.way(far / 2), px = x - far * Math.cos(a), py = y + far * Math.sin(a) - rand() * 1.3
          if (py > 0.5) drops.add(X + px, py, from + (rand() - 0.5) * 2.6, -half / HANG * 0.55 + (rand() - 0.5) * 2, slope(px) * 5 * rand(), (rand() - 0.5) * 1.5, 0.07 + rand() ** 2 * 0.3, 1.1)
        }
        if (was < RISE - 0.9 && leap >= RISE - 0.9) cry('roar')
        if (was < RISE + HANG && leap >= RISE + HANG) { cry('splash'); splash(X + x1, from, 190, 1.5); tale.shake = 0.9; if (phase === 'sand') { go('free'); tale.say = { title: 'That was a mosasaur', text: 'The road is free now. 88 mph takes you home. Look up if you need another reason.', long: 8 } } }
        if (leap > RISE * 2) { leap = 9; mosa.object.visible = false }
        if (tale.shake < 0.25 && s < HANG) tale.shake = 0.25
      }
    },
  }
}

/* ------------------------------------------------------------ the egg on the engine cover */

/** Something that comes home with the car: an egg first, and a small Triceratops after a while. */
export class Stowaway {
  readonly group = new Group()
  /** Seconds since the car came home. */
  t = -1
  private baby: Beast | null = null
  private readonly egg = new Group()
  private readonly bits: Mesh[] = []
  private readonly shell = world(new MeshStandardMaterial({ roughness: 0.55 }), 'egg', { albedo: 'float spot = texture2D(tNoise, vW.xy * 1.9 + vW.z * 2.3).r, dot_ = texture2D(tNoise, vW.zy * 7.0 + vW.x * 5.0).g; diffuseColor.rgb = mix(vec3(0.62, 0.56, 0.42), vec3(0.23, 0.24, 0.15), smoothstep(0.52, 0.62, spot * 0.6 + dot_ * 0.45)) * (0.75 + 0.4 * dot_);' })

  async load(base: string) {
    const { zoo } = await animals(base)
    this.baby = new Beast('trike', zoo, 0.16)
    const half = (top: boolean) => { const g = new SphereGeometry(0.17, 24, 10, 0, Math.PI * 2, top ? 0 : Math.PI / 2, Math.PI / 2); g.scale(1, top ? 1.35 : 1.05, 1); const m = new Mesh(g, this.shell); m.castShadow = true; return m }
    this.shell.side = 2
    this.bits.push(half(false), half(true))
    this.egg.add(...this.bits)
    this.egg.rotation.set(0.3, 0, 0.5)
    this.group.add(this.egg, this.baby.object)
    this.group.visible = false
  }
  get hatched() { return this.t > 24 }
  /** Comes along from now on. */
  board() { if (this.baby) { this.t = 0; this.bits[1].position.set(0, 0, 0); this.bits[1].rotation.set(0, 0, 0); this.egg.visible = true } }
  leave() { this.t = -1; this.group.visible = false }
  /** Returns what there is to tell. */
  update(dt: number, time: number, car: Pose, speed: number, shown: boolean): 'egg' | 'hatch' | null {
    const { baby } = this
    if (this.t < 0 || !baby) return null
    const was = this.t
    this.group.visible = shown
    if (!shown) return null
    this.t += dt
    const { t } = this, [x, z] = placeFrom(car, 0, -1.3), HATCH = 24, y = 1.08
    // It rocks more and more, then the top comes off
    const rock = t < HATCH ? 0.06 * Math.max(0, Math.sin(time * 1.3)) * Math.sin(time * 21) * clamp((t - 9) / 8, 0, 1) * 3 : 0
    this.egg.position.set(x, y + 0.13, z)
    this.egg.rotation.set(0.25 + rock, car.yaw, 0.45 + rock * 1.4)
    baby.object.visible = t > HATCH
    const k = clamp((t - HATCH) / 0.7, 0, 1)
    if (k > 0) { const fly = t - HATCH; this.bits[1].position.set(fly * 1.1, 1.9 * fly - 4 * fly * fly, 0.3 * fly); this.bits[1].rotation.z = -fly * 5; this.egg.visible = fly < 1.3 }
    if (baby.object.visible) {
      // It looks back at whoever drives behind
      baby.place(x, z, car.yaw + Math.PI + 0.35 * Math.sin(time * 0.4), y)
      baby.object.scale.setScalar(0.16 * ease(0.5 + k * 0.5))
      baby.look = Math.sin(time * 0.8) * 0.7; baby.low = 0.12 + 0.12 * Math.sin(time * 1.1); baby.bend = clamp(speed * 0.004, -0.2, 0.2)
      baby.update(dt, time)
    }
    return was < 7 && t >= 7 ? 'egg' : was < HATCH && t >= HATCH ? 'hatch' : null
  }
}
