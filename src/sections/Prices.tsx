import type { MouseEvent } from 'react'
import { INCLUDED, PLANS, type PlanId } from '../content'

export const Prices = ({ onPick }: { onPick: (id: PlanId) => void }) => {
  // On the page this is a link to the form. In the city the form opens on top instead.
  const pick = (id: PlanId) => (e: MouseEvent) => { if (!document.getElementById('book')) e.preventDefault(); onPick(id) }
  return (
    <section className="prices" id="prices" aria-labelledby="prices-title">
      <h2 id="prices-title">Pick your lane</h2>
      <ul className="lanes">
        {PLANS.map((p) => (
          <li key={p.id} className="sign lane">
            <h3>{p.name}</h3>
            <p className="price"><b>${p.price}</b> or ${p.monthly} a month</p>
            <p>{p.text}</p>
            {p.extras.length > 0 && <ul className="extras">{p.extras.map((e) => <li key={e}>{e}</li>)}</ul>}
            <a className="lane-link" href="#book" onClick={pick(p.id)}>
              Start {p.id === 'car' ? 'driving' : p.id === 'motorcycle' ? 'riding' : 'commercial training'}
              <svg viewBox="0 0 24 34" aria-hidden="true"><path d="M8 0h8v18h8L12 34 0 18h8z" /></svg>
            </a>
          </li>
        ))}
      </ul>
      <div className="included">
        <h3>Every lane includes</h3>
        <ul>{INCLUDED.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
    </section>
  )
}
