import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Tank } from './components/Tank'
import { Customs } from './components/Customs'
import { FullMap } from './components/FullMap'
import { Hud } from './components/Hud'
import { DrillPanel, Errors, ExamReport, Voice } from './components/Lesson'
import { Pads } from './components/Pads'
import { Panel } from './components/Panel'
import { Wanted } from './components/Wanted'
import { Written } from './components/Written'
import type { Sheet as Paper } from './written'
import type { PlaceId } from './engine/engine'
import type { SpotId } from './engine/places'
import { useEngine } from './hooks/useEngine'
import type { Results } from './results'
import { Booking, type BookingProps } from './sections/Booking'
import { Credits } from './sections/Ending'
import { Lessons } from './sections/Lessons'
import { Prices } from './sections/Prices'
import { Questions } from './sections/Questions'
import type { PlanId } from './content'

type Sheet = SpotId | 'places' | 'credits' | 'map'
interface Stop { name: string; note: string; place: PlaceId; spot?: SpotId }
const STOPS: Stop[] = [
  { name: 'Driving exam', note: 'A new route and other maneuvers every time', place: 'exam' },
  { name: 'Written test', note: 'Signs and rules, at a desk in the school', place: 'school', spot: 'written' },
  { name: 'LA Customs', note: 'Paint, wheels, neon and more', place: 'customs' },
  { name: 'Prices', note: 'Walk into the school', place: 'school', spot: 'prices' },
  { name: 'Lessons', note: 'How it works, on the school wall', place: 'school', spot: 'lessons' },
  { name: 'Questions', note: 'Answers before you book', place: 'school', spot: 'questions' },
]
const LABELS: Record<Sheet, string> = { prices: 'Prices', book: 'Book a lesson', questions: 'Questions', lessons: 'Lessons', written: 'Written test', places: 'Places', credits: '3D model credits', map: 'Map' }

export function CityView({ booking, onResults, onPage, onFail }: { booking: BookingProps; onResults: (change: (r: Results) => Results) => void; onPage: () => void; onFail: () => void }) {
  const [sheet, setSheet] = useState<Sheet | null>(null)
  const { canvas, ...scene } = useEngine(setSheet, onFail)
  const { ui, status, progress, run, onTelemetry } = scene
  const [paper, setPaper] = useState<Paper | null>(null)
  const last = useRef<[number, number] | null>(null)
  /** The finger that turns the camera. Others may be on the stick and the buttons. */
  const finger = useRef(-1)
  const [moved, setMoved] = useState(false)
  const mode = ui?.mode ?? 'drive', intro = ui?.intro ?? true
  const exam = ui?.exam, drill = ui?.drill, report = exam?.report ?? null
  const examining = !!exam?.active && !report

  const close = useCallback(() => setSheet(null), [])
  const wrote = useCallback((w: 'pass' | 'fail') => onResults((r) => ({ ...r, written: r.written === 'pass' ? 'pass' : w })), [onResults])
  // Whoever takes the written test sits down for it
  useEffect(() => { if (sheet === 'written') { run((g) => g.sit(true)); return () => run((g) => g.sit(false)) } }, [sheet, run])
  useEffect(() => run((g) => g.pause(sheet !== null)), [sheet, run])
  useEffect(() => { document.documentElement.classList.add('locked'); return () => document.documentElement.classList.remove('locked') }, [])

  // The key hints leave once the car has really gone somewhere.
  useEffect(() => {
    if (moved) return
    let metres = 0
    return onTelemetry((t) => { metres += t.mph * 0.0075; if (metres > 55) setMoved(true) })
  }, [moved, onTelemetry])

  useEffect(() => {
    if (report) onResults((r) => ({ ...r, test: r.test === 'pass' ? 'pass' : report.result }))
  }, [report, onResults])

  // M opens and closes the map
  const canMap = ui?.era === 'now' && !intro && !examining && !drill?.id && (mode === 'drive' || mode === 'walk') && !report
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.code !== 'KeyM' || e.repeat || e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).closest?.('input')) return
      setSheet((s) => (s === 'map' ? null : s === null && canMap ? 'map' : s))
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [canMap])

  const go = (s: Stop) => {
    setSheet(null)
    run((g) => { g.pause(false); g.visit(s.place, s.spot) })
  }
  const book = (plan?: PlanId) => { if (plan) booking.onPlan(plan); setSheet('book') }

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary && last.current) return
    finger.current = e.pointerId
    last.current = [e.clientX, e.clientY]
    e.currentTarget.setPointerCapture(e.pointerId)
    run((g) => { g.grab(); if (mode === 'walk' && e.pointerType === 'mouse') { if (document.pointerLockElement) g.act(); else g.lockPointer() } })
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!last.current || e.pointerId !== finger.current || document.pointerLockElement) return
    const dx = e.clientX - last.current[0], dy = e.clientY - last.current[1]
    run((g) => g.drag(dx, dy))
    last.current = [e.clientX, e.clientY]
  }
  const up = (e: PointerEvent<HTMLDivElement>) => { if (e.pointerId !== finger.current) return; last.current = null; run((g) => g.release()) }

  const outside = !intro && (mode === 'drive' || mode === 'walk')
  const say = examining ? exam!.say : drill?.id && !drill.done ? drill.say : null

  return (
    <div className="city" data-scene={status} data-mode={intro ? 'intro' : mode} data-film={ui?.film || undefined} data-era={ui?.era === 'palace' ? 'palace' : undefined} data-fight={ui?.fight?.foe !== undefined && outside ? (ui.fight.beam === undefined ? 'boat' : true) : undefined} data-lesson={(!intro && (examining || !!drill?.id)) || undefined}>
      <div className="backdrop"><canvas ref={canvas} aria-hidden="true" /></div>
      <div className="stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      <div className="film" data-on={ui?.film || undefined} aria-hidden="true" />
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
        {intro && (
          <section className="intro">
            <h1>Learn to drive in Los&nbsp;Angeles</h1>
            <p>Your driving exam is today. Pick up your examiner at the door, show your maneuvers in the training yard, then take the road to LA Customs.</p>
            <div className="actions">
              <button type="button" className="button button-signal" disabled={status !== 'ready'} onClick={() => run((g) => g.begin())}>{status === 'ready' ? 'Start the exam' : `Building the city, ${progress}%`}</button>
              <button type="button" className="button button-ghost" onClick={onPage}>Read it as a page</button>
            </div>
            <p className="intro-hint"><span className="keys-only">Or just press <kbd>W</kbd> and drive. </span>{status === 'ready' && <button type="button" className="text-button" onClick={() => run((g) => { g.stopExam(); g.begin() })}>Skip the exam and explore</button>}</p>
          </section>
        )}

        {ui && outside && !report && <Hud scene={scene} ui={ui} say={say} map={canMap && mode === 'drive'} onMap={() => setSheet('map')} onPlaces={() => setSheet('places')} onBook={() => book()} />}

        {outside && examining && (
          <div className="exam-top">
            <Voice who={exam!.from} text={exam!.say} />
            {exam!.asleep && <p className="exam-hush" role="status">Your examiner is asleep. Drive smoothly and brake in short taps.</p>}
            <Errors count={exam!.errors} allowed={exam!.allowed} />
            <button type="button" className="text-button exam-end" onClick={() => run((g) => g.stopExam())}>End the exam</button>
          </div>
        )}
        {ui?.wanted && outside && !sheet && <Wanted {...ui.wanted} />}
        {ui?.dive && outside && !sheet && !ui.film && <Tank scene={scene} dive={ui.dive} />}
        {ui?.fight && outside && !sheet && (<>
          <div className="fight">
            {([[ui.fight.names[0], ui.fight.me, 'me'], [ui.fight.names[1], ui.fight.foe, 'foe'], ['Headlights', ui.fight.beam, 'beam']] as const).map(([name, v, kind]) => v !== undefined && (
              <div key={kind} className={`fight-bar ${kind}${v >= 1 ? ' full' : ''}`} role="meter" aria-label={name} aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100}>
                <span>{name}</span><i style={{ scale: `${v} 1` }} />
              </div>
            ))}
          </div>
          {ui.fight.arms && (
            <div className="arms" data-jammed={ui.fight.arms.jammed || undefined}>
              <span className="arms-tubes" role="img" aria-label={`${ui.fight.arms.ready} of 2 torpedoes ready`}>{[0, 1].map((i) => <svg key={i} viewBox="0 0 64 20" data-ready={i < ui.fight!.arms!.ready || undefined} aria-hidden="true"><path d="M2 3l8 4v6l-8 4zM10 4h40c7 0 12 3 12 6s-5 6-12 6H10z" /></svg>)}</span>
              <span className="arms-heat" role="meter" aria-label="Laser heat" aria-valuenow={Math.round(ui.fight.arms.heat * 100)} aria-valuemin={0} aria-valuemax={100}><span>{ui.fight.arms.jammed ? 'Laser too hot' : 'Laser'}</span><i style={{ scale: `${ui.fight.arms.heat} 1` }} /></span>
            </div>
          )}
          {ui.fight.beam !== undefined && <ul className="keys fight-keys keys-only"><li><kbd>W</kbd> Fire</li><li><kbd>S</kbd> Brace</li><li><kbd>A</kbd><kbd>D</kbd> Step aside</li><li><kbd>Space</kbd> Fire the headlights</li></ul>}
        </>)}
        {ui?.mirror && !ui.film && <div className="mirror" data-off={!outside || !!sheet || undefined} aria-hidden="true"><span>Objects in mirror are closer than they appear</span></div>}
        {ui?.hint && outside && !sheet && <p className="story-hint" role="status">{ui.hint}</p>}
        {ui?.drill.id && outside && <DrillPanel scene={scene} ui={ui} />}

        {outside && mode === 'drive' && !moved && ui?.era !== 'palace' && !ui?.fight && !drill?.id && !report && (
          <ul className="keys keys-only">
            <li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Drive</li>
            <li><kbd aria-label="Left arrow">←</kbd><kbd aria-label="Right arrow">→</kbd> or <kbd>J</kbd><kbd>L</kbd> Turn signals</li>
            <li><kbd>Space</kbd> Handbrake</li>
            <li>Drag to look around</li>
          </ul>
        )}
        {ui?.era === 'palace' && outside && !ui.film && !sheet && <ul className="keys keys-only"><li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Move</li><li><kbd>Space</kbd> Crouch or stand up</li><li><kbd>Shift</kbd> Run</li><li>Drag to look around</li></ul>}
        {mode === 'walk' && !ui?.prompt && !sheet && <ul className="keys keys-only"><li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Walk</li><li><kbd>Shift</kbd> Run</li><li>Mouse to look, <kbd>Esc</kbd> to free it</li></ul>}

        {ui?.prompt && outside && !sheet && !ui.veil && !ui.film && !report && (
          <button type="button" className="prompt" onClick={() => run((g) => g.act())}><kbd className="keys-only">F</kbd>{ui.prompt.text}</button>
        )}

        <div className="egg-slot" role="status">{ui?.egg && outside && !sheet && <p key={ui.egg.title} className="egg"><b>{ui.egg.title}</b>{ui.egg.text}</p>}</div>

        {ui && mode === 'customs' && !report && !ui.film && <Customs scene={scene} ui={ui} />}
        {ui && outside && !sheet && !drill?.done && !report && !ui.film && <Pads scene={scene} walking={mode === 'walk'} sneaking={ui.era === 'palace'} fighting={ui.fight?.beam !== undefined} afloat={!!ui.fight && ui.fight.beam === undefined} blink={ui.blink} wet={ui.dive} />}

        {report && !sheet && !ui!.film && (
          <ExamReport
            report={report} allowed={exam!.allowed} done={mode === 'customs' ? 'Customize the car' : 'Drive on'}
            onDone={() => run((g) => g.stopExam())} onAgain={() => run((g) => g.startExam())} onBook={() => book()}
          />
        )}
      </main>

      {sheet && (
        <Panel key={sheet} label={LABELS[sheet]} wide={sheet === 'prices' || sheet === 'book' || sheet === 'map'} paper={sheet === 'written'} onClose={close}>
          {sheet === 'prices' && <Prices onPick={book} />}
          {sheet === 'book' && <Booking {...booking} />}
          {sheet === 'questions' && <Questions />}
          {sheet === 'lessons' && <Lessons />}
          {sheet === 'written' && <Written sheet={paper} onSheet={setPaper} onDone={wrote} onDrive={() => go(STOPS[0])} onBook={() => book()} />}
          {sheet === 'credits' && <Credits />}
          {sheet === 'map' && <FullMap scene={scene} waypoint={ui?.waypoint ?? null} onClose={close} />}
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
