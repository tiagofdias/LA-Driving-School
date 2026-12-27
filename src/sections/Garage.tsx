import { useRef, type PointerEvent } from 'react'
import { FLEET, PAINTS } from '../fleet'
import type { Scene } from '../hooks/useEngine'

export function Garage({ scene }: { scene: Scene }) {
  const { drive, garage, status } = scene
  const last = useRef<[number, number] | null>(null)
  const vehicle = FLEET.find((v) => v.id === garage.vehicle)!

  const down = (e: PointerEvent<HTMLDivElement>) => {
    last.current = [e.clientX, e.clientY]
    e.currentTarget.setPointerCapture(e.pointerId)
    drive((engine) => engine.grab())
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!last.current) return
    const dx = e.clientX - last.current[0], dy = e.pointerType === 'mouse' ? e.clientY - last.current[1] : 0
    drive((engine) => engine.drag(dx, dy))
    last.current = [e.clientX, e.clientY]
  }
  const up = () => { last.current = null; drive((engine) => engine.release()) }

  if (status === 'off') {
    return (
      <section className="garage-list" id="garage" aria-labelledby="garage-title">
        <h2 id="garage-title">The vehicles you’ll drive with us</h2>
        <ul>{FLEET.map((v) => <li key={v.id}>{v.name}, {v.licence}</li>)}</ul>
      </section>
    )
  }
  return (
    <section className="garage" id="garage" data-stop="garage" aria-labelledby="garage-title">
      <div className="garage-stage" data-inside={garage.inside || undefined}>
        <div className="garage-drag" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
        <div className="garage-head">
          <h2 id="garage-title">Choose what you’ll drive</h2>
          <p aria-live="polite">{garage.loading ? `Bringing out the ${vehicle.name}` : `${vehicle.name}. You’ll need a ${vehicle.licence} license.`}</p>
        </div>
        <div className="garage-panel">
          <div className="fleet" role="group" aria-label="Vehicle">
            {FLEET.map((v) => (
              <button key={v.id} type="button" aria-pressed={v.id === garage.vehicle} onClick={() => drive((engine) => void engine.selectVehicle(v.id))}>{v.name}</button>
            ))}
          </div>
          <div className="options">
            {vehicle.paintable && (
              <div className="paints" role="group" aria-label="Paint">
                {PAINTS.map((p) => (
                  <button key={p.id} type="button" aria-pressed={p.id === garage.paint} aria-label={p.name} title={p.name} style={{ '--paint': p.hex } as React.CSSProperties} onClick={() => drive((engine) => engine.setPaint(p.id))} />
                ))}
              </div>
            )}
            {vehicle.doors && !garage.inside && <button type="button" className="chip" aria-pressed={garage.doors} onClick={() => drive((engine) => engine.toggleDoors())}>{garage.doors ? 'Close the doors' : 'Open the doors'}</button>}
            {vehicle.seat && <button type="button" className="chip" aria-pressed={garage.inside} onClick={() => drive((engine) => engine.toggleInside())}>{garage.inside ? 'Get out' : 'Get in'}</button>}
          </div>
          <p className="garage-note">Drag to look around. The car you leave here is the one you drive for the rest of the page.</p>
        </div>
      </div>
    </section>
  )
}
