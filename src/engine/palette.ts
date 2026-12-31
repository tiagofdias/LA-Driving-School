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
  { name: 'Golden hour', zenith: '#4a72a8', mid: '#9db4cb', horizon: '#f3d2b0', sun: '#ffdcb6', fog: '#cfc4ba', ground: '#746a5e', sunPower: 5.2, sky: 1, elevation: 25, heading: -58, night: 0.04, exposure: 1.0, haze: 0.5, clouds: 0.5, wet: 0 },
  { name: 'Afternoon', zenith: '#3f75b3', mid: '#86b0d6', horizon: '#d9e1e4', sun: '#fff0d8', fog: '#c6d0d6', ground: '#857b6e', sunPower: 5.4, sky: 1.05, elevation: 48, heading: -120, night: 0, exposure: 0.72, haze: 0.42, clouds: 0.42, wet: 0 },
  { name: 'Sunset', zenith: '#3a5590', mid: '#9a9bb6', horizon: '#ffb574', sun: '#ffa866', fog: '#c9a797', ground: '#4d4144', sunPower: 3.6, sky: 0.95, elevation: 7, heading: -34, night: 0.3, exposure: 1.02, haze: 0.6, clouds: 0.62, wet: 0 },
  { name: 'Night', zenith: '#05091c', mid: '#0d1838', horizon: '#3a3560', sun: '#7f95d8', fog: '#171d3a', ground: '#0d0f18', sunPower: 0.28, sky: 0.8, elevation: 42, heading: 30, night: 1, exposure: 1.25, haze: 0.7, clouds: 0.3, wet: 0.35 },
  { name: 'Rain', zenith: '#5c6a7a', mid: '#8794a1', horizon: '#b4bcc2', sun: '#dfe6ee', fog: '#98a4ae', ground: '#3f4348', sunPower: 0.5, sky: 0.95, elevation: 50, heading: -80, night: 0.42, exposure: 0.9, haze: 1.5, clouds: 1, wet: 1 },
  { name: 'Morning', zenith: '#5585bd', mid: '#a9c6db', horizon: '#ffe2bd', sun: '#ffe0b0', fog: '#dcd9d2', ground: '#6e675f', sunPower: 4.4, sky: 1.05, elevation: 22, heading: 62, night: 0, exposure: 0.84, haze: 0.6, clouds: 0.35, wet: 0.2 },
  // Only the time machine gets to these two
  { name: '1879', zenith: '#3d70ae', mid: '#9dbbd3', horizon: '#f2dab2', sun: '#ffdfae', fog: '#dcc09b', ground: '#8f6c47', sunPower: 5.4, sky: 0.95, elevation: 31, heading: 52, night: 0, exposure: 0.82, haze: 0.42, clouds: 0.36, wet: 0 },
  { name: '2085', zenith: '#070a20', mid: '#1b1746', horizon: '#6b2f70', sun: '#8ea2e8', fog: '#2c1d4e', ground: '#15141f', sunPower: 0.3, sky: 0.85, elevation: 40, heading: 40, night: 1, exposure: 1.2, haze: 0.55, clouds: 0.5, wet: 0.6 },
  // And only a rocket to this one
  { name: 'Moon', zenith: '#000001', mid: '#010102', horizon: '#020204', sun: '#fff8ea', fog: '#000000', ground: '#55534f', sunPower: 6.4, sky: 0.9, elevation: 27, heading: 74, night: 1, exposure: 0.8, haze: 0, clouds: -1, wet: 0 },
  // The inside of the school, for those who are small enough: what is sky elsewhere is ceiling and walls here
  { name: 'Indoors', zenith: '#a9a59c', mid: '#aca394', horizon: '#ccbfa8', sun: '#ffd8a2', fog: '#cfc2ac', ground: '#75604c', sunPower: 6.2, sky: 1, elevation: 14, heading: 22, night: 0, exposure: 1.02, haze: 0.22, clouds: -1, wet: 0 },
  // A mansion at two in the morning, with the lamps turned down
  { name: 'Mansion', zenith: '#0a0f1e', mid: '#0b101f', horizon: '#141522', sun: '#8fa6e0', fog: '#05070d', ground: '#0a0806', sunPower: 0.06, sky: 0.7, elevation: 50, heading: 40, night: 1, exposure: 1.25, haze: 0, clouds: -1, wet: 0 },
  // Warm, damp air, 66 million years ago
  { name: 'Cretaceous', zenith: '#4f7fa6', mid: '#a3bfc4', horizon: '#f1dcb0', sun: '#ffe2b0', fog: '#c3c4a4', ground: '#4c4a2c', sunPower: 5, sky: 1, elevation: 38, heading: 48, night: 0, exposure: 0.88, haze: 1.05, clouds: 0.55, wet: 0 },
]
/** How many of them belong to the city of today. */
export const TODAY = 6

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
