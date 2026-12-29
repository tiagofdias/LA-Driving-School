import { Color, Matrix4, RepeatWrapping, SRGBColorSpace, Texture, Vector2, Vector3, Vector4, type IUniform } from 'three'
import { LAMP_GAP } from './map'

const empty = new Texture()

/** One set of uniform objects, shared by reference between every world material. */
export const shared = {
  uTime: { value: 0 },
  uZenith: { value: new Color() },
  uMid: { value: new Color() },
  uHorizon: { value: new Color() },
  uSun: { value: new Color() },
  uFog: { value: new Color() },
  uGround: { value: new Color() },
  uSunDir: { value: new Vector3(0, 1, 0) },
  uSunPower: { value: 1 },
  uNight: { value: 0 },
  uHaze: { value: 1 },
  uClouds: { value: 0 },
  uWet: { value: 0 },
  /** Light tubes for the reflections in the workshop. Only on while they are captured. */
  uStudio: { value: 0 },
  /** The street around, as a ring of houses at the edge of the sky. Only on while reflections and soft light are captured. */
  uRound: { value: 0 },
  /** x, z, yaw, headlight strength */
  uCar: { value: new Vector4() },
  /** A lamp next to the camera for close-ups at night: x, y, z, strength. */
  uFilm: { value: new Vector4() },
  /** Color and strength of the light under the car. */
  uGlow: { value: new Vector4() },
  /** How hard the ground shakes, 0 to 1. */
  uQuake: { value: 0 },
  tNoise: { value: empty },
  /** The shadows of the whole city, drawn once for every position of the sun. */
  tCity: { value: null as Texture | null },
  uCity: { value: new Matrix4() },
  /** How much the city's shadows count, and whether they also stand in for the detailed ones close by. */
  uCityOn: { value: new Vector2() },
} satisfies Record<string, IUniform>

export const COMMON = /* glsl */ `
uniform float uTime, uSunPower, uNight, uStudio, uRound, uHaze, uClouds, uWet, uQuake;
uniform vec3 uZenith, uMid, uHorizon, uSun, uFog, uGround, uSunDir;
// Light that bounced off warm walls. It balances the blue of a clear sky, so other skies get none of it.
vec3 warmed(vec3 tint) { return mix(vec3(1.0), tint, smoothstep(0.02, 0.22, uMid.b - uMid.r)); }
uniform vec4 uCar, uGlow, uFilm;
uniform sampler2D tNoise;
const float LAMP_GAP = ${LAMP_GAP.toFixed(1)};

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
/** Air between the eye and a point, thickest near the ground and warmer towards the sun. */
vec3 haze(vec3 color, vec3 world) {
  vec3 v = world - cameraPosition;
  float d = length(v);
  float glow = pow(max(dot(v / d, uSunDir), 0.0), 5.0);
  float low = exp(-max(world.y, 0.0) * 0.006);
  float k = 1.0 - exp(-(d * 0.0009 + d * d * 0.0000016) * uHaze * low);
  return mix(color, uFog * (0.72 + 0.2 * uSunPower * glow), k);
}
`
/** Light from the street lamps and the car's own headlights. Costs nothing by day. */
export const LAMPS = /* glsl */ `
float lampAt(vec3 to, vec3 n) { float d2 = dot(to, to); return max(dot(n, to), 0.0) / sqrt(d2) * 34.0 / (d2 + 14.0); }
vec3 lampLight(vec3 p, vec3 n) {
  // Rooms are lit from the ceiling at any hour
  if (p.x > 46.0 && p.x < 66.0 && p.z > -126.0 && p.z < -94.0) return vec3(1.0, 0.93, 0.84) * (0.55 + 0.45 * n.y + 0.12 * n.x);
  if (p.x > 30.0 && p.x < 54.0 && p.z > -305.0 && p.z < -285.0) return vec3(0.88, 0.95, 1.0) * (0.45 + 0.5 * n.y + 0.1 * n.z);
  if (uNight < 0.02) return vec3(0.0);
  // The boulevard of 2085: white strips over the road, and neon from both sides
  if (p.x < -2000.0) {
    float x = p.x + 3000.0, z = 36.0 * floor(p.z / 36.0 + 0.5);
    vec3 neon = vec3(0.75, 0.9, 1.0) * (lampAt(vec3(-9.0 - x, 9.5 - p.y, z - p.z), n) + lampAt(vec3(9.0 - x, 9.5 - p.y, z - p.z), n)) * 0.55;
    float hue = texture2D(tNoise, vec2(p.z * 0.0043, 0.2)).r, low = exp(-abs(p.y) * 0.045);
    neon += mix(vec3(1.0, 0.1, 0.55), vec3(1.0, 0.45, 0.12), smoothstep(0.42, 0.6, hue)) * (0.3 + 0.7 * max(-n.x, 0.0)) * low * 0.2 * exp(-max(x + 19.0, 0.0) * 0.05);
    neon += mix(vec3(0.1, 0.75, 1.0), vec3(0.45, 0.25, 1.0), smoothstep(0.42, 0.6, hue)) * (0.3 + 0.7 * max(n.x, 0.0)) * low * 0.2 * exp(-max(19.0 - x, 0.0) * 0.05);
    return neon * uNight;
  }
  float dx = p.x - 160.0 * clamp(floor(p.x / 160.0 + 0.5), -1.0, 1.0);
  float dz = p.z - 200.0 * clamp(floor(p.z / 200.0 + 0.5), -3.0, 0.0);
  float near = 0.0;
  if (abs(dx) < 34.0 && p.z < 30.0 && p.z > -630.0) near += lampAt(vec3((dx < 0.0 ? -7.9 : 7.9) - dx, 8.0 - p.y, LAMP_GAP * floor(p.z / LAMP_GAP + 0.5) - p.z), n);
  if (abs(dz) < 34.0 && abs(p.x) < 190.0) near += lampAt(vec3(LAMP_GAP * floor(p.x / LAMP_GAP + 0.5) - p.x, 8.0 - p.y, (dz < 0.0 ? -7.9 : 7.9) - dz), n);
  vec3 light = vec3(1.0, 0.72, 0.42) * near * uNight * 1.15;
  vec2 q = p.xz - uCar.xy; float c = cos(uCar.z), s = sin(uCar.z);
  q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  float ahead = -q.y - 1.9;
  if (ahead > 0.0 && ahead < 70.0) {
    float w = 0.5 + ahead * 0.2, beam = 0.0;
    beam += exp(-pow((q.x - 0.7) / w, 2.0)) + exp(-pow((q.x + 0.7) / w, 2.0));
    beam *= smoothstep(0.0, 3.0, ahead) * exp(-ahead * 0.045) * exp(-max(p.y - 0.5 - ahead * 0.05, 0.0) * 1.4);
    light += vec3(1.0, 0.95, 0.86) * beam * uCar.w * 1.5 * uNight;
  }
  if (uFilm.w > 0.0) { vec3 to = uFilm.xyz - p; float d2 = dot(to, to); light += vec3(1.0, 0.88, 0.72) * uFilm.w * uNight * max(dot(n, to), 0.0) / sqrt(d2) / (0.6 + d2); }
  return light;
}
`
/** Close to the car shadows are detailed. Toward the edge of that area the ones of the whole city take over. */
export const FAR_SHADOW = /* glsl */ `
#if NUM_DIR_LIGHT_SHADOWS > 0
uniform highp sampler2DShadow tCity;
uniform mat4 uCity;
uniform vec2 uCityOn;
float cityShadow(float close, vec3 at, vec3 n) {
  vec2 e = abs(at.xy - 0.5) * 2.0;
  float k = max(uCityOn.y, smoothstep(0.74, 0.96, max(e.x, e.y))) * uCityOn.x;
  if (k <= 0.0) return close;
  vec3 c = (uCity * vec4(vW + n * 0.3, 1.0)).xyz;
  if (any(lessThan(c, vec3(0.0))) || any(greaterThan(c, vec3(1.0)))) return mix(close, 1.0, k);
  vec2 t = 0.75 / vec2(textureSize(tCity, 0));
  c.z -= 0.0004;
  float far = texture(tCity, c + vec3(-t.x, -t.y, 0.0)) + texture(tCity, c + vec3(t.x, -t.y, 0.0)) + texture(tCity, c + vec3(-t.x, t.y, 0.0)) + texture(tCity, c + vec3(t.x, t.y, 0.0));
  return mix(close, far * 0.25, k);
}
#endif`
export const END = /* glsl */ `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`

/** Marks a picture as repeating, and as color when it is one. */
export const tiled = (t: Texture, color: boolean) => {
  t.wrapS = t.wrapT = RepeatWrapping
  t.anisotropy = 16
  if (color) t.colorSpace = SRGBColorSpace
  return t
}
