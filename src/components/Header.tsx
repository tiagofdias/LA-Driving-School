import { useEffect, useRef } from 'react'

/** Steps out of the way while you drive down the page, and comes back as soon as you scroll up. */
export function Header() {
  const el = useRef<HTMLElement>(null)
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) return
      el.current?.toggleAttribute('data-away', y > last && y > 200)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="header" ref={el}>
      <a className="wordmark" href="#top" aria-label="LA Driving School, back to the top"><b>LA</b> Driving School</a>
      <nav aria-label="Main">
        <a href="#lessons">Lessons</a>
        <a href="#garage">Garage</a>
        <a href="#prices">Prices</a>
        <a href="#questions">Questions</a>
      </nav>
      <a className="button button-signal button-small" href="#book">Book a lesson</a>
    </header>
  )
}
