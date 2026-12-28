import { useState } from 'react'
import { Panel } from './components/Panel'
import { Written } from './components/Written'
import type { Results } from './results'
import { AGES, type Sheet } from './written'
import { Booking, type BookingProps } from './sections/Booking'
import { Ending } from './sections/Ending'
import { Lessons } from './sections/Lessons'
import { Prices } from './sections/Prices'
import { Questions } from './sections/Questions'
import { Reviews } from './sections/Reviews'

/** The same information as an ordinary page: quick to read, and all there is without 3D. */
export function PageView({ booking, onResults, onDrive }: { booking: BookingProps; onResults: (change: (r: Results) => Results) => void; onDrive?: () => void }) {
  const [open, setOpen] = useState(false)
  const [sheet, setSheet] = useState<Sheet | null>(null)
  return (
  <div className="page">
    <a className="skip" href="#book">Skip to booking</a>
    <header className="header">
      <a className="wordmark" href="#top" aria-label="LA Driving School, back to the top"><b>LA</b> Driving School</a>
      <nav aria-label="Main">
        <a href="#lessons">Lessons</a>
        <a href="#prices">Prices</a>
        <a href="#reviews">Reviews</a>
        <a href="#questions">Questions</a>
      </nav>
      <a className="button button-signal button-small" href="#book">Book a lesson</a>
    </header>
    <main>
      <section className="hero" id="top">
        <h1>Learn to drive in Los&nbsp;Angeles</h1>
        <p>From your first turn of the wheel to passing your test, with an instructor beside you the whole way.</p>
        <div className="actions">
          <a className="button button-signal" href="#book">Book a lesson</a>
          {onDrive && <button type="button" className="button button-ghost" onClick={onDrive}>Drive the 3D city</button>}
        </div>
      </section>
      <Lessons />
      <section className="written-invite" aria-labelledby="written-title">
        <h2 id="written-title">Could you pass the written test today?</h2>
        <p>{AGES.adult.count} questions from the California rules of the road. You find out what you got wrong, and why.</p>
        <button type="button" className="button button-signal" onClick={() => setOpen(true)}>Take the written test</button>
      </section>
      <Prices onPick={booking.onPlan} />
      <Booking {...booking} />
      <Reviews />
      <Questions />
    </main>
    <Ending />
    {open && (
      <Panel label="Written test" paper onClose={() => setOpen(false)}>
        <Written sheet={sheet} onSheet={setSheet} onDone={(w) => onResults((r) => ({ ...r, written: r.written === 'pass' ? 'pass' : w }))} onBook={() => { setOpen(false); document.getElementById('book')?.scrollIntoView() }} />
      </Panel>
    )}
  </div>
  )
}
