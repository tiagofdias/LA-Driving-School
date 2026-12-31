import { BufferAttribute, Mesh, TextureLoader, type AnimationClip, type BufferGeometry, type Group, type MeshStandardMaterial, type Texture } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { loadFacades, type Facades } from './buildings'
import { loadDowntown, type House } from './downtown'
import { FIRST_CAST } from './first'
import { picturesOf } from './pictures'
import { shared, tiled } from './shared'
import type { TreeModel } from './street'

// Unpacking models happens on other processor cores
// eslint-disable-next-line react-hooks/rules-of-hooks -- not a hook, only named like one
MeshoptDecoder.useWorkers(2)
export const gltf = picturesOf(new GLTFLoader().setMeshoptDecoder(MeshoptDecoder))

export interface TrafficModel { name: string; geometry: BufferGeometry; /** The same car with few triangles. */ far: BufferGeometry; map: Texture | null }
export interface Assets {
  asphalt: Texture
  concrete: Texture
  frond: Texture
  signs: Texture
  facades: Facades
  downtown: House[]
  trees: TreeModel[]
  traffic: TrafficModel[]
  clips: Map<string, { clip: AnimationClip; speed: number }>
  people: Map<Role, Group>
}

/** Everyone who can turn up in the city. */
export const CAST = ['examiner', 'instructor', 'desk', 'mechanic', 'worker', 'w1', 'w2', 'w3', 'w4', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7',
  'w5', 'm8', 'w6', 'm9', 'w7', 'm10', 'w8', 'm11', 'w9', 'm12', 'w10', 'm13', 'guard', 'medic'] as const
/** Those who only turn up with the time machine. */
export type Traveler = 'marty' | 'doc' | 'c2' | 'c3' | 'c5' | 'c6'
export type Role = (typeof CAST)[number] | Traveler

export const loadPerson = async (base: string, role: Role) => (await gltf.loadAsync(`${base}models/people/${role}.glb`)).scene

const clipsOf = (list: AnimationClip[]): Assets['clips'] => new Map(list.map((clip) => [clip.name, { clip, speed: Number((clip.userData as { speed?: number }).speed ?? 0) }]))
/** Dances and cheers. The city does not need them at the start. */
export const loadMoves = async (base: string) => clipsOf((await gltf.loadAsync(`${base}models/people/moves.glb`)).animations)

export const loadProps = async (base: string) => (await gltf.loadAsync(`${base}models/props.glb`)).scene

/** Loads the city before the first drive, so nothing big has to arrive while the car is moving. */
export async function loadAssets(base: string, progress: (share: number) => void): Promise<Assets> {
  let done = 0
  const jobs: Promise<unknown>[] = []
  const track = <T,>(job: Promise<T>) => { jobs.push(job); void job.then(() => progress(++done / jobs.length)); return job }
  const texture = (name: string, color: boolean) => track(new TextureLoader().loadAsync(`${base}textures/${name}.webp`).then((t) => tiled(t, color)))
  const part = (root: Group, name: string) => {
    const found = root.getObjectByName(name)!, meshes: Mesh[] = []
    found.updateWorldMatrix(true, true)
    found.traverse((o) => { if ((o as Mesh).isMesh) meshes.push(o as Mesh) })
    return meshes.map((m) => {
      // The files store small integers. Moving them needs real numbers.
      const g = m.geometry.clone()
      for (const name of ['position', 'normal']) {
        const a = g.getAttribute(name), out = new Float32Array(a.count * 3)
        for (let i = 0; i < a.count; i++) out.set([a.getX(i), a.getY(i), a.getZ(i)], i * 3)
        g.setAttribute(name, new BufferAttribute(out, 3))
      }
      return { geometry: g.applyMatrix4(m.matrixWorld), material: m.material as MeshStandardMaterial }
    })
  }
  const [noise, asphalt, concrete, frond, signs, facades, downtown, trees, traffic, clips, ...people] = await Promise.all([
    texture('noise', false), texture('asphalt', true), texture('concrete', true), texture('frond', true), texture('signs', true),
    track(loadFacades(base)), track(loadDowntown(base)), track(gltf.loadAsync(`${base}models/trees.glb`)), track(gltf.loadAsync(`${base}models/traffic.glb`)), track(gltf.loadAsync(`${base}models/people/clips.glb`)),
    ...FIRST_CAST.map((name) => track(loadPerson(base, name))),
  ])
  shared.tNoise.value = noise
  return {
    asphalt, concrete, frond, signs, facades, downtown,
    trees: ['round', 'wide'].map((name) => {
      const parts = part(trees.scene, name), leaf = parts.find((m) => m.material.alphaTest > 0 || m.material.transparent || /leaf/i.test(m.material.name)) ?? parts[1], bark = parts.find((m) => m !== leaf)!
      return { bark: bark.geometry, leaf: leaf.geometry, barkMap: bark.material.map, leafMap: leaf.material.map }
    }),
    traffic: ['mclaren', 'aventador', 'centenario', 'ghost', 'porsche'].map((name) => { const [m] = part(traffic.scene, name); return { name, geometry: m.geometry, far: part(traffic.scene, `${name}_far`)[0].geometry, map: m.material.map } }),
    clips: clipsOf(clips.animations),
    people: new Map<Role, Group>(people.map((g, i) => [FIRST_CAST[i], g])),
  }
}
