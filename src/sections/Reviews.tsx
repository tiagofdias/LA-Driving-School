import { REVIEWS } from '../content'

/** The quotes are painted on billboards in the scene. This is the same text for everyone else. */
export const Reviews = () => (
  <section className="reviews" id="reviews" data-stop="reviews" aria-labelledby="reviews-title">
    <h2 id="reviews-title">What students say</h2>
    {REVIEWS.map((r, i) => (
      <figure key={r.author} data-stop={`review-${i}`}>
        <blockquote>{r.quote}</blockquote>
        <figcaption>{r.author}</figcaption>
      </figure>
    ))}
  </section>
)
