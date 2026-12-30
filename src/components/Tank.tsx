import { useEffect, useRef } from 'react'
import type { Scene } from '../hooks/useEngine'

/** What is left in the battery of the submarine, or in the diver's tank. Written straight to the DOM, like the speed. */
export function Tank({ scene, dive }: { scene: Scene; dive: 'sub' | 'swim' }) {
  const bar = useRef<HTMLSpanElement>(null), text = useRef<HTMLElement>(null), root = useRef<HTMLDivElement>(null)
  const { onTelemetry } = scene
  useEffect(() => {
    let shown = -1
    return onTelemetry(({ tank }) => {
      const n = Math.round(tank * 100)
      if (n === shown || !bar.current) return
      shown = n
      bar.current.style.scale = `${tank} 1`
      text.current!.textContent = `${n}%`
      root.current!.toggleAttribute('data-low', n < 30)
    })
  }, [onTelemetry])
  return <div className="tank" ref={root}><b>{dive === 'sub' ? 'Battery' : 'Air'}</b><span className="tank-bar" aria-hidden="true"><span ref={bar} /></span><b ref={text} className="tank-left">100%</b></div>
}
