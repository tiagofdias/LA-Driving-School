import { Color, Vector2, Vector3, Vector4, type IUniform } from 'three'
import { LAMP_GAP } from './map'

/** One set of uniform objects, shared by reference between every world material. */
export const shared = {
  uTime: { value: 0 },
  uZenith: { value: new Color() },
  uMid: { value: new Color() },
  uHorizon: { value: new Color() },
  uSun: { value: new Color() },
  uFog: { value: new Color() },
  uAmbient: { value: new Color() },
  uSunDir: { value: new Vector3() },
  uSunPower: { value: 1 },
  uNight: { value: 0 },
  uHaze: { value: 1 },
  /** Soft-box light for the reflections in the workshop. Only on while they are captured. */
  uStudio: { value: 0 },
  /** x, z, yaw, headlight strength */
  uCar: { value: new Vector4() },
  /** Colour and strength of the light under the car. */
  uGlow: { value: new Vector4() },
  /** Workshop and school doors, 0 shut to 1 open. */
  uDoors: { value: new Vector2() },
} satisfies Record<string, IUniform>

export type Shared = typeof shared

export const COMMON = /* glsl */ `
uniform float uTime, uSunPower, uNight, uStudio, uHaze;
uniform vec2 uDoors;
uniform vec3 uZenith, uMid, uHorizon, uSun, uFog, uAmbient, uSunDir;
uniform vec4 uCar, uGlow;
const float LAMP_GAP = ${LAMP_GAP.toFixed(1)};

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec3 haze(vec3 color, vec3 world) {
  vec3 v = world - cameraPosition;
  float d = length(v);
  float glow = pow(max(dot(v / d, uSunDir), 0.0), 6.0) * uSunPower * 0.25;
  float k = 1.0 - exp((-d * d * 0.00001 - d * 0.0012) * uHaze);
  return mix(color, uFog + uSun * glow, k);
}
`
export const END = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`
