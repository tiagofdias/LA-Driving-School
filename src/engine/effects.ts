import { BufferAttribute, BufferGeometry, Group, InstancedBufferAttribute, InstancedMesh, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import { corners, type Pose } from './physics'
import { COMMON, END, FOLD_ALONE, shared } from './shared'

const MARKS = 700, PUFFS = 44

/** What tyres leave behind: rubber on the road and smoke above it. */
export class Tyres {
  readonly group = new Group()
  private readonly marks: BufferGeometry
  private readonly smoke: InstancedMesh
  private readonly fade: InstancedBufferAttribute
  private readonly puffs = Array.from({ length: PUFFS }, () => ({ x: 0, y: 0, z: 0, vx: 0, vz: 0, age: 9 }))
  private next = 0
  private puff = 0
  private last: [number, number][] | null = null
  private wait = 0
  private readonly dust = { value: 0 }

  constructor() {
    this.marks = new BufferGeometry()
    this.marks.setAttribute('position', new BufferAttribute(new Float32Array(MARKS * 12), 3))
    const index: number[] = []
    for (let i = 0; i < MARKS; i++) index.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2)
    this.marks.setIndex(index)
    const rubber = new Mesh(this.marks, new ShaderMaterial({
      transparent: true, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, uniforms: shared,
      vertexShader: `${FOLD_ALONE} void main() { gl_Position = projectionMatrix * seen(position); }`,
      fragmentShader: 'void main() { gl_FragColor = vec4(0.008, 0.008, 0.01, 0.5); }',
    }))
    rubber.frustumCulled = false
    rubber.renderOrder = 1
    const quad = new PlaneGeometry(1, 1)
    this.fade = new InstancedBufferAttribute(new Float32Array(PUFFS * 4), 4)
    quad.setAttribute('aPuff', this.fade)
    this.smoke = new InstancedMesh(quad, new ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { ...shared, uDust: this.dust },
      vertexShader: /* glsl */ `
        ${FOLD_ALONE} attribute vec4 aPuff; varying vec2 vUv; varying float vAge; varying vec3 vW;
        void main() { vUv = uv - 0.5; vAge = aPuff.w; vW = aPuff.xyz; vec4 v = seen(aPuff.xyz); v.xy += position.xy * (0.7 + aPuff.w * 2.4); gl_Position = aPuff.w >= 1.0 ? vec4(2.0) : projectionMatrix * v; }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying float vAge; varying vec3 vW; uniform float uDust;
        void main() {
          float r = length(vUv) * 2.0, n = texture2D(tNoise, vUv * 0.35 + vW.xz * 0.2 + vAge * 0.05).r;
          vec3 c = mix(uMid, uHorizon, 0.5) * 0.6 + uSun * uSunPower * 0.12 + vec3(1.0, 0.75, 0.5) * uNight * 0.12;
          c = mix(c, vec3(0.62, 0.42, 0.26) * (0.35 + 0.14 * uSunPower), uDust);
          gl_FragColor = vec4(haze(c, vW), smoothstep(1.0, 0.1, r + n * 0.35) * (1.0 - vAge) * smoothstep(0.0, 0.08, vAge) * 0.42);
          ${END}
        }`,
    }), PUFFS)
    this.smoke.frustumCulled = false
    this.smoke.renderOrder = 8
    for (let i = 0; i < PUFFS; i++) this.fade.setW(i, 1)
    this.group.add(rubber, this.smoke)
  }

  /** `dust` is for ground without asphalt: smoke, but no rubber. */
  update(dt: number, pose: Pose, slip: number, dust = false) {
    const [, , r, l] = corners(pose, 0.82, 0, 1.45)
    this.dust.value = dust ? 1 : 0
    if (slip > 0.15) {
      if (this.last && !dust) {
        const p = this.marks.getAttribute('position') as BufferAttribute, w = 0.11
        const cx = Math.cos(pose.yaw) * w, cz = -Math.sin(pose.yaw) * w
        ;[l, r].forEach(([x, z], i) => {
          const [ox, oz] = this.last![i]
          p.array.set([ox - cx, 0.012, oz - cz, ox + cx, 0.012, oz + cz, x - cx, 0.012, z - cz, x + cx, 0.012, z + cz], this.next * 12)
          this.next = (this.next + 1) % MARKS
        })
        p.needsUpdate = true
      }
      this.last = [[l[0], l[1]], [r[0], r[1]]]
      this.wait -= dt
      if (slip > 0.35 && this.wait <= 0) {
        this.wait = 0.045
        const at = this.puff % 2 ? l : r
        Object.assign(this.puffs[this.puff % PUFFS], { x: at[0], y: 0.25, z: at[1], vx: (Math.random() - 0.5) * 0.9, vz: (Math.random() - 0.5) * 0.9, age: 0 })
        this.puff++
      }
    } else this.last = null
    this.puffs.forEach((q, i) => {
      if (q.age >= 1) return
      q.age = Math.min(1, q.age + dt / 1.3)
      q.x += q.vx * dt; q.y += dt * 0.8; q.z += q.vz * dt
      this.fade.setXYZW(i, q.x, q.y, q.z, q.age)
      this.fade.needsUpdate = true
    })
  }
}
