import { shared } from './shared'

/**
 * Bends the whole city along its avenues, in the shaders alone. North of `FROM` the ground curls up, over, and back
 * above the south. For the rest of the game the city stays flat: cars, people and light know nothing about it.
 * The picture is turned with the car, so that the street under its wheels is always the floor.
 */
const FROM = 150, LONG = 408
/** How high the street hangs above the street, once it is all the way over. */
export const OVERHEAD = (2 * LONG) / Math.PI
/** Where a place on the ceiling hangs over the flat part, counted along z. */
export const under = (z: number) => -(FROM - (-z - FROM - LONG))
/** How far around it is at a place, in radians. */
export const angleAt = (z: number, k: number) => Math.min(LONG, Math.max(0, -z - FROM)) * k * Math.PI / LONG

/** `k` is 0 for flat and 1 for all the way over. `z` is where the car is. Returns the angle there. */
export function bend(k: number, z: number) {
  const s = -z, a = s - FROM, arc = Math.min(LONG, Math.max(0, a)), t = angleAt(z, k), rest = Math.max(0, a - LONG), q = Math.max(t, 1e-6)
  const h = a <= 0 ? s : FROM + (arc * Math.sin(q)) / q + rest * Math.cos(t), v = a <= 0 ? 0 : (arc * (1 - Math.cos(q))) / q + rest * Math.sin(t)
  shared.uFold.value.set(k, (k * Math.PI) / LONG, s, 0)
  shared.uHinge.value.set(h, v, Math.cos(t), Math.sin(t))
  return t
}
