import { CanvasTexture, Group, Sprite, SpriteMaterial, SRGBColorSpace } from 'three'
import type { Vector3 } from 'three'

const COUNT = 5, LIFE = 2.6
/** Letters that drift out of the window next to someone who sleeps. */
export class Snore {
  readonly group = new Group()
  private readonly list: { s: Sprite; age: number; x: number }[] = []
  private due = 0
  private next = 0
  constructor() {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    g.font = '900 118px "Overpass Variable", Overpass, sans-serif'
    g.textAlign = 'center'; g.lineJoin = 'round'
    g.lineWidth = 16; g.strokeStyle = '#141414'; g.strokeText('Z', 64, 106)
    g.fillStyle = '#ffd34d'; g.fillText('Z', 64, 106)
    const map = new CanvasTexture(c)
    map.colorSpace = SRGBColorSpace
    for (let i = 0; i < COUNT; i++) {
      const s = new Sprite(new SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0, toneMapped: false }))
      s.renderOrder = 9
      s.visible = false
      this.group.add(s)
      this.list.push({ s, age: LIFE, x: 0 })
    }
  }
  /** `from` is beside the window. `deep` is how soundly they sleep. */
  update(dt: number, from: Vector3 | null, deep: number) {
    if (from && deep > 0.6) {
      this.due -= dt
      if (this.due <= 0) {
        this.due = 0.75
        const n = this.list[this.next++ % COUNT]
        n.age = 0
        n.x = Math.random() * 6
        n.s.position.copy(from)
      }
    } else this.due = 0
    for (const n of this.list) {
      n.age += dt
      const k = n.age / LIFE
      n.s.visible = k < 1
      if (k >= 1) continue
      // They stay with the car at first, then the wind has them
      if (from) { n.s.position.x += (from.x - n.s.position.x) * Math.min(1, dt * 7 * (1 - k)); n.s.position.z += (from.z - n.s.position.z) * Math.min(1, dt * 7 * (1 - k)) }
      n.s.position.y += dt * 0.55
      n.s.scale.setScalar(0.16 + k * 0.34)
      n.s.material.rotation = Math.sin(n.x + k * 5) * 0.35
      n.s.material.opacity = Math.min(1, k * 8) * (1 - k * k)
    }
  }
}
