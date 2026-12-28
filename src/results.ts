/** How the driving exam in the city went. It goes on the learner card. */
export interface Results { test: 'pass' | 'fail' | null }
export const describeTest = (t: Results['test']) => (t === 'pass' ? 'Passed' : t === 'fail' ? 'Try again' : 'Not taken yet')
