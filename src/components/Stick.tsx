import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type { Scene } from '../hooks/useEngine'

/** Below this the thumb only rests on the stick. */
const REST = 0.12

/** The stick for the left thumb. In a car it only goes sideways, and the further, the more the wheels turn. On foot it goes all ways. */
export function Stick({ scene, foot, label }: { scene: Scene; foot: boolean; label: string }) {
  const base = useRef<HTMLDivElement>(null), finger = useRef<number | null>(null), [at, setAt] = useState<[number, number] | null>(null), [known, setKnown] = useState(false)
  const { run } = scene
  useEffect(() => () => run((g) => g.steer(0, 0)), [run])
  const point = (e: PointerEvent) => {
    const r = base.current!.getBoundingClientRect(), reach = foot ? r.width * 0.34 : r.width / 2 - r.height * 0.45
    let x = (e.clientX - r.left - r.width / 2) / reach, y = foot ? -(e.clientY - r.top - r.height / 2) / reach : 0
    const l = Math.hypot(x, y)
    if (l > 1) { x /= l; y /= l }
    setAt([x * reach, -y * reach])
    // Gentle around the middle, all the way at the end
    const far = Math.min(1, l), k = far < REST ? 0 : ((far - REST) / (1 - REST)) ** (foot ? 1 : 1.35) / far
    run((g) => g.steer(x * k, y * k))
  }
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (finger.current !== null) return
    finger.current = e.pointerId
    e.currentTarget.setPointerCapture(e.pointerId)
    setKnown(true)
    point(e)
  }
  const up = (e: PointerEvent) => {
    if (e.pointerId !== finger.current) return
    finger.current = null
    setAt(null)
    run((g) => g.steer(0, 0))
  }
  return (
    <div className="stick" data-foot={foot || undefined} role="group" aria-label={label} onPointerDown={down} onPointerMove={(e) => { if (e.pointerId === finger.current) point(e) }} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onContextMenu={(e) => e.preventDefault()}>
      {!known && <span className="stick-label">{label}</span>}
      <div ref={base} className="stick-base">
        {(foot ? [0, 90, 180, 270] : [90, 270]).map((a) => <svg key={a} viewBox="0 0 24 24" style={{ rotate: `${a}deg` }} aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>)}
        <i data-held={at ? true : undefined} style={at ? { translate: `${at[0]}px ${at[1]}px` } : undefined} />
      </div>
    </div>
  )
}
