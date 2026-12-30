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
  /** The car's tail lights, brake lights, and turn signals on the left and on the right. */
  uSignals: { value: new Vector4() },
  /** The nearest police car with its lights on: place, direction, strength. Then how high its bar is, and its rhythm. */
  uSiren: { value: new Vector4() },
  uSirenAt: { value: new Vector2() },
  /** A lamp next to the camera for close-ups at night: x, y, z, strength. */
  uFilm: { value: new Vector4() },
  /** The flashlights in the mansion: place and strength, then the way they point and which way that is on the map. */
  uTorch: { value: Array.from({ length: 4 }, () => new Vector4()) },
  uBeam: { value: Array.from({ length: 4 }, () => new Vector4(0, 0, -1, 0)) },
  /** The alarm of the mansion, 0 to 1. */
  uAlarm: { value: 0 },
  /** Color and strength of the light under the car. */
  uGlow: { value: new Vector4() },
  /** How hard the ground shakes, 0 to 1. */
  uQuake: { value: 0 },
  /** The city folded over itself, see bend.ts: how far, how sharp the curve is, and where the car is along it. */
  uFold: { value: new Vector4() },
  /** The place of the car on the bent street, and how that street is tilted. */
  uHinge: { value: new Vector4(0, 0, 1, 0) },
  /** How high the city is under water, and whether it is at all. */
  uSea: { value: new Vector4(-1, 0, 0, 0) },
  tNoise: { value: empty },
  /** The shadows of the whole city, drawn once for every position of the sun. */
  tCity: { value: null as Texture | null },
  uCity: { value: new Matrix4() },
  /** How much the city's shadows count, and whether they also stand in for the detailed ones close by. */
  uCityOn: { value: new Vector2() },
} satisfies Record<string, IUniform>

/** Where a place in the flat city is seen. `folded` keeps to the world of the car, `seen` is in view space. */
export const FOLD = /* glsl */ `
uniform vec4 uHinge;
vec3 folded(vec3 p) {
  if (uFold.x <= 0.0) return p;
  float a = -p.z - 150.0, arc = clamp(a, 0.0, 408.0), t = arc * uFold.y, q = max(t, 1e-6), rest = max(a - 408.0, 0.0), c = cos(t), s = sin(t);
  // Towers would meet in the middle of the curve, so the higher the shorter
  float y = p.y > 0.0 ? mix(p.y, 112.0 * (1.0 - exp(-p.y / 112.0)), uFold.x * smoothstep(-38.0, 0.0, a) * smoothstep(446.0, 408.0, a)) : p.y;
  vec2 at = a <= 0.0 ? vec2(-p.z, y) : vec2(150.0 + arc * sin(q) / q + rest * c - y * s, arc * 2.0 * sin(q * 0.5) * sin(q * 0.5) / q + rest * s + y * c);
  at -= uHinge.xy;
  return vec3(p.x, dot(at, vec2(-uHinge.w, uHinge.z)), -(uFold.z + dot(at, uHinge.zw)));
}
vec4 seen(vec3 p) { return viewMatrix * vec4(folded(p), 1.0); }
`
/** The same for shaders that go without the rest of `COMMON`. */
export const FOLD_ALONE = `uniform vec4 uFold; ${FOLD}`
export const COMMON = /* glsl */ `
uniform float uTime, uSunPower, uNight, uStudio, uRound, uHaze, uClouds, uWet, uQuake;
uniform vec4 uFold, uSea;
uniform vec3 uZenith, uMid, uHorizon, uSun, uFog, uGround, uSunDir;
// Light that bounced off warm walls. It balances the blue of a clear sky, so other skies get none of it.
vec3 warmed(vec3 tint) { return mix(vec3(1.0), tint, smoothstep(0.02, 0.22, uMid.b - uMid.r)); }
uniform vec4 uCar, uGlow, uFilm, uSignals, uSiren;
uniform vec2 uSirenAt;
uniform sampler2D tNoise;
const float LAMP_GAP = ${LAMP_GAP.toFixed(1)};

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
/** What the water looks like where there is nothing else, from a height y. */
vec3 abyss(vec3 dir, float y) {
  vec3 blue = mix(vec3(0.022, 0.2, 0.27) * (0.3 + 0.13 * uSunPower), vec3(0.004, 0.026, 0.055), uNight);
  float up = smoothstep(-0.7, 1.0, dir.y), high = clamp(y / max(uSea.x, 1.0), 0.0, 1.0);
  return blue * (0.3 + 1.25 * up * up) * (0.65 + 0.6 * high) + blue * uSun * pow(max(dot(dir, uSunDir), 0.0), 7.0) * 0.8;
}
/** Water between the eye and a point. Red goes first, and light from the waves dances on everything. */
vec3 water(vec3 color, vec3 world) {
  float eye = cameraPosition.y, top = uSea.x;
  if (eye >= top && world.y >= top) return color;
  vec3 v = world - cameraPosition; float d = length(v), wet = eye < top && world.y < top ? d : d * (top - min(eye, world.y)) / max(abs(world.y - eye), 0.001);
  if (world.y < top) {
    float deep = top - world.y; vec2 q = world.xz + world.y * vec2(0.45, 0.3), m = vec2(uTime * 0.011, uTime * 0.008);
    float a = texture2D(tNoise, q * 0.047 + m).r + texture2D(tNoise, q.yx * 0.053 - m).g, net = pow(clamp(1.0 - abs(a - 1.0) * 5.0, 0.0, 1.0), 3.0);
    color *= exp(-deep * vec3(0.03, 0.007, 0.005)) * (0.85 + 1.5 * net * (1.0 - 0.85 * uNight) * exp(-d * 0.015) * min(deep, 1.0));
  }
  return color * exp(-wet * vec3(0.05, 0.015, 0.013)) + abyss(v / max(d, 0.001), min(eye, top)) * (1.0 - exp(-wet * 0.027));
}
/** Air between the eye and a point, thickest near the ground and warmer towards the sun. */
vec3 haze(vec3 color, vec3 world) {
  if (uSea.y > 0.0) { color = water(color, world); if (cameraPosition.y < uSea.x) return color; }
  vec3 v = world - cameraPosition;
  float d = length(v);
  float glow = pow(max(dot(v / d, uSunDir), 0.0), 5.0);
  float low = exp(-max(world.y, 0.0) * 0.006);
  // In a folded city everything is closer than the map says
  float k = 1.0 - exp(-(d * 0.0009 + d * d * 0.0000016) * uHaze * low * (1.0 - 0.88 * uFold.x));
  return mix(color, uFog * (0.72 + 0.2 * uSunPower * glow), k);
}
`
/**
 * Low beams at a point in front of a car: right, up, ahead. Two lamps, a hot spot far down the lane, a wide soft carpet close by,
 * and the sharp upper edge that rises to the right, so that nobody who comes the other way is blinded.
 */
export const BEAM = /* glsl */ `
float lowBeam(vec3 p) {
  if (p.z <= 0.05) return 0.0;
  float sum = 0.0;
  for (float s = -1.0; s < 2.0; s += 2.0) {
    float h = (p.x - 0.68 * s) / p.z, v = (p.y - 0.65) / p.z, edge = -0.008 + clamp(h * 0.3, 0.0, 0.035);
    float hot = exp(-h * h * 22.0) * exp(-pow((v + 0.03) * 17.0, 2.0)), wide = exp(-h * h * 2.6) * exp(-max(-v, 0.0) * 3.4);
    sum += (hot + 0.42 * wide) * (0.03 + 0.97 * smoothstep(edge + 0.012, edge - 0.006, v));
  }
  return sum * smoothstep(0.0, 2.2, p.z) / (1.0 + p.z * 0.035 + p.z * p.z * 0.0011);
}`
/**
 * The rhythm of a police light bar. Red on the left has its turn, then blue on the right. Only the small LEDs strobe.
 * Everything large, the shine and the light on the street, swells and fades once per turn: fast flashes over the whole picture can hurt people.
 */
export const SIREN = /* glsl */ `
float turnOf(float t, float side) { return fract(t * 1.15 + (side < 0.0 ? 0.0 : 0.5)); }
float swell(float t, float side) { float k = turnOf(t, side); return smoothstep(0.0, 0.07, k) * smoothstep(0.56, 0.3, k); }
float strobe(float t, float side, float cell) {
  float k = turnOf(t, side), burst = step(k, 0.46) * step(fract(k * 8.7), 0.62);
  // The modules in the middle keep to a slower beat of their own
  return cell > 4.5 && cell < 6.5 ? step(k, 0.24) : burst;
}
/** What falls on the ground around the car: q is right and back. */
vec3 flashes(vec2 q, float high, float t) {
  float d = length(q), side = q.x / (d + 0.6), power = 5.0 / (high * high + 3.5 + d * d * 0.32);
  return (vec3(1.0, 0.03, 0.015) * swell(t, -1.0) * (0.55 - 0.45 * side) + vec3(0.03, 0.16, 1.0) * swell(t, 1.0) * (0.55 + 0.45 * side)) * power;
}`
/** Light from the street lamps and the car's own headlights. Costs nothing by day. */
export const LAMPS = /* glsl */ `
${BEAM}
${SIREN}
/** The visitor's car sets this to 0: its lamps do not light its own body. */
float others = 1.0;
float lampAt(vec3 to, vec3 n) { float d2 = dot(to, to); return max(dot(n, to), 0.0) / sqrt(d2) * 34.0 / (d2 + 14.0); }
uniform vec4 uTorch[4], uBeam[4];
uniform float uAlarm;
/** One flashlight in the mansion: a hot middle, a ring, and a soft edge. */
vec3 torch(int i, vec3 p, vec3 n) {
  vec3 to = uTorch[i].xyz - p; float d = max(length(to), 0.05), c = dot(-to / d, uBeam[i].xyz), r = acos(clamp(c, -1.0, 1.0)) / 0.5;
  float spot = 0.75 * exp(-r * r * 9.0) + 0.42 * smoothstep(1.0, 0.72, r) + 0.16 * exp(-pow((r - 0.62) * 9.0, 2.0));
  return vec3(1.0, 0.94, 0.82) * uTorch[i].w * spot * (0.12 + 0.88 * max(dot(n, to / d), 0.0)) / (0.55 + d * d * 0.085);
}
vec3 alarmed(vec3 p, vec3 n) { return vec3(1.0, 0.035, 0.02) * uAlarm * (0.09 + 0.36 * swell(uTime * 0.62, -1.0)) * (0.7 + 0.3 * n.y); }
/** A little light from the camera, so that nobody gets lost in the dark. */
vec3 fill(vec3 p, vec3 n) { vec3 to = uFilm.xyz - p; float d2 = dot(to, to); return vec3(0.62, 0.78, 1.0) * uFilm.w * (0.2 + 0.8 * max(dot(n, to), 0.0) / sqrt(d2 + 0.01)) / (1.0 + d2 * 0.6); }
vec3 lampLight(vec3 p, vec3 n) {
  if (p.x > 7900.0 && p.x < 8100.0) {
    vec3 sum = alarmed(p, n) + fill(p, n) + vec3(0.09, 0.12, 0.19) + vec3(0.35, 0.5, 0.85) * pow(1.0 - max(dot(n, normalize(cameraPosition - p)), 0.0), 2.5) * (0.6 + 0.4 * n.y);
    for (int i = 0; i < 4; i++) if (uTorch[i].w > 0.0) sum += torch(i, p, n);
    return sum;
  }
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
  // Down in the river the lamps stand far up on both banks
  if (p.x > 5800.0 && p.x < 6200.0) return vec3(1.0, 0.74, 0.46) * uNight * (0.09 + 0.09 * n.y + 0.13 * abs(n.x) + 0.05 * abs(n.z)) * (0.75 + 0.25 * cos(p.z * 0.1396));
  float dx = p.x - 160.0 * clamp(floor(p.x / 160.0 + 0.5), -1.0, 1.0);
  float dz = p.z - 200.0 * clamp(floor(p.z / 200.0 + 0.5), -3.0, 0.0);
  float near = 0.0;
  if (abs(dx) < 34.0 && p.z < 30.0 && p.z > -630.0) near += lampAt(vec3((dx < 0.0 ? -7.9 : 7.9) - dx, 8.0 - p.y, LAMP_GAP * floor(p.z / LAMP_GAP + 0.5) - p.z), n);
  if (abs(dz) < 34.0 && abs(p.x) < 190.0) near += lampAt(vec3(LAMP_GAP * floor(p.x / LAMP_GAP + 0.5) - p.x, 8.0 - p.y, (dz < 0.0 ? -7.9 : 7.9) - dz), n);
  vec3 light = vec3(1.0, 0.72, 0.42) * near * uNight * 1.15;
  vec2 q = p.xz - uCar.xy; float c = cos(uCar.z), s = sin(uCar.z);
  q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  float ahead = -q.y - 1.9, back = q.y - 2.0;
  if (others > 0.5 && ahead > 0.0 && ahead < 90.0) light += vec3(1.0, 0.93, 0.82) * lowBeam(vec3(q.x, p.y, ahead)) * (0.05 + 0.4 * max(n.y, 0.0) + 0.3 * max(dot(n, normalize(vec3(s * -q.y, 0.65 - p.y, c * -q.y))), 0.0)) * uCar.w * uNight * 5.0;
  // A police car with its lights on colors the whole street
  if (uSiren.w > 0.0) {
    vec2 a = p.xz - uSiren.xy; float k = cos(uSiren.z), l = sin(uSiren.z), up = uSirenAt.x - p.y;
    if (dot(a, a) < 1600.0) light += flashes(vec2(k * a.x - l * a.y, l * a.x + k * a.y), up, uTime + uSirenAt.y) * (0.25 + 0.75 * max(dot(n, normalize(vec3(-a.x, up, -a.y))), 0.0)) * uSiren.w * uNight * 1.3 * smoothstep(1600.0, 700.0, dot(a, a));
  }
  // Brake lights turn whatever is behind the car red, and turn signals beat on the corners
  if (others > 0.5 && dot(q, q) < 90.0 && uCar.w > 0.0) {
    float side = q.x < 0.0 ? uSignals.z : uSignals.w;
    light += vec3(1.0, 0.035, 0.015) * (0.28 * uSignals.x + 0.6 * uSignals.y) * exp(-length(vec3(max(abs(q.x) - 0.5, 0.0), (p.y - 0.5) * 0.8, back - 0.5)) * 1.1) * smoothstep(-0.5, 0.5, back) * uNight;
    if (side > 0.0) light += vec3(1.0, 0.34, 0.03) * side * 0.85 * exp(-length(vec3(abs(q.x) - 1.3, (p.y - 0.4) * 0.8, abs(q.y) - 2.2)) * 1.25) * uNight;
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
