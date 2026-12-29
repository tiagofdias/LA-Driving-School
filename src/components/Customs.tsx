import { useState } from 'react'
import { FINISHES, FLEET, GLOWS, HEIGHTS, PAINTS, RIMS, type Build } from '../fleet'
import type { Ui } from '../engine/engine'
import type { Scene } from '../hooks/useEngine'

const TABS = ['Car', 'Paint', 'Wheels', 'Extras'] as const

function Swatches({ label, options, value, onPick, custom }: { label: string; options: readonly { name: string; hex: string }[]; value: string; onPick: (hex: string) => void; custom?: boolean }) {
  return (
    <div className="swatches" role="group" aria-label={label}>
      {options.map((o) => <button key={o.name} type="button" aria-pressed={o.hex === value} aria-label={o.name} title={o.name} data-none={!o.hex || undefined} style={{ '--paint': o.hex || 'transparent' } as React.CSSProperties} onClick={() => onPick(o.hex)} />)}
      {custom && <label className="mix" data-on={!options.some((o) => o.hex === value) || undefined}><input type="color" value={value || '#ffffff'} onChange={(e) => onPick(e.target.value)} aria-label={`Mix your own ${label.toLowerCase()}`} /></label>}
    </div>
  )
}
function Choice<T extends string>({ label, options, value, onPick }: { label: string; options: readonly T[]; value: T; onPick: (v: T) => void }) {
  return <div className="choice" role="group" aria-label={label}>{options.map((o) => <button key={o} type="button" aria-pressed={o === value} onClick={() => onPick(o)}>{o}</button>)}</div>
}

export function Customs({ scene, ui }: { scene: Scene; ui: Ui }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Paint')
  const { build } = ui, car = FLEET.find((v) => v.id === ui.vehicle)!
  const set = (change: Partial<Build>) => scene.run((g) => g.setBuild(change))
  const locked = !car.paintable && tab !== 'Car'

  return (
    <section className="customs" aria-labelledby="customs-title">
      <div className="customs-head">
        <h2 id="customs-title">LA Customs</h2>
        <p aria-live="polite">{ui.loading ? `Bringing out the ${car.name}` : car.name}</p>
      </div>
      <div className="tabs" role="group" aria-label="What to change">
        {TABS.map((t) => <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      <div className="customs-options">
        {locked && <p>The {car.name} stays as its designer made it. Pick another car to repaint and tune.</p>}
        {tab === 'Car' && (
          <>
            <div className="fleet" role="group" aria-label="Car">
              {FLEET.filter((v) => !v.bike).map((v) => <button key={v.id} type="button" aria-pressed={v.id === ui.vehicle} onClick={() => scene.run((g) => void g.selectVehicle(v.id))}>{v.name}</button>)}
            </div>
            {car.doors && <button type="button" className="chip" aria-pressed={ui.doors} onClick={() => scene.run((g) => g.toggleDoors())}>{ui.doors ? 'Close the doors' : 'Open the doors'}</button>}
          </>
        )}
        {!locked && tab === 'Paint' && (
          <>
            <h3>Color</h3>
            <Swatches label="Paint" options={PAINTS} value={build.paint} onPick={(paint) => set({ paint })} custom />
            <h3>Finish</h3>
            <Choice label="Finish" options={FINISHES} value={build.finish} onPick={(finish) => set({ finish })} />
          </>
        )}
        {!locked && tab === 'Wheels' && (
          <>
            <h3>Rims</h3>
            <Swatches label="Rims" options={RIMS} value={build.rims} onPick={(rims) => set({ rims })} custom />
            <h3>Ride height</h3>
            <Choice label="Ride height" options={HEIGHTS} value={build.height} onPick={(height) => set({ height })} />
          </>
        )}
        {!locked && tab === 'Extras' && (
          <>
            <h3>Neon under the car</h3>
            <Swatches label="Neon" options={GLOWS} value={build.glow} onPick={(glow) => set({ glow })} />
            <div className="switches">
              {!car.winged && <button type="button" className="chip" aria-pressed={build.wing} onClick={() => set({ wing: !build.wing })}>Rear wing</button>}
              <button type="button" className="chip" aria-pressed={build.sign} onClick={() => set({ sign: !build.sign })}>Student sign</button>
            </div>
            <label className="plate-field">Plate<input value={build.plate} maxLength={7} autoComplete="off" spellCheck={false} onChange={(e) => set({ plate: e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, '') })} /></label>
          </>
        )}
      </div>
      <button type="button" className="button button-signal" disabled={ui.loading} onClick={() => scene.run((g) => g.leaveCustoms())}>Drive out</button>
    </section>
  )
}
