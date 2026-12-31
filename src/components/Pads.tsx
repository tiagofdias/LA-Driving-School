import type { PointerEvent, ReactNode } from 'react'
import type { Key } from '../engine/engine'
import type { Scene } from '../hooks/useEngine'
import { Stick } from './Stick'

/** Controls for fingers: a stick for the left thumb, large buttons for the right one. A button holds for as long as it is touched. */
export function Pads({ scene, walking, sneaking, fighting, afloat, blink, wet }: { scene: Scene; walking: boolean; /** On foot in the mansion. */ sneaking: boolean; fighting: boolean; afloat: boolean; blink: number; wet: 'sub' | 'swim' | null }) {
  const pad = (key: Key, label: string, content: ReactNode) => {
    const down = (e: PointerEvent<HTMLButtonElement>) => { e.currentTarget.setPointerCapture(e.pointerId); scene.run((g) => g.press(key, true)) }
    const up = () => scene.run((g) => g.press(key, false))
    return <button key={key} type="button" className={`pad pad-${key}`} aria-label={label} onPointerDown={down} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onContextMenu={(e) => e.preventDefault()}>{content}</button>
  }
  const foot = walking || sneaking, road = !foot && !wet && !fighting && !afloat
  return (
    <div className="pads" data-foot={foot || undefined}>
      <div className="pads-left">
        {road && [1, -1].map((side) => (
          <button key={side} type="button" className="pad pad-signal" data-side={side} aria-pressed={blink === side} aria-label={side > 0 ? 'Signal left' : 'Signal right'} onClick={() => scene.run((g) => g.signal(side))}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={side > 0 ? 'M11 3 2 12l9 9v-5.500h11v-7H11z' : 'm13 3 9 9-9 9v-5.500H2v-7h11z'} /></svg>
          </button>
        ))}
        <Stick key={foot ? 'foot' : 'car'} scene={scene} foot={foot} label={sneaking ? 'Push to walk' : walking ? 'Walk and turn' : fighting ? 'Step aside' : wet === 'swim' ? 'Turn' : 'Slide to steer'} />
      </div>
      {!walking && (
        <div className="pads-right">
          {sneaking ? (<>
            {pad('hand', 'Crouch or stand up', 'Crouch')}
            {pad('dash', 'Run', 'Run')}
          </>) : (<>
            {pad('hand', fighting ? 'Fire the headlights' : wet ? 'Rise' : afloat ? 'Fire a torpedo' : 'Handbrake', fighting ? 'Lights' : wet ? 'Rise' : afloat ? 'Torpedo' : 'Hand')}
            {afloat && pad('run', 'Fire the laser', 'Laser')}
            {pad('brake', fighting ? 'Brace' : wet ? 'Dive' : 'Brake and reverse', fighting ? 'Brace' : wet ? 'Dive' : 'Brake')}
            {pad('gas', fighting ? 'Fire the guns' : wet === 'swim' ? 'Swim' : 'Drive', fighting ? 'Fire' : wet === 'swim' ? 'Swim' : 'Drive')}
          </>)}
        </div>
      )}
    </div>
  )
}
