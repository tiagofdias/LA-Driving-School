import {
  AdditiveBlending, BoxGeometry, CanvasTexture, Color, CylinderGeometry, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, Raycaster,
  ShaderMaterial, Sprite, SpriteMaterial, SRGBColorSpace, Vector3, type IUniform, type Material, type MeshStandardMaterialParameters, type Object3D,
} from 'three'
import { STOCK, type Build, type Vehicle } from '../fleet'
import { gltf } from './assets'
import { channelOf, complete, coordinates, isPlain, world } from './materials'
import { fuse } from './fuse'
import { HOLES, plateTextures } from './plate'
import fits from './fit.json'

const FULL = 1e4, WHOLE = { value: FULL }, NO_PANE = { value: new Vector3(1, 0, 9) }
/** Scissor doors: the open pose comes from the model's own animation. */
const SHUT = new Quaternion()
const OPEN = { l: new Quaternion(-0.456, -0.064, 0.116, 0.88).normalize(), r: new Quaternion(-0.463, 0.117, -0.129, 0.869).normalize() }

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  r.addColorStop(0, 'rgba(255,255,255,1)')
  r.addColorStop(0.12, 'rgba(255,255,255,.55)')
  r.addColorStop(0.4, 'rgba(255,255,255,.1)')
  r.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 128, 128)
  return new CanvasTexture(c)
}
let glow: CanvasTexture | undefined

/** The shader of all cars, for every material in them. */
const paintwork = <T extends MeshStandardMaterial>(m: T, glass: boolean, cut: number, scan: IUniform, pane: IUniform): T => world(complete(m, 'clearcoat' in m ? 'paint' : 'all'), glass ? 'glass' : 'car', {
  uniforms: { uScan: scan, uPane: pane, uCut: { value: cut } },
  head: 'uniform float uScan, uCut; uniform vec3 uPane;',
  albedo: `if (vW.y > uScan || diffuseColor.a < uCut) discard;${glass ? /* glsl */ `
    if (vW.y > uPane.z) {
      vec2 q = vW.xz - uCar.xy; float c = cos(uCar.z), s = sin(uCar.z);
      q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
      vec3 flat_ = normalize(cross(dFdx(vW), dFdy(vW)));
      if (q.x * uPane.x > 0.3 && abs(q.y - uPane.y) < 0.62 && abs(c * flat_.x - s * flat_.z) > 0.55) discard;
    }` : ''}`,
  end: 'gl_FragColor.rgb += vec3(0.24, 0.96, 0.69) * 3.0 * smoothstep(0.05, 0.0, uScan - vW.y);',
})
/** For the parts that every car gets from us: the sign, the wing, the plate. */
const own = (look: MeshStandardMaterialParameters, cut = 0) => paintwork(new MeshStandardMaterial(look), !!look.transparent, cut, WHOLE, NO_PANE)

function studentSign() {
  const c = document.createElement('canvas')
  c.width = 768
  c.height = 192
  const g = c.getContext('2d')!
  g.fillStyle = '#ffc72c'
  g.fillRect(0, 0, 768, 192)
  g.strokeStyle = '#111'
  g.lineWidth = 9
  g.beginPath()
  g.roundRect(14, 14, 740, 164, 22)
  g.stroke()
  g.fillStyle = '#111'
  g.font = '800 92px "Overpass Variable", sans-serif'
  g.textAlign = 'center'
  g.fillText('Student driver', 384, 126)
  const map = new CanvasTexture(c)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 8
  const face = own({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.2, roughness: 0.5 })
  const sign = new Group()
  sign.add(new Mesh(new BoxGeometry(0.98, 0.26, 0.2).translate(0, 0.17, 0), own({ color: '#17181a', roughness: 0.5 })))
  sign.add(new Mesh(new PlaneGeometry(0.96, 0.24).translate(0, 0.17, 0.101), face))
  sign.add(new Mesh(new PlaneGeometry(0.96, 0.24).rotateY(Math.PI).translate(0, 0.17, -0.101), face))
  return { sign, face }
}

/**
 * Where the sign, the wing, the plate and the name on the tail go. Finding that means shooting dozens of rays at every
 * triangle of the car, so the answers are kept in fit.json. With ?debug=check they are measured again, and `car.fit` has them:
 * after a change to a model, copy them from there.
 */
export interface Fit { sign: number; deck: number; plate: [z: number, lean: number]; name: number }
const FITS = fits as unknown as Record<string, Fit | undefined>, MEASURE = new URLSearchParams(location.search).get('debug') === 'check'

export class Car {
  readonly fit: Fit
  readonly group = new Group()
  readonly spec: Vehicle
  private readonly parts: Record<string, Object3D> = {}
  private readonly wheels: Object3D[] = []
  private readonly paint: MeshPhysicalMaterial[] = []
  private readonly red: MeshStandardMaterial[] = []
  private readonly coils: MeshStandardMaterial[] = []
  private readonly white: MeshStandardMaterial[] = []
  private readonly tails: Sprite[] = []
  private readonly heads: Sprite[] = []
  private readonly signals: Sprite[] = []
  private readonly glass: { m: Material; opacity: number }[] = []
  private readonly scan = { value: FULL }
  private readonly time = { value: 0 }
  /** The front window next to the driver: side, z of the middle, height of its upper edge. */
  private readonly pane = { value: new Vector3(1, 0, 9) }
  private readonly holo = new Group()
  private readonly sign: ReturnType<typeof studentSign>
  private readonly trim: MeshStandardMaterial[] = []
  private readonly rims: MeshStandardMaterial[] = []
  private readonly model: Object3D
  private readonly rest: Record<string, number> = {}
  private readonly wing = new Group()
  private readonly plate = new Mesh(new PlaneGeometry(0.31, 0.155), own({ roughness: 0.38, emissive: '#fff3dc' }, 0.5))
  private plateText = ''
  private spin = 0
  readonly wheelRadius: number
  /** Height of the student driver sign. */
  private readonly signAt: number

  static async load(spec: Vehicle, base: string) {
    const file = await gltf.loadAsync(`${base}models/${spec.file}`)
    return new Car(spec, file.scene)
  }

  private constructor(spec: Vehicle, scene: Object3D) {
    this.spec = spec
    this.model = scene
    this.group.add(scene)
    const swapped = new Map<Material, Material>(), bumps = new Map<Material, [number, number]>()
    const holoMaterial = this.holoMaterial()
    scene.updateMatrixWorld(true)
    scene.traverse((o) => {
      const m = o as Mesh
      // A part with several materials arrives as a group, with children named after it. Only the group moves
      if (/^(body|wheel_|door_)/.test(o.name) && !this.parts[o.parent?.name ?? ''] && !this.parts[o.name]) {
        this.parts[o.name] = o
        if (o.name.startsWith('wheel_')) this.wheels.push(o)
        o.rotation.order = 'YXZ'
      }
      if (!m.isMesh) return
      const source = m.material as MeshStandardMaterial
      if (!swapped.has(source)) {
        bumps.set(source, [channelOf(source.normalMap), channelOf(source.roughnessMap ?? source.aoMap)])
        swapped.set(source, this.prepare(source))
      }
      m.material = swapped.get(source)!
      coordinates(m.geometry, bumps.get(source)![0], bumps.get(source)![1])
      const ghost = new Mesh(m.geometry, holoMaterial)
      ghost.matrixAutoUpdate = false
      ghost.matrix.copy(m.matrixWorld)
      this.holo.add(ghost)
    })
    if (spec.slide) this.slide(scene, spec.slide)
    this.holo.visible = false
    this.group.add(this.holo)
    this.wheelRadius = this.wheels[0]?.position.y || 0.34

    // What changes its look later has to stay on its own
    const special = new Set<Material>([...this.red, ...this.white, ...this.rims, ...this.trim, ...this.coils])
    fuse(Object.values(this.parts), (m) => special.has(m), (m) => paintwork(m, false, 0, this.scan, this.pane))

    this.sign = studentSign()
    this.fit = (!MEASURE && FITS[spec.id]) || this.measure()
    this.signAt = this.fit.sign
    this.sign.sign.position.set(0, this.signAt, spec.signZ ?? spec.roofZ)
    this.sign.sign.visible = !spec.bike
    this.group.add(this.sign.sign)

    for (const n of ['body', 'door_l', 'door_r']) if (this.parts[n]) this.rest[n] = this.parts[n].position.y
    if (!spec.bike) this.extras()

    glow ??= glowTexture()
    const lamp = ([x, y, z]: [number, number, number], color: string, list: Sprite[]) => {
      for (const s of x ? [-1, 1] : [0]) {
        const sprite = new Sprite(new SpriteMaterial({ map: glow, color, blending: AdditiveBlending, depthWrite: false, transparent: true }))
        sprite.position.set(x * s, y, z)
        sprite.renderOrder = 7
        list.push(sprite)
        this.group.add(sprite)
      }
    }
    lamp(spec.head, '#fff0d6', this.heads)
    lamp(spec.tail, '#ff1a12', this.tails)
    // Turn signals: left and right, front and back
    if (!spec.bike) for (const [x, y, z] of [spec.head, spec.tail]) lamp([x + 0.1, y, z], '#ff9a10', this.signals)
  }

  private get plateY() { return this.spec.plateY ?? Math.max(0.36, this.spec.tail[1] - 0.27) }
  private measure(): Fit {
    const { spec, model } = this, { tail } = spec, short = (n: number) => Math.round(n * 1e4) / 1e4
    const fall = (z: number) => new Raycaster(new Vector3(0, 3, z), new Vector3(0, -1, 0)).intersectObject(model, true)[0]?.point.y
    const sign = spec.signZ ? (fall(spec.signZ) ?? spec.roof) - 0.01 : spec.roof - 0.03
    if (spec.bike) return { sign: short(sign), deck: 0, plate: [0, 0], name: 0 }
    const hit = (y: number, x = 0) => new Raycaster(new Vector3(x, y, 5), new Vector3(0, 0, -1)).intersectObject(model, true)[0]?.point.z ?? tail[2]
    // The plate leans with the tail, and stands far enough out that no badge or edge of the body cuts through it
    const y = this.plateY, spots = [-0.16, -0.08, 0, 0.08, 0.16].flatMap((x) => [-0.08, -0.04, 0, 0.04, 0.08].map((h) => ({ h, z: hit(y + h, x) })))
    const row = (h: number) => Math.max(...spots.filter((p) => p.h === h).map((p) => p.z)), lean = Math.max(-0.35, Math.min(0.35, (row(0.08) - row(-0.08)) / 0.16))
    return { sign: short(sign), deck: short(fall(tail[2] - 0.42) ?? tail[1] + 0.15), plate: [short(Math.max(...spots.map((p) => p.z - p.h * lean)) + 0.02), short(lean)], name: short(hit(0.7)) }
  }

  /** A rear wing and a number plate, fitted to whatever shape the tail has. */
  private extras() {
    const { tail } = this.spec, body = this.parts.body, { deck, plate: [away, lean], name } = this.fit
    const dark = paintwork(new MeshPhysicalMaterial({ color: '#0d0e11', roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1 }), false, 0, WHOLE, NO_PANE)
    const blade = new Mesh(new BoxGeometry(1.72, 0.035, 0.34).rotateX(0.13).translate(0, 0.34, 0), dark)
    this.wing.add(blade)
    for (const s of [-1, 1]) {
      this.wing.add(new Mesh(new BoxGeometry(0.03, 0.2, 0.42).translate(s * 0.87, 0.31, 0), dark))
      this.wing.add(new Mesh(new BoxGeometry(0.035, 0.42, 0.13).rotateX(-0.25).translate(s * 0.48, 0.13, -0.03), dark))
    }
    this.wing.position.set(0, deck, tail[2] - 0.42)
    this.wing.visible = false
    this.plate.position.set(0, this.plateY, away)
    this.plate.rotation.x = Math.atan(lean)
    this.plate.add(new Mesh(new BoxGeometry(0.3, 0.145, 0.016).translate(0, 0, -0.0095), dark))
    const steel = own({ color: '#b9bdc2', roughness: 0.3, metalness: 0.9 })
    for (const [px, py] of HOLES) this.plate.add(new Mesh(new CylinderGeometry(0.0052, 0.006, 0.003, 14).rotateX(Math.PI / 2).translate((px / 1024 - 0.5) * 0.31, (0.5 - py / 512) * 0.155, 0.0015), steel))
    if (this.spec.id === 'centenario') this.rename(name, body)
    // Both ride with the body when the suspension changes
    body.updateWorldMatrix(true, false)
    body.attach(this.wing)
    body.attach(this.plate)
  }

  /** Moves the front seats back on their rails, for a car that came with them pushed right up to the wheel. */
  private slide(scene: Object3D, by: number) {
    const v = new Vector3()
    scene.traverse((o) => {
      if (!(o instanceof Mesh) || o.name !== 'body_1') return
      const p = o.geometry.getAttribute('position')
      for (let i = 0; i < p.count; i++) {
        o.localToWorld(v.fromBufferAttribute(p, i))
        const x = Math.abs(v.x)
        // The cushions and the backrests, and not the steering wheel or the handles on the doors beside them
        if (x < 0.145 || x > 0.635 || v.y < 0.365 || v.y > 0.905 || v.z < -0.435 || v.z > 0.235 || (v.y > 0.5 && v.z < 0.065)) continue
        v.z += by
        o.worldToLocal(v)
        p.setXYZ(i, v.x, v.y, v.z)
      }
    })
  }

  /** The name on the tail came as a blurred picture, half sunk into the body. These are the same letters, readable and on top of it. */
  private rename(z: number, body: Object3D) {
    this.model.updateWorldMatrix(true, true)
    this.model.traverse((o) => {
      if (!(o instanceof Mesh) || o.material.name !== 'material_0' || !o.geometry.index) return
      const p = o.geometry.getAttribute('position'), v = new Vector3(), old = o.geometry.index.array, keep: number[] = []
      for (let i = 0; i < old.length; i += 3) if (![0, 1, 2].every((k) => this.model.worldToLocal(o.localToWorld(v.fromBufferAttribute(p, old[i + k]))).z > 2.2)) keep.push(old[i], old[i + 1], old[i + 2])
      o.geometry = o.geometry.clone().setIndex(keep)
    })
    const c = document.createElement('canvas'), g = c.getContext('2d')!
    c.width = 1024; c.height = 96
    g.font = '800 84px "Overpass Variable", sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.letterSpacing = '26px'
    g.fillText('CENTENARIO', 525, 78)
    const map = new CanvasTexture(c)
    map.anisotropy = 8
    const badge = new Mesh(new PlaneGeometry(0.42, 0.0394), own({ color: '#17181b', map, transparent: true, depthWrite: false, roughness: 0.3, metalness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }))
    badge.position.set(0, 0.7, z + 0.006)
    body.updateWorldMatrix(true, false)
    body.attach(badge)
  }

  private prepare(source: MeshStandardMaterial): Material {
    let m = source
    if (source.name === 'paint') {
      const p = new MeshPhysicalMaterial({
        name: 'paint', color: source.color, roughness: 0.32, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05,
        side: source.side, normalMap: this.spec.id === 'centenario' ? null : source.normalMap,
      })
      this.paint.push(p)
      m = p
    } else {
      // One texture fetch less per car, and no per-material sheen passes in motion.
      if (/LIGT_RED|brakelight|Lanterna|RedGlass|Red_glass|Fake_tails|tailights|lights_rear|EXT_Emissive_Light_Rear|Stoplight|tailight_red|^brake_light/i.test(m.name)) { m.emissive = new Color('#ff1a10'); this.red.push(m) }
      if (/^(rims|CRBN_JANTE)$/.test(m.name)) { this.rims.push(m); m.userData.map = m.map }
      // The Centenario wears its paint again on the splitter, the sills and a line around each tyre
      if (this.spec.id === 'centenario' && /^(Material|TIRE32)$/.test(m.name)) this.trim.push(m)
      if (/LIGT_BLC|^Headlight$|^ext_light|^small_light/i.test(m.name)) { m.emissive = new Color('#ffeedd'); this.white.push(m) }
      // These came with windows too dark to see who is driving
      const clear = { c10: /^Glass$/, porsche: /^window$/, ghost: /^windshield_shad/ }[this.spec.id as string]
      if (clear?.test(m.name)) { m.transparent = true; m.opacity = this.spec.id === 'porsche' ? 0.72 : 0.45 }
      if (this.spec.time && /^(bttf_coils|bttf_flux1|bttf_fluxes|script_rt_bttf_flux)$/.test(m.name)) { m.emissive = new Color('#5fb0ff'); m.emissiveIntensity = 0; this.coils.push(m) }
      if (m.transparent || m.opacity < 1) { m.depthWrite = false; if (/^(Glass|GLS_AR|material_31)$/.test(m.name)) this.glass.push({ m, opacity: m.opacity }) }
    }
    m.envMapIntensity = 1
    // Only what is made of glass can be wound down
    const glass = m.transparent
    const cut = m.alphaTest
    m.alphaTest = 0
    paintwork(m, glass, cut, this.scan, this.pane)
    if (m.userData.map !== undefined) m.userData.map = m.map
    return m
  }

  private holoMaterial() {
    return new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      uniforms: { uScan: this.scan, uTime: this.time },
      vertexShader: /* glsl */ `
        varying vec3 vN, vV; varying float vY;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y;
          vN = normalize(mat3(modelMatrix) * normal); vV = cameraPosition - w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uScan, uTime; varying vec3 vN, vV; varying float vY;
        void main() {
          if (vY < uScan) discard;
          float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
          float lines = smoothstep(0.35, 0.5, abs(fract(vY * 34.0 - uTime * 1.5) - 0.5));
          gl_FragColor = vec4(vec3(0.24, 0.96, 0.69) * (rim * 0.34 + lines * 0.07), 1.0);
          #include <colorspace_fragment>
        }`,
    })
  }

  /** Applies everything from the workshop. */
  setBuild(b: Build) {
    const look = { Gloss: [0.32, 0.2, 1, 0.05], Satin: [0.42, 0.55, 0.35, 0.4], Matte: [0.72, 0.15, 0.001, 1], Chrome: [0.07, 1, 1, 0.02] }[b.finish]
    // A clear coat of exactly nothing would need another shader
    for (const p of this.paint) {
      p.color.set(b.paint)
      const dark = p.color.r + p.color.g + p.color.b < 0.05
      ;[p.roughness, p.metalness, p.clearcoat, p.clearcoatRoughness] = look
      if (dark && b.finish === 'Gloss') p.metalness = 0.6
    }
    for (const t of this.trim) t.color.set(b.paint)
    if (this.spec.paintable) for (const r of this.rims) {
      // The dark weave only suits dark rims. Any other color needs a plain surface to show.
      r.map = b.rims === STOCK.rims ? r.userData.map : null
      complete(r)
      r.color.set(b.rims)
      r.metalness = b.rims === '#f2f2f0' ? 0.1 : 0.75
      r.roughness = 0.28
    }
    this.signOn = b.sign
    this.wing.visible = b.wing && this.spec.paintable && !this.spec.winged
    const lift = this.spec.paintable ? { Low: -0.055, Stock: 0, High: 0.08 }[b.height] : 0
    for (const n in this.rest) this.parts[n].position.y = this.rest[n] + lift
    this.sign.sign.position.y = this.signAt + lift
    if (b.plate !== this.plateText) {
      this.plateText = b.plate
      const m = this.plate.material
      for (const t of [m.map, m.normalMap]) if (!isPlain(t)) t?.dispose()
      Object.assign(m, plateTextures(b.plate))
      m.emissiveMap = m.map
      complete(m)
    }
    this.plate.visible = this.spec.paintable
  }
  private signOn = true

  /** Nose dive and roll, in radians. */
  lean(pitch: number, roll: number) { this.model.rotation.set(pitch, 0, roll) }

  /** 0 = pure hologram, 1 = solid. */
  setScan(k: number) {
    const top = this.spec.roof + 0.35
    this.scan.value = k >= 1 ? FULL : k * top - 0.02
    this.holo.visible = k < 1
  }

  setDoors(k: number) {
    for (const side of ['l', 'r'] as const) this.parts[`door_${side}`]?.quaternion.slerpQuaternions(SHUT, OPEN[side], k * k * (3 - 2 * k))
  }

  /** Winds the window next to the driver down. 1 is open. */
  setPane(k: number) {
    const c = this.spec.cabin
    if (c) this.pane.value.set(-Math.sign(c.x), c.hip[1] - 0.12, k > 0 ? 1.5 + (c.sill[0] - 1.5) * k : 9)
  }

  /** Lets more or less through the windows of a car with people in it. */
  tint(share: number) { if (this.spec.seat) for (const g of this.glass) g.m.opacity = g.opacity * share }
  /** The parts of the time machine that light up. */
  setCharge(k: number) { for (const m of this.coils) m.emissiveIntensity = 0.02 + k * 7 }
  showSign(on: boolean) { this.sign.sign.visible = on && this.signOn && !this.spec.bike }

  update(input: { travel: number; steer: number; lights: number; flare: number; brake: number; time: number; blink?: number; /** 0 to 1: the wheels lie flat under the car. */ fold?: number }) {
    this.time.value = input.time
    if (this.spec.float) this.model.position.y = this.spec.float + Math.sin(input.time * 2.1) * 0.02
    this.spin = (this.spin - input.travel / this.wheelRadius) % (Math.PI * 2)
    for (const w of this.wheels) {
      const k = input.fold ?? 0
      w.rotation.x = this.spin * (1 - k)
      w.rotation.y = w.name.startsWith('wheel_f') ? input.steer * (1 - k) : 0
      w.rotation.z = Math.sign(w.position.x) * k * 1.5
    }
    const red = 0.6 + input.lights * 2.2 + input.brake * 4
    for (const m of this.red) m.emissiveIntensity = red
    for (const m of this.white) m.emissiveIntensity = 0.4 + input.lights * 3
    this.sign.face.emissiveIntensity = 0.12 + input.lights * 0.75
    // The small lamp over the plate
    this.plate.material.emissiveIntensity = Math.max(0, input.lights - 0.3) * 0.5
    const view = (sprites: Sprite[], size: number, opacity: number) => {
      for (const s of sprites) { s.scale.setScalar(size); s.material.opacity = opacity; s.visible = opacity > 0.01 }
    }
    view(this.tails, 0.7 + input.brake * 0.7, Math.min(1, input.lights * 0.75 + input.brake * 0.6) * input.flare)
    view(this.heads, 1.5, input.lights * 0.9 * input.flare)
    // The first of each pair sits on the left
    this.signals.forEach((s, i) => { s.scale.setScalar(0.85); s.visible = !!input.blink && (i % 2 ? -1 : 1) === input.blink && (input.time * 1.5) % 1 < 0.55 })
  }

  /** Lamps only glow towards the side they point at. */
  faceLamps(cameraLocalZ: number) {
    for (const s of this.tails) s.visible &&= cameraLocalZ > 0.5
    for (const s of this.heads) s.visible &&= cameraLocalZ < -0.5
    this.signals.forEach((s, i) => { s.visible &&= i < 2 ? cameraLocalZ < 0.5 : cameraLocalZ > -0.5 })
  }
}

