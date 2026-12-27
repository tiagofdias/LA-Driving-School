import { Color, MathUtils, Vector3 } from 'three'

/**
 * The time of day, as five looks. The page starts at sunset and ends the next morning,
 * so `t` runs from 0 to 1 and everything in the scene takes its light from here.
 */
interface Look {
  t: number
  zenith: string
  mid: string
  horizon: string
  sun: string
  fog: string
  /** Light that reaches surfaces from the whole sky. */
  ambient: string
  sunPower: number
  /** Sun height and heading in degrees. Heading 0 is straight ahead. */
  elevation: number
  heading: number
  /** How far the street lamps, windows and stars are switched on. */
  night: number
  exposure: number
  haze: number
}

const LOOKS: Look[] = [
  { t: 0, zenith: '#22356f', mid: '#d9617c', horizon: '#ffb35c', sun: '#ffd9a0', fog: '#e88a6c', ambient: '#8f6f92', sunPower: 2.6, elevation: 3.6, heading: -9, night: 0.12, exposure: 1, haze: 0.85 },
  { t: 0.25, zenith: '#131a4a', mid: '#743a80', horizon: '#ef7663', sun: '#ff8a5c', fog: '#8d4a77', ambient: '#51447a', sunPower: 0.8, elevation: -1.5, heading: -6, night: 0.7, exposure: 1.05, haze: 0.8 },
  { t: 0.5, zenith: '#040715', mid: '#0b1636', horizon: '#31305f', sun: '#5b6fae', fog: '#141a3a', ambient: '#1d2750', sunPower: 0.15, elevation: -12, heading: 0, night: 1, exposure: 1.25, haze: 0.8 },
  { t: 0.75, zenith: '#152a63', mid: '#5673b3', horizon: '#f5a78c', sun: '#ffb48a', fog: '#7a7fae', ambient: '#51639a', sunPower: 0.7, elevation: -0.5, heading: 14, night: 0.55, exposure: 1.05, haze: 0.65 },
  { t: 1, zenith: '#2f7cc4', mid: '#93c8e6', horizon: '#ffe6c2', sun: '#fff0cf', fog: '#cfdfe6', ambient: '#a3b9cc', sunPower: 3, elevation: 13, heading: 20, night: 0, exposure: 0.95, haze: 0.4 },
]

/** The mix of two looks at one moment. */
export interface Light {
  zenith: Color
  mid: Color
  horizon: Color
  sun: Color
  fog: Color
  ambient: Color
  sunDir: Vector3
  sunPower: number
  night: number
  exposure: number
  haze: number
}

const COLORS = ['zenith', 'mid', 'horizon', 'sun', 'fog', 'ambient'] as const
const parsed = LOOKS.map((l) => Object.fromEntries(COLORS.map((k) => [k, new Color(l[k])])) as Record<(typeof COLORS)[number], Color>)

export const createLight = (): Light => ({
  zenith: new Color(), mid: new Color(), horizon: new Color(), sun: new Color(), fog: new Color(), ambient: new Color(),
  sunDir: new Vector3(), sunPower: 1, night: 0, exposure: 1, haze: 1,
})

export function sampleLight(t: number, out: Light) {
  let i = 0
  while (i < LOOKS.length - 2 && t > LOOKS[i + 1].t) i++
  const a = LOOKS[i], b = LOOKS[i + 1]
  const k = MathUtils.clamp((t - a.t) / (b.t - a.t), 0, 1)
  for (const c of COLORS) out[c].lerpColors(parsed[i][c], parsed[i + 1][c], k)
  const mix = (key: 'haze' | 'sunPower' | 'night' | 'exposure' | 'elevation' | 'heading') => MathUtils.lerp(a[key], b[key], k)
  out.sunPower = mix('sunPower')
  out.night = mix('night')
  out.exposure = mix('exposure')
  out.haze = mix('haze')
  const el = MathUtils.degToRad(mix('elevation')), hd = MathUtils.degToRad(mix('heading'))
  out.sunDir.set(Math.sin(hd) * Math.cos(el), Math.sin(el), -Math.cos(hd) * Math.cos(el))
}
