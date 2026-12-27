import { useEffect, useRef, useState } from 'react'
import type { EngineSound } from '../engine/sound'
import type { Scene } from '../hooks/useEngine'

/** Speed is written straight to the DOM: it changes every frame and React has better things to do. */
export function Hud({ scene }: { scene: Scene }) {
  const speed = useRef<HTMLSpanElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const sound = useRef<EngineSound | null>(null)
  const [audible, setAudible] = useState(false)
  const { onTelemetry, status } = scene

  useEffect(() => {
    let shown = -1, fastUntil = 0, wasFast = false, quietUntil = 0
    // Jumping with a link is not speeding.
    const onClick = (e: MouseEvent) => { if ((e.target as Element).closest?.('a[href^="#"]')) quietUntil = performance.now() + 2500 }
    document.addEventListener('click', onClick)
    const off = onTelemetry(({ mph, fast }) => {
      const n = Math.round(mph)
      if (n !== shown && speed.current) speed.current.textContent = String((shown = n))
      const now = performance.now()
      if (fast && now > quietUntil) fastUntil = now + 1400
      const isFast = now < fastUntil
      if (isFast !== wasFast) root.current?.toggleAttribute('data-fast', (wasFast = isFast))
      sound.current?.update(mph)
    })
    return () => { off(); document.removeEventListener('click', onClick) }
  }, [onTelemetry])

  // Forms, prices and answers matter more than the dashboard.
  useEffect(() => {
    const busy = new Set<Element>()
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) busy[e.isIntersecting ? 'add' : 'delete'](e.target)
      root.current?.toggleAttribute('data-quiet', busy.size > 0)
    }, { rootMargin: '-75% 0px 0px 0px' })
    document.querySelectorAll('.lanes, .included, .book, .questions-panel').forEach((el) => watch.observe(el))
    return () => watch.disconnect()
  }, [status])

  useEffect(() => () => sound.current?.stop(), [])

  const toggleSound = async () => {
    if (sound.current) {
      sound.current.stop()
      sound.current = null
      return setAudible(false)
    }
    const { EngineSound } = await import('../engine/sound')
    sound.current = new EngineSound()
    setAudible(true)
  }

  if (status === 'off') return null
  return (
    <div className="hud" ref={root}>
      <div className="limit" aria-hidden="true"><span>Speed limit</span><b>65</b></div>
      <p className="speed" aria-hidden="true"><span ref={speed}>0</span> mph</p>
      <p className="ease" aria-hidden="true">Ease off. Lift your scroll.</p>
      <button type="button" className="sound" aria-pressed={audible} onClick={toggleSound}>Engine sound {audible ? 'on' : 'off'}</button>
    </div>
  )
}
