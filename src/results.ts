/** What the visitor did in the city. It goes on the learner card. */
export interface Results {
  parking: { time: number; bumps: number } | null
  test: 'pass' | 'fail' | null
}
export const describeParking = (r: Results['parking']) => (r ? `${r.time.toFixed(1)} s, ${r.bumps || 'no'} bump${r.bumps === 1 ? '' : 's'}` : 'Not tried yet')
export const describeTest = (t: Results['test']) => (t === 'pass' ? 'Passed' : t === 'fail' ? 'Try again' : 'Not tried yet')
