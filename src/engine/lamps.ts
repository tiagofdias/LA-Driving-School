import { AdditiveBlending, BufferAttribute, BufferGeometry, InstancedMesh, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector4, type InstancedBufferAttribute } from 'three'
import { BEAM, COMMON, END, FOLD, shared } from './shared'

type At = [number, number, number]
export interface Lamp { at: At; kind: number; side: number }

/**
 * What an eye sees around a lamp: a small hot core, a soft halo, faint rays, and on a wet road its long reflection.
 * All eight lamps of a car are one mesh. Each has a square that faces the camera and one that lies on the road.
 */
export function halo(head: At, tail: At) {
  const lamps: Lamp[] = []
  for (const s of head[0] ? [-1, 1] : [0]) {
    lamps.push({ at: [head[0] * s, head[1], head[2]], kind: 0, side: s }, { at: [tail[0] * s, tail[1], tail[2]], kind: 1, side: s })
    if (s) lamps.push({ at: [(head[0] + 0.08) * s, head[1] - 0.01, head[2] + 0.06], kind: 2, side: s }, { at: [(tail[0] + 0.09) * s, tail[1], tail[2] - 0.03], kind: 3, side: s })
  }
  return cluster(lamps)
}
/** Two squares for every lamp. */
export function cluster(lamps: Lamp[]) {
  const corner: number[] = [], at: number[] = [], what: number[] = [], index: number[] = []
  for (const l of lamps) for (const flat of [0, 1]) {
    const n = corner.length / 3
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { corner.push(x, y, 0); at.push(...l.at); what.push(l.kind, l.side, flat) }
    index.push(n, n + 1, n + 2, n, n + 2, n + 3)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(corner), 3))
  g.setAttribute('aAt', new BufferAttribute(new Float32Array(at), 3))
  g.setAttribute('aWhat', new BufferAttribute(new Float32Array(what), 3))
  g.setIndex(index)
  return g
}

const look = (uniforms: object = {}) => new ShaderMaterial({
  uniforms: { ...shared, ...uniforms }, transparent: true, depthWrite: false, blending: AdditiveBlending,
  vertexShader: /* glsl */ `
    ${COMMON} ${FOLD}
    attribute vec3 aAt, aWhat;
    varying vec2 vP; varying vec3 vC; varying vec2 vKind;
    #ifdef USE_INSTANCING
      attribute vec4 aState; attribute vec3 aHead, aTail;
    #else
      uniform vec4 uShine; uniform vec2 uTurn;
    #endif
    void main() {
      mat4 place = modelMatrix;
      vec4 shine; vec2 turn; vec3 local = aAt;
      #ifdef USE_INSTANCING
        place = modelMatrix * instanceMatrix;
        // Every model has its lamps somewhere else
        local = aWhat.x == 0.0 || aWhat.x == 2.0 ? aHead : aTail;
        local += vec3(aWhat.x < 1.5 ? 0.0 : 0.07, 0.0, aWhat.x == 2.0 ? 0.05 : aWhat.x == 3.0 ? -0.03 : 0.0);
        local.x *= aWhat.y;
        // Bulbs warm up and cool down
        float beat = fract(uTime * 1.4), glow = smoothstep(0.5, 0.58, beat) * smoothstep(1.0, 0.94, beat);
        shine = vec4(uNight * aState.x, uNight * aState.x, aState.y * aState.x, 1.0); turn = aState.zw * glow;
      #else
        shine = uShine; turn = uTurn;
      #endif
      float kind = aWhat.x, front = kind == 0.0 || kind == 2.0 ? -1.0 : 1.0;
      vec3 at = (place * vec4(local, 1.0)).xyz, foot = (place * vec4(local.x, 0.0, local.z, 1.0)).xyz, way = normalize(mat3(place) * vec3(0.0, 0.0, front)), to = cameraPosition - at;
      float far = length(to); to /= far;
      float face = dot(way, to), seenAt = smoothstep(0.05, 0.75, face), size;
      vec3 c;
      if (kind == 0.0) { c = vec3(1.0, 0.93, 0.82) * shine.x * (0.22 * seenAt + 0.6 * pow(max(face, 0.0), 9.0)); size = 0.95; }
      else if (kind == 1.0) { c = vec3(1.0, 0.035, 0.012) * (0.2 * shine.y + 0.26 * shine.z) * seenAt; size = 0.42 + 0.3 * shine.z; }
      else { c = vec3(1.0, 0.32, 0.015) * (aWhat.y < 0.0 ? turn.x : turn.y) * smoothstep(-0.25, 0.5, face) * 0.5; size = 0.5; }
      // The day drowns most of it
      c *= mix(0.4, 1.0, max(uNight, uWet * 0.5));
      size *= (1.0 + far * 0.012) * (0.62 + 0.38 * uNight) * (1.0 + 0.35 * uWet);
      vP = position.xy; vC = c; vKind = vec2(kind, aWhat.z);
      if (max(c.r, c.g) < 0.004) { gl_Position = vec4(2.0); return; }
      if (aWhat.z < 0.5) {
        // Pulled a little towards the eye, so that the body does not cut through it
        float pull = min(0.45, far * 0.3);
        vec4 v = seen(at + to * pull);
        v.xy += position.xy * size * (far - pull) / far;
        gl_Position = projectionMatrix * v;
        return;
      }
      // On the road: from under the lamp to where the mirror image is, and beyond
      vec2 run = cameraPosition.xz - foot.xz; float away = length(run); run /= max(away, 0.01);
      float high = max(at.y - foot.y, 0.05), eye = max(cameraPosition.y - foot.y, 0.4), mid = away * high / (high + eye);
      vec2 q = foot.xz + run * mid * (1.0 + position.y * 0.72) + vec2(-run.y, run.x) * position.x * (0.13 + 0.012 * far);
      vC *= uWet * uNight * 0.5 * step(0.4, cameraPosition.y - foot.y);
      gl_Position = uWet * uNight < 0.05 || abs(foot.y) > 0.6 ? vec4(2.0) : projectionMatrix * seen(vec3(q.x, foot.y + 0.03, q.y));
    }`,
  fragmentShader: /* glsl */ `
    ${COMMON} varying vec2 vP; varying vec3 vC; varying vec2 vKind;
    void main() {
      vec3 c;
      if (vKind.y > 0.5) {
        float n = texture2D(tNoise, gl_FragCoord.xy * 0.004).r;
        c = vC * exp(-vP.x * vP.x * 5.0) * smoothstep(1.0, 0.1, abs(vP.y)) * (0.45 + 0.9 * n);
      } else {
        float r = length(vP), edge = smoothstep(1.0, 0.25, r), a = atan(vP.y, vP.x);
        float core = exp(-r * r * 190.0), soft = 0.012 / (r * r + 0.018);
        // Lashes and lenses draw rays
        float rays = vKind.x < 0.5 ? (pow(abs(cos(a * 3.0 + 0.35)), 70.0) + 0.6 * pow(abs(cos(a * 4.0 + 1.1)), 110.0)) * exp(-r * 5.5) * 0.13 : 0.0;
        c = vC * (soft * edge * edge + rays * edge) + (vC * (vKind.x == 1.0 ? 0.8 : 1.6) + max(vC.r, vC.g) * (vKind.x == 1.0 ? vec3(0.2, 0.02, 0.0) : vec3(0.25, 0.12, 0.05))) * core;
      }
      gl_FragColor = vec4(c, 1.0);
      ${END}
    }`,
})

/** The lamps of the visitor's car. */
export class Halos {
  /** Headlights, tail lights, brake lights. */
  readonly shine = { value: new Vector4() }
  /** Turn signals, left and right. */
  readonly turn = { value: new Vector2() }
  readonly mesh: Mesh
  constructor(head: At, tail: At) {
    this.mesh = new Mesh(halo(head, tail), look({ uShine: this.shine, uTurn: this.turn }))
    this.mesh.renderOrder = 7
    this.mesh.frustumCulled = false
  }
}

/** The same for everybody else: one call for the lamps of all cars. `state` is lit or not, brake, left and right. */
export function trafficHalos(count: number, state: InstancedBufferAttribute, head: InstancedBufferAttribute, tail: InstancedBufferAttribute) {
  const g = halo([1, 0, 0], [1, 0, 0])
  g.setAttribute('aHead', head)
  g.setAttribute('aTail', tail)
  g.setAttribute('aState', state)
  const m = new InstancedMesh(g, look(), count)
  m.renderOrder = 6
  m.frustumCulled = false
  return m
}

/** Where a model has its headlights and its tail lights: in the middle of its glowing parts, a little in front of them. */
export function lampsOf(g: BufferGeometry): { head: At; tail: At } {
  const p = g.getAttribute('position'), fx = g.getAttribute('_fx')
  const middle = (front: boolean): At => {
    const sum = [0, 0, 0]
    let n = 0
    for (let i = 0; i < p.count; i++) {
      const z = p.getZ(i), y = p.getY(i)
      if ((front ? fx.getW(i) : fx.getZ(i)) < 0.5 || (front ? z > -1 : z < 1) || y < 0.45 || y > 1.05 || Math.abs(p.getX(i)) < 0.35) continue
      sum[0] += Math.abs(p.getX(i)); sum[1] += y; sum[2] += z
      n++
    }
    return n ? [sum[0] / n, sum[1] / n, sum[2] / n + (front ? -0.06 : 0.06)] : [0.7, 0.68, front ? -2 : 2.1]
  }
  return { head: middle(true), tail: middle(false) }
}

/** What the lamps of other cars throw on the road, in front and behind. The visitor's own light is part of every surface instead. */
export function trafficPools(count: number, state: InstancedBufferAttribute) {
  const g = new PlaneGeometry(11, 34).rotateX(-Math.PI / 2).translate(0, 0.025, -12.5)
  g.setAttribute('aState', state)
  const m = new InstancedMesh(g, new ShaderMaterial({
    uniforms: shared, transparent: true, depthWrite: false, blending: AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    vertexShader: `${COMMON} ${FOLD} attribute vec4 aState; varying vec2 vQ, vW; varying vec2 vS; void main() { vQ = position.xz; vS = aState.xy; vec3 w = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz; vW = w.xz; gl_Position = uNight < 0.05 || aState.x < 0.5 ? vec4(2.0) : projectionMatrix * seen(w); }`,
    fragmentShader: /* glsl */ `
      ${COMMON} ${BEAM} varying vec2 vQ, vW; varying vec2 vS;
      void main() {
        float ahead = -vQ.y - 2.0, back = vQ.y - 2.1;
        vec3 c = vec3(1.0, 0.93, 0.82) * lowBeam(vec3(vQ.x, 0.0, ahead)) * 0.75;
        c += vec3(1.0, 0.04, 0.02) * (0.35 + 1.5 * vS.y) * exp(-length(vec2(max(abs(vQ.x) - 0.5, 0.0), back - 0.5)) * 1.3) * smoothstep(-0.4, 0.4, back);
        // It falls on asphalt, which is dark and not the same everywhere
        c *= 0.03 * (0.6 + 0.8 * texture2D(tNoise, vW * 0.21).r) * uNight * smoothstep(5.5, 3.5, abs(vQ.x)) * smoothstep(29.5, 20.0, -vQ.y);
        gl_FragColor = vec4(c, 1.0);
        ${END}
      }`,
  }), count)
  m.renderOrder = 1
  m.frustumCulled = false
  return m
}
