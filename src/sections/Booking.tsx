import { useRef, useState, type FormEvent } from 'react'
import { LearnerCard } from '../components/LearnerCard'
import { downloadCalendar, downloadCard } from '../lib/downloads'
import { PLANS, SCHOOL, type PlanId } from '../content'
import type { Results } from '../results'

export interface BookingProps { plan: PlanId; onPlan: (p: PlanId) => void; results: Results }

const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function Booking({ plan, onPlan, results }: BookingProps) {
  const today = isoDay(new Date())
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [date, setDate] = useState(() => isoDay(new Date(Date.now() + 864e5)))
  const [errors, setErrors] = useState<{ first?: string; last?: string; date?: string }>({})
  const [issued, setIssued] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  const card = { name: `${first} ${last}`.trim(), plan: PLANS.find((p) => p.id === plan)!.name, date, results }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next = {
      first: first.trim() ? undefined : 'Enter your first name.',
      last: last.trim() ? undefined : 'Enter your last name.',
      date: date >= today ? undefined : 'Choose today or a later date.',
    }
    setErrors(next)
    const bad = (['first', 'last', 'date'] as const).find((k) => next[k])
    if (bad) return form.current?.querySelector<HTMLInputElement>(`[name="${bad}"]`)?.focus()
    setIssued(true)
  }
  const field = (name: 'first' | 'last' | 'date') => ({
    id: `book-${name}`, name, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `book-${name}-error` : undefined,
  })
  const error = (name: 'first' | 'last' | 'date') => errors[name] && <p className="error" id={`book-${name}-error`}>{errors[name]}</p>

  return (
    <section className="book" id="book" aria-labelledby="book-title">
      <div className="book-card"><LearnerCard {...card} issued={issued} /></div>
      <div className="book-form">
        <h2 id="book-title">{issued ? `See you soon, ${first.trim()}` : 'Get your learner card'}</h2>
        {issued ? (
          <div role="status">
            <p>Your card is ready. Call us on <a href={`tel:${SCHOOL.tel}`}>{SCHOOL.phone}</a> to confirm the meeting, and we’ll take it from there.</p>
            <div className="actions">
              <button type="button" className="button button-signal" onClick={() => void downloadCard(card)}>Save my card</button>
              <button type="button" className="button button-ghost" onClick={() => downloadCalendar(date)}>Add to my calendar</button>
            </div>
            <button type="button" className="text-button" onClick={() => setIssued(false)}>Change the details</button>
          </div>
        ) : (
          <form ref={form} onSubmit={submit} noValidate>
            <p>Pick a day to meet your instructor. We’ll plan your lessons together.</p>
            <fieldset>
              <legend>License</legend>
              <div className="segments">
                {PLANS.map((p) => (
                  <label key={p.id}><input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => onPlan(p.id)} /><span>{p.name}</span></label>
                ))}
              </div>
            </fieldset>
            <div className="row">
              <div><label htmlFor="book-first">First name</label><input {...field('first')} autoComplete="given-name" maxLength={24} value={first} onChange={(e) => setFirst(e.target.value)} />{error('first')}</div>
              <div><label htmlFor="book-last">Last name</label><input {...field('last')} autoComplete="family-name" maxLength={24} value={last} onChange={(e) => setLast(e.target.value)} />{error('last')}</div>
            </div>
            <div><label htmlFor="book-date">Meeting date</label><input {...field('date')} type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />{error('date')}</div>
            <button className="button button-signal" type="submit">Get my card</button>
          </form>
        )}
      </div>
    </section>
  )
}
