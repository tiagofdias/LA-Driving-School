/** Who can be met in the first seconds. Everyone else arrives while the visitor reads the headline. */
export const FIRST_CAST = ['examiner', 'm2', 'w1', 'm1'] as const
const TEXTURES = ['noise', 'asphalt', 'concrete', 'frond', 'signs']
const MODELS = ['trees', 'traffic', 'centenario', 'people/clips', ...FIRST_CAST.map((r) => `people/${r}`)]

/** Asks for the first files together with the engine's code, not after it. */
export function preload(base: string) {
  const add = (href: string, as: string) => {
    const link = Object.assign(document.createElement('link'), { rel: 'preload', href, as, crossOrigin: 'anonymous' })
    document.head.append(link)
  }
  for (const m of MODELS) add(`${base}models/${m}.glb`, 'fetch')
  for (const f of ['color', 'shape']) add(`${base}textures/facade-${f}-small.webp`, 'fetch')
  add(`${base}models/relief.bin`, 'fetch')
  for (const t of TEXTURES) add(`${base}textures/${t}.webp`, 'image')
}
