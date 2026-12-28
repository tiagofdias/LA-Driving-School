import { useEffect, useState } from 'react'
import type { Ui } from '../engine/engine'
import { drill, DRILLS, KINDS, type DrillId, type Medal } from '../engine/drills'
import type { Report } from '../engine/exam'
import type { Scene } from '../hooks/useEngine'
import type { Results } from '../results'

const MEDAL: Record<Medal, string> = { gold: 'Gold', silver: 'Silver', bronze: 'Bronze' }
const seconds = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

/** What the person in the passenger seat says. */
export function Voice({ who, text }: { who: 'examiner' | 'instructor'; text: string }) {
  return (
    <div className="voice">
      <img src={`${import.meta.env.BASE_URL}people/${who}.webp`} alt="" width="160" height="160" />
      <p role="status"><b>{who === 'examiner' ? 'Examiner' : 'Instructor'}</b>{text}</p>
    </div>
  )
}

/** During the exam: how many mistakes, never which. */
export function Errors({ count, allowed }: { count: number; allowed: number }) {
  return (
    <div className="errors" role="status" aria-label={`${count} of ${allowed} errors`} data-last={count >= allowed || undefined}>
      <p>Errors</p>
      <p key={count} className="errors-count"><b>{count}</b> of {allowed} allowed</p>
    </div>
  )
}

/** Everything the examiner kept quiet about until now. */
export function ExamReport({ report, allowed, onBook, onAgain, onDone, done }: { report: Report; allowed: number; onBook: () => void; onAgain: () => void; onDone: () => void; done: string }) {
  const passed = report.result === 'pass', critical = report.faults.some((f) => f.critical)
  return (
    <div className="result exam-result" role="dialog" aria-label="Your exam report">
      <h2>{passed ? 'You passed' : 'Not this time'}</h2>
      <p>{passed ? (report.faults.length ? `You made ${report.faults.length} of the ${allowed} errors allowed.` : 'You didn’t make a single error.') : critical ? 'One critical error ends the exam, here as at the DMV.' : `You made more than the ${allowed} errors allowed.`} You drove for {seconds(report.time)}, {Math.round(report.mph)} mph at most.</p>
      {report.faults.length > 0 && (
        <>
          <h3>What the examiner wrote down</h3>
          <ol>{report.faults.map((f, i) => <li key={i} data-serious={f.critical || undefined}><span>{seconds(f.time)}</span>{f.text}{f.critical && <em>Critical</em>}</li>)}</ol>
        </>
      )}
      {report.praise.length > 0 && <><h3>What you did well</h3><ul>{report.praise.map((p) => <li key={p}>{p}</li>)}</ul></>}
      <div className="actions">
        <button type="button" className="button button-signal" onClick={passed ? onDone : onAgain}>{passed ? done : 'Take it again'}</button>
        <button type="button" className="button button-ghost" onClick={passed ? onAgain : onDone}>{passed ? 'Take another exam' : done}</button>
        <button type="button" className="text-button" onClick={onBook}>Book a real lesson</button>
      </div>
    </div>
  )
}

export function DrillPanel({ scene, ui, onList }: { scene: Scene; ui: Ui; onList: () => void }) {
  const s = ui.drill, d = drill(s.id!), next = DRILLS[(DRILLS.indexOf(d) + 1) % DRILLS.length]
  const [open, setOpen] = useState(true)
  // The first words explain the maneuver. They make room once the car moves.
  useEffect(() => { const t = s.started ? setTimeout(() => setOpen(false), 5000) : setTimeout(() => setOpen(true)); return () => clearTimeout(t) }, [s.started, s.id])
  const changed = s.say !== d.brief
  return (
    <div className="lesson">
      <div className="lesson-top">
        <p className="lesson-name">{d.name}</p>
        <p className="lesson-clock"><b>{s.time.toFixed(1)}</b> s</p>
        {(d.cones.length > 0 || s.hits > 0) && <p className="lesson-bumps" data-hit={s.hits > 0 || undefined}>{s.hits ? `${s.hits} hit, +${s.hits * 2} s` : 'Nothing hit'}</p>}
        {s.gates > 1 && <p className="lesson-bumps">Cone {Math.min(s.gate + 1, s.gates)} of {s.gates}</p>}
      </div>
      {!s.done && (open || changed) && <Voice who="instructor" text={s.say} />}
      {!s.done && !s.started && <p className="lesson-tip keys-only">{d.keys}</p>}
      {!s.done && <button type="button" className="button button-ghost button-small lesson-leave" onClick={() => scene.run((g) => g.stopDrill())}>Leave the lesson</button>}
      {s.done && s.medal && (
        <div className="result" role="status">
          <p className="medal" data-medal={s.medal}>{MEDAL[s.medal]}</p>
          <h2>{(s.time + s.hits * 2).toFixed(1)} seconds</h2>
          <p>{s.hits ? `${s.time.toFixed(1)} s driving and ${s.hits * 2} s for ${s.hits} hit${s.hits > 1 ? 's' : ''}. ` : 'Nothing hit. '}{s.medal === 'gold' ? 'That is as good as it gets.' : `Gold needs ${d.par[0]} seconds.`}</p>
          <div className="actions">
            <button type="button" className="button button-signal" onClick={() => scene.run((g) => g.startDrill(s.medal === 'gold' ? next.id : d.id))}>{s.medal === 'gold' ? `Next: ${next.name}` : 'Try again'}</button>
            <button type="button" className="button button-ghost" onClick={onList}>All maneuvers</button>
            <button type="button" className="text-button" onClick={() => scene.run((g) => g.stopDrill())}>Drive on</button>
          </div>
        </div>
      )}
    </div>
  )
}

export function DrillList({ results, onPick }: { results: Results; onPick: (id: DrillId) => void }) {
  return (
    <div className="places">
      <h2>Pick a maneuver</h2>
      <p>Your instructor sits beside you. Hitting something costs two seconds.</p>
      {KINDS.map((kind) => <section key={kind}><h3>{kind}</h3><ul>
        {DRILLS.filter((d) => d.kind === kind).map((d) => {
          const best = results.drills[d.id]
          return <li key={d.id}><button type="button" onClick={() => onPick(d.id)}><b>{d.name}</b>{best ? <span className="medal" data-medal={best.medal}>{MEDAL[best.medal]}, {(best.time + best.hits * 2).toFixed(1)} s</span> : `Gold in ${d.par[0]} seconds`}</button></li>
        })}
      </ul></section>)}
    </div>
  )
}
