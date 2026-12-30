import { AdditiveBlending, DoubleSide, Mesh, PlaneGeometry, ShaderMaterial, SRGBColorSpace, TextureLoader, Vector3, type Texture } from 'three'
import { COMMON, END, shared } from './shared'

/** Where it stands, from the eye: left of the Earth and clear of the mountains, but low enough for the camera behind the car. */
const AT = new Vector3(-560, 400, -1560)
/** Eight degrees across. Our neighbor Andromeda is three. */
const SIZE = 120

/** A galaxy, so far away that its 50,000 stars are one soft light. The picture of them comes from scripts/build-galaxy.mjs. */
export function galaxy() {
  const uniforms = { ...shared, tGlow: { value: null as Texture | null } }
  // The edge of the galaxy is at 1, the edge of the picture at 1.25
  const m = new Mesh(new PlaneGeometry(2.5, 2.5), new ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    // Behind every mountain, however far that is
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.99999; }',
    fragmentShader: `${COMMON} varying vec2 vUv; uniform sampler2D tGlow; void main() { vec3 c = texture2D(tGlow, vUv).rgb; gl_FragColor = vec4(c * (0.1 + 0.8 * c.b * c.b) * smoothstep(1.0, 0.8, length(vUv - 0.5) * 2.0), 1.0); ${END} }`,
  }))
  m.scale.setScalar(SIZE)
  m.lookAt(AT.clone().negate())
  // Seen at an angle, but not so flat that the arms are gone
  m.rotateZ(0.3).rotateX(-1.02)
  const ready = new TextureLoader().loadAsync(`${import.meta.env.BASE_URL}textures/galaxy.webp`).then((t) => {
    t.colorSpace = SRGBColorSpace
    t.anisotropy = 4
    uniforms.tGlow.value = t
  }).catch(() => { m.visible = false })
  return { far: m, ready, follow(eye: Vector3) { m.position.copy(AT).add(eye) } }
}
