import { useState } from 'react'
import { Header } from './components/Header'
import { Hud } from './components/Hud'
import { useEngine } from './hooks/useEngine'
import { Booking } from './sections/Booking'
import { Ending } from './sections/Ending'
import { Garage } from './sections/Garage'
import { Hero } from './sections/Hero'
import { Lessons } from './sections/Lessons'
import { Parking } from './sections/Parking'
import { Prices } from './sections/Prices'
import { Questions } from './sections/Questions'
import { Reviews } from './sections/Reviews'
import type { PlanId } from './content'

export interface ParkingResult { time: number; bumps: number }

export default function App() {
  const { canvas, scene } = useEngine()
  const [plan, setPlan] = useState<PlanId>('car')
  const [result, setResult] = useState<ParkingResult | null>(null)

  return (
    <div className="page" data-scene={scene.status} data-playing={scene.parking.playing || undefined}>
      <a className="skip" href="#book">Skip to booking</a>
      <div className="backdrop" aria-hidden="true"><canvas ref={canvas} /></div>
      <Header />
      <main>
        <Hero />
        <Lessons />
        <Parking scene={scene} onPass={setResult} />
        <Garage scene={scene} />
        <Reviews />
        <Prices onPick={setPlan} />
        <Booking plan={plan} onPlan={setPlan} result={result} />
        <Questions />
      </main>
      <Ending />
      <Hud scene={scene} />
    </div>
  )
}
