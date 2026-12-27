import { STEPS } from '../content'

export const Lessons = () => (
  <section className="lessons" id="lessons" aria-labelledby="lessons-title">
    <h2 id="lessons-title" className="sr-only">This is how you’ll learn it</h2>
    <ol>
      {STEPS.map((s, i) => (
        <li key={s.title} data-stop={`step-${i + 1}`}>
          <article className="sign">
            <span className="exit" aria-hidden="true">Stop {i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        </li>
      ))}
    </ol>
  </section>
)
