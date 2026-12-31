import { useCallback, useEffect, useRef, useState } from 'react'
import { REVIEWS } from '../content'
import type { Engine, Telemetry, Ui } from '../engine/engine'
import { preload } from '../engine/first'
import type { SpotId } from '../engine/places'

export type SceneStatus = 'loading' | 'ready' | 'off'

export function hasWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

/**
 * Owns the 3D city. The engine is a separate download that starts after the first paint,
 * so the headline and buttons never wait for it.
 */
export function useEngine(onOpen: (spot: SpotId) => void, onFail: () => void) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine | null>(null)
  const listeners = useRef(new Set<(t: Telemetry) => void>())
  const [status, setStatus] = useState<SceneStatus>('loading')
  const [ui, setUi] = useState<Ui | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let cancelled = false
    const start = async () => {
      if (!canvas.current) return
      try {
        preload(import.meta.env.BASE_URL)
        const [{ Engine }] = await Promise.all([
          import('../engine/engine'),
          // The road signs and billboards are drawn with the page font.
          document.fonts.load('800 100px "Overpass Variable"', 'Aa').catch(() => null),
        ])
        if (cancelled) return
        engine.current = new Engine({
          canvas: canvas.current,
          base: import.meta.env.BASE_URL,
          reviews: REVIEWS,
          events: {
            progress: (share) => setProgress(Math.round(share * 100)),
            ready: () => setStatus('ready'),
            telemetry: (t) => listeners.current.forEach((l) => l(t)),
            ui: setUi,
            open: onOpen,
          },
        })
        const { current } = engine
        // For trying things from the console: add ?debug to the address.
        if (new URLSearchParams(location.search).has('debug')) Object.assign(window, { engine: current })
        if (new URLSearchParams(location.search).has('lag')) (await import('../engine/recorder')).record(current)
        await current.start()
      } catch (error) {
        console.error('The 3D city could not start.', error)
        if (!cancelled) onFail()
      }
    }
    // Two frames: the first paint is on screen before any 3D code is requested.
    const id = requestAnimationFrame(() => requestAnimationFrame(start))
    return () => {
      cancelled = true
      cancelAnimationFrame(id)
      engine.current?.dispose()
      engine.current = null
    }
  }, [onOpen, onFail])

  const onTelemetry = useCallback((l: (t: Telemetry) => void) => {
    listeners.current.add(l)
    return () => { listeners.current.delete(l) }
  }, [])

  /** Runs a command on the engine, if it is there. */
  const run = useCallback((command: (engine: Engine) => void) => {
    if (engine.current) command(engine.current)
  }, [])

  return { canvas, status, progress, ui, onTelemetry, run }
}
export type Scene = Omit<ReturnType<typeof useEngine>, 'canvas'>
