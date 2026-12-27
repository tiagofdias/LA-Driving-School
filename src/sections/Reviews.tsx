import { REVIEWS } from '../content'

/** The quotes are painted on billboards in the city. This is the same text for the page. */
export const Reviews = () => (
  <section className="reviews" id="reviews" aria-labelledby="reviews-title">
    <h2 id="reviews-title">What students say</h2>
    {REVIEWS.map((r) => (
      <figure key={r.author}>
        <blockquote>{r.quote}</blockquote>
        <figcaption>{r.author}</figcaption>
      </figure>
    ))}
  </section>
)
