import { Color, MathUtils, Vector3 } from 'three'

/** One kind of light over the city. Everything in the scene takes its color from the current look. */
export interface Look {
  name: string
  zenith: string
  mid: string
  horizon: string
  sun: string
  fog: string
  /** Light that bounces up from the streets. */
  ground: string
  sunPower: number
  /** Strength of the light that comes from the whole sky. */
  sky: number
  /** Sun height and heading in degrees. Heading 0 is north, straight ahead on the main avenue. */
  elevation: number
  heading: number
  /** How far street lamps, windows and stars are switched on. */
  night: number
  exposure: number
  haze: number
  /** Cloud cover from 0 to 1. */
  clouds: number
  /** Wet streets, and rain in the air above 0.9. */
  wet: number
}

export const LOOKS: Look[] = [
  { name: 'Golden hour', zenith: '#2f62ad', mid: '#86a9cf', horizon: '#ffc58a', sun: '#ffc27a', fog: '#e9b894', ground: '#6b5848', sunPower: 5.2, sky: 1, elevation: 17, heading: -58, night: 0.04, exposure: 0.98, haze: 0.75, clouds: 0.5, wet: 0 },
  { name: 'Afternoon', zenith: '#1f64bd', mid: '#5f9fdc', horizon: '#c5dded', sun: '#fff1d6', fog: '#bcd2e2', ground: '#77706a', sunPower: 5.4, sky: 1.05, elevation: 48, heading: -120, night: 0, exposure: 0.72, haze: 0.42, clouds: 0.42, wet: 0 },
  { name: 'Sunset', zenith: '#3a5590', mid: '#a99aae', horizon: '#ffad62', sun: '#ff9c55', fog: '#d9a084', ground: '#4d3a40', sunPower: 3.6, sky: 0.95, elevation: 7, heading: -34, night: 0.3, exposure: 0.98, haze: 0.85, clouds: 0.62, wet: 0 },
  { name: 'Night', zenith: '#05091c', mid: '#0d1838', horizon: '#3a3560', sun: '#7f95d8', fog: '#171d3a', ground: '#0d0f18', sunPower: 0.28, sky: 0.8, elevation: 42, heading: 30, night: 1, exposure: 1.25, haze: 0.7, clouds: 0.3, wet: 0.35 },
  { name: 'Rain', zenith: '#5c6a7a', mid: '#8794a1', horizon: '#b4bcc2', sun: '#dfe6ee', fog: '#98a4ae', ground: '#3f4348', sunPower: 0.5, sky: 0.95, elevation: 50, heading: -80, night: 0.42, exposure: 0.9, haze: 1.5, clouds: 1, wet: 1 },
  { name: 'Morning', zenith: '#3f7fc8', mid: '#9fc6e2', horizon: '#ffe2bd', sun: '#ffe0b0', fog: '#dcd9d2', ground: '#6e675f', sunPower: 4.4, sky: 1.05, elevation: 22, heading: 62, night: 0, exposure: 0.78, haze: 0.9, clouds: 0.35, wet: 0.2 },
]

const COLORS = ['zenith', 'mid', 'horizon', 'sun', 'fog', 'ground'] as const
const NUMBERS = ['sunPower', 'sky', 'night', 'exposure', 'haze', 'clouds', 'wet'] as const
type Colors = Record<(typeof COLORS)[number], Color>
type Numbers = Record<(typeof NUMBERS)[number], number>
export type Light = Colors & Numbers & { sunDir: Vector3 }

const direction = (l: Look, out: Vector3) => {
  const el = MathUtils.degToRad(l.elevation), hd = MathUtils.degToRad(l.heading)
  return out.set(Math.sin(hd) * Math.cos(el), Math.sin(el), -Math.cos(hd) * Math.cos(el))
}
const parsed = LOOKS.map((l) => ({
  ...(Object.fromEntries(COLORS.map((k) => [k, new Color(l[k])])) as Colors),
  ...(Object.fromEntries(NUMBERS.map((k) => [k, l[k]])) as Numbers),
  sunDir: direction(l, new Vector3()),
}))

export const createLight = (i = 0): Light => {
  const p = parsed[i]
  return { ...p, ...(Object.fromEntries(COLORS.map((k) => [k, p[k].clone()])) as Colors), sunDir: p.sunDir.clone() }
}
/** Moves `out` from one look to another. k runs from 0 to 1. */
export function mixLight(a: number, b: number, k: number, out: Light) {
  const A = parsed[a], B = parsed[b]
  for (const c of COLORS) out[c].lerpColors(A[c], B[c], k)
  for (const n of NUMBERS) out[n] = MathUtils.lerp(A[n], B[n], k)
  out.sunDir.lerpVectors(A.sunDir, B.sunDir, k).normalize()
}
