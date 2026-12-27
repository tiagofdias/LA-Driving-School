import { useEffect, useRef, useState } from 'react'
import type { PlaceId, Ui } from '../engine/engine'
import type { EngineSound } from '../engine/sound'
import type { Scene } from '../hooks/useEngine'
import { MiniMap } from './MiniMap'

const DAY = ['Sunset', 'Dusk', 'Night', 'Morning']
const NEXT: Record<PlaceId, string> = {
  school: 'Follow the green line to the driving school',
  customs: 'Next up: LA Customs, to make the car yours',
  parking: 'Next up: parallel parking, on the right curb',
  exam: 'Ready? Take the driving test',
}

/** Speed is written straight to the DOM: it changes every frame and React has better things to do. */
export function Hud({ scene, ui, say }: { scene: Scene; ui: Ui; say: string | null }) {
  const speed = useRef<HTMLSpanElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const sound = useRef<EngineSound | null>(null)
  const [audible, setAudible] = useState(false)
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
  // With sound on, the examiner talks.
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

  const driving = ui.mode === 'drive'
  return (
    <div className="hud" ref={root} data-mode={ui.mode}>
      <div className="dash">
        {driving && <><div className="limit" aria-hidden="true"><span>Speed limit</span><b>35</b></div>
          <p className="speed" aria-hidden="true"><span ref={speed}>0</span> mph</p></>}
        <div className="tools">
          <button type="button" className="tool" aria-pressed={audible} onClick={toggleSound}>Sound {audible ? 'on' : 'off'}</button>
          <button type="button" className="tool" onClick={() => run((g) => g.nextDay())} aria-label={`Time of day: ${DAY[ui.day]}. Change it.`}>{DAY[ui.day]}</button>
          {driving && <button type="button" className="tool" onClick={() => run((g) => g.cycleView())}>Camera<kbd>C</kbd></button>}
          {driving && <button type="button" className="tool" onClick={() => run((g) => g.recover())}>Reset<kbd>R</kbd></button>}
        </div>
      </div>
      <div className="guide">
        {driving && ui.goal && !ui.exam.active && <p>{NEXT[ui.goal]}</p>}
        <MiniMap scene={scene} goal={ui.goal} />
      </div>
    </div>
  )
}
