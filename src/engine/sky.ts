import { BackSide, Mesh, ShaderMaterial, SphereGeometry } from 'three'
import { COMMON, END, shared } from './shared'

/** The sky. The same dome is drawn behind the city and captured for every reflection in it. */
export function createSky() {
  const material = new ShaderMaterial({
    side: BackSide,
    depthWrite: false,
    uniforms: shared,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * mat3(modelMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w * 0.99999;
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON}
      varying vec3 vDir;
      float puffs(vec2 p) {
        float s = texture2D(tNoise, p * 0.035).b * 0.62 + texture2D(tNoise, p * 0.075 + 0.31).r * 0.3 + texture2D(tNoise, p * 0.31 + 0.7).r * 0.13;
        return s;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.2, h));
        c = mix(c, uZenith, smoothstep(0.12, 0.75, h));

        float s = max(dot(d, uSunDir), 0.0), up = smoothstep(-0.05, 0.05, uSunDir.y);
        float open = 1.0 - smoothstep(0.75, 1.0, uClouds);
        // Where there is no air, nothing glows around the sun
        c += uSun * (pow(s, 6.0) * 0.1 + pow(s, 48.0) * 0.28 + pow(s, 700.0) * 1.2) * min(1.0, uHaze * 4.0) * uSunPower * 0.32 * open;
        c += uSun * smoothstep(0.99955, 0.9998, s) * 26.0 * up * open * (1.0 - 0.9 * uNight);

        // Clouds on a flat ceiling. The side that faces the sun is bright, the underside is not.
        if (h > 0.012) {
          vec2 q = d.xz / (h + 0.09) + vec2(uTime * 0.0025, 0.0);
          float a = puffs(q), b = puffs(q + uSunDir.xz * 0.16 / (abs(uSunDir.y) + 0.35));
          float edge = 0.66 - 0.36 * uClouds, cover = smoothstep(edge, edge + 0.16, a) * smoothstep(0.012, 0.13, h);
          float lit = clamp(0.55 + (a - b) * 3.4, 0.0, 1.0);
          vec3 shade = mix(uMid, uZenith, 0.35) * mix(0.62, 0.9, uClouds) + uHorizon * 0.12;
          vec3 bright = mix(vec3(1.0), uSun, 0.75) * (0.2 + 0.2 * uSunPower) + uHorizon * 0.22 + uSun * pow(s, 8.0) * uSunPower * 0.18;
          c = mix(c, mix(shade, bright, lit * open + 0.25 * (1.0 - open)), cover * (0.9 - 0.45 * uNight));
          c += uSun * uSunPower * 0.25 * pow(s, 24.0) * cover * (1.0 - cover) * open;
        }

        vec2 g = vec2(atan(d.x, -d.z), d.y) * 160.0, cell = floor(g);
        float star = hash(cell);
        c += smoothstep(0.24, 0.0, length(fract(g) - 0.5)) * step(0.991, star) * (0.25 + 0.75 * hash(cell + 9.0)) * (0.5 + 0.5 * sin(uTime * (1.0 + star * 3.0) + star * 90.0)) * smoothstep(0.7, 1.0, uNight) * smoothstep(0.06, 0.4, h);
        // Below the horizon: the city's own ground, which lights walls and car sills from underneath
        c = mix(c, uGround * (0.45 + 0.1 * uSunPower), smoothstep(0.0, -0.06, d.y) * (1.0 - uFold.x));

        // Down in the street half of the sky is houses, and they are not blue
        if (uRound > 0.5) {
          float turn = atan(d.x, d.z) * 9.0, plot = floor(turn), open = smoothstep(0.03, 0.2, abs(d.x)) * smoothstep(0.03, 0.2, abs(d.z));
          float roof = (0.24 + 0.34 * hash(vec2(plot, 4.0))) * (0.25 + 0.75 * open);
          vec3 light = uSun * uSunPower * 0.32 * max(-dot(normalize(d.xz + 1e-4), uSunDir.xz), 0.0) + uMid * 0.36 + uGround * 0.3;
          float pane = step(0.45, fract(turn * 3.0)) * step(0.4, fract(d.y * 22.0));
          vec3 house = mix(vec3(0.62, 0.53, 0.43), vec3(0.42, 0.28, 0.2), step(0.6, hash(vec2(plot, 6.0)))) * light * (1.0 - 0.65 * pane) + pane * uNight * vec3(0.5, 0.32, 0.15) * step(0.5, hash(vec2(floor(turn * 3.0), floor(d.y * 22.0))));
          // In 2085 they are taller and full of neon
          if (uRound > 1.5) {
            roof = (0.45 + 0.5 * hash(vec2(plot, 4.0))) * (0.12 + 0.88 * open);
            vec3 sign = mix(mix(vec3(1.0, 0.1, 0.5), vec3(0.1, 0.75, 1.0), step(0.0, d.x)), vec3(1.0, 0.6, 0.2), step(0.72, hash(vec2(plot, 9.0))));
            house = uMid * 0.5 + pane * vec3(0.35, 0.4, 0.55) * step(0.6, hash(vec2(floor(turn * 3.0), floor(d.y * 22.0)))) + sign * (smoothstep(0.1, 0.03, abs(fract(turn) - 0.5)) * 1.6 + smoothstep(0.14, 0.02, d.y) * 1.3);
          }
          c = mix(c, house, smoothstep(roof + 0.01, roof - 0.01, d.y) * step(0.0, d.y));
        }

        if (uSea.y > 0.0 && cameraPosition.y < uSea.x) c = abyss(d, cameraPosition.y);
        c = mix(c, vec3(0.012, 0.05, 0.053) * exp(-h * 5.0) * smoothstep(0.0, 0.3, h) + 0.02, uStudio);
        gl_FragColor = vec4(c, 1.0);
        ${END}
      }`,
  })
  const mesh = new Mesh(new SphereGeometry(10, 32, 20), material)
  mesh.frustumCulled = false
  // Last, so that only what nothing covers is painted
  mesh.renderOrder = 10
  return mesh
}
