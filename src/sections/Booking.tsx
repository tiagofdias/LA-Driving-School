import { useRef, useState, type FormEvent } from 'react'
import { LearnerCard } from '../components/LearnerCard'
import { canBook, sendBooking } from '../lib/booking'
import { downloadCalendar, downloadCard, formatDay } from '../lib/downloads'
import { PLANS, SCHOOL, type PlanId } from '../content'
import type { Results } from '../results'

export interface BookingProps { plan: PlanId; onPlan: (p: PlanId) => void; results: Results }

const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

type Field = 'first' | 'last' | 'phone' | 'email' | 'date'
const validPhone = (s: string) => /^\+?[\d\s().-]+$/.test(s) && /^\d{10,15}$/.test(s.replace(/\D/g, ''))
const validEmail = (s: string) => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(s)

export function Booking({ plan, onPlan, results }: BookingProps) {
  const today = isoDay(new Date()), latest = `${Number(today.slice(0, 4)) + 1}${today.slice(4)}`
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [date, setDate] = useState(() => isoDay(new Date(Date.now() + 864e5)))
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [issued, setIssued] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  const card = { name: `${first} ${last}`.trim(), plan: PLANS.find((p) => p.id === plan)!.name, date, results }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending) return
    const next: Partial<Record<Field, string>> = {
      first: first.trim() ? undefined : 'Enter your first name.',
      last: last.trim() ? undefined : 'Enter your last name.',
      phone: !canBook || validPhone(phone.trim()) ? undefined : 'Enter a phone number with its area code.',
      email: !canBook || !email.trim() || validEmail(email.trim()) ? undefined : 'Check this email address, or leave it empty.',
      date: date < today ? 'Choose today or a later date.' : date > latest ? 'Choose a date within a year.' : undefined,
    }
    setErrors(next)
    const bad = (['first', 'last', 'phone', 'email', 'date'] as const).find((k) => next[k])
    if (bad) return form.current?.querySelector<HTMLInputElement>(`[name="${bad}"]`)?.focus()
    if (canBook) {
      setFailed(false)
      setSending(true)
      try {
        await sendBooking({ plan, date, first: first.trim(), last: last.trim(), phone: phone.trim(), email: email.trim() })
      } catch {
        return setFailed(true)
      } finally {
        setSending(false)
      }
    }
    setIssued(true)
  }
  const field = (name: Field) => ({
    id: `book-${name}`, name, readOnly: sending, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `book-${name}-error` : undefined,
  })
  const error = (name: Field) => errors[name] && <p className="error" id={`book-${name}-error`}>{errors[name]}</p>

  return (
    <section className="book" id="book" aria-labelledby="book-title">
      <div className="book-card"><LearnerCard {...card} issued={issued} /></div>
      <div className="book-form">
        <h2 id="book-title">{canBook ? (issued ? `Request sent, ${first.trim()}` : 'Book your first meeting') : issued ? `See you soon, ${first.trim()}` : 'Get your learner card'}</h2>
        {issued ? (
          <div role="status">
            {canBook ? (
              <p>We’ll call you on {phone.trim()} to confirm {formatDay(date)}. If something changes, call us on <a href={`tel:${SCHOOL.tel}`}>{SCHOOL.phone}</a>.</p>
            ) : (
              <p>Your card is ready. Call us on <a href={`tel:${SCHOOL.tel}`}>{SCHOOL.phone}</a> to confirm the meeting, and we’ll take it from there.</p>
            )}
            <div className="actions">
              <button type="button" className="button button-signal" onClick={() => void downloadCard(card)}>Save my card</button>
              <button type="button" className="button button-ghost" onClick={() => downloadCalendar(date)}>Add to my calendar</button>
            </div>
            {!canBook && <button type="button" className="text-button" onClick={() => setIssued(false)}>Change the details</button>}
          </div>
        ) : (
          <form ref={form} onSubmit={submit} noValidate>
            <p>Pick a day to meet your instructor. We’ll plan your lessons together.</p>
            <fieldset disabled={sending}>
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
            {canBook && (
              <>
                <div><label htmlFor="book-phone">Phone</label><input {...field('phone')} type="tel" autoComplete="tel" maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} />{error('phone')}</div>
                <div><label htmlFor="book-email">Email (optional)</label><input {...field('email')} type="email" autoComplete="email" maxLength={100} value={email} onChange={(e) => setEmail(e.target.value)} />{error('email')}</div>
              </>
            )}
            <div><label htmlFor="book-date">Meeting date</label><input {...field('date')} type="date" min={today} max={latest} value={date} onChange={(e) => setDate(e.target.value)} />{error('date')}</div>
            {failed && <p className="error" role="alert">We couldn’t confirm that your request arrived. Try again, or call us on <a href={`tel:${SCHOOL.tel}`}>{SCHOOL.phone}</a>.</p>}
            <button className="button button-signal" type="submit" aria-disabled={sending}>{canBook ? (sending ? 'Sending your request' : 'Send my request') : 'Get my card'}</button>
            {canBook && <p>The school uses these details to contact you about your lessons.</p>}
          </form>
        )}
      </div>
    </section>
  )
}
