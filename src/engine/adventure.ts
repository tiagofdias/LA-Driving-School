import { Group } from 'three'
import type { Era } from './era'
import type { Fight } from './giants'
import type { P2, Rect } from './map'
import type { Drive, Impact, Pose } from './physics'
import type { Shot } from './quake'

/** What an adventure can ask of the rest of the game. */
export interface Host {
  readonly drive: Drive
  /** Black bars, and the wheel is out of the visitor's hands. */
  film(on: boolean): void
  tell(title: string, text: string, seconds?: number): void
  /** The line at the top that says what to do now. */
  hint(text: string | null): void
  /** The strength of two who fight, or null when nobody does. */
  fight(f: Fight | null): void
  /** A jump cut behind a fade. */
  fade(jump: () => void): void
  shake(force: number): void
  /** Something bangs: 0 to 9. */
  bang(force: number): void
  /** Sends moving cars home. They come back once it is over. */
  evacuate(): void
  /** Another world, or the city again with null. */
  travel(era: Era | null, start: Pose): void
  /** How much the police want this driver, 0 to 5 stars, and what the news calls it. */
  wanted(stars: number, live?: string): void
  /** Draws a way on the street and the map. */
  guide(path: P2[] | null): void
  /** Another light over the city until the story ends, out of LOOKS. */
  light(look: number): void
  /** The car gets another color until the story ends. */
  paint(color: string): void
  /** Everything is as it was before. */
  over(): void
}
/** Noises that a story can make. */
export type Cry = 'meow' | 'hiss' | 'purr' | 'chirp' | 'squeak' | 'boing' | 'beep' | 'snap' | 'growl' | 'whoosh' | 'huh' | 'hey' | 'step' | 'glass' | 'door' | 'roar' | 'bellow' | 'stomp' | 'splash' | 'screech' | 'zip'
export interface Now { time: number; blink: number; hit: Impact | null; gas: boolean; brake: boolean; /** From -1 on the left to 1 on the right. A key is all the way, a thumb on the stick anything between. */ side: number; /** From -1, back, to 1, ahead. On foot only. */ ahead: number; hand: boolean; /** Holds the trigger of the laser. */ fire: boolean; veil: boolean; /** Sits in the time machine. */ timed: boolean }
export const ease = (k: number) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k) }

/** A story that takes over the car for a while. One at a time, and never during an exam or a lesson. */
export abstract class Adventure {
  readonly group = new Group()
  /** How high the car is, and how it leans. */
  y = 0
  pitch = 0
  roll = 0
  /** How much further up the driver looks, 0 to 1. */
  gaze = 0
  /** How large the car is drawn. */
  size = 1
  /** The pedals do nothing. */
  holds = false
  /** The car does not roll on wheels now: whoever tells the story moves it. */
  own = false
  /** How fast time runs. */
  pace = 1
  /** 0 to 1, a humming in the air. */
  hum = 0
  /** 0 to 1, how close a helicopter is. */
  rotor = 0
  /** 0 to 1, how far the wheels lie flat under the car, and how loud water rushes. */
  fold = 0
  roar = 0
  /** A sound to play once. Whoever plays it takes it away. */
  cry: Cry | null = null
  /** Something rings: a phone, or an alarm. */
  rings = false
  /** The driver is on foot, and the car is somewhere else. */
  bare = false
  /** The driver has got out, and the car stands there without them. */
  vacant = false
  /** The F key is a trigger now. */
  armed = false
  /** How much further back the camera stays. */
  back = 0
  /** Things in the way, while it is on. */
  readonly boxes: P2[][] = []

  /** Where wheels may go besides the streets. */
  ground: Rect[] = []
  /** Things in the way at any other time. */
  solid: P2[][] = []

  /** How high the ground is, for the camera. */
  floor?: (x: number, z: number) => number
  /** Shows what can be seen of it before it starts. */
  present?(free: boolean, x: number, z: number): void
  /** Looks out for its moment while somebody drives about. */
  abstract watch(dt: number, drive: Drive, now: Now, night: number): boolean
  abstract begin(host: Host): void
  /** The driver honks while it is on. */
  heard?(): void
  abstract update(dt: number, now: Now, host: Host): void
  abstract shot(pose: Pose, tall: boolean): Shot | null
  /** Leaves nothing behind, whenever it ends. */
  reset() { this.y = this.pitch = this.roll = this.hum = this.rotor = this.gaze = 0; this.pace = this.size = 1; this.holds = this.own = this.armed = this.rings = this.bare = this.vacant = false; this.boxes.length = 0 }
}

/** A car that can leave the ground. `ground` is how high the ground is at a place. */
export class Air {
  y = 0
  up = 0
  pitch = 0
  /** Seconds since the wheels last touched anything. */
  time = 0
  /** The highest point of this jump. */
  top = 0
  constructor(private readonly gravity: number, private readonly ground: (x: number, z: number) => number) {}
  start(p: Pose) { this.y = this.ground(p.x, p.z); this.up = this.pitch = this.time = this.top = 0 }
  /** Returns how hard it landed, in metres per second, or 0. */
  update(dt: number, p: Pose, speed: number): number {
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), at = (d: number) => this.ground(p.x + fx * d, p.z + fz * d)
    const floor = at(0), next = this.y + this.up * dt - (this.gravity * dt * dt) / 2
    let landed = 0
    if (next > floor + 0.02) {
      this.up -= this.gravity * dt
      this.y = next
      this.time += dt
      this.top = Math.max(this.top, next - floor)
      this.pitch += (Math.atan2(this.up, Math.max(6, Math.abs(speed))) * 0.75 * Math.sign(speed || 1) - this.pitch) * Math.min(1, dt * 1.6)
    } else {
      const climb = ((next < floor ? floor - this.y : 0) / Math.max(dt, 1e-3))
      if (this.time > 0.15) landed = Math.max(0.1, climb - this.up)
      this.time = 0
      // The slope under the wheels throws the car up. A cliff does not
      this.up = Math.min(climb, Math.abs(speed) * 0.7)
      this.y = floor
      const slope = Math.atan2(at(1.4) - at(-1.4), 2.8)
      this.pitch += (slope - this.pitch) * Math.min(1, dt * 14)
    }
    return landed
  }
}

/** Carries the car on while no wheel touches the ground. */
export function glide(d: Drive, dt: number) {
  const p = d.pose
  d.pose = { x: p.x - Math.sin(p.yaw) * d.speed * dt, z: p.z - Math.cos(p.yaw) * d.speed * dt, yaw: p.yaw }
}
