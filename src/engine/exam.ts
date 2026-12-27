import { BLOCK_X, BLOCK_Z, EXAM_ROUTE, LIMIT, nearest, PARK_Z, signal, type P2 } from './map'
import { isParked } from './parking'
import { MPH, type Impact, type Pose } from './physics'

export interface Fault { text: string; serious: boolean }
export interface ExamState { active: boolean; say: string; faults: Fault[]; result: 'pass' | 'fail' | null; progress: number }

interface Step { at: number; say: string }
interface Line { at: number; kind: 'lights' | 'stop'; row: number; ns: boolean; done?: boolean }

const APPROACH = 15.2
/** Minor mistakes allowed. Any serious one fails the test, as at the DMV. */
export const ALLOWED = 3

/** The driving test: a fixed route with an examiner who only looks at the road and the car. */
export class Exam {
  readonly path: P2[] = EXAM_ROUTE()
  state: ExamState = { active: false, say: '', faults: [], result: null, progress: 0 }
  parking = false
  private index = 0
  private slowest = 99
  private still = 0
  private readonly cool: Record<string, number> = {}
  private readonly steps: Step[]
  private lines: Line[] = []

  constructor() {
    const find = (x: number, z: number) => nearest(this.path, x, z)[0]
    this.steps = [
      { at: 0, say: `Pull away when you’re ready. The limit is ${LIMIT}.` },
      { at: find(5, -160), say: 'At the lights, turn right.' },
      { at: find(40, -BLOCK_Z), say: 'Stop sign ahead. Come to a full stop, then turn left.' },
      { at: find(BLOCK_X, -BLOCK_Z - 40), say: 'At the next stop sign, stop, then turn left again.' },
      { at: find(BLOCK_X - 40, -2 * BLOCK_Z), say: 'At the lights, turn right.' },
      { at: find(5, -2 * BLOCK_Z - 35), say: 'Park in the lit space on the right. Pull up beside the car in front, then reverse in.' },
    ]
  }

  start() {
    const find = (x: number, z: number) => nearest(this.path, x, z)[0]
    this.lines = [
      { at: find(5, -BLOCK_Z + APPROACH), kind: 'lights', row: -1, ns: true },
      { at: find(BLOCK_X - APPROACH, -BLOCK_Z), kind: 'stop', row: -1, ns: false },
      { at: find(BLOCK_X, -2 * BLOCK_Z + APPROACH), kind: 'stop', row: -2, ns: true },
      { at: find(APPROACH, -2 * BLOCK_Z), kind: 'lights', row: -2, ns: false },
    ]
    this.index = 0
    this.still = 0
    this.slowest = 99
    this.parking = false
    for (const k in this.cool) delete this.cool[k]
    this.state = { active: true, say: this.steps[0].say, faults: [], result: null, progress: 0 }
  }

  stop() { this.state = { ...this.state, active: false }; this.parking = false }
  get at() { return this.index }

  private fault(text: string, serious: boolean, wait: number, time: number) {
    if ((this.cool[text] ?? -1) > time) return false
    this.cool[text] = time + wait
    this.state = { ...this.state, faults: [...this.state.faults, { text, serious }] }
    return true
  }

  /** Returns true when the sheet or the instruction has changed. */
  update(dt: number, time: number, pose: Pose, speed: number, onCurb: boolean, impact: Impact | null): boolean {
    if (!this.state.active || this.state.result) return false
    let changed = false
    const [i, off] = nearest(this.path, pose.x, pose.z, this.index, 45)
    if (off < 14 && !this.parking) this.index = i
    const nose = this.index + 2.3

    /* What to do next */
    const step = this.steps.findLast((s) => this.index >= s.at) ?? this.steps[0]
    if (step.say !== this.state.say && off < 14) { this.state = { ...this.state, say: step.say }; changed = true }
    this.parking = step === this.steps[5] && pose.z < PARK_Z + 16
    const progress = Math.round((this.index / this.path.length) * 50) / 50
    if (progress !== this.state.progress) { this.state = { ...this.state, progress }; changed = true }

    /* How it is done */
    const mph = Math.abs(speed) * MPH
    if (mph > LIMIT + 4) changed = this.fault('Over the speed limit', mph > LIMIT + 20, 5, time) || changed
    if (onCurb && mph > 2) changed = this.fault('Wheel on the curb', false, 4, time) || changed
    if (impact?.what === 'car') changed = this.fault('Hit another car', true, 3, time) || changed
    if (off > 18) changed = this.fault('Left the route. Follow the green line back.', false, 15, time) || changed

    for (const l of this.lines) {
      if (l.done) continue
      const gap = l.at - nose
      if (gap < 9 && gap > -1.5 && Math.abs(speed) < this.slowest) this.slowest = Math.abs(speed)
      if (gap > -1.2 || off > 8) continue
      l.done = true
      const stopped = this.slowest < 0.45
      this.slowest = 99
      if (l.kind === 'stop' && !stopped) changed = this.fault('Didn’t stop at the stop sign', true, 0, time) || changed
      // Turning right on red is legal in California, after a full stop.
      if (l.kind === 'lights' && signal(l.row, l.ns, time) === 'stop' && !stopped) changed = this.fault('Ran a red light', true, 0, time) || changed
    }

    /* Finished */
    if (this.parking) {
      this.still = Math.abs(speed) < 0.08 && isParked(pose) ? this.still + dt : 0
      if (this.still > 0.5) {
        const { faults } = this.state
        const pass = !faults.some((f) => f.serious) && faults.length <= ALLOWED
        this.state = { ...this.state, result: pass ? 'pass' : 'fail', progress: 1 }
        changed = true
      }
    }
    return changed
  }
}
