import { BufferGeometry, Float32BufferAttribute } from 'three'
import { FLOOR, tile, type Walls } from './buildings'

/**
 * The shapes of real buildings in downtown Los Angeles, from the model by ztrztr (CC BY 4.0). Walls are upright
 * rectangles and roofs are triangles, both in steps of 5 cm. `scripts/build-downtown.py` makes the file.
 */
export interface Tower { height: number; /** Half the size of the ground plan. */ half: [number, number]; walls: Int16Array; roof: Int16Array }
/** `skyline` stands where it belongs, far behind the city. `towers` stand around 0 with their walls along the axes, tallest first. */
export interface Downtown { skyline: Tower[]; towers: Tower[] }
const UNIT = 0.05

export async function loadDowntown(base: string): Promise<Downtown> {
  const all = new Int16Array(await (await fetch(`${base}models/downtown.bin`)).arrayBuffer())
  let at = 0
  const list = () => Array.from({ length: all[at++] }, (): Tower => {
    const n = all[at++] * 6, m = all[at++] * 9, walls = all.subarray(at, at + n), roof = all.subarray(at + n, at + n + m), half: [number, number] = [0, 0]
    at += n + m
    let height = 0
    for (let i = 0; i < n; i++) if (i % 6 > 3) height = Math.max(height, walls[i] * UNIT); else half[i % 2] = Math.max(half[i % 2], Math.abs(walls[i]) * UNIT)
    return { height, half, walls, roof }
  })
  return { skyline: list(), towers: list() }
}

/** Puts windows on the walls of a tower. Whole floors and whole windows only, where a wall is wide enough. `sink` lowers a tower on the hills. */
export function dress(tower: Tower, out: Walls, x: number, z: number, layer: number, tint: number[], id: number, sink?: number) {
  const w = tower.walls, [wide, storeys, columns] = tile(layer)
  for (let i = 0; i < w.length; i += 6) {
    const [ax, az, bx, bz, y0, y1] = Array.from(w.subarray(i, i + 6), (v) => v * UNIT), l = Math.hypot(bx - ax, bz - az), count = (l / wide) * columns
    const across = (count < 1 ? count : Math.round(count)) / columns, up = (y: number) => y / FLOOR / storeys
    // On a slope the walls go on into the ground
    const low = sink !== undefined && y0 < 1 ? -60 : y0
    out.quad(ax + x, az + z, bx + x, bz + z, low - (sink ?? 0), y1 - (sink ?? 0), across, up(y1) - up(low), layer, tint, id, (i / 6 % columns) / columns, up(low))
  }
}

export function roofOf(tower: Tower, x: number, z: number, sink = 0) {
  const p = Array.from(tower.roof, (v, i) => v * UNIT + [x, -sink, z][i % 3])
  return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(p, 3))
}
