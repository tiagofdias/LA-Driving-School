import { useCallback, useEffect, useRef, useState } from 'react'
import { REVIEWS } from '../content'
import type { Engine, GarageState, Telemetry } from '../engine/engine'
import type { ParkingState } from '../engine/parking'

export type SceneStatus = 'loading' | 'ready' | 'off'
export type Parking = ParkingState & { playing: boolean }

function hasWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

/**
 * Owns the 3D scene. The engine is a separate download that starts after the first paint,
 * so text and layout never wait for it. Without WebGL the page works as a normal page.
 */
export function useEngine() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine | null>(null)
  const listeners = useRef(new Set<(t: Telemetry) => void>())
  const [status, setStatus] = useState<SceneStatus>('loading')
  const [garage, setGarage] = useState<GarageState>({ vehicle: 'centenario', loading: true, paint: 'signal', doors: false, inside: false })
  const [parking, setParking] = useState<Parking>({ time: 0, bumps: 0, done: false, started: false, playing: false })

  useEffect(() => {
    let cancelled = false
    const start = async () => {
      if (!canvas.current || !hasWebGL()) return setStatus('off')
      try {
        const [{ Engine }] = await Promise.all([
          import('../engine/engine'),
          // The road signs and billboards are drawn with the page font.
          document.fonts.load('800 100px "Overpass Variable"', 'Aa').catch(() => null),
        ])
        if (cancelled) return
        engine.current = new Engine({
          canvas: canvas.current,
          base: import.meta.env.BASE_URL,
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          reviews: REVIEWS,
          events: {
            ready: () => setStatus('ready'),
            telemetry: (t) => listeners.current.forEach((l) => l(t)),
            garage: setGarage,
            parking: setParking,
          },
        })
      } catch (error) {
        console.error('The 3D scene could not start.', error)
        if (!cancelled) setStatus('off')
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
  }, [])

  const onTelemetry = useCallback((l: (t: Telemetry) => void) => {
    listeners.current.add(l)
    return () => { listeners.current.delete(l) }
  }, [])

  /** Runs a command on the engine, if it is there. */
  const drive = useCallback((command: (engine: Engine) => void) => {
    if (engine.current) command(engine.current)
  }, [])

  return { canvas, scene: { status, garage, parking, onTelemetry, drive } }
}
export type Scene = ReturnType<typeof useEngine>['scene']
