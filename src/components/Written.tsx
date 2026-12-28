import { useCallback, useEffect, useRef } from 'react'
import { AGES, draw, HANDBOOK, passed, rightOn, type Age, type Sheet } from '../written'
import { RoadSign } from './RoadSign'

const LETTERS = ['A', 'B', 'C']

/** The written test, on paper. The sheet lives with the page, so closing the panel keeps the answers. */
export function Written({ sheet, onSheet, onDone, onDrive, onBook }: {
  sheet: Sheet | null
  onSheet: (s: Sheet | null) => void
  onDone: (result: 'pass' | 'fail') => void
  onDrive?: () => void
  onBook: () => void
}) {
  const top = useRef<HTMLHeadingElement>(null)
  const start = (age: Age) => { const paper = draw(age); onSheet({ age, paper, marks: paper.map(() => null), at: 0, done: false }) }
  const running = sheet && !sheet.done ? sheet : null
  const move = useCallback((by: number) => {
    if (!running) return
    if (by > 0 && running.marks[running.at] === null) return
    const at = running.at + by
    if (at < 0) return
    if (at < running.paper.length) return onSheet({ ...running, at })
    const end = { ...running, done: true }
    onSheet(end)
    onDone(passed(end) ? 'pass' : 'fail')
  }, [running, onSheet, onDone])
  const mark = useCallback((answer: number) => { if (running) onSheet({ ...running, marks: running.marks.map((m, i) => (i === running.at ? answer : m)) }) }, [running, onSheet])

  // A, B, C or 1, 2, 3 mark an answer, Enter goes on
  useEffect(() => {
    if (!running) return
    const key = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      const i = ['a', 'b', 'c'].indexOf(e.key.toLowerCase()), n = i >= 0 ? i : ['1', '2', '3'].indexOf(e.key)
      if (n >= 0) mark(running.paper[running.at].order[n])
      else if (e.key === 'Enter' && !(e.target as HTMLElement).closest?.('.paper-nav, .panel-close')) { e.preventDefault(); move(1) }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [running, mark, move])

  // The next question starts at the top, and is read out
  const at = sheet?.at, done = sheet?.done
  useEffect(() => { if (at === undefined) return; top.current?.focus({ preventScroll: true }); top.current?.closest('.panel')?.scrollTo(0, 0) }, [at, done])

  if (!sheet) return (
    <section className="written">
      <h2>Written test</h2>
      <p className="written-lead">Before anyone drives in California, they take this one: road signs, right-of-way, speed limits, parking and alcohol. How old are you?</p>
      <div className="written-ages">
        {(Object.keys(AGES) as Age[]).map((a) => <button key={a} type="button" onClick={() => start(a)}><b>{AGES[a].name}</b>{AGES[a].count} questions, {AGES[a].pass} right to pass</button>)}
      </div>
      <p className="written-note">You see your mistakes at the end. The questions are our own and follow the <a href={HANDBOOK} target="_blank" rel="noreferrer">California Driver’s Handbook</a>. The real test is at the DMV.</p>
    </section>
  )

  if (sheet.done) {
    const { pass, count } = AGES[sheet.age], right = rightOn(sheet), ok = right >= pass
    const wrong = sheet.paper.map((p, i) => ({ ...p, mark: sheet.marks[i]!, i })).filter((p) => p.mark !== 0)
    return (
      <section className="written">
        <p className="written-stamp" data-pass={ok || undefined}>{ok ? 'Pass' : 'Fail'}</p>
        <h2 ref={top} tabIndex={-1}>{right} of {count} right</h2>
        <p className="written-lead">{ok ? (wrong.length ? 'You passed the written test. Next comes the road.' : 'Not a single mistake. Next comes the road.') : `You need ${pass}. Read what went wrong and take it again. You get a new set of questions.`}</p>
        <div className="actions">
          {ok && onDrive ? <button type="button" className="button button-signal" onClick={onDrive}>Take the driving exam</button> : <button type="button" className="button button-signal" onClick={() => start(sheet.age)}>Take it again</button>}
          {ok && onDrive ? <button type="button" className="button button-ghost" onClick={() => start(sheet.age)}>Take another test</button> : <button type="button" className="button button-ghost" onClick={() => onSheet(null)}>Change the age</button>}
          <button type="button" className="text-button" onClick={onBook}>Book a lesson</button>
        </div>
        {wrong.length > 0 && (
          <>
            <h3>What to read again</h3>
            <ol className="written-wrong">
              {wrong.map(({ q, mark: m, i }) => (
                <li key={i}>
                  {q.sign && <RoadSign id={q.sign} />}
                  <div>
                    <p><b>{q.ask}</b></p>
                    <p><s>{q.answers[m]}</s></p>
                    <p className="written-right">{q.answers[0]}</p>
                    <p>{q.why} <small>Handbook: {q.page}</small></p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
    )
  }

  const { q, order } = sheet.paper[sheet.at], n = sheet.paper.length, picked = sheet.marks[sheet.at]
  return (
    <section className="written">
      <div className="written-count">
        <p>Question {sheet.at + 1} of {n}</p>
        <progress max={n} value={sheet.at + (picked === null ? 0 : 1)} aria-label="Answered" />
      </div>
      <div className="written-ask" data-sign={q.sign ? '' : undefined}>
        {q.sign && <RoadSign id={q.sign} />}
        <h2 ref={top} tabIndex={-1}>{q.ask}</h2>
      </div>
      <div className="written-answers" role="radiogroup" aria-label="Answers">
        {order.map((a, i) => <button key={a} type="button" role="radio" aria-checked={picked === a} onClick={() => mark(a)}><i aria-hidden="true">{LETTERS[i]}</i>{q.answers[a]}</button>)}
      </div>
      <div className="paper-nav">
        <button type="button" className="text-button" disabled={sheet.at === 0} onClick={() => move(-1)}>Back</button>
        <button type="button" className="button button-signal" disabled={picked === null} onClick={() => move(1)}>{sheet.at === n - 1 ? 'Hand it in' : 'Next question'}</button>
      </div>
    </section>
  )
}
