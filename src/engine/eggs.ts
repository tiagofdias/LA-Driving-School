import { AdditiveBlending, ConeGeometry, CylinderGeometry, Group, InstancedBufferAttribute, InstancedMesh, PlaneGeometry, ShaderMaterial, TorusGeometry } from 'three'
import { Builder, place } from './build'
import type { P2 } from './map'
import { built } from './materials'
import { corners, type Pose } from './physics'
import { COMMON, END, shared } from './shared'

/** What the visitor reads when something hidden turns up. */
export interface Found { title: string; text: string }
export type Trick = 'gold' | 'sign' | 'party' | 'warp'

/** Corners nobody drives to by accident. The third one stands behind the reception desk. */
const CONES: P2[] = [[42.3, -84.8], [-72.4, -144.4], [63.9, -110], [27.6, -301.4], [-167.6, -607.4], [167.6, 7.6], [10.4, -425.5]]
const KEEP = 'la-driving-school:cones', FLAMES = 90
const KONAMI = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight KeyB KeyA', HOLLYWOOD = [...'HOLLYWOOD'].map((c) => `Key${c}`).join(' ')

/** Small secrets for people who look around. None of them happens during an exam or a lesson. */
export class Eggs {
  readonly group = new Group()
  private readonly cones: InstancedMesh
  private readonly fire: InstancedMesh
  private readonly born: InstancedBufferAttribute
  private readonly found = new Set<number>()
  private readonly typed: string[] = []
  private flame = 0
  private burn = 0
  private drop = 0
  private warped = false
  private spin = 0
  private lastYaw = 0
  private spun = false

  constructor(private readonly show: (found: Found, trick?: Trick) => void) {
    try { for (const i of JSON.parse(localStorage.getItem(KEEP) ?? '[]') as number[]) if (i in CONES) this.found.add(i) } catch { /* Private windows have no storage. The hunt starts over. */ }
    const b = new Builder(), gold = { rough: 0.18, metal: 1, glow: 0.35 }
    b.add(new CylinderGeometry(0.24, 0.24, 0.05, 4).rotateY(Math.PI / 4).translate(0, 0.03, 0), '#f2b824', gold)
    b.add(new CylinderGeometry(0.04, 0.16, 0.72, 20).translate(0, 0.4, 0), '#f2b824', gold)
    b.add(new CylinderGeometry(0.078, 0.11, 0.19, 20, 1, true).translate(0, 0.5, 0), '#fff6d8', { rough: 0.2, glow: 0.8 })
    b.add(new ConeGeometry(0.041, 0.03, 12).translate(0, 0.775, 0), '#f2b824', gold)
    b.add(new TorusGeometry(0.42, 0.015, 6, 32).rotateX(Math.PI / 2).translate(0, 0.04, 0), '#ffd34d', 2)
    this.cones = new InstancedMesh(b.mesh().geometry, built, CONES.length)
    this.cones.castShadow = true

    const quad = new PlaneGeometry(1, 1).translate(0, 0.5, 0)
    this.born = new InstancedBufferAttribute(new Float32Array(FLAMES * 4).fill(-99), 4)
    quad.setAttribute('aFlame', this.born)
    this.fire = new InstancedMesh(quad, new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: shared,
      vertexShader: /* glsl */ `
        ${COMMON} attribute vec4 aFlame; varying vec2 vUv; varying float vAge; varying float vId;
        void main() {
          vUv = uv; vAge = (uTime - aFlame.w) / 2.6; vId = aFlame.x * 7.0 + aFlame.z;
          vec4 v = viewMatrix * vec4(aFlame.x, 0.0, aFlame.z, 1.0);
          v.x += position.x * 0.75; v.xyz += (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz * position.y * 1.15 * (1.0 - vAge * 0.7);
          gl_Position = vAge < 0.0 || vAge > 1.0 ? vec4(2.0) : projectionMatrix * v;
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vUv; varying float vAge; varying float vId;
        void main() {
          float n = texture2D(tNoise, vec2(vUv.x * 0.5 + vId, vUv.y * 0.35 - uTime * 0.9)).r, w = abs(vUv.x - 0.5) * 2.0;
          float k = smoothstep(1.0, 0.15, w + vUv.y * 0.9 - (n - 0.4) * 1.3) * (1.0 - vAge);
          gl_FragColor = vec4(mix(vec3(1.0, 0.22, 0.02), vec3(1.0, 0.85, 0.4), k * (1.0 - vUv.y)) * k * 2.4, 1.0);
          ${END}
        }`,
    }), FLAMES)
    this.fire.frustumCulled = false
    this.fire.renderOrder = 7
    this.group.add(this.cones, this.fire)
    this.draw(0)
  }

  /** Listens for words and old cheat codes. */
  key(code: string) {
    this.typed.push(code)
    if (this.typed.length > 12) this.typed.shift()
    const last = this.typed.join(' ')
    if (last.endsWith(HOLLYWOOD)) this.show({ title: 'Welcome to Hollywood', text: 'The sign on the hill has changed. Type the word again to change it back.' }, 'sign')
    else if (last.endsWith(KONAMI)) this.show({ title: 'Party mode', text: 'Enter the same code again when your eyes hurt.' }, 'party')
    else return
    this.typed.length = 0
  }

  update(dt: number, time: number, car: Pose, mph: number, /** The wheel is held to one side. */ circling: boolean, foot: { x: number; z: number } | null, free: boolean, /** The time machine has better things to do at 88. */ warp = true) {
    this.draw(time)
    this.trail(dt, time, car)
    const turned = Math.atan2(Math.sin(car.yaw - this.lastYaw), Math.cos(car.yaw - this.lastYaw))
    this.lastYaw = car.yaw
    if (!free) { this.spin = 0; return }

    const who = foot ?? car, reach = foot ? 1.3 : 2.4
    CONES.forEach(([x, z], i) => {
      if (this.found.has(i) || Math.hypot(who.x - x, who.z - z) > reach) return
      this.found.add(i)
      try { localStorage.setItem(KEEP, JSON.stringify([...this.found])) } catch { /* see above */ }
      const n = this.found.size, left = CONES.length - n
      if (left) this.show({ title: `Golden cone ${n} of ${CONES.length}`, text: n === 1 ? 'There are six more hidden in the city. Something happens when you have them all.' : left === 1 ? 'Only one to go.' : `${left} are still out there.` })
      else this.show({ title: 'All seven golden cones', text: 'You know this city better than your examiner does. Your car is solid gold now.' }, 'gold')
    })
    if (foot) return

    if (warp && mph >= 88 && !this.warped) {
      this.warped = true
      this.burn = 1.3
      this.show({ title: '88 miles per hour', text: 'It’s another time of day now. Where you’re going, you still need a license.' }, 'warp')
    } else if (mph < 60) this.warped = false

    this.spin = circling ? this.spin + turned : 0
    if (!circling) this.spun = false
    if (Math.abs(this.spin) > Math.PI * 2 && !this.spun) {
      this.spun = true
      this.show({ title: 'That’s a donut', text: 'A full circle, nicely done. Please don’t show this one to your examiner.' })
    }
  }

  private draw(time: number) {
    CONES.forEach(([x, z], i) => this.cones.setMatrixAt(i, this.found.has(i) ? place(0, -9, 0) : place(x, 0.12 + Math.sin(time * 2 + i) * 0.05, z, time * 1.4 + i)))
    this.cones.instanceMatrix.needsUpdate = true
  }

  /** Two lines of fire where the back wheels were. */
  private trail(dt: number, time: number, car: Pose) {
    if (this.burn <= 0) return
    this.burn -= dt
    this.drop -= dt
    if (this.drop > 0) return
    this.drop = 0.03
    const [, , r, l] = corners(car, 0.82, 0, 1.45)
    for (const [x, z] of [r, l]) this.born.setXYZW(this.flame++ % FLAMES, x, 0, z, time)
    this.born.needsUpdate = true
  }
}
