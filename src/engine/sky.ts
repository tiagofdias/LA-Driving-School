import { BackSide, Mesh, ShaderMaterial, SphereGeometry } from 'three'
import { COMMON, shared } from './shared'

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
      float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.17, h));
        c = mix(c, uZenith, smoothstep(0.1, 0.62, h));

        float s = max(dot(d, uSunDir), 0.0);
        float up = smoothstep(-0.12, 0.05, uSunDir.y);
        c += uSun * (pow(s, 5.0) * 0.16 + pow(s, 60.0) * 0.45) * uSunPower * 0.5;
        c += uSun * smoothstep(0.99905, 0.99935, s) * 5.0 * up;

        // Long thin clouds, lit from underneath by a low sun.
        vec2 q = vec2(atan(d.x, -d.z) * 2.6, h * 15.0);
        float cloud = smoothstep(0.5, 0.82, fbm(q + vec2(uTime * 0.004, 0.0))) * smoothstep(0.02, 0.1, h) * (1.0 - smoothstep(0.3, 0.55, h));
        vec3 lit = mix(uMid, uHorizon, 0.55) * (0.75 + 0.6 * pow(s, 3.0) * min(uSunPower, 1.6));
        c = mix(c, lit, cloud * mix(0.75, 0.25, uNight));

        vec2 g = vec2(atan(d.x, -d.z), d.y) * 160.0;
        vec2 cell = floor(g);
        float star = hash(cell);
        float spark = smoothstep(0.24, 0.0, length(fract(g) - 0.5)) * step(0.991, star) * (0.25 + 0.75 * hash(cell + 9.0));
        c += spark * (0.5 + 0.5 * sin(uTime * (1.0 + star * 3.0) + star * 90.0)) * smoothstep(0.55, 1.0, uNight) * smoothstep(0.06, 0.4, h);

        c = mix(c, (vec3(0.0, 0.002, 0.0025) + vec3(0.012, 0.05, 0.053) * exp(-h * 5.0) * smoothstep(0.0, 0.3, h)) * smoothstep(0.9, 1.0, uStudio), smoothstep(0.0, 0.9, uStudio));
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new Mesh(new SphereGeometry(10, 32, 20), material)
  mesh.frustumCulled = false
  mesh.renderOrder = -10
  return mesh
}
