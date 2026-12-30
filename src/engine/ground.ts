import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Path, PlaneGeometry, ShaderMaterial, Shape, Sprite, SpriteMaterial,
  SRGBColorSpace, Vector2, Vector4, type Texture, type Vector3,
} from 'three'
import { BLOCK_X, BLOCK_Z, CUSTOMS, NORTH, PARK_Z, SCHOOL, STREET, YARD, type P2, type Rect } from './map'
import { world } from './materials'
import { COMMON, END, FOLD_ALONE, shared } from './shared'

/** Height of the pavement above the street. */
export const KERB = 0.14
const f = (n: number) => n.toFixed(2)
const inRect = (r: Rect) => `area(p, vec4(${f(r.x0)}, ${f(r.x1)}, ${f(r.z0)}, ${f(r.z1)}))`

const HELPERS = /* glsl */ `
float stripe(float x, float at, float w) { float aa = fwidth(x) + 0.004; return smoothstep(w + aa, w, abs(x - at)); }
float band(float x, float a, float b) { float aa = fwidth(x) + 0.004; return smoothstep(a - aa, a, x) * smoothstep(b + aa, b, x); }
vec2 toLocal(vec2 p, vec3 car) { p -= car.xy; float c = cos(car.z), s = sin(car.z); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
// How much of a pixel that is w wide lies between a and b, and how much of it a pattern of period 1 covers with a share of d.
// Hard edges would blink while the car moves.
float cover(float x, float a, float b, float w) { w = max(w, 0.004); return clamp((min(x + w * 0.5, b) - max(x - w * 0.5, a)) / w, 0.0, 1.0); }
// Lines stay about a pixel wide in the distance, so that lanes can still be read there
float line(float x, float half_, float w) { half_ = max(half_, min(w * 0.45, 0.22)); return cover(x, -half_, half_, w); }
float sum(float t, float d) { return floor(t) * d + min(fract(t), d); }
float dashes(float t, float d, float w) { w = clamp(w, 0.002, 40.0); return clamp((sum(t + w * 0.5, d) - sum(t - w * 0.5, d)) / w, 0.0, 1.0); }
float area(vec2 p, vec4 r) { return step(r.x, p.x) * step(p.x, r.y) * step(r.z, p.y) * step(p.y, r.w); }
/** Distances to the nearest avenue and street. */
vec2 grid(vec2 p) { return vec2(p.x - 160.0 * clamp(floor(p.x / 160.0 + 0.5), -1.0, 1.0), p.y - 200.0 * clamp(floor(p.y / 200.0 + 0.5), -3.0, 0.0)); }`

/** Lamps mirrored in a wet surface: long streaks towards the eye. */
const STREAKS = /* glsl */ `
vec3 streaks(vec3 p, vec3 n, float dx, float dz) {
  vec3 v = normalize(p - cameraPosition), r = reflect(v, n), sum = vec3(0.0);
  bool ns = abs(dx) < abs(dz);
  float along = ns ? p.z : p.x, first = floor(along / LAMP_GAP + 0.5), way = sign(ns ? r.z : r.x);
  for (int i = 0; i < 3; i++) for (int s = -1; s < 2; s += 2) {
    float side = float(s) * 7.9 - (ns ? dx : dz), run = (first + way * float(i)) * LAMP_GAP - along;
    vec3 l = normalize(ns ? vec3(side, 8.0, run) : vec3(run, 8.0, side));
    vec2 miss = vec2(length(l.xz) * length(r.xz) > 0.001 ? (l.x * r.z - l.z * r.x) / max(length(r.xz), 0.05) : 0.0, l.y - r.y);
    sum += vec3(1.0, 0.68, 0.36) * exp(-abs(miss.x) * 34.0 - abs(miss.y) * 5.0) / (1.0 + float(i) * 0.4);
  }
  return sum;
}`

function roadMaterial(ground: Ground, asphalt: Texture) {
  return world(new MeshStandardMaterial({ roughness: 0.9 }), 'road', {
    uniforms: { tAsphalt: { value: asphalt }, uBay: { value: ground.bay }, uBayShape: { value: ground.bayShape }, uGuide: ground.guide, uCarSize: { value: ground.size } },
    head: /* glsl */ `
      uniform sampler2D tAsphalt; uniform vec4 uBay, uBayShape; uniform vec3 uGuide; uniform vec2 uCarSize;
      ${HELPERS} ${STREAKS}
      float rough = 0.9, metal = 0.0, indoor = 0.0, shade = 0.0, puddle = 0.0, school = 0.0; vec2 away;
      // Paint on one street. x runs across it, with the right side of travel positive; g runs along it.
      // c is the distance to the nearest crossing in the direction of travel, m the distance to the crossing for people halfway.
      // wx and wg are the size of a pixel across the street and along it.
      vec2 paint(float x, float g, float c, float m, float wx, float wg) {
        float clear = cover(abs(c), 15.9, 999.0, wg) * cover(abs(m), 4.4, 999.0, wg);
        float dash = dashes(g / 12.0, 0.3, wg / 12.0);
        float white = (line(abs(x) - 3.62, 0.055, wx) * dash + line(abs(x) - 7.1, 0.05, wx)) * clear;
        white = max(white, line(mod(g - ${f(PARK_Z)}, 7.0) - 3.5, 0.05, wg) * cover(abs(x), 7.1, 9.3, wx) * step(24.0, abs(c)) * step(12.0, abs(m)));
        float bars = dashes(x / 1.2 + 0.25, 0.5, wx / 1.2) * cover(x, -9.1, 9.1, wx);
        white = max(white, bars * max(cover(abs(c), 11.0, 13.8, wg), cover(m, -1.6, 1.6, wg)));
        white = max(white, cover(abs(c), 14.9, 15.4, wg) * cover(x * -sign(c), 0.3, 7.1, wx));
        // Shark teeth where cars give way to people
        float tooth = abs(fract(x / 0.9) - 0.5) * 2.0, reach = (abs(m) - 3.2) / 0.7;
        float soft = wg / 0.7 + wx / 0.45, teeth = smoothstep(-soft * 0.5, soft * 0.5, 1.0 - tooth - reach);
        white = max(white, mix(teeth, 0.5, smoothstep(0.6, 1.6, soft)) * cover(reach, 0.0, 1.0, wg / 0.7) * cover(x * -sign(m), 0.3, 7.1, wx));
        // Double yellow in the middle
        return vec2(white, line(abs(x) - 0.14, 0.05, wx) * clear);
      }`,
    albedo: /* glsl */ `
      vec2 p = vW.xz; away = grid(p);
      float px = length(vec2(dFdx(p.x), dFdy(p.x))), pz = length(vec2(dFdx(p.y), dFdy(p.y)));
      float dx = away.x, dz = away.y;
      float ns = step(abs(dx), 9.7) * step(p.y, 9.7) * step(-609.7, p.y), ew = step(abs(dz), 9.7) * step(abs(p.x), 169.7);
      float dist = length(cameraPosition - vW), detail = exp(-dist * 0.03);
      vec3 n1 = texture2D(tNoise, p * 0.013).rgb, n2 = texture2D(tNoise, p.yx * 0.071 + 0.3).rgb;
      school = ${inRect(SCHOOL.hall)}; float workshop = ${inRect(CUSTOMS.hall)};
      indoor = max(school, workshop);
      vec3 a = texture2D(tAsphalt, p * 0.25).rgb;
      a = mix(a, texture2D(tAsphalt, p.yx * 0.087 + 0.4).rgb, 0.35);
      // Bleached by the sun: lighter and warmer than new asphalt
      a = (a * 1.25 + 0.012) * vec3(1.03, 1.0, 0.95) * (0.72 + 0.6 * n1.b);
      // Tar in old cracks, oil in the middle of each lane, tyres on either side of it
      float thin = fwidth(n1.r), crack = smoothstep(0.006 + thin, 0.002, abs(n1.r - 0.5)) * 0.004 / (0.004 + thin) * smoothstep(0.52, 0.66, n1.b);
      a *= 1.0 - 0.28 * crack;
      float acrossRoad = ns > 0.5 ? abs(dx) : abs(dz);
      float lane = min(abs(acrossRoad - 1.85), abs(acrossRoad - 5.35));
      float inStreet = max(ns, ew) * step(ns * ew, 0.5);
      a *= 1.0 - inStreet * (0.24 * exp(-lane * lane * 5.0) * (0.5 + n2.r) - 0.1 * exp(-pow(lane - 0.8, 2.0) * 14.0));
      a *= 1.0 - 0.45 * inStreet * smoothstep(0.8, 0.0, 9.7 - acrossRoad);

      vec2 marks = vec2(0.0);
      if (ns > 0.5 && ew < 0.5) marks = paint(dx, p.y, -dz, -(p.y + 60.0 - 200.0 * floor((p.y + 60.0) / 200.0 + 0.5)), px, pz);
      if (ew > 0.5 && ns < 0.5) marks = paint(dz, p.x, dx, p.x - 80.0 * sign(p.x), pz, px);
      float lot = ${inRect({ ...SCHOOL.lot, x0: 9.7, x1: 46 })};
      float gap = abs(p.y - ${f(SCHOOL.door.z)});
      marks.x = max(marks.x, lot * line(mod(p.y - ${f(SCHOOL.door.z)} + 1.5, 3.2) - 1.6, 0.05, pz) * cover(p.x, 34.2, 39.8, px) * step(2.4, gap) * step(gap, 23.0));
      marks.x = max(marks.x, lot * dashes(p.x / 1.1, 0.5, px / 1.1) * cover(gap, -1.7, 1.7, pz) * step(34.0, p.x));
      float edge = box(p - vec2(${f((YARD.lot.x0 + YARD.lot.x1) / 2)}, ${f((YARD.lot.z0 + YARD.lot.z1) / 2)}), vec2(${f((YARD.lot.x1 - YARD.lot.x0) / 2 - 1)}, ${f((YARD.lot.z1 - YARD.lot.z0) / 2 - 1)}), 2.0);
      marks.x = max(marks.x, line(edge, 0.05, max(px, pz)));
      // The eye sees a half painted pixel as brighter than half
      marks = pow(marks, vec2(1.7));
      float left = a.r * 1.6 + n2.r * 0.45 + n1.g * 0.12, blur = min(fwidth(left), 0.3), worn = smoothstep(0.24 - blur, 0.5 + blur, left);
      diffuseColor.rgb = mix(a, vec3(0.62, 0.62, 0.58) * (0.8 + 0.4 * n2.r), marks.x * worn);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.36, 0.04) * (0.8 + 0.4 * n2.r), marks.y * worn);
      rough = 0.94 - 0.2 * marks.x - 0.1 * n2.r;

      if (indoor < 0.5) {
        // Rain: a dark film everywhere, standing water where the street is low
        float low = smoothstep(0.62, 0.4, n1.b * 0.7 + n2.b * 0.3 - 0.1 * smoothstep(3.0, 0.0, 9.7 - acrossRoad) * inStreet);
        puddle = low * smoothstep(0.3, 0.9, uWet);
        diffuseColor.rgb *= 1.0 - 0.5 * uWet;
        rough = mix(rough, 0.34, uWet);
        rough = mix(rough, 0.035, puddle);
      } else if (school > 0.5) {
        // Large stone tiles, each a slightly different piece
        vec2 slab = floor(p / 1.2), seam = abs(fract(p / 1.2) - 0.5) * 1.2;
        float cloud = texture2D(tNoise, p * 0.16 + hash(slab) * 7.0).b * 0.7 + texture2D(tNoise, p * 0.7 + hash(slab) * 3.0).r * 0.3;
        diffuseColor.rgb = vec3(0.27, 0.255, 0.235) * (0.74 + 0.4 * cloud + 0.08 * hash(slab));
        diffuseColor.rgb *= 1.0 - 0.45 * detail * smoothstep(0.594, 0.598, max(seam.x, seam.y));
        rough = 0.2;
      } else {
        vec3 resin = vec3(0.036, 0.038, 0.042) * (0.7 + 0.6 * n2.b);
        vec3 tape = vec3(0.8, 0.5, 0.03);
        resin = mix(resin, tape, stripe(box(p - vec2(${f(CUSTOMS.spot.x)}, ${f(CUSTOMS.spot.z)}), vec2(3.6, 1.9), 0.3), 0.0, 0.05));
        resin = mix(resin, tape, dashes((p.x + p.y) * 1.4, 0.5, (px + pz) * 1.4) * step(abs(p.x - 30.9), 0.35) * step(abs(p.y - ${f(CUSTOMS.door.z)}), 3.9));
        diffuseColor.rgb = resin;
        rough = 0.09 + 0.12 * n2.r;
      }
      vec2 car = toLocal(p, uCar.xyz);
      shade = smoothstep(0.5, -0.5, box(car, uCarSize, min(uCarSize.x, 0.5)));`,
    surface: 'roughnessFactor = rough; metalnessFactor = 0.0;',
    normal: /* glsl */ `
      if (indoor < 0.5) {
        vec2 bump = (texture2D(tNoise, vW.xz * 0.9).rg - 0.5) * 0.16 * exp(-length(cameraPosition - vW) * 0.05) * (1.0 - puddle);
        // Rings of rain in the puddles
        if (uWet > 0.9) {
          vec2 cell = floor(vW.xz * 2.2), q = fract(vW.xz * 2.2) - 0.5;
          float h = hash(cell), age = fract(uTime * 1.6 + h), r = length(q);
          bump += normalize(q + 0.001) * sin((r - age * 0.5) * 60.0) * smoothstep(0.08, 0.0, abs(r - age * 0.5)) * (1.0 - age) * 0.18 * exp(-length(cameraPosition - vW) * 0.08);
        }
        N = normalize(vec3(bump.x, 1.0, bump.y));
        normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);
      }`,
    light: /* glsl */ `
      if (indoor > 0.5) {
        reflectedLight.directDiffuse = diffuseColor.rgb * (school > 0.5 ? vec3(0.95, 0.9, 0.82) : vec3(0.85, 0.92, 1.0) * 1.5);
        reflectedLight.indirectDiffuse = vec3(0.0);
        reflectedLight.directSpecular = vec3(0.0);
        if (school > 0.5) {
          // The polished floor mirrors the lights in the ceiling
          vec3 look = normalize(vW - cameraPosition), up = reflect(look, vec3(0.0, 1.0, 0.0));
          vec2 lamp = vW.xz + up.xz / max(up.y, 0.02) * 4.25;
          float soft = 0.05 + 0.03 * length(lamp - vW.xz), across = abs(mod(lamp.y - ${f(SCHOOL.door.z)}, 5.0) - 2.5), run = abs(mod(lamp.x - ${f(SCHOOL.hall.x0 + 3.5)} + 2.3, 4.6) - 2.3);
          float lit = smoothstep(0.11 + soft, 0.11 - soft, across) * smoothstep(1.5 + soft, 1.5 - soft, run);
          lit *= step(${f(SCHOOL.hall.x0)}, lamp.x) * step(lamp.x, ${f(SCHOOL.hall.x1 - 1)}) * step(abs(lamp.y - ${f(SCHOOL.door.z)}), 14.0) * min(1.0, 0.22 / soft);
          reflectedLight.indirectSpecular = (vec3(0.3) + 2.2 * lit) * (0.04 + 0.6 * pow(1.0 - max(dot(N, -look), 0.0), 4.0));
        }
      } else {
        // Light that falls out of the school
        float spill = exp(-max(46.0 - vW.x, 0.0) * 0.16) * smoothstep(22.0, 12.0, abs(vW.z - ${f(SCHOOL.door.z)})) * step(20.0, vW.x) * step(vW.x, 46.0);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.86, 0.66) * spill * (0.1 + 1.3 * uNight);
        if (uNight * uWet > 0.02) reflectedLight.directSpecular += streaks(vW, N, away.x, away.y) * uNight * uWet * (0.35 + 1.1 * puddle);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.05, 0.03) * exp(-length(vec2(car.x * 0.9, car.y - 2.6)) * 1.5) * uCar.w * uNight * 0.75;
      }
      if (indoor < 0.5) { reflectedLight.indirectDiffuse *= 1.3 * warmed(vec3(1.06, 1.0, 0.88)); reflectedLight.indirectSpecular *= mix(warmed(vec3(1.1, 1.0, 0.86)), vec3(1.0), uWet); }
      float dim = 1.0 - 0.88 * shade;
      reflectedLight.directDiffuse *= dim; reflectedLight.indirectDiffuse *= dim; reflectedLight.indirectSpecular *= dim; reflectedLight.directSpecular *= dim;
      // Neon under the car
      float under = exp(-max(box(car, uCarSize * vec2(1.0, 0.92), 0.4), 0.0) * 2.3);
      totalEmissiveRadiance += uGlow.rgb * uGlow.w * under * (0.35 + 0.65 * smoothstep(-0.5, 0.0, box(car, uCarSize, 0.4))) * (0.35 + diffuseColor.rgb * 4.0) * 1.5;
      // The space to stop in lights up
      if (uBay.w > 0.001) {
        float d = box(toLocal(vW.xz, uBay.xyz), uBayShape.xy, 0.2), aa = fwidth(d) + 0.01;
        vec2 l = toLocal(vW.xz, uBay.xyz);
        float inner = smoothstep(0.0, -0.1, d), rim = smoothstep(0.1 + aa, 0.1, abs(d + 0.1)), hatch = (l.x + l.y) * 0.72, soft = fwidth(hatch) + 0.01;
        float stripes = smoothstep(0.25 + soft, 0.25 - soft, abs(fract(hatch) - 0.5)) * (1.0 - uBayShape.z), mark = max(rim, inner * (0.16 + 0.34 * stripes + 0.3 * uBayShape.z)) * uBay.w;
        // Paint covers the asphalt, so that it shows in bright sun as well
        reflectedLight.directDiffuse *= 1.0 - 0.8 * mark; reflectedLight.indirectDiffuse *= 1.0 - 0.8 * mark;
        totalEmissiveRadiance += uGuide * mark * (0.5 + 0.08 * sin(uTime * 3.0)) * (1.0 - shade * 0.8);
      }`,
  })
}

const pavementMaterial = (ground: Ground, concrete: Texture) => world(new MeshStandardMaterial({ roughness: 0.85 }), 'pavement', {
  uniforms: { tConcrete: { value: concrete }, uBay: { value: ground.bay }, uBayShape: { value: ground.bayShape }, uGuide: ground.guide },
  head: `uniform sampler2D tConcrete; uniform vec4 uBay, uBayShape; uniform vec3 uGuide; ${HELPERS} ${STREAKS} float rough = 0.85, puddle = 0.0, marked = 0.0; vec2 away;`,
  albedo: /* glsl */ `
    vec2 p = vW.xz; away = grid(p);
    vec3 n1 = texture2D(tNoise, p * 0.017).rgb, n2 = texture2D(tNoise, p * 0.09).rgb;
    vec3 slab = texture2D(tConcrete, p / 1.8).rgb * (0.68 + 0.4 * n1.b + 0.2 * n2.r) * vec3(1.02, 1.0, 0.96);
    // Every slab was poured on its own day; some have been replaced, all have gum on them
    slab *= 0.9 + 0.2 * hash(floor(p / 1.8) + 3.0);
    slab *= 1.0 - 0.35 * smoothstep(0.7, 0.8, texture2D(tNoise, p * 0.31).g) * step(0.5, n2.b);
    vec2 q = abs(away) - 9.7;
    float kerb = (q.x > -0.02 && q.y > -0.02) ? min(q.x, q.y) : max(q.x, q.y);
    if (q.x > 0.0 && q.y > 0.0 && max(q.x, q.y) < 5.0) kerb = 5.0 - length(5.0 - q);
    float isKerb = max(smoothstep(0.2, 0.17, kerb), 1.0 - smoothstep(0.4, 0.6, N0.y));
    vec3 stone = vec3(0.33, 0.32, 0.3) * (0.7 + 0.5 * n2.r);
    // Red curbs near the crossings: no stopping
    float run = max(abs(away.x), abs(away.y));
    stone = mix(stone, vec3(0.42, 0.035, 0.025) * (0.6 + 0.7 * n2.g), smoothstep(0.3, 0.46, n2.r + 0.18) * band(run, 16.0, 25.0));
    // The curb beside the space to stop in lights up with it
    if (uBay.w > 0.001) {
      vec2 l = abs(toLocal(p, uBay.xyz)) - uBayShape.xy;
      marked = isKerb * step(l.x, 1.1) * step(l.y, 0.0) * uBay.w;
    }
    diffuseColor.rgb = mix(slab, stone, isKerb) * (1.0 - 0.8 * marked);
    puddle = smoothstep(0.55, 0.38, n1.b) * smoothstep(0.5, 1.0, uWet) * step(0.5, N0.y);
    diffuseColor.rgb *= 1.0 - 0.45 * uWet;
    rough = mix(mix(0.86, 0.45, uWet), 0.05, puddle);`,
  surface: 'roughnessFactor = rough;',
  light: 'totalEmissiveRadiance += uGuide * marked * 0.45; if (uNight * uWet > 0.02) reflectedLight.directSpecular += streaks(vW, N, away.x, away.y) * uNight * uWet * (0.2 + puddle);',
  both: 'varying vec3 N0;',
  vertex: 'N0 = normal;',
})

/** Blocks of pavement with rounded corners, and openings for the places a car can turn into. */
function pavement(material: MeshStandardMaterial) {
  const group = new Group(), R = 5
  const slab = (s: Shape) => {
    const g = new ExtrudeGeometry(s, { depth: KERB, bevelEnabled: false, curveSegments: 8 }).rotateX(Math.PI / 2).translate(0, KERB, 0)
    const m = new Mesh(g, material)
    m.receiveShadow = true
    group.add(m)
  }
  // The plan is drawn in x and z. Turning it flat keeps z as it is.
  const { lot, hall } = SCHOOL, { apron, hall: shop } = CUSTOMS
  const east: Record<number, P2[]> = {
    0: [[0, lot.z1], [lot.x1, lot.z1], [lot.x1, hall.z1 + 0.3], [hall.x1 + 0.3, hall.z1 + 0.3], [hall.x1 + 0.3, hall.z0 - 0.3], [lot.x1, hall.z0 - 0.3], [lot.x1, lot.z0], [0, lot.z0]],
    1: [[0, apron.z1], [apron.x1, apron.z1], [apron.x1, shop.z1 + 0.4], [shop.x1 + 0.4, shop.z1 + 0.4], [shop.x1 + 0.4, shop.z0 - 0.4], [apron.x1, shop.z0 - 0.4], [apron.x1, apron.z0], [0, apron.z0]],
  }
  const { gate, lot: yard } = YARD
  const west: Record<number, P2[]> = { 0: [[0, gate.z0], [yard.x1, gate.z0], [yard.x1, yard.z0], [yard.x0, yard.z0], [yard.x0, yard.z1], [yard.x1, yard.z1], [yard.x1, gate.z1], [0, gate.z1]] }
  for (const c of [0, 1]) for (const k of [0, 1, 2]) {
    const x0 = (c - 1) * BLOCK_X + STREET, x1 = c * BLOCK_X - STREET, z1 = -BLOCK_Z * k - STREET, z0 = -BLOCK_Z * (k + 1) + STREET
    const s = new Shape()
    s.moveTo(x0 + R, z0)
    s.lineTo(x1 - R, z0); s.absarc(x1 - R, z0 + R, R, -Math.PI / 2, 0, false)
    if (c === 0) for (const [x, z] of west[k] ?? []) s.lineTo(x || x1, z)
    s.lineTo(x1, z1 - R); s.absarc(x1 - R, z1 - R, R, 0, Math.PI / 2, false)
    s.lineTo(x0 + R, z1); s.absarc(x0 + R, z1 - R, R, Math.PI / 2, Math.PI, false)
    if (c === 1) for (const [x, z] of east[k] ?? []) s.lineTo(x || x0, z)
    s.lineTo(x0, z0 + R); s.absarc(x0 + R, z0 + R, R, Math.PI, Math.PI * 1.5, false)
    slab(s)
  }
  const far = (m: number, s: Path) => {
    const [x, z0, z1] = [BLOCK_X + m, NORTH - m, m]
    s.moveTo(-x, z0); s.lineTo(x, z0); s.lineTo(x, z1); s.lineTo(-x, z1); s.closePath()
    return s
  }
  const outer = far(260, new Shape()) as Shape
  outer.holes.push(far(STREET, new Path()))
  slab(outer)
  return group
}

export class Ground {
  readonly group = new Group()
  readonly guide = { value: new Color('#3df5b0') }
  /** The lit space: centre x, centre z, yaw, strength. */
  readonly bay = new Vector4(0, 0, 0, 0)
  /** Its half width, half length, and 1 once the car stands in it. */
  readonly bayShape = new Vector4(1.25, 3.3, 0, 0)
  /** Half width and half length of the shadow under the car. */
  readonly size = new Vector2(0.98, 2.3)

  constructor(asphalt: Texture, concrete: Texture) {
    const road = new Mesh(new PlaneGeometry(1200, 1200).rotateX(-Math.PI / 2), roadMaterial(this, asphalt))
    road.position.z = NORTH / 2
    road.receiveShadow = true
    this.group.add(road, pavement(pavementMaterial(this, concrete)))
  }
}

/** Stands over the space the examiner means: low walls of light around it, and a pin that shows from far down the street. */
export class SpaceMark {
  readonly group = new Group()
  private readonly pin: Sprite

  constructor(private readonly ground: Ground) {
    const walls = new Mesh(new BoxGeometry(2, 1, 2).translate(0, 0.5, 0), new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
      uniforms: { ...shared, uGuide: ground.guide, uBay: { value: ground.bay }, uBayShape: { value: ground.bayShape } },
      vertexShader: /* glsl */ `
        uniform vec4 uBay, uBayShape; varying float vUp; varying float vSide;
        void main() {
          vUp = position.y; vSide = 1.0 - abs(normal.y);
          vec2 l = position.xz * uBayShape.xy; float c = cos(uBay.z), s = sin(uBay.z);
          gl_Position = projectionMatrix * viewMatrix * vec4(uBay.x + c * l.x + s * l.y, 0.02 + position.y * 0.95, uBay.y - s * l.x + c * l.y, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON} uniform vec3 uGuide; uniform vec4 uBay; varying float vUp; varying float vSide;
        void main() {
          if (vSide < 0.5) discard;
          gl_FragColor = vec4(uGuide * pow(1.0 - vUp, 1.8) * 0.3 * uBay.w, 1.0);
          ${END}
        }`,
    }))
    walls.frustumCulled = false
    walls.renderOrder = 2
    const c = document.createElement('canvas'), g = c.getContext('2d')!
    c.width = 128; c.height = 160
    g.fillStyle = '#04130d'
    g.beginPath(); g.arc(64, 64, 60, Math.PI * 0.8, Math.PI * 0.2); g.lineTo(64, 158); g.closePath(); g.fill()
    g.fillStyle = '#3df5b0'
    g.beginPath(); g.arc(64, 64, 52, Math.PI * 0.8, Math.PI * 0.2); g.lineTo(64, 146); g.closePath(); g.fill()
    g.fillStyle = '#04130d'
    g.font = '800 82px system-ui, sans-serif'
    g.textAlign = 'center'
    g.fillText('P', 64, 92)
    const map = new CanvasTexture(c)
    map.colorSpace = SRGBColorSpace
    // Nothing hides the pin: trees and lamps stand along every curb
    this.pin = new Sprite(new SpriteMaterial({ map, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false }))
    this.pin.center.set(0.5, 0)
    this.pin.renderOrder = 5
    this.group.add(walls, this.pin)
    this.group.visible = false
  }

  update(on: boolean, eye: Vector3, time: number) {
    const { bay } = this.ground, d = Math.hypot(eye.x - bay.x, eye.y, eye.z - bay.y), size = Math.max(0.9, d * 0.05)
    this.group.visible = on && bay.w > 0.01
    this.pin.position.set(bay.x, 1.9 + Math.sin(time * 3) * 0.12, bay.y)
    this.pin.scale.set(size, size * 1.25, 1)
    // Out of the way once the car is there
    this.pin.material.opacity = bay.w * Math.min(1, Math.max(0, (d - 7) / 5))
  }
}

/** A line of light on the road that shows the way. */
export class GuideLine {
  static readonly POINTS = 110
  readonly mesh: Mesh
  readonly strength = { value: 0 }
  private readonly position: BufferAttribute

  constructor(color: { value: Color }) {
    const n = GuideLine.POINTS
    const geometry = new BufferGeometry()
    this.position = new BufferAttribute(new Float32Array(n * 6), 3)
    const uv = new Float32Array(n * 4), index: number[] = []
    for (let i = 0; i < n; i++) {
      uv.set([-1, i / (n - 1), 1, i / (n - 1)], i * 4)
      if (i < n - 1) { const a = i * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
    }
    geometry.setAttribute('position', this.position)
    geometry.setAttribute('uv', new BufferAttribute(uv, 2))
    geometry.setAttribute('aRun', new BufferAttribute(new Float32Array(n * 2), 1))
    geometry.setIndex(index)
    this.mesh = new Mesh(geometry, new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: { ...shared, uGuide: color, uStrength: this.strength },
      vertexShader: /* glsl */ `
        ${FOLD_ALONE} attribute float aRun; varying vec2 vUv; varying float vRun;
        void main() { vUv = uv; vRun = aRun; gl_Position = projectionMatrix * seen(position); }`,
      fragmentShader: /* glsl */ `
        ${COMMON} uniform vec3 uGuide; uniform float uStrength; varying vec2 vUv; varying float vRun;
        void main() {
          float e = abs(vUv.x);
          float core = smoothstep(0.42, 0.3, e), halo = pow(1.0 - e, 2.0) * 0.4;
          float chevron = smoothstep(0.32, 0.5, abs(fract((vRun + e * 0.55) / 2.4 - uTime * 0.8) - 0.5) + 0.12);
          float fade = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
          gl_FragColor = vec4(uGuide * (core * mix(0.35, 1.5, chevron) + halo) * fade * uStrength, 1.0);
          ${END}
        }`,
    }))
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 2
  }

  /** Lays the line over part of a path. `from` counts in points and may be fractional. */
  update(path: P2[], from: number, step = 1, half = 0.42) {
    if (path.length < 2) return
    const n = GuideLine.POINTS, p = this.position.array as Float32Array
    const run = this.mesh.geometry.getAttribute('aRun') as BufferAttribute
    const at = (i: number): P2 => {
      const k = Math.min(path.length - 1, Math.max(0, i)), a = Math.floor(k), b = Math.min(path.length - 1, a + 1), t = k - a
      return [path[a][0] + (path[b][0] - path[a][0]) * t, path[a][1] + (path[b][1] - path[a][1]) * t]
    }
    let dx = 0, dz = -1
    for (let i = 0; i < n; i++) {
      const k = from + i * step, [x, z] = at(k), [nx, nz] = at(k + 0.5), l = Math.hypot(nx - x, nz - z)
      if (l > 1e-4) { dx = (nx - x) / l; dz = (nz - z) / l }
      p.set([x + dz * half, 0.03, z - dx * half, x - dz * half, 0.03, z + dx * half], i * 6)
      run.setX(i * 2, k)
      run.setX(i * 2 + 1, k)
    }
    this.position.needsUpdate = true
    run.needsUpdate = true
  }
}
