import { SCHOOL } from '../content'
import { FLEET } from '../fleet'

export const Ending = () => (
  <footer className="ending" data-stop="end">
    <div className="ending-copy">
      <h2>The road’s all yours</h2>
      <a className="button button-signal" href="#book">Book a lesson</a>
    </div>
    <div className="ending-bar">
      <address>
        <a href={SCHOOL.map}>{SCHOOL.address[0]}<br />{SCHOOL.address[1]}</a>
        <a href={`tel:${SCHOOL.tel}`}>{SCHOOL.phone}</a>
      </address>
      <details className="credits">
        <summary>3D model credits</summary>
        <ul>
          {FLEET.map((v) => <li key={v.id}><a href={v.credit.url}>{v.name}</a> by {v.credit.author}, {v.credit.licence}{v.paintable && ', repainted'}</li>)}
        </ul>
        <p>All models were compressed for the web.</p>
      </details>
      <p>© {new Date().getFullYear()} {SCHOOL.name}</p>
    </div>
  </footer>
)
