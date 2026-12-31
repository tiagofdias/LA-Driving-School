import { useEffect, useRef, type PointerEvent } from 'react'
import type { Ui } from '../engine/engine'
import type { Scene } from '../hooks/useEngine'
import { SMALL } from '../small'
import { drawCity, drawFlag, drawMe, drawPin, fit, PINS } from './map'

/** Metres from the car to the top edge of the picture. */
const AHEAD = 118
/** The car sits below the middle, because the way ahead matters more. */
const LOW = 0.66

/** Turns with the car, like a sat nav. A click marks that spot. On a small screen the picture is too small for that and opens the whole map. */
export function MiniMap({ scene, waypoint, onOpen }: { scene: Scene; waypoint: Ui['waypoint']; onOpen: () => void }) {
  const el = useRef<HTMLCanvasElement>(null)
  const me = useRef({ x: 0, z: 0, yaw: 0 })
  const { onTelemetry, run } = scene
  useEffect(() => {
    const c = el.current!.getContext('2d')!
    let drawn = 0
    return onTelemetry((t) => {
      if (!el.current) return
      const now = performance.now()
      // Thirty pictures a second are plenty for a map
      if (now - drawn < 30) return
      drawn = now
      me.current = { x: t.x, z: t.z, yaw: t.yaw }
      const { d, w, h } = fit(el.current!), k = (h * LOW) / AHEAD, small = Math.min(1, h / d / 170)
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.fillStyle = '#141924'
      c.fillRect(0, 0, w, h)
      c.translate(w / 2, h * LOW)
      c.scale(k, k)
      c.rotate(t.yaw)
      c.translate(-t.x, -t.z)
      const mark = drawCity(c, { ...t, waypoint }, d / k, t.yaw)
      // Places outside the picture wait at its edge
      const edge = (x: number, z: number, draw: () => void) => {
        const cos = Math.cos(t.yaw), sin = Math.sin(t.yaw), dx = x - t.x, dz = z - t.z, pad = 19 * d * small
        let sx = (dx * cos - dz * sin) * k, sy = (dx * sin + dz * cos) * k
        const f = Math.min(1, (w / 2 - pad) / Math.abs(sx || 1), (sy < 0 ? h * LOW - pad : h * (1 - LOW) - pad) / Math.abs(sy || 1))
        sx = (sx * f) / k; sy = (sy * f) / k
        mark(t.x + sx * cos + sy * sin, t.z - sx * sin + sy * cos, draw, (f < 1 ? 0.78 : 1) * small)
      }
      for (const p of PINS) edge(p.x, p.z, () => drawPin(c, p))
      if (waypoint) edge(waypoint.x, waypoint.z, () => drawFlag(c))
      mark(t.x, t.z, () => drawMe(c, 0), Math.max(0.75, small))
    })
  }, [onTelemetry, waypoint])

  const pick = (e: PointerEvent<HTMLCanvasElement>) => {
    if (matchMedia(SMALL).matches) return
    const r = e.currentTarget.getBoundingClientRect(), k = AHEAD / (r.height * LOW), { x, z, yaw } = me.current
    const sx = (e.clientX - r.left - r.width / 2) * k, sy = (e.clientY - r.top - r.height * LOW) * k
    run((g) => g.setWaypoint({ x: x + sx * Math.cos(yaw) + sy * Math.sin(yaw), z: z - sx * Math.sin(yaw) + sy * Math.cos(yaw) }))
  }
  return (
    <div className="minimap">
      <canvas ref={el} onPointerDown={pick} onClick={() => { if (matchMedia(SMALL).matches) onOpen() }} aria-hidden="true" />
      <div className="minimap-bar">
        <button type="button" onClick={onOpen}>Open the map<kbd className="keys-only">M</kbd></button>
        {waypoint && <button type="button" onClick={() => run((g) => g.setWaypoint(null))}>Clear the way</button>}
      </div>
    </div>
  )
}
