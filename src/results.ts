/** How the driving exam in the city and the written test went. They go on the learner card. */
export interface Results { test: 'pass' | 'fail' | null; written: 'pass' | 'fail' | null }
export const describeTest = (t: Results['test']) => (t === 'pass' ? 'Passed' : t === 'fail' ? 'Try again' : 'Not taken yet')
