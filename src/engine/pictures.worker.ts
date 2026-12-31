/** Opens pictures on another processor core. In the game itself dozens of them at once would hold everything up. */
export interface Order { id: number; bytes: ArrayBuffer; type: string; flip: boolean; /** Cut into this many tiles across and down. */ across: number; /** Pictures wider than this are made smaller. */ most?: number }
export interface Opened { id: number; tiles?: ImageBitmap[] }

const RAW = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' } as const
const reply = (message: Opened, move: Transferable[] = []) => (self as unknown as Worker).postMessage(message, move)

let line = Promise.resolve()
onmessage = ({ data: { id, bytes, type, flip, across, most } }: MessageEvent<Order>) => {
  line = line.then(async () => {
    try {
      let whole = await createImageBitmap(new Blob([bytes], { type }), { ...RAW, imageOrientation: flip ? 'flipY' : 'from-image' })
      if (most && whole.width > most) {
        const small = await createImageBitmap(whole, { ...RAW, resizeWidth: most, resizeHeight: Math.round((whole.height * most) / whole.width), resizeQuality: 'medium' })
        whole.close()
        whole = small
      }
      if (across === 1) return reply({ id, tiles: [whole] }, [whole])
      const n = whole.width / across
      const tiles = await Promise.all(Array.from({ length: across * across }, (_, i) => createImageBitmap(whole, (i % across) * n, Math.floor(i / across) * n, n, n, RAW)))
      whole.close()
      reply({ id, tiles }, tiles)
    } catch { reply({ id }) }
  })
}
