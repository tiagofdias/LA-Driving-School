import { useEffect, useRef, useState } from 'react'
import type { Ui } from '../engine/engine'
import type { EngineSound } from '../engine/sound'
import type { Scene } from '../hooks/useEngine'
import { MiniMap } from './MiniMap'

const LOOK = ['Golden hour', 'Afternoon', 'Sunset', 'Night', 'Rain', 'Morning']

/** Speed is written straight to the DOM: it changes every frame and React has better things to do. */
export function Hud({ scene, ui, say, map, onMap, onPlaces, onBook }: { scene: Scene; ui: Ui; say: string | null; map: boolean; onMap: () => void; onPlaces: () => void; onBook: () => void }) {
  const speed = useRef<HTMLSpanElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const sound = useRef<EngineSound | null>(null)
  const dash = useRef<HTMLDivElement>(null)
  const [audible, setAudible] = useState(false)
  const [menu, setMenu] = useState(false)
  const { onTelemetry, run } = scene

  useEffect(() => {
    let shown = -1, wasOver = false
    return onTelemetry((t) => {
      const n = Math.round(t.mph)
      if (n !== shown && speed.current) speed.current.textContent = String((shown = n))
      if (t.over !== wasOver) root.current?.toggleAttribute('data-over', (wasOver = t.over))
      sound.current?.update(t)
    })
  }, [onTelemetry])
  useEffect(() => () => { sound.current?.stop(); window.speechSynthesis?.cancel() }, [])
  // A touch anywhere else closes the menu
  useEffect(() => {
    if (!menu) return
    const away = (e: Event) => { if (!dash.current?.contains(e.target as Node)) setMenu(false) }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [menu])
  // With sound on, the examiner and the instructor talk.
  useEffect(() => {
    if (!audible || !say || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const words = new SpeechSynthesisUtterance(say)
    words.lang = 'en-US'
    window.speechSynthesis.speak(words)
  }, [say, audible])

  const toggleSound = async () => {
    if (sound.current) {
      sound.current.stop()
      sound.current = null
      window.speechSynthesis?.cancel()
      return setAudible(false)
    }
    const { EngineSound } = await import('../engine/sound')
    sound.current = new EngineSound()
    setAudible(true)
  }

  const then = (f: () => void) => () => { setMenu(false); f() }
  const driving = ui.mode === 'drive' && ui.era !== 'palace', lesson = ui.exam.active || !!ui.drill.id
  const arrow = (side: number, name: string, d: string) => (
    <button type="button" className="blinker" aria-pressed={ui.blink === side} aria-label={`Signal ${name}`} onClick={() => run((g) => g.signal(side))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></button>
  )
  return (
    <div className="hud" ref={root} data-mode={ui.mode}>
      {map && <MiniMap scene={scene} waypoint={ui.waypoint} onOpen={onMap} />}
      <div className="dash" ref={dash}>
        {driving && (
          <div className="gauges">
            {ui.era === 'moon' ? <div className="limit home"><span>Your weight</span><b>1/6</b></div> : ui.era === 'small' ? <div className="limit home"><span>Your length</span><b>5″</b></div> : ui.era === 'river' ? null : ui.era === 'now' ? <div className="limit" aria-hidden="true"><span>Speed limit</span><b>35</b></div> : <div className="limit home"><span>To get back</span><b>88</b></div>}
            {arrow(1, 'left', 'M11 3 2 12l9 9v-5.500h11v-7H11z')}
            <p className="speed" aria-hidden="true"><span ref={speed}>0</span> mph</p>
            {arrow(-1, 'right', 'm13 3 9 9-9 9v-5.500H2v-7h11z')}
          </div>
        )}
        <button type="button" className="menu-button" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={menu ? 'M6 6l12 12M18 6 6 18' : 'M4 6.500h16M4 12h16M4 17.500h16'} /></svg></button>
        <div className="tools" data-open={menu || undefined}>
          <button type="button" className="tool tool-more tool-book" onClick={then(onBook)}>Book a lesson</button>
          <button type="button" className="tool tool-more" onClick={then(onPlaces)}>Places</button>
          {map && <button type="button" className="tool tool-more" onClick={then(onMap)}>Open the map</button>}
          <button type="button" className="tool" aria-pressed={audible} onClick={toggleSound}>Sound {audible ? 'on' : 'off'}</button>
          {!lesson && ui.era === 'now' && <button type="button" className="tool" onClick={() => run((g) => g.nextLook())} aria-label={`Light: ${LOOK[ui.look]}. Change it.`}>{LOOK[ui.look]}</button>}
          {driving && <button type="button" className="tool" onClick={() => run((g) => g.cycleView())}>Camera<kbd>C</kbd></button>}
          {driving && <button type="button" className="tool" onClick={() => run((g) => g.horn())}>Horn<kbd>H</kbd></button>}
          {driving && <button type="button" className="tool" onClick={then(() => run((g) => g.recover()))}>{ui.drill.id ? 'Start over' : 'Reset'}<kbd>R</kbd></button>}
        </div>
      </div>
    </div>
  )
}
