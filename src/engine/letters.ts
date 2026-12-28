import { ExtrudeGeometry, Path, Shape, type BufferGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

/** Hand-drawn block letters for the hillside sign, on a grid 7 units tall. [outline, hole?] */
const GLYPHS: Record<string, [number[], number[]?]> = {
  L: [[0, 0, 4, 0, 4, 1.4, 1.4, 1.4, 1.4, 7, 0, 7]],
  A: [[0, 0, 1.4, 0, 1.4, 1.8, 3.1, 1.8, 3.1, 0, 4.5, 0, 4.5, 5.6, 3.2, 7, 1.3, 7, 0, 5.6], [1.4, 3.1, 3.1, 3.1, 3.1, 5.1, 2.7, 5.6, 1.8, 5.6, 1.4, 5.1]],
  D: [[0, 0, 3.1, 0, 4.5, 1.4, 4.5, 5.6, 3.1, 7, 0, 7], [1.4, 1.4, 2.6, 1.4, 3.1, 1.9, 3.1, 5.1, 2.6, 5.6, 1.4, 5.6]],
  R: [[0, 0, 1.4, 0, 1.4, 2.4, 2.1, 2.4, 3.1, 0, 4.6, 0, 3.5, 2.7, 4.5, 3.6, 4.5, 5.8, 3.3, 7, 0, 7], [1.4, 3.8, 2.8, 3.8, 3.1, 4.1, 3.1, 5.3, 2.8, 5.6, 1.4, 5.6]],
  E: [[0, 0, 4, 0, 4, 1.4, 1.4, 1.4, 1.4, 2.8, 3.5, 2.8, 3.5, 4.2, 1.4, 4.2, 1.4, 5.6, 4, 5.6, 4, 7, 0, 7]],
  I: [[0, 0, 1.4, 0, 1.4, 7, 0, 7]],
  V: [[1.6, 0, 2.9, 0, 4.5, 7, 3.1, 7, 2.25, 2.6, 1.4, 7, 0, 7]],
  N: [[0, 0, 1.4, 0, 1.4, 4.2, 3.1, 0, 4.5, 0, 4.5, 7, 3.1, 7, 3.1, 2.8, 1.4, 7, 0, 7]],
  G: [[1.3, 0, 3.2, 0, 4.5, 1.3, 4.5, 3.8, 2.5, 3.8, 2.5, 2.5, 3.1, 2.5, 3.1, 1.8, 2.7, 1.4, 1.8, 1.4, 1.4, 1.8, 1.4, 5.2, 1.8, 5.6, 4.3, 5.6, 4.3, 7, 1.3, 7, 0, 5.7, 0, 1.3]],
  S: [[0, 0, 3.2, 0, 4.5, 1.3, 4.5, 2.9, 3.3, 4.2, 1.6, 4.2, 1.4, 4.4, 1.4, 5.4, 1.6, 5.6, 4.3, 5.6, 4.3, 7, 1.2, 7, 0, 5.8, 0, 4, 1.2, 2.8, 2.9, 2.8, 3.1, 2.6, 3.1, 1.6, 2.9, 1.4, 0, 1.4]],
  C: [[1.3, 0, 4.3, 0, 4.3, 1.4, 1.8, 1.4, 1.4, 1.8, 1.4, 5.2, 1.8, 5.6, 4.3, 5.6, 4.3, 7, 1.3, 7, 0, 5.7, 0, 1.3]],
  H: [[0, 0, 1.4, 0, 1.4, 2.8, 3.1, 2.8, 3.1, 0, 4.5, 0, 4.5, 7, 3.1, 7, 3.1, 4.2, 1.4, 4.2, 1.4, 7, 0, 7]],
  O: [[1.3, 0, 3.2, 0, 4.5, 1.3, 4.5, 5.7, 3.2, 7, 1.3, 7, 0, 5.7, 0, 1.3], [1.8, 1.4, 2.7, 1.4, 3.1, 1.8, 3.1, 5.2, 2.7, 5.6, 1.8, 5.6, 1.4, 5.2, 1.4, 1.8]],
  W: [[1.1, 0, 2.3, 0, 3, 3, 3.7, 0, 4.9, 0, 6, 7, 4.7, 7, 4.15, 2.9, 3.5, 5.6, 2.5, 5.6, 1.85, 2.9, 1.3, 7, 0, 7]],
  Y: [[1.55, 0, 2.95, 0, 2.95, 2.8, 4.5, 7, 3.1, 7, 2.25, 4.4, 1.4, 7, 0, 7, 1.55, 2.8]],
}

function trace<T extends Path>(path: T, points: number[]): T {
  path.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) path.lineTo(points[i], points[i + 1])
  path.closePath()
  return path
}

/** Builds the words as one mesh. `ground` gives the hill height under each letter. */
export function buildSign(text: string, height: number, ground: (x: number) => number): BufferGeometry {
  const scale = height / 7
  const width = (c: string) => (c === ' ' ? 3 : Math.max(...GLYPHS[c][0].filter((_, i) => i % 2 === 0)) + 1.1)
  let x = (-[...text].reduce((n, c) => n + width(c), 0) * scale) / 2
  const parts: BufferGeometry[] = []
  ;[...text].forEach((c, i) => {
    if (c !== ' ') {
      const [outline, hole] = GLYPHS[c]
      const shape = trace(new Shape(), outline)
      if (hole) shape.holes.push(trace(new Path(), hole))
      const g = new ExtrudeGeometry(shape, { depth: 0.8, bevelEnabled: false })
      g.scale(scale, scale, scale)
      // The real sign is famously uneven, so each letter gets its own small tilt and drop.
      g.rotateZ(Math.sin(i * 7.3) * 0.02)
      g.translate(x, ground(x + 2 * scale) + Math.sin(i * 3.1) * 0.7, Math.sin(i * 5.7) * 2)
      parts.push(g)
    }
    x += width(c) * scale
  })
  return mergeGeometries(parts)
}
