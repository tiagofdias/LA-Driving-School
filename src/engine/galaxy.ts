import { AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, PlaneGeometry, Points, ShaderMaterial, SRGBColorSpace, TextureLoader, Vector3, type Texture } from 'three'
import { COMMON, END, shared } from './shared'

/** Where it stands, from the eye: left of the Earth and as low, or the camera behind the car would never see it. */
const AT = new Vector3(-660, 385, -1520)
/** scripts/build-galaxy.mjs keeps places from -1.25 to 1.25, where 1 is the edge. */
const SIZE = 440, REACH = 1.25

/** A galaxy of 50,000 stars. The light between them is a picture of the same stars, blurred. Both are drawn behind every mountain. */
export function galaxy() {
  const base = import.meta.env.BASE_URL, group = new Group(), disc = new Group(), stars = new BufferGeometry()
  const glow = { ...shared, tGlow: { value: null as Texture | null } }, dots = { ...shared, uDot: { value: 1 } }
  const light = new Mesh(new PlaneGeometry(2 * REACH, 2 * REACH), new ShaderMaterial({
    uniforms: glow, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.99999; }',
    fragmentShader: `${COMMON} varying vec2 vUv; uniform sampler2D tGlow; void main() { vec3 c = texture2D(tGlow, vUv).rgb; gl_FragColor = vec4(c * (0.45 + 1.9 * c.b * c.b) * smoothstep(1.0, 0.8, length(vUv - 0.5) * 2.0), 1.0); ${END} }`,
  }))
  const points = new Points(stars, new ShaderMaterial({
    uniforms: dots, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aColor; uniform float uDot, uTime; varying vec3 vC;
      void main() {
        // A few are large, most are dust
        float lot = fract(float(gl_VertexID) * 0.61803), big = pow(lot, 24.0);
        // In the core they stand so close that it would be a white spot
        vC = aColor * mix(0.004, 1.0, smoothstep(0.0, 0.5, length(position))) * (0.012 + 0.09 * lot * lot + 1.6 * big) * (1.0 - 0.35 * big * (0.5 + 0.5 * sin(uTime * 1.7 + float(gl_VertexID))));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position * ${REACH}, 1.0);
        gl_Position.z = gl_Position.w * 0.99999;
        gl_PointSize = max(1.0, uDot * (1.3 + 1.0 * lot + 3.2 * big));
      }`,
    fragmentShader: `${COMMON} varying vec3 vC; void main() { gl_FragColor = vec4(vC * smoothstep(0.5, 0.05, length(gl_PointCoord - 0.5)), 1.0); ${END} }`,
  }))
  // Stars stay as large as they are on any screen
  points.onBeforeRender = (renderer) => { dots.uDot.value = renderer.domElement.height / 900 }
  points.frustumCulled = false
  disc.add(light, points)
  disc.scale.setScalar(SIZE)
  // Seen from above at an angle, or the arms would not show
  group.add(disc)
  group.lookAt(AT.clone().negate())
  group.rotateZ(0.3).rotateX(-1.02)
  const ready = Promise.all([
    new TextureLoader().loadAsync(`${base}textures/galaxy.webp`),
    fetch(`${base}models/galaxy.bin`).then((r) => { if (!r.ok) throw new Error(`galaxy.bin: ${r.status}`); return r.arrayBuffer() }),
  ]).then(([picture, bin]) => {
    const n = bin.byteLength / 9
    picture.colorSpace = SRGBColorSpace
    glow.tGlow.value = picture
    stars.setAttribute('position', new BufferAttribute(new Int16Array(bin, 0, n * 3), 3, true))
    stars.setAttribute('aColor', new BufferAttribute(new Uint8Array(bin, n * 6, n * 3), 3, true))
  }).catch(() => { group.visible = false })
  return { group, ready, update(time: number, eye: Vector3) { group.position.copy(AT).add(eye); disc.rotation.z = time * 0.004 } }
}
