import { FAQ, SCHOOL } from '../content'

export const Questions = () => (
  <section className="questions" id="questions" data-stop="faq" aria-labelledby="questions-title">
    <div className="questions-panel">
      <div>
        <h2 id="questions-title">Questions before you go</h2>
        <p>Can’t find yours? Call <a href={`tel:${SCHOOL.tel}`}>{SCHOOL.phone}</a>.</p>
      </div>
      <div>
        {FAQ.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </div>
  </section>
)
