import { Texture } from 'three'
import type { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import type { Opened, Order } from './pictures.worker'

const open = new Map<number, { done(tiles: ImageBitmap[]): void; fail(why: Error): void }>()
let workers: Worker[] | undefined, id = 0

function start() {
  return Array.from({ length: 2 }, () => {
    const w = new Worker(new URL('./pictures.worker.ts', import.meta.url), { type: 'module' })
    w.onmessage = ({ data }: MessageEvent<Opened>) => {
      const job = open.get(data.id)!
      open.delete(data.id)
      if (data.tiles) job.done(data.tiles)
      else job.fail(new Error('A picture could not be opened.'))
    }
    w.onerror = () => { for (const job of open.values()) job.fail(new Error('Pictures cannot be opened.')); open.clear() }
    return w
  })
}
/** Opens a picture away from the game, in one piece or as tiles, row by row. The bytes are gone afterwards. */
export function tiles(bytes: ArrayBuffer, type: string, across = 1, flip = false, most?: number) {
  workers ??= start()
  const order: Order = { id: ++id, bytes, type, flip, across, most }
  return new Promise<ImageBitmap[]>((done, fail) => {
    open.set(order.id, { done, fail })
    workers![order.id % workers!.length].postMessage(order, [bytes])
  })
}
export const picture = async (bytes: ArrayBuffer, type: string, flip = false, most?: number) => (await tiles(bytes, type, 1, flip, most))[0]

/** What this needs from the parser of three.js. */
interface Parser {
  json: { images: { bufferView?: number; mimeType?: string; name?: string }[] }
  sourceCache: Record<number, Promise<Texture> | undefined>
  getDependency(kind: 'bufferView', index: number): Promise<ArrayBuffer>
  loadImageSource(index: number, loader: unknown): Promise<Texture>
}
/** The pictures inside a model file. Three.js makes an address for each and opens them all at once, which can take a fifth of a second. Pictures wider than `most` are made smaller, also away from the game. */
export function picturesOf(loader: GLTFLoader, most?: number) {
  return loader.register((p) => {
    const parser = p as unknown as Parser, usual = parser.loadImageSource.bind(parser)
    parser.loadImageSource = (index, other) => {
      const { bufferView, mimeType = 'image/webp' } = parser.json.images[index]
      if (bufferView === undefined || parser.sourceCache[index]) return usual(index, other)
      return parser.sourceCache[index] = parser.getDependency('bufferView', bufferView).then((bytes) => picture(bytes, mimeType, false, most)).then((image) => {
        const t = new Texture(image)
        t.needsUpdate = true
        t.userData.mimeType = mimeType
        return t
      })
    }
    return { name: 'LA_pictures' }
  })
}
