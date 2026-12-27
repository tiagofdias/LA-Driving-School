import { Color, Vector2, Vector3, Vector4, type IUniform } from 'three'

/** Length of the stretch of street that repeats. Must stay a multiple of the lamp spacing. */
export const STREET = 240
export const LAMP_GAP = 40

/** One set of uniform objects, shared by reference between every world material. */
export const shared = {
  uTime: { value: 0 },
  uDist: { value: 0 },
  uBend: { value: new Vector2() },
  uZenith: { value: new Color() },
  uMid: { value: new Color() },
  uHorizon: { value: new Color() },
  uSun: { value: new Color() },
  uFog: { value: new Color() },
  uAmbient: { value: new Color() },
  uSunDir: { value: new Vector3() },
  uSunPower: { value: 1 },
  uNight: { value: 0 },
  uStudio: { value: 0 },
  uHaze: { value: 1 },
  /** How much of the repeating street lies behind the car. Grows when the camera looks back. */
  uBehind: { value: 22 },
  /** Billboards as (z, side). Palms and lamps step aside so nothing covers the words. */
  uBoards: { value: Array.from({ length: 5 }, () => new Vector2(999, 0)) },
  /** x, z, yaw, headlight strength */
  uCar: { value: new Vector4() },
} satisfies Record<string, IUniform>

export type Shared = typeof shared

export const COMMON = /* glsl */ `
uniform float uTime, uDist, uSunPower, uNight, uStudio, uHaze, uBehind;
uniform vec2 uBoards[5];
uniform vec2 uBend;
uniform vec3 uZenith, uMid, uHorizon, uSun, uFog, uAmbient, uSunDir;
uniform vec4 uCar;
const float STREET = ${STREET.toFixed(1)};
const float LAMP_GAP = ${LAMP_GAP.toFixed(1)};

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
// The street is a straight treadmill. Bending it here is what makes it feel like a road.
vec3 bend(vec3 p) {
  float d = min(p.z, 0.0);
  p.x += uBend.x * d * d;
  p.y += uBend.y * d * d;
  return p;
}
vec3 haze(vec3 color, vec3 world) {
  vec3 v = world - cameraPosition;
  float d = length(v);
  float glow = pow(max(dot(v / d, uSunDir), 0.0), 6.0) * uSunPower * 0.25;
  float k = 1.0 - exp((-d * d * 0.000022 - d * 0.0012) * uHaze);
  color = mix(color, uFog + uSun * glow, k);
  return color * (1.0 - uStudio);
}
`
