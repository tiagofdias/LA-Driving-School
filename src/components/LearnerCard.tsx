import { useRef, type PointerEvent } from 'react'
import { formatDay, type CardDetails } from '../lib/downloads'
import { describeParking, describeTest } from '../results'

export function LearnerCard({ name, plan, date, results, issued }: CardDetails & { issued: boolean }) {
  const el = useRef<HTMLDivElement>(null)
  const tilt = (e: PointerEvent) => {
    const r = el.current!.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.current!.style.cssText = `--rx:${(0.5 - y) * 16}deg;--ry:${(x - 0.5) * 22}deg;--px:${x * 100}%;--py:${y * 100}%`
  }
  return (
    <div className="card-stage" onPointerMove={tilt} onPointerLeave={() => { el.current!.style.cssText = '' }}>
      <div className="card" ref={el} data-issued={issued || undefined}>
        <svg className="card-art" viewBox="0 0 400 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="292" cy="150" r="46" fill="#ffdf9b" />
          <path d="M0 190 60 158l52 18 70-46 66 40 58-26 94 42v64H0z" fill="#7a3a72" />
          <path d="M0 214 90 188l86 20 92-26 132 30v38H0z" fill="#3c1f55" />
          <path d="m186 250 20-52h6l58 52z" fill="#1c1233" /><path d="m211 250-2-14h3l5 14zm-3-22-1-10h2l2 10z" fill="#ffc72c" />
        </svg>
        <div className="card-face">
          <p className="card-school">LA Driving School</p>
          <p className="card-kind">Learner card</p>
          <p className="card-name">{name || 'Your name'}</p>
          <dl>
            <div><dt>Learning</dt><dd>{plan}</dd></div>
            <div><dt>First meeting</dt><dd>{formatDay(date)}</dd></div>
            <div><dt>Parallel parking</dt><dd>{describeParking(results.parking)}</dd></div>
            <div><dt>Driving test</dt><dd>{describeTest(results.test)}</dd></div>
          </dl>
        </div>
        <div className="card-foil" aria-hidden="true" />
      </div>
    </div>
  )
}
