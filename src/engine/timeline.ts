/**
 * The whole film, as data. Each key is pinned to an element with a matching `data-stop`,
 * so the scene follows the page layout at any screen size.
 */
type V3 = [number, number, number]

export interface Shot {
  /** Camera and target, in metres, relative to the car. */
  cam: V3
  look: V3
  fov: number
  /** Moves the picture across the screen to make room for text. Fractions of the viewport. */
  shift: [number, number]
  shiftTall: [number, number]
  /** Time of day, 0 (sunset) to 1 (morning). */
  tod: number
  studio: number
  /** Metres driven. */
  dist: number
  /** Idle speed in m/s while the page is not scrolling. */
  cruise: number
  /** Lane centre, and how much the car may wander from it. */
  lane: number
  weave: number
  /** Parking: blend into the manoeuvre, and progress through it. */
  parkMix: number
  park: number
  bay: number
  line: number
  lights: number
}

interface Key extends Partial<Shot> { stop: string; at: number }

export const PARK_AT = 560
export const REVIEW_AT = [672, 752, 832, 912]

const KEYS: Key[] = [
  { stop: 'hero', at: 0.5, cam: [-3.3, 1.25, 7.4], look: [0.9, 1.75, -3], fov: 40, shift: [0.1, 0.1], shiftTall: [-0.04, 0.27], tod: 0, studio: 0, dist: 0, cruise: 0, lane: 1.85, weave: 0, parkMix: 0, park: 0, bay: 0, line: 1, lights: 0.55 },
  { stop: 'hero', at: 1.05, cam: [-1.6, 2.4, 8.6], look: [0.4, 1.5, -6], fov: 46, shift: [0.04, 0.05], shiftTall: [0, 0.12], dist: 45, weave: 1 },
  { stop: 'step-1', at: 0.5, cam: [2.6, 2.1, 8], look: [-0.4, 1.3, -6], fov: 46, shift: [0.17, 0.08], shiftTall: [0, 0.2], tod: 0.07, dist: 120, lights: 0.7 },
  { stop: 'step-2', at: 0.5, cam: [-6.6, 1.1, 1.2], look: [0.6, 0.95, -1.2], fov: 44, shift: [-0.19, 0.06], shiftTall: [0, 0.2], tod: 0.15, dist: 225 },
  { stop: 'step-3', at: 0.5, cam: [3.6, 1.15, -6.4], look: [-0.3, 1.1, 1], fov: 42, shift: [0.18, 0.08], shiftTall: [0, 0.2], tod: 0.23, dist: 330, lights: 1 },
  { stop: 'step-4', at: 0.5, cam: [0.4, 5.2, 11.5], look: [0, 1, -10], fov: 46, shift: [-0.12, 0], shiftTall: [0, 0.18], tod: 0.31, dist: 430 },
  { stop: 'park', at: 0.12, cam: [-4.6, 5.4, 9.4], look: [2.2, 0.2, -3], fov: 42, shift: [0.16, 0], shiftTall: [0.1, 0.16], tod: 0.36, dist: PARK_AT, weave: 0, lane: 5.35, parkMix: 1, park: 0, bay: 1 },
  { stop: 'park', at: 0.6, cam: [-5.2, 6.4, 6.4], look: [1.8, 0, -1.4], fov: 42, tod: 0.39, park: 1 },
  { stop: 'play', at: 0.5, cam: [-4.6, 8, 8.4], look: [1.4, 0, 0.6], fov: 42, shift: [0.17, 0], shiftTall: [0, 0.1], tod: 0.41, park: 1 },
  { stop: 'play', at: 1, cam: [-4.8, 2.4, 6.6], look: [0, 0.8, -2], park: 0, bay: 0, shift: [0, 0], shiftTall: [0, 0] },
  { stop: 'garage', at: 0.12, cam: [4.6, 1.5, -5.6], look: [0, 0.62, 0], fov: 36, shift: [0, 0.02], shiftTall: [0, 0.05], tod: 0.46, studio: 1, dist: PARK_AT + 40, lane: 1.85, parkMix: 0, park: 0, line: 0, lights: 0.55 },
  { stop: 'garage', at: 0.88, tod: 0.48 },
  { stop: 'reviews', at: 0.02, cam: [-1.2, 1.9, 7.6], look: [0.6, 2.2, -10], fov: 48, shift: [0, 0], shiftTall: [0, 0], tod: 0.5, studio: 0, dist: REVIEW_AT[0] - 62, line: 1, lights: 1 },
  { stop: 'review-0', at: 0.5, cam: [-2, 1.5, 6.6], look: [4.4, 4.3, -12], dist: REVIEW_AT[0] - 13 },
  { stop: 'review-1', at: 0.5, cam: [2.6, 1.5, 6.6], look: [-6.4, 4.3, -12], dist: REVIEW_AT[1] - 13 },
  { stop: 'review-2', at: 0.5, cam: [-2, 1.5, 6.6], look: [4.4, 4.3, -12], dist: REVIEW_AT[2] - 13 },
  { stop: 'review-3', at: 0.5, cam: [2.6, 1.5, 6.6], look: [-6.4, 4.3, -12], dist: REVIEW_AT[3] - 13 },
  { stop: 'prices', at: 0.1, cam: [0, 3.2, 10], look: [0, 2.6, -14], fov: 52, shift: [0, 0.1], shiftTall: [0, 0.1], tod: 0.56, dist: 1010, cruise: 14 },
  { stop: 'prices', at: 0.9, cam: [0, 2.2, 9], look: [0, 1.8, -14], tod: 0.62, dist: 1060, cruise: 14 },
  { stop: 'book', at: 0.5, cam: [-3.6, 1.7, 8.2], look: [0.4, 1.5, -3], fov: 40, shift: [-0.27, 0.24], shiftTall: [0, 0.3], tod: 0.76, dist: 1160, cruise: 7 },
  { stop: 'faq', at: 0.5, cam: [0, 3.8, 11], look: [0, 1.5, -10], fov: 48, shift: [0, 0], shiftTall: [0, 0], tod: 0.92, dist: 1240, cruise: 9 },
  { stop: 'end', at: 0.5, cam: [-3.6, 1.1, 7.6], look: [0.8, 1.7, -4], fov: 42, shift: [0.12, 0.12], shiftTall: [0, 0.2], tod: 1, dist: 1330, cruise: 10, lights: 0 },
]

interface Pinned { y: number; shot: Shot }

export class Timeline {
  private pins: Pinned[] = []

  /** Reads the layout once. Called on resize, never while scrolling. */
  measure() {
    const vh = window.innerHeight
    const rects = new Map<string, { top: number; height: number }>()
    for (const el of document.querySelectorAll<HTMLElement>('[data-stop]')) {
      const r = el.getBoundingClientRect()
      rects.set(el.dataset.stop!, { top: r.top + window.scrollY, height: r.height })
    }
    let shot = {} as Shot
    this.pins = []
    for (const { stop, at, ...change } of KEYS) {
      shot = { ...shot, ...change }
      const r = rects.get(stop)
      if (!r) continue
      const y = Math.max(0, r.top + r.height * at - vh / 2)
      this.pins.push({ y: Math.max(y, this.pins.length ? this.pins[this.pins.length - 1].y + 1 : 0), shot })
    }
  }

  sample(y: number, out: Shot): Shot {
    const p = this.pins
    if (!p.length) return out
    let i = 0
    while (i < p.length - 2 && y > p[i + 1].y) i++
    const a = p[i], b = p[i + 1] ?? a
    const k = b === a ? 0 : Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y)))
    const e = k * k * (3 - 2 * k)
    const A = a.shot as unknown as Record<string, number | number[]>, B = b.shot as unknown as Record<string, number | number[]>
    const O = out as unknown as Record<string, number | number[]>
    for (const key in A) {
      const u = A[key], v = B[key]
      // Road speed follows the scroll exactly; everything else eases between shots.
      const t = key === 'dist' || key === 'park' ? k : e
      O[key] = Array.isArray(u) ? u.map((n, j) => n + ((v as number[])[j] - n) * t) : u + ((v as number) - u) * t
    }
    return out
  }
}
