import { DRILLS, type DrillId, type Medal } from './engine/drills'

/** What the visitor did in the city. It goes on the learner card. */
export interface Results {
  drills: Partial<Record<DrillId, { time: number; hits: number; medal: Medal }>>
  test: 'pass' | 'fail' | null
}
const RANK: Record<Medal, number> = { gold: 3, silver: 2, bronze: 1 }
/** Keeps the best attempt at every maneuver. */
export function addDrill(r: Results, id: DrillId, now: { time: number; hits: number; medal: Medal }): Results {
  const best = r.drills[id]
  return best && (RANK[best.medal] > RANK[now.medal] || (best.medal === now.medal && best.time <= now.time)) ? r : { ...r, drills: { ...r.drills, [id]: now } }
}
export function describeDrills({ drills }: Results) {
  const done = Object.values(drills), gold = done.filter((d) => d.medal === 'gold').length
  return done.length ? `${done.length} of ${DRILLS.length}${gold ? `, ${gold} gold` : ''}` : 'None yet'
}
export const describeTest = (t: Results['test']) => (t === 'pass' ? 'Passed' : t === 'fail' ? 'Try again' : 'Not taken yet')
