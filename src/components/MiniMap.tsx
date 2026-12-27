import { useEffect, useRef } from 'react'
import type { PlaceId } from '../engine/engine'
import { BLOCK_X, BLOCK_Z, COLS, NORTH, ROWS } from '../engine/map'
import type { Scene } from '../hooks/useEngine'

const PINS: { id: PlaceId; x: number; z: number; mark: string }[] = [
  { id: 'school', x: 40, z: -110, mark: 'S' }, { id: 'customs', x: 36, z: -295, mark: 'C' }, { id: 'parking', x: 8, z: -500, mark: 'P' }, { id: 'exam', x: 8, z: -152, mark: 'T' },
]
const RANGE = 118

/** Turns with the car, like a phone on the dashboard. Written straight to the DOM, once per frame. */
export function MiniMap({ scene, goal }: { scene: Scene; goal: PlaceId | null }) {
  const world = useRef<SVGGElement>(null)
  const pins = useRef<(SVGGElement | null)[]>([])
  const { onTelemetry } = scene
  useEffect(() => onTelemetry(({ x, z, yaw }) => {
    const deg = (yaw * 180) / Math.PI, c = Math.cos(yaw), s = Math.sin(yaw)
    world.current?.setAttribute('transform', `rotate(${deg.toFixed(1)}) translate(${(-x).toFixed(1)} ${(-z).toFixed(1)})`)
    PINS.forEach((p, i) => {
      const dx = p.x - x, dz = p.z - z
      let px = dx * c - dz * s, py = dx * s + dz * c
      const l = Math.hypot(px, py), edge = RANGE - 17
      if (l > edge) { px *= edge / l; py *= edge / l }
      pins.current[i]?.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)})`)
    })
  }), [onTelemetry])

  return (
    <svg className="map" viewBox={`${-RANGE} ${-RANGE} ${RANGE * 2} ${RANGE * 2}`} aria-hidden="true">
      <clipPath id="map-round"><circle r={RANGE - 3} /></clipPath>
      <circle r={RANGE - 1} className="map-ground" />
      <g clipPath="url(#map-round)">
        <g ref={world}>
          {COLS.map((c) => <line key={`c${c}`} x1={c * BLOCK_X} x2={c * BLOCK_X} y1={NORTH} y2={0} />)}
          {ROWS.map((r) => <line key={`r${r}`} x1={-BLOCK_X} x2={BLOCK_X} y1={r * BLOCK_Z} y2={r * BLOCK_Z} />)}
        </g>
      </g>
      {PINS.map((p, i) => <g key={p.id} ref={(el) => { pins.current[i] = el }} className="pin" data-goal={goal === p.id || undefined}><circle r="14" /><text textAnchor="middle" y="7">{p.mark}</text></g>)}
      <path className="me" d="M0-15 11 12 0 6-11 12z" />
    </svg>
  )
}
