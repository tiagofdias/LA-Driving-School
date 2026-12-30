const STAR = 'm12 2.6 2.9 6.1 6.6.9-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.300 1.200-6.600L2.500 9.600l6.600-.9z'

/** How badly the police want this driver. */
export function Wanted({ stars, live }: { stars: number; live?: string }) {
  return (
    <div className="wanted">
      <div className="wanted-stars" role="img" aria-label={`Wanted: ${stars} of 5 stars`}>
        {[1, 2, 3, 4, 5].map((n) => <svg key={n} viewBox="0 0 24 24" data-on={n <= stars || undefined} aria-hidden="true"><path d={STAR} /></svg>)}
      </div>
      {live && <p className="wanted-live"><b>LIVE</b><span>{live.replace(/^Live /, '')}</span></p>}
    </div>
  )
}
