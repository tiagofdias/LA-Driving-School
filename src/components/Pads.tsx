import type { PointerEvent, ReactNode } from 'react'
import type { Key } from '../engine/engine'
import type { Scene } from '../hooks/useEngine'

/** Pedals and steering for fingers. Each one holds for as long as it is touched. */
export function Pads({ scene, walking, blink, wet }: { scene: Scene; walking: boolean; blink: number; wet: 'sub' | 'swim' | null }) {
  const pad = (key: Key, label: string, content: ReactNode) => {
    const down = (e: PointerEvent<HTMLButtonElement>) => { e.currentTarget.setPointerCapture(e.pointerId); scene.run((g) => g.press(key, true)) }
    const up = () => scene.run((g) => g.press(key, false))
    return <button key={key} type="button" className={`pad pad-${key}`} aria-label={label} onPointerDown={down} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onContextMenu={(e) => e.preventDefault()}>{content}</button>
  }
  const arrow = (d: string) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
  return (
    <div className="pads">
      {!walking && !wet && [1, -1].map((side) => (
        <button key={side} type="button" className="pad pad-signal" data-side={side} aria-pressed={blink === side} aria-label={side > 0 ? 'Signal left' : 'Signal right'} onClick={() => scene.run((g) => g.signal(side))}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={side > 0 ? 'M11 3 2 12l9 9v-5.500h11v-7H11z' : 'm13 3 9 9-9 9v-5.500H2v-7h11z'} /></svg>
        </button>
      ))}
      {pad('left', walking ? 'Turn left' : 'Steer left', arrow('M15 5l-7 7 7 7'))}
      {pad('right', walking ? 'Turn right' : 'Steer right', arrow('M9 5l7 7-7 7'))}
      {pad('brake', walking ? 'Step back' : wet ? 'Dive' : 'Brake and reverse', walking ? 'Back' : wet ? 'Dive' : 'Brake')}
      {!walking && pad('hand', wet ? 'Rise' : 'Handbrake', wet ? 'Rise' : 'Hand')}
      {pad('gas', walking ? 'Walk' : wet === 'swim' ? 'Swim' : 'Drive', walking ? 'Walk' : wet === 'swim' ? 'Swim' : 'Drive')}
    </div>
  )
}
