import {
  AdditiveBlending, BoxGeometry, CanvasTexture, Color, CylinderGeometry, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, Raycaster,
  Matrix4, ShaderMaterial, SRGBColorSpace, Vector2, Vector3, Vector4, type IUniform, type Material, type MeshStandardMaterialParameters, type Object3D,
} from 'three'
import { STOCK, type Build, type Vehicle } from '../fleet'
import { gltf } from './assets'
import { channelOf, complete, coordinates, world } from './materials'
import { breathe } from './build'
import { fuse } from './fuse'
import { Halos } from './lamps'
import { borrowPlate, HOLES, returnPlate } from './plate'
import { shared } from './shared'
import fits from './fit.json'

const FULL = 1e4, WHOLE = { value: FULL }, NO_PANE = { value: new Vector3(1, 0, 9) }
/** Scissor doors: the open pose comes from the model's own animation. */
const SHUT = new Quaternion()
const OPEN = { l: new Quaternion(-0.456, -0.064, 0.116, 0.88).normalize(), r: new Quaternion(-0.463, 0.117, -0.129, 0.869).normalize() }

/** What a material is: paint, anything else, a red lens, a clear lens. */
const PAINT = 0, OTHER = 1, RED = 2, CLEAR = 3
const UNLIT = { uHead: { value: new Vector3(0, -99, 0) }, uTail: { value: new Vector3(0, -99, 0) }, uLensSize: { value: new Vector4(1, 1, 1, 1) }, uShine: { value: new Vector4() }, uTurn: { value: new Vector2() }, uInto: { value: new Matrix4() } }
/**
 * Lamps light up behind their lenses. Few models say which part is a lens, so the light sits where the lamps are and
 * shows through whatever is there but paint: brighter where the glass is, darker on its frame.
 */
const LENSES = /* glsl */ `
  {
    vec3 L = (uInto * vec4(vW, 1.0)).xyz, S = vec3(abs(L.x), L.yz), h = S - uHead, t = S - uTail;
    float lum = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)), red = smoothstep(0.1, 0.6, (diffuseColor.r - max(diffuseColor.g, diffuseColor.b)) / (diffuseColor.r + 0.03));
    float inHead = smoothstep(1.0, 0.5, length(h / vec3(uLensSize.xy, 0.4))), inTail = smoothstep(1.0, 0.5, length(t / vec3(uLensSize.zw, 0.4)));
    float turn = L.x < 0.0 ? uTurn.x : uTurn.y, rear = 0.35 * uShine.y + mix(1.4, 0.75, uNight) * uShine.z;
    // A bulb makes a bright middle, and the ribs in the glass break it up
    float bulb = 0.4 + 1.3 * exp(-dot(t * vec3(2.6, 4.5, 0.0), t * vec3(2.6, 4.5, 0.0))), rib = fwidth(L.x) * 200.0, ribs = 1.0 - 0.22 * smoothstep(1.6, 0.4, rib) * (0.5 + 0.5 * cos(L.x * 330.0));
    vec3 shine = vec3(0.0), RED = vec3(1.0, 0.016, 0.006), AMBER = vec3(1.0, 0.26, 0.008);
    if (uLens > 2.5) shine += vec3(1.0, 0.94, 0.84) * uShine.x * (0.5 + 2.6 * exp(-dot(h * 5.0, h * 5.0)));
    else if (uLens > 1.5) shine += RED * rear * bulb * ribs;
    else if (uLens > 0.5) {
      shine += vec3(1.0, 0.94, 0.84) * uShine.x * inHead * (0.12 + 2.2 * lum) * (0.5 + 2.5 * exp(-dot(h * 7.0, h * 7.0)));
      shine += RED * rear * inTail * uShine.w * (0.1 + 0.9 * red) * bulb * ribs;
    } else {
      // Paint next to a lamp only catches some of it
      shine += diffuseColor.rgb * (vec3(1.0, 0.93, 0.82) * uShine.x * 0.35 * exp(-length(h) * 9.0) + RED * rear * 0.3 * exp(-length(t) * 10.0) + AMBER * turn * 1.4 * (exp(-length(h) * 8.0) + exp(-length(t) * 8.0)));
    }
    if (turn > 0.0 && uLens > 0.5) {
      vec3 a = (h - vec3(0.07, -0.01, 0.05)) / vec3(0.14, 0.09, 0.4), b = (t - vec3(0.08, 0.0, -0.03)) / vec3(0.13, 0.09, 0.4);
      float on = (smoothstep(1.0, 0.3, length(a)) + smoothstep(1.0, 0.3, length(b))) * turn;
      shine = mix(shine, AMBER * mix(3.2, 2.0, uNight) * ribs, clamp(on * (0.35 + lum + red), 0.0, 1.0));
    }
    totalEmissiveRadiance += shine;
  }`

/** The shader of all cars, for every material in them. */
const paintwork = <T extends MeshStandardMaterial>(m: T, glass: boolean, cut: number, scan: IUniform, pane: IUniform, lit: Record<string, IUniform> = UNLIT): T => world(complete(m, 'clearcoat' in m ? 'paint' : 'all'), glass ? 'glass' : 'car', {
  uniforms: { uScan: scan, uPane: pane, uCut: { value: cut }, uLens: { value: 0 }, ...lit },
  head: 'uniform float uScan, uCut, uLens; uniform vec3 uPane, uHead, uTail; uniform vec4 uLensSize, uShine; uniform vec2 uTurn; uniform mat4 uInto;',
  albedo: `others = 0.0; if (vW.y > uScan || diffuseColor.a < uCut) discard;${glass ? /* glsl */ `
    if (vW.y > uPane.z) {
      vec2 q = vW.xz - uCar.xy; float c = cos(uCar.z), s = sin(uCar.z);
      q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
      vec3 flat_ = normalize(cross(dFdx(vW), dFdy(vW)));
      if (q.x * uPane.x > 0.3 && abs(q.y - uPane.y) < 0.62 && abs(c * flat_.x - s * flat_.z) > 0.55) discard;
    }` : ''}`,
  light: LENSES,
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
  fit!: Fit
  readonly group = new Group()
  readonly spec: Vehicle
  private readonly parts: Record<string, Object3D> = {}
  private readonly wheels: Object3D[] = []
  private readonly paint: MeshPhysicalMaterial[] = []
  private readonly red: MeshStandardMaterial[] = []
  private readonly coils: MeshStandardMaterial[] = []
  private readonly white: MeshStandardMaterial[] = []
  private readonly halos: Halos
  /** What the shader has to know about the lamps. */
  private readonly lit: Record<string, IUniform>
  private clock = 0
  private readonly glass: { m: Material; opacity: number }[] = []
  private readonly scan = { value: FULL }
  private readonly time = { value: 0 }
  /** The front window next to the driver: side, z of the middle, height of its upper edge. */
  private readonly pane = { value: new Vector3(1, 0, 9) }
  private readonly holo = new Group()
  private readonly sign = studentSign()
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
  private signAt = 0

  static async load(spec: Vehicle, base: string) {
    const file = await gltf.loadAsync(`${base}models/${spec.file}`)
    await breathe()
    const car = new Car(spec, file.scene)
    await breathe()
    // What changes its look later has to stay on its own
    const special = new Set<Material>([...car.red, ...car.white, ...car.rims, ...car.trim, ...car.coils])
    await fuse(Object.values(car.parts), (m) => special.has(m), (m) => paintwork(m, false, 0, car.scan, car.pane, { ...car.lit, uLens: { value: OTHER } }))
    await breathe()
    car.finish()
    return car
  }

  private constructor(spec: Vehicle, scene: Object3D) {
    this.spec = spec
    this.model = scene
    this.group.add(scene)
    const { head, tail, lens = {} } = spec
    this.halos = new Halos(head, tail)
    this.lit = {
      uHead: { value: new Vector3(...head) }, uTail: { value: new Vector3(...tail) }, uLensSize: { value: new Vector4(...lens.head ?? [0.22, 0.13], ...lens.tail ?? [0.24, 0.11]) },
      uShine: this.halos.shine, uTurn: this.halos.turn, uInto: { value: new Matrix4() },
    }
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

  }

  /** What is mounted on the finished body. */
  private finish() {
    const { spec } = this
    this.fit = (!MEASURE && FITS[spec.id]) || this.measure()
    this.signAt = this.fit.sign
    this.sign.sign.position.set(0, this.signAt, spec.signZ ?? spec.roofZ)
    this.sign.sign.visible = !spec.bike
    this.group.add(this.sign.sign)

    for (const n of ['body', 'door_l', 'door_r']) if (this.parts[n]) this.rest[n] = this.parts[n].position.y
    if (!spec.bike) this.extras()

    this.group.add(this.halos.mesh)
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
      if (/LIGT_RED|brakelight|Lanterna|RedGlass|Red_glass|Fake_tails|tailights|lights_rear|EXT_Emissive_Light_Rear|Stoplight|tailight_red|^brake_light/i.test(m.name)) { this.red.push(m) }
      if (/^(rims|CRBN_JANTE)$/.test(m.name)) { this.rims.push(m); m.userData.map = m.map }
      // The Centenario wears its paint again on the splitter, the sills and a line around each tyre
      if (this.spec.id === 'centenario' && /^(Material|TIRE32)$/.test(m.name)) this.trim.push(m)
      if (/LIGT_BLC|^Headlight$|^ext_light|^small_light/i.test(m.name)) { this.white.push(m) }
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
    paintwork(m, glass, cut, this.scan, this.pane, { ...this.lit, uLens: { value: 'clearcoat' in m ? PAINT : this.red.includes(m) ? RED : this.white.includes(m) ? CLEAR : OTHER } })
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
      const m = this.plate.material
      if (this.plateText) returnPlate(this.plateText)
      Object.assign(m, borrowPlate(b.plate))
      this.plateText = b.plate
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
    // By day only the brake lights and the signals are on, apart from the strips that new cars never switch off
    const on = Math.max(0, input.lights - 0.25) / 0.75, dt = Math.min(0.1, Math.max(0, input.time - this.clock)), { shine, turn } = this.halos
    this.clock = input.time
    const to = (now: number, want: number, speed: number) => now + (want - now) * Math.min(1, dt * speed), flash = (input.time * 1.5) % 1 < 0.55
    // The last number: lamps that no part of the model stands for shine through the body
    shine.value.set(Math.max(0.07, on) * input.flare, Math.max(0.04, on) * input.flare, to(shine.value.z, input.brake, 24) , this.red.length ? 0.12 : 1)
    // Bulbs take a moment to warm up and to cool down
    turn.value.set(to(turn.value.x, input.blink === 1 && flash ? 1 : 0, 16), to(turn.value.y, input.blink === -1 && flash ? 1 : 0, 16))
    for (const k of ['x', 'y'] as const) if (turn.value[k] < 0.01) turn.value[k] = 0
    this.sign.face.emissiveIntensity = 0.12 + input.lights * 0.75
    // The small lamp over the plate
    this.plate.material.emissiveIntensity = Math.max(0, input.lights - 0.3) * 0.5
  }

  /** Tells the shaders where the car is, and the rest of the world how its lamps shine. */
  shareLight() {
    (this.lit.uInto.value as Matrix4).copy(this.group.matrixWorld).invert()
    const { shine, turn } = this.halos
    shared.uSignals.value.set(shine.value.y, shine.value.z, turn.value.x, turn.value.y)
  }
}
