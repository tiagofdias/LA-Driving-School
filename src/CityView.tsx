import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Customs } from './components/Customs'
import { Hud } from './components/Hud'
import { Pads } from './components/Pads'
import { Panel } from './components/Panel'
import type { PlaceId } from './engine/engine'
import type { SpotId } from './engine/places'
import { useEngine } from './hooks/useEngine'
import { Booking, type BookingProps } from './sections/Booking'
import { Credits } from './sections/Ending'
import { Lessons } from './sections/Lessons'
import { Prices } from './sections/Prices'
import { Questions } from './sections/Questions'
import type { Results } from './results'
import type { PlanId } from './content'

type Sheet = SpotId | 'places' | 'credits'
interface Stop { name: string; note: string; place: PlaceId; spot?: SpotId }
const STOPS: Stop[] = [
  { name: 'Prices', note: 'Walk into the school', place: 'school', spot: 'prices' },
  { name: 'Lessons', note: 'How it works, on the school wall', place: 'school', spot: 'lessons' },
  { name: 'Questions', note: 'Answers before you book', place: 'school', spot: 'questions' },
  { name: 'LA Customs', note: 'Paint, wheels, neon and more', place: 'customs' },
  { name: 'Parking', note: 'One space, two parked cars', place: 'parking' },
  { name: 'Driving test', note: 'A full route with an examiner', place: 'exam' },
]
const LABELS: Record<Sheet, string> = { prices: 'Prices', book: 'Book a lesson', questions: 'Questions', lessons: 'Lessons', places: 'Places', credits: '3D model credits' }
const bumpText = (n: number) => (n === 0 ? 'no bumps' : n === 1 ? '1 bump' : `${n} bumps`)

export function CityView({ booking, onResults, onPage, onFail }: { booking: BookingProps; onResults: (change: (r: Results) => Results) => void; onPage: () => void; onFail: () => void }) {
  const [sheet, setSheet] = useState<Sheet | null>(null)
  const { canvas, ...scene } = useEngine(setSheet as (s: SpotId) => void, onFail)
  const { ui, status, run, onTelemetry } = scene
  const last = useRef<[number, number] | null>(null)
  const [moved, setMoved] = useState(false)
  const mode = ui?.mode ?? 'intro'
  const parking = ui?.parking, exam = ui?.exam

  const close = useCallback(() => setSheet(null), [])
  useEffect(() => run((g) => g.pause(sheet !== null)), [sheet, run])
  useEffect(() => { document.documentElement.classList.add('locked'); return () => document.documentElement.classList.remove('locked') }, [])

  // The key hints leave once the car has really gone somewhere.
  useEffect(() => {
    if (moved) return
    let metres = 0
    return onTelemetry((t) => { metres += t.mph * 0.0075; if (metres > 55) setMoved(true) })
  }, [moved, onTelemetry])

  useEffect(() => {
    if (parking?.done) onResults((r) => ({ ...r, parking: { time: parking.time, bumps: parking.bumps } }))
  }, [parking?.done, parking?.time, parking?.bumps, onResults])
  useEffect(() => {
    if (exam?.result) onResults((r) => ({ ...r, test: r.test === 'pass' ? 'pass' : exam.result }))
  }, [exam?.result, onResults])

  const go = (s: Stop) => { setSheet(null); run((g) => { g.pause(false); g.visit(s.place, s.spot) }) }
  const book = (plan?: PlanId) => { if (plan) booking.onPlan(plan); setSheet('book') }

  const down = (e: PointerEvent<HTMLDivElement>) => {
    last.current = [e.clientX, e.clientY]
    e.currentTarget.setPointerCapture(e.pointerId)
    run((g) => { g.grab(); if (mode === 'walk' && e.pointerType === 'mouse') { if (document.pointerLockElement) g.act(); else g.lockPointer() } })
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!last.current || document.pointerLockElement) return
    const dx = e.clientX - last.current[0], dy = e.clientY - last.current[1]
    run((g) => g.drag(dx, dy))
    last.current = [e.clientX, e.clientY]
  }
  const up = () => { last.current = null; run((g) => g.release()) }

  const serious = exam?.faults.filter((f) => f.serious).length ?? 0
  const outside = mode === 'drive' || mode === 'walk'

  return (
    <div className="city" data-scene={status} data-mode={mode} data-playing={parking?.playing || undefined}>
      <div className="backdrop"><canvas ref={canvas} aria-hidden="true" /></div>
      <div className="stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      <div className="veil" data-on={ui?.veil || undefined} />

      <header className="header">
        <p className="wordmark"><b>LA</b> Driving School</p>
        <nav aria-label="Places">
          {STOPS.filter((s) => s.name !== 'Lessons').map((s) => <button key={s.name} type="button" disabled={status !== 'ready'} onClick={() => go(s)}>{s.name}</button>)}
        </nav>
        <div className="header-end">
          <button type="button" className="places-button" disabled={status !== 'ready'} onClick={() => setSheet('places')}>Places</button>
          <button type="button" className="button button-signal button-small" onClick={() => book()}>Book a lesson</button>
        </div>
      </header>

      <main>
        {mode === 'intro' && (
          <section className="intro">
            <h1>Learn to drive in Los&nbsp;Angeles</h1>
            <p>From your first turn of the wheel to passing your test, with an instructor beside you the whole way.</p>
            <div className="actions">
              <button type="button" className="button button-signal" disabled={status !== 'ready'} onClick={() => run((g) => g.begin())}>{status === 'ready' ? 'Take the wheel' : 'Bringing the car round'}</button>
              <button type="button" className="button button-ghost" onClick={onPage}>Read it as a page</button>
            </div>
            <p className="intro-hint keys-only">Or just press <kbd>W</kbd> and drive</p>
          </section>
        )}

        {ui && outside && !parking?.playing && <Hud scene={scene} ui={ui} say={exam?.active && !exam.result ? exam.say : null} />}

        {mode === 'drive' && !moved && !exam?.active && !parking?.playing && (
          <ul className="keys keys-only">
            <li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Drive</li>
            <li><kbd>Space</kbd> Handbrake</li>
            <li><kbd>E</kbd> Get out when stopped</li>
            <li>Drag to look around</li>
          </ul>
        )}
        {mode === 'walk' && !ui?.prompt && !sheet && <ul className="keys keys-only"><li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Walk</li><li><kbd>Shift</kbd> Run</li><li>Mouse to look, <kbd>Esc</kbd> to free it</li></ul>}

        {ui?.prompt && !sheet && !ui.veil && (
          <button type="button" className="prompt" onClick={() => run((g) => g.act())}><kbd className="keys-only">E</kbd>{ui.prompt.text}</button>
        )}

        {ui && mode === 'customs' && <Customs scene={scene} ui={ui} />}
        {ui && outside && !sheet && !parking?.done && !exam?.result && <Pads scene={scene} walking={mode === 'walk'} />}

        {parking?.playing && (
          <div className="lesson">
            <div className="lesson-top">
              <p className="lesson-clock"><b>{parking.time.toFixed(1)}</b> s</p>
              <p className="lesson-bumps" data-hit={parking.bumps > 0 || undefined}>{bumpText(parking.bumps)}</p>
              <button type="button" className="button button-ghost button-small" onClick={() => run((g) => g.stopParking())}>Leave the lesson</button>
            </div>
            {!parking.started && <p className="lesson-tip">Reverse along the green line into the lit space.<span className="keys-only"> Hold S, and steer with A and D.</span></p>}
            {parking.done && (
              <div className="result" role="status">
                <h2>Parked</h2>
                <p>{parking.time.toFixed(1)} seconds, {bumpText(parking.bumps)}. It’s on your learner card.</p>
                <div className="actions">
                  <button type="button" className="button button-signal" onClick={() => run((g) => g.stopParking())}>Keep driving</button>
                  <button type="button" className="button button-ghost" onClick={() => run((g) => g.startParking())}>Park again</button>
                </div>
              </div>
            )}
          </div>
        )}

        {exam?.active && !exam.result && (
          <div className="examiner sign">
            <p role="status">{exam.say}</p>
            <div className="exam-line" aria-hidden="true"><span style={{ transform: `scaleX(${exam.progress})` }} /></div>
            <p className="exam-marks">{exam.faults.length ? `Last mistake: ${exam.faults.at(-1)!.text}` : 'No mistakes so far'}</p>
            <button type="button" className="text-button" onClick={() => run((g) => g.stopExam())}>End the test</button>
          </div>
        )}
        {exam?.active && exam.result && (
          <div className="result exam-result" role="status">
            <h2>{exam.result === 'pass' ? 'You passed' : 'Not this time'}</h2>
            <p>{exam.result === 'pass'
              ? exam.faults.length ? `A pass with ${exam.faults.length} small mistake${exam.faults.length > 1 ? 's' : ''}. It’s on your learner card.` : 'A clean sheet. It’s on your learner card.'
              : serious ? 'A serious mistake ends the real test as well. That’s what lessons are for.' : 'More than three small mistakes. That’s what lessons are for.'}</p>
            {exam.faults.length > 0 && <ul>{exam.faults.map((f, i) => <li key={i} data-serious={f.serious || undefined}>{f.text}</li>)}</ul>}
            <div className="actions">
              <button type="button" className="button button-signal" onClick={() => { run((g) => g.stopExam()); book() }}>Book a lesson</button>
              <button type="button" className="button button-ghost" onClick={() => run((g) => g.startExam())}>Take it again</button>
              <button type="button" className="text-button" onClick={() => run((g) => g.stopExam())}>Keep driving</button>
            </div>
          </div>
        )}
      </main>

      {sheet && (
        <Panel key={sheet} label={LABELS[sheet]} wide={sheet === 'prices' || sheet === 'book'} onClose={close}>
          {sheet === 'prices' && <Prices onPick={book} />}
          {sheet === 'book' && <Booking {...booking} />}
          {sheet === 'questions' && <Questions />}
          {sheet === 'lessons' && <Lessons />}
          {sheet === 'credits' && <Credits />}
          {sheet === 'places' && (
            <div className="places">
              <h2>Where to?</h2>
              <ul>{STOPS.map((s) => <li key={s.name}><button type="button" onClick={() => go(s)}><b>{s.name}</b>{s.note}</button></li>)}</ul>
              <div className="actions">
                <button type="button" className="text-button" onClick={onPage}>Read it as a page</button>
                <button type="button" className="text-button" onClick={() => setSheet('credits')}>3D model credits</button>
              </div>
            </div>
          )}
        </Panel>
      )}
    </div>
  )
}
