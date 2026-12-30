import type { Group, Vector3 } from 'three'
import type { P2, Rect } from './map'
import type { Pose } from './physics'

/** Another time: a world of its own, far away from the city in the same scene. */
export interface Era {
  id: 'past' | 'future' | 'moon' | 'river' | 'small' | 'palace'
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
  update(dt: number, time: number, car: Pose, speed: number, eye: Vector3): void
}
