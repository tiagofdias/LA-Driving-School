import { Color, Group, IcosahedronGeometry, InstancedMesh, Mesh, MeshStandardMaterial, Object3D, PlaneGeometry, Vector3 } from 'three'
import { world } from './materials'

/** Seconds from the moment the car stands still until the examiner sits up straight again. */
export const SICK = { from: 2.4, to: 7.4, end: 9 }
const rise = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k) }

/** What the examiner's body does at that moment. All from 0 to 1. */
export interface Nausea {
  /** A hand in front of the mouth. */
  gag: number
  /** Out of the window. */
  out: number
  /** The window, 1 is all the way down. */
  pane: number
  heave: number
  flow: number
}
export function nausea(t: number): Nausea {
  const busy = rise(t, SICK.from - 0.25, SICK.from) * (1 - rise(t, SICK.to - 0.3, SICK.to)), wave = Math.max(0, Math.sin((t - SICK.from) * 4.4)) ** 0.7
  return {
    gag: rise(t, 0.25, 0.8) * (1 - rise(t, 1.3, 1.8)), pane: rise(t, 0.6, 1.4) * (1 - rise(t, SICK.end - 0.2, SICK.end + 0.8)),
    out: rise(t, 1.3, 2.25) * (1 - rise(t, SICK.to + 0.4, SICK.end - 0.1)), heave: busy * wave, flow: busy * (0.45 + 0.55 * wave),
  }
}

const DROPS = 420, FALL = 9.8, dummy = new Object3D(), ahead = new Vector3(), Z = new Vector3(0, 0, 1)
const MENU = ['#b3a24a', '#b0a047', '#b6a54e', '#aea149', '#b98f3e', '#a19a43'].map((c) => new Color(c))

/** Breakfast, on its way to the street and once it is there. */
export class Sick {
  readonly group = new Group()
  private readonly drops: InstancedMesh
  private readonly list = Array.from({ length: DROPS }, () => ({ at: new Vector3(), v: new Vector3(), size: 0, live: false, small: false }))
  private readonly puddle: Mesh
  private readonly size = { value: 0 }
  private next = 0
  private due = 0
  private moving = false

  constructor() {
    this.drops = new InstancedMesh(new IcosahedronGeometry(1, 1), world(new MeshStandardMaterial({ roughness: 0.28 }), 'sick'), DROPS)
    this.drops.frustumCulled = false
    this.drops.castShadow = true
    this.drops.visible = false
    for (let i = 0; i < DROPS; i++) { this.drops.setColorAt(i, MENU[i % 17 === 0 ? 4 : i % 13 === 0 ? 5 : i % 4]); this.hide(i) }
    this.puddle = new Mesh(new PlaneGeometry(1.5, 1.5).rotateX(-Math.PI / 2), world(new MeshStandardMaterial({ roughness: 0.22, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'puddle', {
      uniforms: { uSize: this.size }, both: 'varying vec2 vP;', vertex: 'vP = position.xz;', head: 'uniform float uSize;',
      albedo: /* glsl */ `
        float a = atan(vP.y, vP.x), r = length(vP * vec2(1.0, 0.82));
        float edge = uSize * (0.44 + 0.07 * sin(a * 3.0 + 1.0) + 0.05 * sin(a * 5.0 + 4.0) + 0.035 * sin(a * 11.0) + 0.02 * sin(a * 17.0 + 2.0)) - r;
        // What splashed further
        for (float i = 0.0; i < 9.0; i++) {
          float w = i * 2.4, d = uSize * (0.52 + 0.17 * fract(i * 0.618));
          edge = max(edge, uSize * (0.022 + 0.035 * fract(i * 0.37)) - length(vP - d * vec2(cos(w), sin(w))));
        }
        vec3 soft = texture2D(tNoise, vP * 0.35 + 0.3).rgb;
        float bits = texture2D(tNoise, vP * 0.9 + 0.7).r;
        diffuseColor.rgb = mix(vec3(0.5, 0.4, 0.09), vec3(0.4, 0.34, 0.075), smoothstep(0.35, 0.65, soft.r));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.21, 0.04), smoothstep(0.62, 0.66, bits));
        // Thicker in the middle than along the edge
        diffuseColor.rgb *= 0.72 + 0.28 * smoothstep(0.0, 0.07, edge);
        diffuseColor.a = smoothstep(0.0, 0.012, edge) * 0.96;`,
    }))
    this.puddle.renderOrder = 2
    this.puddle.receiveShadow = true
    this.puddle.visible = false
    this.group.add(this.drops, this.puddle)
  }

  private hide(i: number) { dummy.scale.setScalar(0); dummy.position.set(0, -5, 0); dummy.updateMatrix(); this.drops.setMatrixAt(i, dummy.matrix) }

  /** The street is clean again. */
  clear() {
    this.size.value = 0
    this.puddle.visible = false
    this.list.forEach((d, i) => { if (d.live) this.hide(i); d.live = false })
    this.drops.instanceMatrix.needsUpdate = true
  }

  private add(at: Vector3, v: Vector3, size: number, small: boolean) {
    const d = this.list[this.next]
    this.next = (this.next + 1) % DROPS
    d.at.copy(at)
    d.v.copy(v)
    d.size = size
    d.live = true
    d.small = small
  }

  update(dt: number, flow: number, mouth: Vector3, face: Vector3) {
    this.due = flow > 0.02 ? this.due + dt * 430 * flow : 0
    const jitter = (k: number) => (Math.random() - 0.5) * k
    while (this.due > 1) {
      this.due--
      const late = this.due / flow / 430 % dt, push = 0.9 + flow * 1.1
      ahead.set(face.x * push + jitter(0.16), face.y * push + jitter(0.12), face.z * push + jitter(0.16))
      ahead.y -= FALL * late
      this.add(dummy.position.copy(mouth).addScaledVector(ahead, late), ahead, 0.008 + Math.random() ** 2 * 0.013, false)
    }
    let live = false
    this.list.forEach((d, i) => {
      if (!d.live) return
      live = true
      d.v.y -= FALL * dt
      d.at.addScaledVector(d.v, dt)
      if (d.at.y < 0.015) {
        d.live = false
        this.hide(i)
        if (d.small) return
        // The first drop decides where the puddle is
        if (!this.puddle.visible) { this.puddle.visible = true; this.puddle.position.set(d.at.x, 0.014, d.at.z); this.puddle.rotation.y = Math.random() * 6 }
        this.size.value += (1 - this.size.value) * 0.0021
        if (Math.random() < 0.16) this.add(d.at.setY(0.02), ahead.set(jitter(1.5), 0.5 + Math.random() * 0.9, jitter(1.5)), d.size * 0.45, true)
        return
      }
      // Drawn out along the way they fall, so that they run together
      const speed = d.v.length()
      dummy.position.copy(d.at)
      dummy.quaternion.setFromUnitVectors(Z, ahead.copy(d.v).divideScalar(speed))
      dummy.scale.set(d.size, d.size, d.size * (1 + speed * (d.small ? 0.2 : 1.3)))
      dummy.updateMatrix()
      this.drops.setMatrixAt(i, dummy.matrix)
    })
    if (live || this.moving) this.drops.instanceMatrix.needsUpdate = true
    this.moving = this.drops.visible = live
  }
}
