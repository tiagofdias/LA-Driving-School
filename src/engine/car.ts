import {
  AdditiveBlending, BoxGeometry, CanvasTexture, Color, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion,
  ShaderMaterial, Sprite, SpriteMaterial, SRGBColorSpace, type Material, type Object3D,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import type { Vehicle } from '../fleet'

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const FULL = 3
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
  const face = new MeshStandardMaterial({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.2, roughness: 0.5 })
  const sign = new Group()
  sign.add(new Mesh(new BoxGeometry(0.98, 0.26, 0.2).translate(0, 0.17, 0), new MeshStandardMaterial({ color: '#17181a', roughness: 0.5 })))
  sign.add(new Mesh(new PlaneGeometry(0.96, 0.24).translate(0, 0.17, 0.101), face))
  sign.add(new Mesh(new PlaneGeometry(0.96, 0.24).rotateY(Math.PI).translate(0, 0.17, -0.101), face))
  return { sign, face }
}

export class Car {
  readonly group = new Group()
  readonly spec: Vehicle
  private readonly parts: Record<string, Object3D> = {}
  private readonly wheels: Object3D[] = []
  private readonly paint: MeshPhysicalMaterial[] = []
  private readonly red: MeshStandardMaterial[] = []
  private readonly white: MeshStandardMaterial[] = []
  private readonly tails: Sprite[] = []
  private readonly heads: Sprite[] = []
  private readonly scan = { value: FULL }
  private readonly time = { value: 0 }
  private readonly holo = new Group()
  private readonly sign: ReturnType<typeof studentSign>
  private spin = 0
  readonly wheelRadius: number

  static async load(spec: Vehicle, base: string) {
    const gltf = await loader.loadAsync(`${base}models/${spec.file}`)
    return new Car(spec, gltf.scene)
  }

  private constructor(spec: Vehicle, scene: Object3D) {
    this.spec = spec
    this.group.add(scene)
    const swapped = new Map<Material, Material>()
    const holoMaterial = this.holoMaterial()
    scene.updateMatrixWorld(true)
    scene.traverse((o) => {
      const m = o as Mesh
      if (/^(body|wheel_|door_)/.test(o.name) && !this.parts[o.name]) {
        this.parts[o.name] = o
        if (o.name.startsWith('wheel_')) this.wheels.push(o)
        o.rotation.order = 'YXZ'
      }
      if (!m.isMesh) return
      const source = m.material as MeshStandardMaterial
      if (!swapped.has(source)) swapped.set(source, this.prepare(source))
      m.material = swapped.get(source)!
      const ghost = new Mesh(m.geometry, holoMaterial)
      ghost.matrixAutoUpdate = false
      ghost.matrix.copy(m.matrixWorld)
      this.holo.add(ghost)
    })
    this.holo.visible = false
    this.group.add(this.holo)
    this.wheelRadius = this.wheels[0]?.position.y || 0.34

    this.sign = studentSign()
    this.sign.sign.position.set(0, spec.roof - 0.03, spec.roofZ)
    this.sign.sign.visible = !spec.bike
    this.group.add(this.sign.sign)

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
      if (/LIGT_RED|brakelight|Lanterna|RedGlass|Stoplight/i.test(m.name)) { m.emissive = new Color('#ff1a10'); this.red.push(m) }
      if (/LIGT_BLC/i.test(m.name)) { m.emissive = new Color('#ffeedd'); this.white.push(m) }
      if (m.transparent || m.opacity < 1) m.depthWrite = false
    }
    m.envMapIntensity = 1
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uScan = this.scan
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vScanY;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvScanY = (modelMatrix * vec4(transformed, 1.0)).y;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vScanY; uniform float uScan;')
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vScanY > uScan) discard;')
        .replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb += vec3(0.24, 0.96, 0.69) * 3.0 * smoothstep(0.05, 0.0, uScan - vScanY);')
    }
    m.customProgramCacheKey = () => 'scan'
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

  setPaint(hex: string) {
    for (const p of this.paint) {
      p.color.set(hex)
      const dark = p.color.r + p.color.g + p.color.b < 0.05
      p.metalness = dark ? 0.6 : 0.2
    }
  }

  /** 0 = pure hologram, 1 = solid. */
  setScan(k: number) {
    const top = this.spec.roof + 0.35
    this.scan.value = k >= 1 ? FULL : k * top - 0.02
    this.holo.visible = k < 1
  }

  setDoors(k: number) {
    for (const side of ['l', 'r'] as const) this.parts[`door_${side}`]?.quaternion.slerpQuaternions(SHUT, OPEN[side], k * k * (3 - 2 * k))
  }

  showSign(on: boolean) { this.sign.sign.visible = on && !this.spec.bike }

  update(input: { travel: number; steer: number; lights: number; flare: number; brake: number; time: number }) {
    this.time.value = input.time
    this.spin = (this.spin - input.travel / this.wheelRadius) % (Math.PI * 2)
    for (const w of this.wheels) {
      w.rotation.x = this.spin
      w.rotation.y = w.name.startsWith('wheel_f') ? input.steer : 0
    }
    const red = 0.6 + input.lights * 2.2 + input.brake * 4
    for (const m of this.red) m.emissiveIntensity = red
    for (const m of this.white) m.emissiveIntensity = 0.4 + input.lights * 3
    this.sign.face.emissiveIntensity = 0.12 + input.lights * 0.75
    const view = (sprites: Sprite[], size: number, opacity: number) => {
      for (const s of sprites) { s.scale.setScalar(size); s.material.opacity = opacity; s.visible = opacity > 0.01 }
    }
    view(this.tails, 0.7 + input.brake * 0.7, Math.min(1, input.lights * 0.75 + input.brake * 0.6) * input.flare)
    view(this.heads, 1.5, input.lights * 0.9 * input.flare)
  }

  /** Lamps only glow towards the side they point at. */
  faceLamps(cameraLocalZ: number) {
    for (const s of this.tails) s.visible &&= cameraLocalZ > 0.5
    for (const s of this.heads) s.visible &&= cameraLocalZ < -0.5
  }
}

