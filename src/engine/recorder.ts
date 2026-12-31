import type { Engine } from './engine'

interface Slow { t: number; gap: number; work: number; step: number; render: number; made: string; where: string; sent: string }
interface Loaf extends PerformanceEntry { blockingDuration: number; renderStart: number; scripts: { duration: number; invoker: string; sourceURL: string; sourceCharPosition: number }[] }
/** The parts of the engine that are watched. They are private to everybody else. */
interface Inside {
  tick(now: number): void
  step(dt: number): void
  renderer: { render(...a: unknown[]): void; domElement: HTMLCanvasElement; getContext(): WebGL2RenderingContext; info: { programs: unknown[] | null; memory: { textures: number; geometries: number }; render: { calls: number } } }
  meter: { take(least?: number): number | null }
  pace: { refresh: number; every: number }
  level: number
  density(level: number): number
  busy: number
  story: object | null
  drive: { pose: { x: number; z: number }; speed: number }
  ui: { mode: string; view: string; film: boolean; veil: boolean; era: string }
}

const round = (v: number, n = 1) => Number(v.toFixed(n))

/**
 * For players who feel the game stutter where nobody else can see it: add ?lag to the address, play, press 9 when it happens,
 * and copy the result. Nothing leaves the device by itself.
 */
export function record(engine: Engine) {
  const e = engine as unknown as Inside, start = performance.now(), gaps: [number, number][] = [], slow: Slow[] = [], marks: number[] = [], places: string[] = [], long: string[] = []
  const since = (t = performance.now()) => round((t - start) / 1000, 2)
  let sent: string[] = []
  let spent: Record<'step' | 'render', number> | null = null, last = 0, had = [0, 0, 0], gpu: number | null = null
  const timed = (o: object, k: 'step' | 'render') => {
    const all = o as Record<string, (...a: unknown[]) => unknown>, f = all[k].bind(o)
    all[k] = (...a) => { const t = performance.now(), r = f(...a); if (spent) spent[k] += performance.now() - t; return r }
  }
  timed(e, 'step')
  timed(e.renderer, 'render')
  // What went to the graphics card since the last picture: the big things only
  const gl = e.renderer.getContext() as unknown as Record<string, (...a: unknown[]) => unknown>
  for (const k of ['texStorage2D', 'texStorage3D', 'texSubImage2D', 'texSubImage3D', 'texImage2D', 'bufferData', 'linkProgram', 'generateMipmap']) {
    const f = gl[k].bind(gl)
    gl[k] = (...a) => {
      const data = a[1] as ArrayBufferView | null, n = k === 'bufferData' ? data?.byteLength ?? 0 : 1e9, size = k.startsWith('tex') ? a.slice(2).filter((v) => typeof v === 'number' && v < 5000 && v > 12).join('x') : k === 'bufferData' ? `${Math.round(n / 1000)}k` : ''
      if (n > 1e5 && (size || !k.startsWith('tex')) && sent.length < 40) sent.push(k.replace('Image', '') + size)
      return f(...a)
    }
  }
  const take = e.meter.take.bind(e.meter), tick = e.tick
  e.meter.take = (least) => { const v = take(least); gpu = v ?? gpu; return v }
  e.tick = (now) => {
    const mine = spent = { step: 0, render: 0 }, t = performance.now()
    tick(now)
    const work = performance.now() - t
    spent = null
    if (!mine.render) return
    const went = [...new Set(sent)].slice(0, 6).join(' ')
    sent = []
    const gap = last ? now - last : 0, { info } = e.renderer, have = [info.programs?.length ?? 0, info.memory.textures, info.memory.geometries], { ui, drive: { pose, speed } } = e
    last = now
    gaps.push([since(now), gap])
    if (gaps.length > 200_000) gaps.shift()
    if (gap > 26 || work > 14) slow.push({ t: since(now), gap: round(gap), work: round(work), step: round(mine.step), render: round(mine.render), made: have.map((v, i) => v - had[i]).join('/'), where: [ui.mode, ui.era, ui.film && 'film', ui.veil && 'veil', e.busy && 'loading', e.story && 'story', `${Math.round(pose.x)},${Math.round(pose.z)}`, `${Math.round(speed * 2.237)}mph`].filter(Boolean).join(' '), sent: went })
    had = have
  }
  try {
    new PerformanceObserver((list) => {
      for (const q of list.getEntries() as Loaf[]) {
        long.push(`${since(q.startTime)} ${Math.round(q.duration)}ms, picture after ${q.renderStart ? Math.round(q.renderStart - q.startTime) : '-'}: ${[...q.scripts].sort((a, b) => b.duration - a.duration).slice(0, 2).map((s) => `${Math.round(s.duration)}ms ${s.invoker.slice(0, 30)} ${s.sourceURL.split('/').pop()?.slice(0, 24)}:${s.sourceCharPosition}`).join(' + ')}`)
        if (long.length > 400) long.shift()
      }
    }).observe({ type: 'long-animation-frame' })
  } catch { /* not every browser tells */ }

  const result = () => {
    const all = gaps.map(([, g]) => g).filter((g) => g < 1500).sort((a, b) => a - b), at = (p: number) => round(all[Math.floor(all.length * p)] ?? 0)
    const gl = e.renderer.getContext(), card = gl.getExtension('WEBGL_debug_renderer_info')
    // Every five seconds: how many pictures took one refresh of the screen, two, three...
    const five = new Map<number, Record<number, number>>()
    for (const [t, g] of gaps) { const k = Math.floor(t / 5) * 5, c = five.get(k) ?? {}, n = Math.min(99, Math.round(g / e.pace.refresh)); c[n] = (c[n] ?? 0) + 1; five.set(k, c) }
    let was = ''
    const rows = [...five].flatMap(([k, c]) => { const row = Object.entries(c).map(([n, v]) => `${n}x${v}`).join(' '); if (row === was) return []; was = row; return [`${k}s ${row}`] })
    // The worst, and whatever came shortly before a mark
    const worst = new Set([...slow].sort((a, b) => b.gap - a.gap).slice(0, 70)), felt = (t: number) => marks.some((m) => t > m - 3 && t < m + 0.3)
    return [
      `LA Driving School, ${since()} s, ${all.length} pictures`,
      `${card ? gl.getParameter(card.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)} | ${navigator.userAgent.replace(/^Mozilla\S+ /, '')} | ${navigator.hardwareConcurrency} cores | page ${innerWidth}x${innerHeight} at ${round(devicePixelRatio, 2)} | picture ${e.renderer.domElement.width}x${e.renderer.domElement.height}`,
      `screen ${round(1000 / e.pace.refresh, 0)} Hz, every ${e.pace.every} | sharpness ${e.level}, ${round(e.density(e.level), 2)} pixels per point | graphics ${gpu === null ? 'unknown' : round(gpu)} ms`,
      `ms between pictures: half ${at(0.5)}, 90% ${at(0.9)}, 99% ${at(0.99)}, 99.9% ${at(0.999)}, longest ${at(1 - 1e-9)}`,
      `lag felt at: ${places.join(', ') || 'never'}`, '', 'Slow pictures (gap, work, step, render, new programs/textures/shapes)',
      ...slow.filter((s) => worst.has(s) || felt(s.t)).map((s) => `${s.t} ${s.gap} ${s.work} ${s.step} ${s.render} ${s.made} ${s.where} | ${s.sent}`),
      '', 'Long work', ...long.slice(-70), '', 'Refreshes per picture', ...rows,
    ].join('\n')
  }

  const box = document.createElement('div'), text = document.createElement('span'), copy = document.createElement('button')
  box.style.cssText = 'position:fixed;left:50%;top:72px;transform:translateX(-50%);z-index:99;display:flex;gap:12px;align-items:center;background:#a51d1d;color:#fff;font:600 15px system-ui;padding:8px 10px 8px 14px;border-radius:8px'
  copy.style.cssText = 'font:inherit;color:#a51d1d;background:#fff;border:0;border-radius:6px;padding:6px 12px;cursor:pointer'
  text.textContent = 'Recording. Press 9 when it lags'
  copy.textContent = 'Copy result'
  copy.onclick = async () => {
    copy.blur()
    try { await navigator.clipboard.writeText(result()); copy.textContent = 'Copied' } catch { prompt('Copy this text', result()) }
    setTimeout(() => { copy.textContent = 'Copy result' }, 2500)
  }
  box.append(text, copy)
  document.body.append(box)
  addEventListener('keydown', (k) => { if ((k.code === 'Digit9' || k.code === 'Numpad9') && !k.repeat) { marks.push(since()); places.push(`${since()} at ${Math.round(e.drive.pose.x)},${Math.round(e.drive.pose.z)} ${e.ui.mode} ${e.ui.film ? 'film ' : ''}${e.story ? 'story ' : ''}${Math.round(e.drive.speed * 2.237)}mph`); text.textContent = `Marked ${marks.length}. Press 9 when it lags` } }, true)
}
