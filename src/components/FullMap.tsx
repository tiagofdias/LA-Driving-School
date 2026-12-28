import { useEffect, useRef, type PointerEvent } from 'react'
import type { Telemetry, Ui } from '../engine/engine'
import type { Scene } from '../hooks/useEngine'
import { BOUNDS, drawCity, drawFlag, drawMe, drawPin, fit, PINS } from './map'

/** The whole city with north at the top. A click anywhere marks that spot. */
export function FullMap({ scene, waypoint, onClose }: { scene: Scene; waypoint: Ui['waypoint']; onClose: () => void }) {
  const el = useRef<HTMLCanvasElement>(null)
  const last = useRef<Telemetry | null>(null)
  const { onTelemetry, run } = scene
  useEffect(() => {
    const c = el.current!.getContext('2d')!
    let drawn = 0
    return onTelemetry((t) => {
      if (!el.current) return
      const now = performance.now()
      if (now - drawn < 60) return
      drawn = now
      last.current = t
      const { d, w } = fit(el.current!), k = w / (BOUNDS.x1 - BOUNDS.x0)
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.fillStyle = '#141924'
      c.fillRect(0, 0, el.current!.width, el.current!.height)
      c.scale(k, k)
      c.translate(-BOUNDS.x0, -BOUNDS.z0)
      const mark = drawCity(c, { ...t, waypoint }, d / k, 0)
      for (const p of PINS) mark(p.x, p.z, () => drawPin(c, p), 1.1)
      if (waypoint) mark(waypoint.x, waypoint.z, () => drawFlag(c), 1.2)
      mark(t.x, t.z, () => drawMe(c, -t.yaw), 1.1)
    })
  }, [onTelemetry, waypoint])
  const pick = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), k = (BOUNDS.x1 - BOUNDS.x0) / r.width
    run((g) => g.setWaypoint({ x: BOUNDS.x0 + (e.clientX - r.left) * k, z: BOUNDS.z0 + (e.clientY - r.top) * k }))
  }
  return (
    <div className="fullmap">
      <canvas ref={el} onPointerDown={pick} style={{ aspectRatio: `${BOUNDS.x1 - BOUNDS.x0} / ${BOUNDS.z1 - BOUNDS.z0}` }} aria-hidden="true" />
      <div>
        <h2>Where to?</h2>
        <p>Click any street to mark it, or pick a place. The green line on the road takes you there.</p>
        <ul>
          {PINS.map((p) => (
            <li key={p.id}><button type="button" aria-pressed={waypoint?.x === p.to.x && waypoint.z === p.to.z} onClick={() => run((g) => g.setWaypoint(p.to))}>
              <i style={{ background: p.color }} /><b>{p.name}</b>{p.note}
            </button></li>
          ))}
        </ul>
        <div className="actions">
          <button type="button" className="button button-signal" onClick={onClose}>{waypoint ? 'Drive there' : 'Back to the car'}</button>
          {waypoint && <button type="button" className="button button-ghost" onClick={() => run((g) => g.setWaypoint(null))}>Clear the mark</button>}
        </div>
      </div>
    </div>
  )
}
