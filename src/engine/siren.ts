import { AdditiveBlending, BoxGeometry, BufferAttribute, DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, type BufferGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { cluster, type Lamp } from './lamps'
import { world } from './materials'
import { COMMON, END, FOLD, shared, SIREN } from './shared'
import type { Pose } from './physics'

/** Where the light bar goes: on the highest part of the roof, resting on its feet. */
export function roofOf(g: BufferGeometry): [number, number] {
  const p = g.getAttribute('position')
  let top = 0, sum = 0, n = 0
  for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i)) < 0.4 && Math.abs(p.getZ(i)) < 1.3) top = Math.max(top, p.getY(i))
  for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i)) < 0.4 && Math.abs(p.getZ(i)) < 1.3 && p.getY(i) > top - 0.012) { sum += p.getZ(i); n++ }
  return [top + 0.035, sum / n]
}

const WIDE = 0.6, HIGH = 0.075, DEEP = 0.15
/** A low bar of LEDs behind smoked glass, on two feet. */
function shape() {
  const bar = new RoundedBoxGeometry(WIDE * 2, HIGH, DEEP * 2, 4, 0.034).translate(0, HIGH / 2, 0)
  const parts: BufferGeometry[] = [bar.index ? bar.toNonIndexed() : bar]
  for (const s of [-1, 1]) parts.push(new BoxGeometry(0.07, 0.09, 0.2).toNonIndexed().translate(s * 0.44, -0.04, 0))
  return mergeGeometries(parts)
}

/** The lights of police cars: the bar on the roof, two flashers in the grille, their shine, and what they throw on the street. */
export class Sirens {
  readonly group = new Group()
  private readonly bar: InstancedMesh
  private readonly glow: InstancedMesh
  private readonly pool: InstancedMesh
  /** On or not, how far along its rhythm, and where the roof is. */
  private readonly state: InstancedBufferAttribute
  private readonly at: InstancedBufferAttribute
  private readonly m = new Matrix4()
  private bars = 0
  private on = 0

  constructor(private readonly roofs: [number, number][], room: number) {
    const state = () => { const a = new InstancedBufferAttribute(new Float32Array(room * 4), 4); a.setUsage(DynamicDrawUsage); return a }
    this.state = state()
    this.at = state()
    const body = shape()
    body.setAttribute('aState', this.state)
    this.bar = new InstancedMesh(body, world(new MeshStandardMaterial({ color: '#0b0c0f', roughness: 0.14, metalness: 0 }), 'siren', {
      both: 'varying vec3 vL, vF; varying vec2 vS;',
      vertexHead: 'attribute vec4 aState;',
      vertex: 'vL = position; vF = normal; vS = aState.xy;',
      light: /* glsl */ `
        // Twelve modules in front and as many behind, each with three LEDs over a reflector
        float cell = clamp(floor((vL.x + 0.6) * 10.0), 0.0, 11.0), face = smoothstep(0.35, 0.8, max(abs(vF.z), abs(vF.x)));
        vec2 q = vec2(fract((vL.x + 0.6) * 10.0) - 0.5, (vL.y - 0.043) * 10.0);
        vec3 hue = vL.x < 0.0 ? vec3(1.0, 0.012, 0.006) : vec3(0.012, 0.075, 1.0);
        float glass = smoothstep(0.02, 0.024, vL.y) * step(0.0, vL.y), wall = smoothstep(0.5, 0.42, abs(q.x)) * smoothstep(0.26, 0.2, abs(q.y));
        // Far away the modules melt into one strip
        float fine = smoothstep(0.5, 0.12, fwidth(q.x)), dots = 0.0;
        for (float k = -1.0; k < 2.0; k++) dots += exp(-dot(q - vec2(k * 0.27, 0.0), q - vec2(k * 0.27, 0.0)) * 90.0);
        float lit = strobe(uTime + vS.y, vL.x, cell) * vS.x * glass, near_ = mix(0.42, 0.18 + 0.32 * wall, fine);
        // By day one still sees the colored glass
        totalEmissiveRadiance += hue * glass * (0.02 + 0.05 * wall * face) * (1.0 - 0.8 * uNight);
        totalEmissiveRadiance += lit * mix(2.6, 1.5, uNight) * (hue * (near_ * (0.35 + 0.65 * face)) + (hue + 0.22) * dots * fine * face * 1.5);`,
    }), room)
    const lamps: Lamp[] = []
    for (const s of [-1, 1]) lamps.push({ at: [s * 0.31, 0.043, 0], kind: s < 0 ? 4 : 5, side: s }, { at: [s * 0.24, 0.5, -2.36], kind: s < 0 ? 6 : 7, side: s })
    const shine = cluster(lamps)
    shine.setAttribute('aState', this.at)
    this.glow = new InstancedMesh(shine, new ShaderMaterial({
      uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: /* glsl */ `
        ${COMMON} ${FOLD} ${SIREN}
        attribute vec3 aAt, aWhat; attribute vec4 aState;
        varying vec2 vP, vHalf; varying vec3 vC; varying float vFlat;
        void main() {
          mat4 place = modelMatrix * instanceMatrix;
          bool roof = aWhat.x < 5.5;
          vec3 local = roof ? aAt + vec3(0.0, aState.z, aState.w) : aAt;
          vec3 at = (place * vec4(local, 1.0)).xyz, foot = (place * vec4(local.x, 0.0, local.z, 1.0)).xyz, to = cameraPosition - at;
          float far = length(to), when = uTime + aState.y;
          to /= far;
          bool red = aWhat.x == 4.0 || aWhat.x == 6.0;
          // The grille answers the roof: the other side has its turn
          float on = roof ? swell(when, aWhat.y) : swell(when, -aWhat.y) * smoothstep(0.0, 0.6, dot(normalize(mat3(place) * vec3(0.0, 0.0, -1.0)), to));
          vC = (red ? vec3(1.0, 0.02, 0.01) : vec3(0.015, 0.1, 1.0)) * on * aState.x * (roof ? 1.0 : 0.6) * mix(0.55, 0.62, max(uNight, 0.6 * uWet));
          vFlat = aWhat.z; vP = position.xy; vHalf = vec2(0.0);
          if (on * aState.x < 0.01) { gl_Position = vec4(2.0); return; }
          if (aWhat.z < 0.5) {
            // The light is a strip, and so is the core of its shine
            vec3 along = mat3(viewMatrix) * normalize(mat3(place) * vec3(1.0, 0.0, 0.0));
            float size = (roof ? 0.85 : 0.4) * (1.0 + far * 0.014) * mix(0.7, 1.0, uNight), pull = min(0.35, far * 0.2);
            vHalf.x = roof ? 0.26 * length(along.xy) / size : 0.0;
            vec4 v = seen(at + to * pull);
            v.xy += position.xy * size * (far - pull) / far;
            gl_Position = projectionMatrix * v;
            return;
          }
          vec2 run = cameraPosition.xz - foot.xz; float away = length(run); run /= max(away, 0.01);
          float high = max(at.y - foot.y, 0.05), eye = max(cameraPosition.y - foot.y, 0.4), mid = away * high / (high + eye);
          vec2 q = foot.xz + run * mid * (1.0 + position.y * 0.6) + vec2(-run.y, run.x) * position.x * (0.3 + 0.012 * far);
          vC *= uWet * uNight * 0.55;
          gl_Position = uWet * uNight < 0.05 || abs(foot.y) > 0.6 ? vec4(2.0) : projectionMatrix * seen(vec3(q.x, foot.y + 0.03, q.y));
        }`,
      fragmentShader: /* glsl */ `
        ${COMMON} varying vec2 vP, vHalf; varying vec3 vC; varying float vFlat;
        void main() {
          vec3 c;
          if (vFlat > 0.5) c = vC * exp(-vP.x * vP.x * 5.0) * smoothstep(1.0, 0.1, abs(vP.y)) * (0.45 + 0.9 * texture2D(tNoise, gl_FragCoord.xy * 0.004).r);
          else {
            float r = length(vec2(max(abs(vP.x) - vHalf.x, 0.0), vP.y)), edge = smoothstep(1.0, 0.2, length(vP));
            c = vC * (0.011 / (r * r + 0.022) * edge * edge + 0.35 * exp(-vP.y * vP.y * 260.0) * exp(-abs(vP.x) * 2.6) * edge);
          }
          gl_FragColor = vec4(c, 1.0);
          ${END}
        }`,
    }), room)
    this.glow.renderOrder = 7
    const plane = new PlaneGeometry(26, 26).rotateX(-Math.PI / 2).translate(0, 0.028, 0)
    plane.setAttribute('aState', this.at)
    this.pool = new InstancedMesh(plane, new ShaderMaterial({
      uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
      vertexShader: `${COMMON} ${FOLD} attribute vec4 aState; varying vec2 vQ, vG; varying float vWhen; void main() { vQ = position.xz; vWhen = uTime + aState.y; vec3 w = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz; vG = w.xz; gl_Position = uNight < 0.05 || aState.x < 0.5 ? vec4(2.0) : projectionMatrix * seen(w); }`,
      fragmentShader: `${COMMON} ${SIREN} varying vec2 vQ, vG; varying float vWhen; void main() { gl_FragColor = vec4(flashes(vQ, 1.4, vWhen) * 0.035 * (0.6 + 0.8 * texture2D(tNoise, vG * 0.21).r) * uNight * smoothstep(13.0, 8.0, length(vQ)), 1.0); ${END} }`,
    }), room)
    this.pool.renderOrder = 1
    for (const mesh of [this.bar, this.glow, this.pool]) { mesh.frustumCulled = false; mesh.count = 0; this.group.add(mesh) }
    body.computeBoundingSphere()
  }

  begin() { this.bars = this.on = 0; shared.uSiren.value.w = 0 }

  /** Cars come in the order of their distance: the nearest one also lights the houses. */
  add(place: Matrix4, pose: Pose, model: number, flashing: boolean, rhythm: number, d: number) {
    const [y, z] = this.roofs[model], i = this.bars++
    this.bar.setMatrixAt(i, this.m.makeTranslation(0, y, z).premultiply(place))
    this.state.setXYZW(i, flashing ? 1 : 0, rhythm, 0, 0)
    if (!flashing) return
    const k = this.on++
    this.at.setXYZW(k, 1, rhythm, y, z)
    this.glow.setMatrixAt(k, place)
    if (k === 0 && d < 90) {
      shared.uSiren.value.set(pose.x, pose.z, pose.yaw, Math.min(1, (90 - d) / 30))
      shared.uSirenAt.value.set(place.elements[13] + y, rhythm)
    }
    // The street around that one is lit already
    this.pool.setMatrixAt(k, k === 0 && d < 60 ? this.m.makeScale(0, 0, 0) : place)
  }

  end() {
    this.bar.count = this.bars
    this.glow.count = this.pool.count = this.on
    for (const a of [this.bar.instanceMatrix, this.glow.instanceMatrix, this.pool.instanceMatrix, this.state, this.at] as BufferAttribute[]) a.needsUpdate = true
  }
}
