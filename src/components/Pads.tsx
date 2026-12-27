import type { PointerEvent, ReactNode } from 'react'
import type { Key } from '../engine/engine'
import type { Scene } from '../hooks/useEngine'

/** Pedals and steering for fingers. Each one holds for as long as it is touched. */
export function Pads({ scene, walking }: { scene: Scene; walking: boolean }) {
  const pad = (key: Key, label: string, content: ReactNode) => {
    const down = (e: PointerEvent<HTMLButtonElement>) => { e.currentTarget.setPointerCapture(e.pointerId); scene.run((g) => g.press(key, true)) }
    const up = () => scene.run((g) => g.press(key, false))
    return <button key={key} type="button" className={`pad pad-${key}`} aria-label={label} onPointerDown={down} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onContextMenu={(e) => e.preventDefault()}>{content}</button>
  }
  const arrow = (d: string) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
  return (
    <div className="pads">
      {pad('left', walking ? 'Turn left' : 'Steer left', arrow('M15 5l-7 7 7 7'))}
      {pad('right', walking ? 'Turn right' : 'Steer right', arrow('M9 5l7 7-7 7'))}
      {pad('brake', walking ? 'Step back' : 'Brake and reverse', walking ? 'Back' : 'Brake')}
      {pad('gas', walking ? 'Walk' : 'Drive', walking ? 'Walk' : 'Drive')}
    </div>
  )
}
