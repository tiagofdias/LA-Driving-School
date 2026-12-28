import { BufferGeometry, Float32BufferAttribute } from 'three'

/**
 * Real blocks of downtown Los Angeles, from the model by ztrztr (CC BY 4.0), moved onto our streets.
 * `scripts/build-downtown.py` makes the file and explains the format.
 */
export interface Wall { ax: number; az: number; bx: number; bz: number; y0: number; y1: number; /** On a street, so it gets shops. */ front: boolean; /** Cut open for one of our own places. */ cut: boolean }
export interface House { near: boolean; height: number; x: number; z: number; walls: Wall[]; /** Corners of triangles. */ roof: number[] }
const UNIT = 0.05

export async function loadDowntown(base: string): Promise<House[]> {
  const all = new Int16Array(await (await fetch(`${base}models/downtown.bin`)).arrayBuffer())
  let at = 1
  return Array.from({ length: all[0] }, () => {
    const near = all[at] === 1, n = all[at + 1], m = all[at + 2] * 9, walls: Wall[] = []
    at += 3
    let height = 0, x = 0, z = 0
    for (let i = 0; i < n; i++, at += 7) {
      const [ax, az, bx, bz, y0, y1] = Array.from(all.subarray(at, at + 6), (v) => v * UNIT), kind = all[at + 6]
      walls.push({ ax, az, bx, bz, y0, y1, front: kind === 1, cut: kind === 2 })
      height = Math.max(height, y1)
      x += (ax + bx) / 2 / n
      z += (az + bz) / 2 / n
    }
    const roof = Array.from(all.subarray(at, at + m), (v) => v * UNIT)
    at += m
    return { near, height, x, z, walls, roof }
  })
}

/** Roof triangles as they are, or at the heights that `level` makes of them. */
export function roofOf(roof: number[], level = (y: number) => y) {
  return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(roof.map((v, i) => (i % 3 === 1 ? level(v) : v)), 3))
}
