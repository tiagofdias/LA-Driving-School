import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type { ParkingResult } from '../App'
import { MANOEUVRE } from '../content'
import type { Scene } from '../hooks/useEngine'

const KEYS: Record<string, [number, number]> = {
  ArrowUp: [1, 0], w: [1, 0], W: [1, 0], ArrowDown: [-1, 0], s: [-1, 0], S: [-1, 0],
  ArrowLeft: [0, 1], a: [0, 1], A: [0, 1], ArrowRight: [0, -1], d: [0, -1], D: [0, -1],
}
const PADS = [
  { id: 'left', label: 'Steer left', key: 'ArrowLeft', icon: 'M15 5l-7 7 7 7' },
  { id: 'right', label: 'Steer right', key: 'ArrowRight', icon: 'M9 5l7 7-7 7' },
  { id: 'back', label: 'Reverse', key: 'ArrowDown', icon: '' },
  { id: 'go', label: 'Forward', key: 'ArrowUp', icon: '' },
]

export function Parking({ scene, onPass }: { scene: Scene; onPass: (r: ParkingResult) => void }) {
  const { drive, parking, status } = scene
  const { playing, done, time, bumps, started } = parking
  const demo = useRef<HTMLElement>(null)
  const start = useRef<HTMLButtonElement>(null)
  const exit = useRef<HTMLButtonElement>(null)
  const held = useRef(new Set<string>())
  const [step, setStep] = useState(0)

  // Highlights the step that the car in the scene is on.
  useEffect(() => {
    const onScroll = () => {
      const r = demo.current!.getBoundingClientRect()
      const k = (window.innerHeight / 2 - r.top) / r.height
      setStep(k < 0.2 ? 0 : k < 0.36 ? 1 : 2)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const apply = () => {
    let throttle = 0, steer = 0
    for (const k of held.current) { throttle += KEYS[k][0]; steer += KEYS[k][1] }
    drive((engine) => engine.steer(Math.sign(throttle), Math.sign(steer)))
  }

  useEffect(() => {
    if (!playing) return
    const keys = held.current
    const down = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return drive((engine) => engine.stopParking())
      if (!KEYS[e.key] || e.metaKey || e.ctrlKey) return
      e.preventDefault()
      keys.add(e.key)
      apply()
    }
    const up = (e: KeyboardEvent) => { if (keys.delete(e.key)) apply() }
    const clear = () => { keys.clear(); apply() }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    document.documentElement.classList.add('locked')
    exit.current?.focus()
    const button = start.current
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
      document.documentElement.classList.remove('locked')
      keys.clear()
      button?.focus({ preventScroll: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  useEffect(() => { if (done) onPass({ time, bumps }) }, [done, time, bumps, onPass])

  const begin = () => {
    document.getElementById('practice')!.scrollIntoView({ behavior: 'instant', block: 'start' })
    drive((engine) => engine.startParking())
  }
  const press = (key: string) => (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    held.current.add(key)
    apply()
  }
  const lift = (key: string) => () => { held.current.delete(key); apply() }
  const bumpText = bumps === 0 ? 'no bumps' : bumps === 1 ? '1 bump' : `${bumps} bumps`

  return (
    <>
      <section className="demo" data-stop="park" ref={demo} aria-labelledby="demo-title">
        <div className="demo-stage">
          <article className="sign">
            <h2 id="demo-title">Parallel parking, one scroll at a time</h2>
            <ol>
              {MANOEUVRE.map((m, i) => (
                <li key={m.title} data-active={i === step || undefined}><b>{m.title}</b> {m.text}</li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      <section className="practice" id="practice" data-stop="play" aria-labelledby="practice-title">
        {!playing && (
          <div className="practice-intro">
            <h2 id="practice-title">Now you take the wheel</h2>
            <p>{status === 'off' ? 'This lesson needs 3D graphics, which this browser has turned off. You can still book the real one.' : 'Put the car in the space without touching anything. Your result goes on your learner card.'}</p>
            {status === 'off'
              ? <a className="button button-signal" href="#book">Book a lesson</a>
              : <button ref={start} type="button" className="button button-signal" disabled={status !== 'ready'} onClick={begin}>{done ? 'Park again' : 'Start parking'}</button>}
          </div>
        )}
      </section>

      {playing && (
        <div className="game" role="dialog" aria-label="Parking lesson">
          <div className="game-top">
            <p className="game-clock"><b>{time.toFixed(1)}</b> s</p>
            <p className="game-bumps" data-hit={bumps > 0 || undefined}>{bumpText}</p>
            <button ref={exit} type="button" className="button button-ghost button-small" onClick={() => drive((engine) => engine.stopParking())}>Hand back the keys</button>
          </div>
          {!started && <p className="game-tip">Reverse along the green line into the lit space.<span className="keys-only"> Drive with the arrow keys.</span></p>}
          {done && (
            <div className="game-done" role="status">
              <h3>Parked</h3>
              <p>{time.toFixed(1)} seconds, {bumpText}. It’s on your learner card.</p>
              <div className="actions">
                <a className="button button-signal" href="#book" onClick={() => drive((engine) => engine.stopParking())}>Get my learner card</a>
                <button type="button" className="button button-ghost" onClick={() => drive((engine) => engine.startParking())}>Park again</button>
              </div>
            </div>
          )}
          {!done && (
            <div className="pads">
              {PADS.map((p) => (
                <button key={p.id} type="button" className={`pad pad-${p.id}`} aria-label={p.label} onPointerDown={press(p.key)} onPointerUp={lift(p.key)} onPointerCancel={lift(p.key)} onContextMenu={(e) => e.preventDefault()}>
                  {p.icon ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={p.icon} /></svg> : p.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}
