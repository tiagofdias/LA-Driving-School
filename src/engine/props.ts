import { BackSide, BoxGeometry, DoubleSide, FrontSide, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshDepthMaterial, Group, type BufferGeometry, type Material, type Mesh, MeshStandardMaterial, type Vector3 } from 'three'
import { place } from './build'
import type { Rect } from './map'
import { complete, coordinates, world } from './materials'

export type PropName =
  | 'chest' | 'press' | 'vice' | 'compressor' | 'welder' | 'toolbox' | 'ladder' | 'cart' | 'shelves' | 'tyre' | 'rim' | 'barrel' | 'jerrycan' | 'crate' | 'can' | 'box' | 'crane' | 'camera'
  | 'wetfloor' | 'desk' | 'chair' | 'armchair' | 'lounge' | 'table' | 'coffee' | 'display' | 'laptop' | 'screen' | 'lamp' | 'plant' | 'monstera' | 'succulent' | 'boombox' | 'rat' | 'covered'
  | 'phone' | 'utility' | 'cabinet' | 'trash' | 'aircon'
  // The Old West
  | 'bucket' | 'rocker' | 'bench' | 'lantern' | 'rock' | 'boulder' | 'stone' | 'bush' | 'scrub' | 'grass' | 'rooibos' | 'log'
  // Among the dinosaurs
  | 'mossy' | 'slab' | 'crag' | 'rubble' | 'trunk'

interface Spot { at: Matrix4; x: number; z: number; room: number }
interface Kind { meshes: InstancedMesh[]; own: Matrix4[]; spots: Spot[] }
/** Things in rooms can only be seen through a door or a window. */
const OUTSIDE = 200, INSIDE = 80, m = new Matrix4()

/**
 * Real furniture, tools and street boxes. Rooms and streets say what they want while they are built.
 * The models arrive later, and only what stands near the camera is drawn.
 */
export class Props {
  readonly group = new Group()
  private readonly wanted = new Map<PropName, Spot[]>()
  private readonly kinds: Kind[] = []
  private lastX = 1e6
  private lastZ = 1e6

  constructor(private readonly solids: Rect[]) {}

  /** `room` is 1 for things under a roof, which carry the light of the room. `solid` is half the space it takes up on the floor. */
  want(name: PropName, x: number, y: number, z: number, yaw = 0, room = 0, solid?: [number, number], size = 1) {
    this.set(name, place(x, y, z, yaw, size), room)
    if (solid) this.solids.push({ x0: x - solid[0], x1: x + solid[0], z0: z - solid[1], z1: z + solid[1] })
  }
  set(name: PropName, at: Matrix4, room = 0) {
    if (!this.wanted.has(name)) this.wanted.set(name, [])
    this.wanted.get(name)!.push({ at, x: at.elements[12], z: at.elements[14], room })
  }

  /** Takes the models in. The result goes into `group` once the graphics card knows it. */
  fill(scene: Group) {
    const all = new Group()
    scene.updateMatrixWorld(true)
    const patched = new Map<Material, Material>()
    for (const [name, spots] of this.wanted) {
      const node = scene.getObjectByName(name)
      if (!node) continue
      const kind: Kind = { meshes: [], own: [], spots }
      node.traverse((o) => {
        const mesh = o as Mesh
        if (!mesh.isMesh) return
        const source = mesh.material as MeshStandardMaterial
        if (!patched.has(source)) patched.set(source, dress(source))
        const g = (mesh.geometry as BufferGeometry).clone(), one = patched.get(source)!
        coordinates(g, 0, 0)
        g.setAttribute('aRoom', new InstancedBufferAttribute(new Float32Array(spots.length), 1))
        const many = new InstancedMesh(g, one, spots.length)
        if (source.alphaTest > 0) many.customDepthMaterial = new MeshDepthMaterial({ map: source.map, alphaTest: source.alphaTest })
        many.castShadow = many.receiveShadow = true
        many.count = 0
        kind.meshes.push(many)
        kind.own.push(mesh.matrixWorld.clone())
        all.add(many)
      })
      this.kinds.push(kind)
    }
    this.lastX = 1e6
    return all
  }

  update(eye: Vector3) {
    if ((eye.x - this.lastX) ** 2 + (eye.z - this.lastZ) ** 2 < 64) return
    this.lastX = eye.x
    this.lastZ = eye.z
    for (const { meshes, own, spots } of this.kinds) {
      const near = spots.filter((s) => (s.x - eye.x) ** 2 + (s.z - eye.z) ** 2 < (s.room ? INSIDE : OUTSIDE) ** 2)
      meshes.forEach((mesh, i) => {
        const room = mesh.geometry.getAttribute('aRoom') as InstancedBufferAttribute
        near.forEach((s, k) => { mesh.setMatrixAt(k, m.multiplyMatrices(s.at, own[i])); room.setX(k, s.room) })
        mesh.count = near.length
        mesh.visible = near.length > 0
        mesh.instanceMatrix.needsUpdate = room.needsUpdate = true
        if (near.length) mesh.computeBoundingSphere()
      })
    }
  }
}

/** One small thing in the dress of the furniture, so that its shaders are there before the furniture is. */
export function sampleProp() {
  const g = new Group(), box = new BoxGeometry(0.1, 0.1, 0.1).setAttribute('aRoom', new InstancedBufferAttribute(new Float32Array(1), 1))
  coordinates(box, 0, 0)
  for (const [alphaTest, side] of [[0, FrontSide], [0, DoubleSide], [0.5, DoubleSide]] as const) {
    const m = dress(new MeshStandardMaterial({ alphaTest, side })), one = new InstancedMesh(box, m, 1)
    if (alphaTest) one.customDepthMaterial = new MeshDepthMaterial({ map: m.map, alphaTest })
    one.castShadow = one.receiveShadow = true
    g.add(one)
  }
  return g
}

/** What furniture is dressed in. Its shape needs `aRoom`, see `Props.fill`. */
export const dress = (source: MeshStandardMaterial) => {
  // Shadows keep the side they were cast from, also now that all are drawn from both sides
  const m = complete(source.clone()), side = source.side === DoubleSide ? DoubleSide : BackSide
  m.shadowSide = side
  m.alphaTest = 0
  return world(m, 'prop', {
  uniforms: { uCut: { value: source.alphaTest } }, head: 'uniform float uCut;', albedo: 'if (diffuseColor.a < uCut) discard;',
  both: 'varying float vRoom;', vertexHead: 'attribute float aRoom;', vertex: 'vRoom = aRoom;',
  light: /* glsl */ `
    if (vRoom > 0.5) {
      vec3 room = vec3(1.0, 0.95, 0.88) * (0.62 + 0.36 * N.y + 0.1 * N.x) * (0.55 + 0.45 * smoothstep(0.0, 1.2, vW.y));
      reflectedLight.directDiffuse = diffuseColor.rgb * room;
      reflectedLight.indirectDiffuse *= 0.0;
      reflectedLight.directSpecular *= 0.0;
      reflectedLight.indirectSpecular *= 0.6;
    } else reflectedLight.indirectDiffuse *= 0.6 + 0.4 * smoothstep(0.0, 5.0, vW.y);`,
  })
}
