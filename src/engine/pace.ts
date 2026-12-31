const KEPT = 'la-pace-1'
/** A picture may stay this long at most, in milliseconds, before it no longer counts as smooth. */
const LONGEST = 17.5

/**
 * Screens show 60, 120, 144 or more pictures a second. A game that needs nine milliseconds for a picture and has seven is
 * late for some of them and not for others, and that shaking looks worse than fewer pictures in even steps. So a
 * device that cannot keep up with a fast screen draws for every second refresh, or every third, and never misses one.
 */
export class Pace {
  /** Milliseconds between two refreshes of the screen. */
  refresh = 1000 / 60
  /** A picture is drawn for every so many refreshes. */
  every = 1
  private readonly gaps: number[] = []
  private readonly work: number[] = []
  private seen = 0
  private drawn = 0
  /** When more pictures may be tried again, and how long to wait after a try that failed. */
  private again = 0
  private patience = 10_000
  /** The pace went up a moment ago, and nobody knows yet if that lasts. */
  trying = false

  constructor() { try { this.every = Math.min(4, Math.max(1, Math.round(Number(localStorage.getItem(KEPT) ?? 1)) || 1)) } catch { /* starts with all of them */ } }

  /** Called for every refresh. Says whether this one gets a picture. */
  turn(now: number) {
    const gap = now - this.seen
    this.seen = now
    if (gap > 1 && gap < 200 && this.gaps.push(gap) >= 60) {
      // Late pictures make long gaps, but no gap is shorter than one refresh. If all of them are long, the device is slow and not the screen
      this.refresh = Math.min(1000 / 60, this.gaps.sort((a, b) => a - b)[12])
      this.gaps.length = 0
      while (this.every > 1 && this.refresh * this.every > LONGEST) this.every--
    }
    if (this.every > 1 && now - this.drawn < this.refresh * (this.every - 0.5)) return false
    this.drawn = now
    return true
  }
  /** Milliseconds between two pictures if none is late. */
  get due() { return this.refresh * this.every }
  /** How long the processor worked for a picture. */
  worked(ms: number) { if (this.work.push(ms) > 60) this.work.shift() }

  /** Most of the time for a picture goes by with nobody at work: the window is hidden, and the browser holds the pictures back. */
  idle(usual: number, gpu: number | null) {
    const cpu = [...this.work].sort((a, b) => a - b)[Math.floor(this.work.length * 0.9)] ?? usual
    return gpu !== null && usual > 3 * Math.max(cpu, gpu, this.refresh)
  }
  /** Fewer pictures, in even steps. False if they would be too few. */
  ease(now: number) {
    if (this.refresh * (this.every + 1) > LONGEST) return false
    // The last try to go faster did not last
    if (now < this.again) this.patience = Math.min(this.patience * 2, 600_000)
    this.again = now + this.patience
    this.trying = false
    this.keep(this.every + 1)
    return true
  }
  /**
   * More pictures again, once there is time left. A graphics card with little to do slows down to save power and then says
   * that it needs longer than it would, so only a try can tell.
   */
  hurry(now: number, gpu: number | null) {
    if (this.every === 1 || now < this.again || this.work.length < 30) return false
    const cpu = [...this.work].sort((a, b) => a - b)[Math.floor(this.work.length * 0.9)]
    if (Math.max(cpu, (gpu ?? 0) * 0.6) > this.refresh * (this.every - 1) * 0.9) return false
    this.again = now + this.patience
    this.trying = true
    this.keep(this.every - 1)
    return true
  }
  private keep(every: number) {
    this.every = every
    try { localStorage.setItem(KEPT, String(every)) } catch { /* only for this visit then */ }
  }
}
