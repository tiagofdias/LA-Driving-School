import { BufferAttribute, BufferGeometry, type DirectionalLight, Group, InstancedMesh, type InterleavedBufferAttribute, Mesh, type Object3D, PlaneGeometry, type Scene, SkinnedMesh } from 'three'
import { Adventure, ease, type Host, type Now } from './adventure'
import { angleAt, bend, OVERHEAD, under } from './bend'
import { Builder, canvas, fitText, printed } from './build'
import { BLOCK_X } from './map'
import type { Drive, Pose } from './physics'
import type { Shot } from './quake'
import type { Numbers, Sliced, Whole } from './slices.worker'

/** The corner of Broadway and 8th Street, where nobody should turn backwards. */
const CORNER = { x: 0, z: 0, near: 24 }, SIGN = { x: 12.2, z: -33 }
const CURL = 9.4, FALL = 5.2, UNCURL = 6.4, EDGE = -598
const BEFORE: Pose = { x: 1.85, z: -30, yaw: 0 }

function warning() {
  const g = new Group(), b = new Builder()
  b.rod(0, 0, -0.07, 0.04, 3.1, '#8c9094')
  b.box(-0.46, 0.46, 1.95, 3.15, -0.02, 0.02, '#d9dce0')
  const face = new Mesh(new PlaneGeometry(0.88, 1.16).translate(0, 2.55, 0.026), printed(canvas(528, 696, (c) => {
    c.textAlign = 'center'; c.fillStyle = '#f4f4ee'; c.fillRect(0, 0, 528, 696)
    c.strokeStyle = '#16181c'; c.lineWidth = 12; c.beginPath(); c.roundRect(20, 20, 488, 656, 34); c.stroke()
    c.fillStyle = '#16181c'; fitText(c, 'NO', 264, 170, 420, 150, 800); fitText(c, 'TURNS IN', 264, 300, 420, 100, 800); fitText(c, 'REVERSE', 264, 420, 420, 104, 800)
    c.fillStyle = '#b3261e'; fitText(c, 'The city folds', 264, 560, 420, 66, 700)
  }), 0.8))
  g.add(b.mesh(), face)
  g.position.set(SIGN.x, 0.14, SIGN.z)
  g.rotation.y = -0.12
  return g
}

const raw = (a: BufferAttribute | InterleavedBufferAttribute) => ('data' in a && 'offset' in a
  ? { from: a.data.array as Numbers, step: a.data.stride, at: a.offset, size: a.itemSize, normalized: a.normalized } : { from: (a as BufferAttribute).array as Numbers, step: a.itemSize, at: 0, size: a.itemSize, normalized: a.normalized })

/**
 * Somebody turned the corner backwards, and Broadway curls up into the sky with everything on it.
 * The way out leads up the wall, over the top, and down again without a road.
 */
export class Fold extends Adventure {
  private phase: 'curl' | 'drive' | 'fall' | 'back' | null = null
  private t = 0
  private turned = 0
  private yaw = 0
  private said = 0
  /** Seconds of the look from outside, halfway up. */
  private crane = 0
  private thud = false
  private from: Pose = BEFORE
  /** What still has to be cut into slices before it can bend. */
  private work: Mesh[] | null = null
  /** Shapes in slices, and the ones they stand in for while the city is folded. */
  private readonly cuts: [Mesh, BufferGeometry, BufferGeometry][] = []
  private shown = 0
  private readonly culled: Object3D[] = []
  private readonly sign = warning()

  constructor(private readonly scene: Scene, private readonly sky: Object3D, private readonly sun: DirectionalLight) {
    super()
    this.group.add(this.sign)
  }
  /**
   * What stands on the ceiling is not where the camera would look for it, so the picture is drawn without leaving
   * anything out. The shadows are drawn after the list for the picture is made, and still leave out what is far away.
   */
  private everything(on: boolean) {
    const { scene, culled } = this, { shadow } = this.sun, all = (v: boolean) => { for (const o of culled) o.frustumCulled = v }
    if (!on) {
      for (const [m, whole] of this.cuts) m.geometry = whole
      this.shown = 0
      all(true)
      culled.length = 0
      scene.onBeforeRender = () => {}
      delete (shadow as { getFrameExtents?: unknown }).getFrameExtents
      return
    }
    scene.traverse((o) => { if (o.frustumCulled) culled.push(o) })
    scene.onBeforeRender = () => all(false)
    const extents = shadow.getFrameExtents
    shadow.getFrameExtents = () => { all(true); return extents.call(shadow) }
  }

  present() {
    this.sign.visible = !this.phase
    // They look the same until something bends, so they can move in one after the other
    if (this.phase) for (let i = 0; i < 12 && this.shown < this.cuts.length; i++) { const [m, , slices] = this.cuts[this.shown++]; m.geometry = slices }
  }
  /** Long walls and roads get their slices as soon as somebody looks like turning backwards. */
  private prepare() {
    if (this.work) return
    const work: Mesh[] = this.work = [], open = new Map<number, Mesh>()
    this.scene.traverse((o) => { if (o instanceof Mesh && !(o instanceof SkinnedMesh) && !(o instanceof InstancedMesh) && o !== this.sky) work.push(o) })
    const cutter = new Worker(new URL('./slices.worker.ts', import.meta.url), { type: 'module' })
    let id = 0
    const send = () => {
      for (let m = work.pop(); m; m = work.pop()) {
        const g = m.geometry as BufferGeometry, P = g.getAttribute('position')
        if (!g.index && P.count > 200000) continue
        m.updateWorldMatrix(true, false)
        // Whatever reaches for miles is far away, and coarse slices do
        g.computeBoundingBox()
        const box = g.boundingBox!, wide = box.max.x - box.min.x > 1500 && box.max.y - box.min.y > 30, names = ['position', ...Object.keys(g.attributes).filter((n) => n !== 'position')]
        open.set(++id, m)
        const whole: Whole = { id, parts: names.map((n) => raw(g.getAttribute(n))), index: (g.index?.array ?? null) as Whole['index'], count: P.count, groups: g.groups, world: m.matrixWorld.elements, gap: wide ? 40 : 6, long: wide ? 60 : 9 }
        cutter.postMessage(whole)
        return
      }
      if (!open.size) cutter.terminate()
    }
    cutter.onmessage = ({ data: { id, cut } }: MessageEvent<Sliced>) => {
      const m = open.get(id)!, g = m.geometry as BufferGeometry
      open.delete(id)
      if (cut) {
        const out = new BufferGeometry()
        ;['position', ...Object.keys(g.attributes).filter((n) => n !== 'position')].forEach((n, i) => out.setAttribute(n, new BufferAttribute(cut.parts[i], g.getAttribute(n).itemSize, g.getAttribute(n).normalized)))
        out.setIndex(new BufferAttribute(cut.index, 1))
        for (const p of cut.groups) out.addGroup(p.start, p.count, p.materialIndex)
        out.boundingBox = g.boundingBox
        out.boundingSphere = g.boundingSphere
        Object.assign(out.userData, g.userData)
        this.cuts.push([m, g, out])
      }
      send()
    }
    // One in the works and one waiting, so that copying never takes long
    send()
    send()
  }

  watch(_dt: number, d: Drive) {
    const { x, z, yaw } = d.pose, turn = Math.atan2(Math.sin(yaw - this.yaw), Math.cos(yaw - this.yaw))
    this.yaw = yaw
    if (Math.abs(this.turned) > 0.2) this.prepare()
    if (d.speed > 0.8 || Math.hypot(x - CORNER.x, z - CORNER.z) > CORNER.near) this.turned = 0
    else if (d.speed < -0.5) this.turned += turn
    return Math.abs(this.turned) > 1.15
  }

  begin(host: Host) {
    this.prepare()
    this.phase = 'curl'
    this.t = this.crane = this.said = this.turned = 0
    this.thud = false
    this.from = { ...host.drive.pose }
    this.holds = true
    host.evacuate()
    host.film(true)
    this.everything(true)
  }

  /** Turns the world, so that the street under the car is down. */
  private tilt(k: number, z: number) {
    this.sky.rotation.x = -bend(k, z)
  }

  update(dt: number, _now: Now, host: Host) {
    const before = this.t, d = host.drive
    this.t += dt
    const { t } = this
    if (this.phase === 'curl') {
      if (before < 2.4) host.shake(0.1 + t * 0.16)
      if (before < 2.4 && t >= 2.4) { d.place(BEFORE); host.bang(5) }
      if (t >= 2.4) host.shake(0.32 * (1 - ease((t - 7.4) / 1.6)))
      this.hum = ease(t / 2) * (1 - ease((t - 7) / 2)) * 0.8
      this.tilt(ease((t - 2.4) / (CURL - 3.4)), d.pose.z)
      if (t > CURL) {
        this.phase = 'drive'
        this.t = this.hum = 0
        this.holds = false
        host.film(false)
        host.tell('The city folded', 'You turned the wrong way around the wrong corner. The only way out is up.', 7)
        host.hint('Drive north, up the street')
      }
      return
    }
    if (this.phase === 'drive') {
      const { z } = d.pose, turn = angleAt(z, 1)
      this.tilt(1, z)
      this.gaze = ease(t / 2.5) * (1 - ease((-z - 540) / 50))
      if (this.said < 1 && turn > 0.75) { this.said = 1; host.tell('You are on a wall now', 'Parking up here is free. Nobody has ever found the car again.', 6); host.hint('Keep going, the tires hold') }
      if (turn > 1.45) this.crane += dt
      if (this.said < 2 && turn > 2.3) { this.said = 2; host.tell('That is downtown above you', 'Or below you. Your examiner has stopped writing.', 6); host.hint('Drive to 5th Street, at the end of the ceiling') }
      if (z < EDGE) this.drop(host)
      return
    }
    if (this.phase === 'fall') {
      const k = Math.min(1, t / FALL), at = { ...this.from }
      this.y = Math.max(0, OVERHEAD * (1 - k * k * (0.55 + 0.45 * k)))
      this.roll = Math.PI * (1 - ease(k * 1.12))
      this.pitch = Math.sin(k * Math.PI) * 0.5
      this.hum = k * 0.7
      d.place(at)
      this.tilt(1, at.z)
      if (k > 0.8) host.shake((k - 0.8) * 2)
      if (k >= 1) { this.phase = 'back'; this.t = this.hum = this.y = this.roll = this.pitch = 0; host.bang(9); host.shake(1) }
      return
    }
    if (this.phase === 'back') {
      // One bounce on the springs, and the city lies down again
      const b = Math.min(1, t / 0.62)
      this.y = 1.1 * 4 * b * (1 - b)
      if (!this.thud && b >= 1) { this.thud = true; host.bang(4); host.shake(0.6) }
      this.pitch = Math.sin(b * Math.PI) * 0.1
      this.tilt(1 - ease((t - 0.9) / (UNCURL - 2)), d.pose.z)
      if (t > 0.9 && t < UNCURL - 1.2) host.shake(0.2)
      if (t > UNCURL) {
        host.over()
        host.tell('Gravity is back', 'You fell off the top of Broadway and landed in your lane. That is a pass. Next time, turn around like everybody else.', 10)
      }
    }
  }
  /** The road ends, and straight above is the road. */
  private drop(host: Host) {
    const d = host.drive, avenue = Math.max(-1, Math.min(1, Math.round(d.pose.x / BLOCK_X))) * BLOCK_X
    this.phase = 'fall'
    this.t = this.gaze = 0
    this.holds = this.own = true
    this.from = { x: avenue - 1.9, z: under(d.pose.z), yaw: Math.PI }
    host.hint(null)
    host.film(true)
    d.place(this.from)
    this.y = OVERHEAD
    this.roll = Math.PI
  }

  shot(pose: Pose, tall: boolean): Shot | null {
    const { t, from } = this, wide = tall ? 1.35 : 1
    if (this.phase === 'curl') {
      if (t < 2.4) { const s = Math.sin(from.yaw), c = Math.cos(from.yaw), x = 3.1 * wide, z = -4.4 * wide; return { eye: [from.x + c * x + s * z, 0.7, from.z - s * x + c * z], look: [from.x, 0.9 + t * 0.15, from.z], fov: tall ? 62 : 46 } }
      const up = ease((t - 3) / 3.6), down = ease((t - 7.4) / 1.8)
      return { eye: [pose.x + 1.5 * (1 - down), 2.6 - up * 1.3 * (1 - down), pose.z + 9.5 * wide - down * 1.5], look: [pose.x * (1 - up), 1.6 + up * 21 * (1 - down), pose.z - 30], fov: (tall ? 84 : 66) + up * 12 * (1 - down) }
    }
    if (this.phase === 'drive' && this.crane > 0 && this.crane < 3.4) return { eye: [pose.x + 12 * wide, 30 + this.crane * 4, pose.z + 34 * wide], look: [pose.x - 2, 4, pose.z - 22], fov: tall ? 86 : 74 }
    if (this.phase === 'fall') return t < FALL * 0.68
      ? { eye: [pose.x + 5.4 * wide, this.y + 4.2 - t * 1.4, pose.z + 6.4 * wide], look: [pose.x, this.y - t * 1.1, pose.z], fov: tall ? 88 : 76 }
      : { eye: [pose.x - 5.5 * wide, 1.1, pose.z + 9 * wide], look: [pose.x, Math.max(1, this.y * 0.96), pose.z - 1], fov: tall ? 84 : 70 }
    if (this.phase === 'back') return { eye: [pose.x - 5.5 * wide + ease(t / 3) * 2, 1.1 + ease(t / 4) * 1.4, pose.z + 9 * wide], look: [pose.x + ease((t - 0.6) / 2) * 2, 1 + ease((t - 0.7) / 1.4) * 9 * (1 - ease((t - 3.4) / 2.4)), pose.z - 1 - ease((t - 0.6) / 1.5) * 20], fov: tall ? 84 : 70 }
    return null
  }

  override reset() {
    super.reset()
    this.phase = null
    this.turned = 0
    if (this.culled.length) { this.tilt(0, 0); this.everything(false) }
  }
}
