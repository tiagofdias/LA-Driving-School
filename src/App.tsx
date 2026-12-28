import { useCallback, useState } from 'react'
import { CityView } from './CityView'
import { hasWebGL } from './hooks/useEngine'
import { PageView } from './PageView'
import type { PlanId } from './content'
import type { Results } from './results'

/** The city needs WebGL and a visitor who is fine with motion. Everyone can switch at any time. */
function firstView(): 'city' | 'page' {
  if (new URLSearchParams(location.search).get('view') === 'page') return 'page'
  return hasWebGL() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'city' : 'page'
}

export default function App() {
  const [view, setView] = useState(firstView)
  const [canDrive, setCanDrive] = useState(hasWebGL)
  const [plan, setPlan] = useState<PlanId>('car')
  const [results, setResults] = useState<Results>({ test: null, written: null })
  const toPage = useCallback(() => { setView('page'); window.scrollTo(0, 0) }, [])
  const fail = useCallback(() => { setCanDrive(false); setView('page') }, [])
  const booking = { plan, onPlan: setPlan, results }

  return view === 'city'
    ? <CityView booking={booking} onResults={setResults} onPage={toPage} onFail={fail} />
    : <PageView booking={booking} onResults={setResults} onDrive={canDrive ? () => setView('city') : undefined} />
}
