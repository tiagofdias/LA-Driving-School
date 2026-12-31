import type { Group, Vector3 } from 'three'
import type { Cry } from './adventure'
import type { P2, Rect } from './map'
import type { Pose } from './physics'

/** What a world with a plot of its own wants from the rest of the game. The engine reads it after every update. */
export interface Tale {
  /** How fast the car can go here, in metres per second. */
  cap: number
  /** The picture belongs to the camera, and the car rolls to a stop. */
  shot: { eye: [number, number, number]; look: [number, number, number]; fov: number; shake?: number } | null
  /** Shows what is behind the car. */
  mirror: boolean
  /** How much further up the driver looks, 0 to 1. */
  gaze: number
  /** How far the camera turns to the left of the car, to follow something. */
  turn: number
  hint: string | null
  /** 0 to 1. */
  shake: number
  /** What to do once: noises, a message, a push to the car (sideways, and at least this fast ahead). */
  cries: Cry[]
  say: { title: string; text: string; long?: number } | null
  push: { side: number; ahead: number; bang: number } | null
  /** Starts all over, before anyone sees it. */
  begin(): void
}

/** Another time: a world of its own, far away from the city in the same scene. */
export interface Era {
  id: 'past' | 'future' | 'moon' | 'river' | 'small' | 'palace' | 'dino'
  year: number
  /** Which light it has, out of LOOKS. -1 leaves it as it is. */
  look: number
  group: Group
  /** Everything in it that never moves, for the big shadow map. */
  still: Group
  /** Where a car can drive. */
  ground: Rect[]
  /** What the big shadow map has to cover. */
  box: { x0: number; x1: number; z0: number; z1: number; top: number }
  /** Where a car turns up, and how far north it can go from there. */
  start: Pose
  stop: Pose
  solids: Rect[]
  /** Things close to the car that it would hit. */
  close: P2[][]
  /** How far away the sun has to stand so that everything still throws its shadow. */
  away?: number
  tale?: Tale
  update(dt: number, time: number, car: Pose, speed: number, eye: Vector3): void
}
