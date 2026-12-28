import { BoxGeometry, ConeGeometry, CylinderGeometry, Euler, InstancedMesh, Matrix4, Quaternion, Vector3 } from 'three'
import { Builder } from './build'
import type { P2 } from './map'
import { built } from './materials'
import { CAR, seenFrom, type Pose } from './physics'

interface Cone { x: number; z: number; vx: number; vz: number; tilt: number; dir: number; down: boolean }
const MOST = 90

/** Traffic cones that fall over and slide when a car touches them. */
export class Cones {
  readonly mesh: InstancedMesh
  readonly list: Cone[] = []
  private readonly m = new Matrix4()
  private readonly q = new Quaternion()
  private readonly e = new Euler(0, 0, 0, 'YXZ')

  constructor() {
    const b = new Builder()
    b.add(new BoxGeometry(0.38, 0.04, 0.38).translate(0, 0.02, 0), '#1d1e20', { rough: 0.9 })
    b.add(new CylinderGeometry(0.035, 0.145, 0.68, 16, 1).translate(0, 0.38, 0), '#ff4d12', { rough: 0.55 })
    b.add(new CylinderGeometry(0.069, 0.1, 0.19, 16, 1, true).translate(0, 0.48, 0), '#f4f4ee', { rough: 0.3, glow: 0.12 })
    b.add(new ConeGeometry(0.036, 0.02, 12).translate(0, 0.73, 0), '#ff4d12')
    this.mesh = new InstancedMesh(b.mesh().geometry, built, MOST)
    this.mesh.castShadow = this.mesh.receiveShadow = true
    this.mesh.frustumCulled = false
    this.mesh.count = 0
  }

  set(places: P2[]) {
    this.list.length = 0
    for (const [x, z] of places.slice(0, MOST)) this.list.push({ x, z, vx: 0, vz: 0, tilt: 0, dir: 0, down: false })
    this.draw()
  }

  /** Returns how many cones the car has just knocked over. */
  update(dt: number, car: Pose, speed: number): number {
    let hits = 0, moved = false
    for (const c of this.list) {
      if (Math.abs(c.x - car.x) < 4 && Math.abs(c.z - car.z) < 4) {
        const [right, ahead] = seenFrom(car, c.x, c.z)
        if (Math.abs(right) < CAR.half + 0.12 && ahead < CAR.front + 0.12 && ahead > -CAR.back - 0.12) {
          if (!c.down) hits++
          const v = speed * 1.15 + Math.sign(speed || 1) * 0.6, side = Math.sign(right || 1) * (0.8 + Math.abs(speed) * 0.16)
          c.vx = -Math.sin(car.yaw) * v + Math.cos(car.yaw) * side
          c.vz = -Math.cos(car.yaw) * v - Math.sin(car.yaw) * side
          c.dir = Math.atan2(c.vx, c.vz)
          c.down = true
        }
      }
      if (!c.down) continue
      const v = Math.hypot(c.vx, c.vz)
      if (v < 0.02 && c.tilt > 1.44) continue
      moved = true
      c.tilt += (1.45 - c.tilt) * Math.min(1, dt * 11)
      const k = Math.max(0, 1 - (5.5 * dt) / Math.max(v, 0.1))
      c.x += c.vx * dt; c.z += c.vz * dt
      c.vx *= k; c.vz *= k
    }
    if (moved) this.draw()
    return hits
  }

  private draw() {
    this.list.forEach((c, i) => {
      this.q.setFromEuler(this.e.set(c.tilt, c.dir, 0))
      this.mesh.setMatrixAt(i, this.m.compose(new Vector3(c.x, c.tilt * 0.08, c.z), this.q, new Vector3(1, 1, 1)))
    })
    this.mesh.count = this.list.length
    this.mesh.instanceMatrix.needsUpdate = true
  }
}
