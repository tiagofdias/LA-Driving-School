interface Timer { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number }

/** Asks the graphics card how long it takes for a frame. Not every browser tells. */
export class Meter {
  private readonly timer: Timer | null
  private readonly open: WebGLQuery[] = []
  private times: number[] = []
  private frame = 0
  private running = false

  constructor(private readonly gl: WebGL2RenderingContext) { this.timer = gl.getExtension('EXT_disjoint_timer_query_webgl2') as Timer | null }

  begin() {
    const { gl, timer, open } = this
    if (!timer) return
    // Answers arrive a few frames later
    while (open.length && gl.getQueryParameter(open[0], gl.QUERY_RESULT_AVAILABLE)) {
      const q = open.shift()!
      if (!gl.getParameter(timer.GPU_DISJOINT_EXT)) this.times.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6)
      gl.deleteQuery(q)
      if (this.times.length > 40) this.times.shift()
    }
    if (++this.frame % 3 || open.length > 5) return
    const q = gl.createQuery()
    if (!q) return
    gl.beginQuery(timer.TIME_ELAPSED_EXT, q)
    open.push(q)
    this.running = true
  }
  end() {
    if (!this.running) return
    this.gl.endQuery(this.timer!.TIME_ELAPSED_EXT)
    this.running = false
  }
  /** Milliseconds for one of the longer frames since the last call, or null if there is no telling. Every other frame also draws the shadows. */
  take(least = 5): number | null {
    const t = this.times.sort((a, b) => a - b)
    this.times = []
    const usual = t[Math.floor(t.length * 0.7)]
    return t.length < least || usual <= 0 ? null : usual
  }
}
