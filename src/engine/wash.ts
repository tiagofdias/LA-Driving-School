import { CircleGeometry, Group, Mesh, PlaneGeometry } from 'three'
import { Blast } from './blast'
import { Builder, canvas, fitText, printed, seeded } from './build'
import { washBoard } from './room'
import { Drops } from './water'

/** The east end of 7th Street, one corner north of the school. */
export const WASH = { x: 174.55, z: -200 }
const TEAL = '#0f8f8a', CREAM = '#f4efe4', YELLOW = '#ffc72c'

/** A car wash in a wall. It has seen a lot of cars go in. */
export class Wash {
  readonly group = new Group()
  /** 0 to 1, how hot the water is. 0.3 is normal. */
  heat = 0.3
  /** 0 to 1, how much foam comes out. */
  foam = 0
  private readonly bubbles = new Drops(1)
  private readonly spray = new Drops(0)
  private readonly steam = new Blast(90)
  private readonly strips: Mesh[] = []
  private readonly brushes: Mesh[] = []
  private readonly needle: Mesh
  private readonly rand = seeded(9)
  private due = 0
  /** 0 to 1, how far a car pushes the strips in. */
  push = 0

  constructor() {
    const { x, z } = WASH, b = new Builder(), gloss = { rough: 0.35 }
    for (const e of [-1, 1]) {
      b.box(x - 1.1, x + 0.4, 0.13, 4.8, z + e * 4.35 - 0.75, z + e * 4.35 + 0.75, TEAL, gloss)
      b.box(x - 1.25, x - 0.2, 0.13, 5, z + e * 5.2 - 0.32, z + e * 5.2 + 0.32, CREAM, gloss)
      b.box(x - 1.16, x + 0.4, 1.1, 1.5, z + e * 4.35 - 0.8, z + e * 4.35 + 0.8, YELLOW, gloss)
      // Lamps on both sides, one above the other
      for (let i = 0; i < 5; i++) b.box(x - 1.32, x - 1.24, 1 + i * 0.75, 1.42 + i * 0.75, z + e * 5.2 - 0.16, z + e * 5.2 + 0.16, i % 2 ? '#ffd873' : '#bff4ff', 2.2)
    }
    b.box(x - 1.25, x + 0.4, 4.5, 6.3, z - 5.5, z + 5.5, CREAM, gloss); b.box(x - 1.4, x + 0.4, 6.3, 6.55, z - 5.7, z + 5.7, TEAL, gloss); b.box(x - 1.3, x - 1.2, 4.42, 4.56, z - 5.4, z + 5.4, YELLOW, gloss)
    b.box(x - 1, x - 0.2, 4.28, 4.42, z - 3.5, z + 3.5, '#eafcff', 2)
    // The pavement goes down to the street here
    b.box(x - 3.4, x, 0.13, 0.155, z - 3.6, z + 3.6, '#5b5955', { rough: 0.9 })
    for (const e of [-1, 1]) b.box(x - 3.3, x - 0.6, 0.155, 0.165, z + e * 1.25 - 0.09, z + e * 1.25 + 0.09, '#e9e4d6', { rough: 0.8 })
    // The dial stands on the roof, where nobody looks
    b.beam([x - 0.6, 6.5, z], [x - 0.6, 7.1, z], 0.12, '#3a3d42', { metal: 0.7 }, 12); b.beam([x - 0.75, 8.3, z], [x - 0.35, 8.3, z], 1.42, TEAL, gloss, 40); b.beam([x - 0.79, 8.3, z], [x - 0.74, 8.3, z], 1.3, '#e9ecee', { metal: 0.8, rough: 0.25 }, 40)
    this.group.add(b.mesh())

    const hole = new Mesh(new PlaneGeometry(7.4, 4.5), printed(canvas(740, 450, (c) => {
      c.fillStyle = '#04090b'; c.fillRect(0, 0, 740, 450)
      for (let i = 0; i < 11; i++) {
        const k = 1 / (1 + i * 0.42), X = (u: number) => 370 + u * 370 * k, Y = (h: number) => 300 + h * 300 * k, l = 0.75 * k
        c.fillStyle = `rgb(${8 * l | 0},${62 * l | 0},${66 * l | 0})`; c.fillRect(X(-1), Y(-1), X(1) - X(-1), Y(0.5) - Y(-1))
        c.fillStyle = `rgba(210,250,255,${0.75 * l})`; c.fillRect(X(-0.8), Y(-0.94), X(0.8) - X(-0.8), 9 * k)
        c.fillStyle = `rgb(${40 * l | 0},${60 * l | 0},${64 * l | 0})`; c.beginPath(); c.moveTo(X(-1), Y(0.5)); c.lineTo(X(1), Y(0.5)); c.lineTo(X(0.72), Y(0.36)); c.lineTo(X(-0.72), Y(0.36)); c.fill()
        if (i % 2) for (const e of [-1, 1]) { c.fillStyle = i % 4 === 1 ? `rgba(208,58,48,${l})` : `rgba(48,98,190,${l})`; c.beginPath(); c.ellipse(X(e * 0.86), Y(-0.2), 52 * k, 200 * k, 0, 0, 7); c.fill() }
      }
    }), 0.55))
    hole.material.metalness = 1
    hole.rotation.y = -Math.PI / 2; hole.position.set(x - 0.02, 2.38, z)
    const board = new Mesh(new PlaneGeometry(6.4, 1.6), printed(washBoard(false), 0.55))
    board.rotation.y = -Math.PI / 2; board.position.set(x - 1.27, 5.42, z)
    const dial = new Mesh(new CircleGeometry(1.24, 48), printed(canvas(512, 512, (c) => {
      c.fillStyle = '#fbf9f2'; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill()
      const at = (k: number) => Math.PI * (0.85 + 1.3 * k), arc = (a: number, b: number, tint: string) => { c.strokeStyle = tint; c.lineWidth = 34; c.beginPath(); c.arc(256, 256, 196, at(a), at(b)); c.stroke() }
      arc(0, 0.4, '#2f9fd0'); arc(0.4, 0.68, YELLOW); arc(0.68, 1, '#d8301f')
      c.strokeStyle = '#20242c'; c.lineWidth = 5; for (let i = 0; i <= 12; i++) { const a = at(i / 12); c.beginPath(); c.moveTo(256 + Math.cos(a) * 176, 256 + Math.sin(a) * 176); c.lineTo(256 + Math.cos(a) * (i % 3 ? 158 : 144), 256 + Math.sin(a) * (i % 3 ? 158 : 144)); c.stroke() }
      c.fillStyle = '#20242c'; c.textAlign = 'center'; fitText(c, 'Water', 256, 352, 200, 48, 800); fitText(c, 'Red shrinks', 256, 400, 260, 40, 600)
    }), 0.5))
    dial.rotation.y = -Math.PI / 2; dial.position.set(x - 0.8, 8.3, z)
    const hand = new Builder(); hand.box(-0.045, 0.045, -0.2, 0.92, 0, 0.03, '#c4261c', 0.4); hand.beam([0, 0, 0], [0, 0, 0.05], 0.12, '#20242c', {}, 16)
    this.needle = hand.mesh(); this.needle.rotation.order = 'YXZ'; this.needle.rotation.y = -Math.PI / 2; this.needle.position.set(x - 0.83, 8.3, z)
    this.group.add(hole, board, dial, this.needle)

    // Strips of cloth hang in the way, in the colors of the house
    for (let i = 0; i < 15; i++) {
      const s = new Builder(); s.box(-0.02, 0.02, -3.7 + (i % 3) * 0.18, 0, -0.2, 0.2, [TEAL, CREAM, YELLOW][i % 3], { rough: 0.95 })
      const m = s.mesh(); m.position.set(x - 0.55 - (i % 2) * 0.12, 4.4, z - 3.15 + i * 0.45)
      this.strips.push(m); this.group.add(m)
    }
    // Two brushes as high as a truck
    for (const e of [-1, 1]) {
      const s = new Builder()
      s.beam([0, 0.2, 0], [0, 4.3, 0], 0.09, '#b9bdc1', { metal: 0.8 }, 10)
      for (let i = 0; i < 420; i++) { const a = this.rand() * 6.283, y = 0.35 + (i / 420) * 3.8, r = 0.6 + this.rand() * 0.12; s.beam([Math.cos(a) * 0.08, y, Math.sin(a) * 0.08], [Math.cos(a) * r, y - 0.06 - this.rand() * 0.1, Math.sin(a) * r], 0.02, i % 7 ? (e < 0 ? '#d23a30' : '#2f62bd') : CREAM, { rough: 0.95 }, 3) }
      const m = s.mesh(); m.position.set(x - 1.75, 0.1, z + e * 3.9)
      this.brushes.push(m); this.group.add(m)
    }
    this.group.add(this.bubbles.points, this.spray.points, this.steam.mesh)
  }

  update(dt: number, time: number) {
    const { x, z } = WASH, { rand } = this
    this.needle.rotation.z = Math.PI * (0.65 - 1.3 * Math.min(1, this.heat + 0.015 * Math.sin(time * 23) * (0.3 + this.heat)))
    this.brushes.forEach((b, i) => { b.rotation.y += dt * (i ? -1 : 1) * (2.2 + this.foam * 9) })
    this.strips.forEach((s, i) => { const near = Math.abs(i - 7) < 3.2 ? 1 : 0; s.rotation.z = 0.05 * Math.sin(time * 1.7 + i) * (1 + this.foam * 3) + this.push * near * (1 + 0.15 * Math.sin(i * 7)) })
    // A bubble now and then, and a flood of them when it gets going
    this.due += dt * (3 + this.foam * 190)
    while (this.due > 1) {
      this.due--
      const u = (rand() - 0.5) * 6.2, v = 1 + this.foam * 5
      this.bubbles.add(x - 1.2 - rand(), 0.4 + rand() * (0.6 + 3 * this.foam), z + u, -(0.3 + rand()) * v, 0.5 + rand() * 1.4, (rand() - 0.5) * 1.6, 0.06 + rand() * (0.12 + 0.24 * this.foam), 1.6 + rand() * 1.6)
      if (this.foam > 0.2 && rand() < 0.3) this.spray.add(x - 0.8, 1 + rand() * 3, z + u, -3 - rand() * 6, 1 + rand() * 3, (rand() - 0.5) * 5, 0.2 + rand() * 0.3, 0.7)
      if (this.foam > 0.35 && rand() < 0.1) this.steam.puff(x - 0.7, 0.6 + rand() * 3.4, z + u, [-1.5 - rand() * 3, 0.8 + rand() * 1.4, (rand() - 0.5) * 2], 2.2 + rand() * 1.4, 1.4 + rand(), 0)
    }
    this.bubbles.update(dt, time, 14)
    this.spray.update(dt, time, 0)
    this.steam.update(dt)
  }
  calm() { this.heat = 0.3; this.foam = this.push = this.due = 0; this.bubbles.clear(); this.spray.clear(); this.steam.clear() }
}
