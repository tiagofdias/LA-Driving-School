/**
 * Paints the big signs that need too much time to be painted while somebody drives.
 *
 *   npm i --no-save playwright && node scripts/build-paint.mjs public/textures
 *
 * Overpass and Rye have the Open Font License.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)('playwright')
const [, , out] = process.argv, font = (name, pack, file, weight) => `@font-face{font-family:${name};font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(`node_modules/${pack}/files/${file}.woff2`).toString('base64')})}`
const css = font('Overpass', '@fontsource-variable/overpass', 'overpass-latin-wght-normal', '100 900') + font('Rye', '@fontsource/rye', 'rye-latin-400-normal', 400)

/** Runs in the page. */
function paint() {
  const FONT = 'Overpass, sans-serif', done = {}
  const canvas = (w, h, draw) => { const el = document.createElement('canvas'); el.width = w; el.height = h; draw(el.getContext('2d')); return el }
  const seeded = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const fitText = (c, text, x, y, width, size, weight) => {
    do c.font = `${weight} ${size}px ${FONT}`
    while (c.measureText(text).width > width && (size -= 2) > 10)
    c.fillText(text, x, y)
  }
  /* The names in light in 2085 */
  {
    const SIGNS = [
      ['LA FLYING SCHOOL', '#ffd21f'], ['NOODLES', '#ff3d6e'], ['HOTEL MARS', '#41c8ff'], ['ROBOT BAR', '#b06bff'], ['HOVER REPAIR', '#4dffb8'], ['OXYGEN', '#7fe3ff'],
      ['SKY PARKING', '#ff8a2b'], ['MEMORIES', '#ff5cc8'], ['ZERO G GYM', '#5affd2'], ['MOON FLIGHTS', '#8fb4ff'], ['CLONE CLINIC', '#ff4a4a'], ['REAL COFFEE', '#ffb65c'],
      ['USED ROBOTS', '#62ff8a'], ['DREAMS', '#d07bff'], ['24 HOURS', '#ff6a3d'], ['VINYL', '#ffe066'],
    ]
    done.neon = canvas(2048, 2048, (c) => {
      c.fillStyle = '#000'
      c.fillRect(0, 0, 2048, 2048)
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      const glowing = (text, x, y, hue, size, wide) => {
        do c.font = `700 ${size}px ${FONT}`
        while (c.measureText(text).width > wide && (size -= 2) > 8)
        c.shadowColor = hue
        c.strokeStyle = hue
        for (const [blur, w] of [[34, 7], [16, 6]]) { c.shadowBlur = blur; c.lineWidth = w; c.strokeText(text, x, y) }
        c.shadowBlur = 0
        c.lineWidth = 2.4
        c.strokeStyle = '#ffffff'
        c.strokeText(text, x, y)
      }
      SIGNS.forEach(([text, hue], i) => {
        glowing(text, 512, i * 128 + 66, hue, 92, 900)
        const x = 1024 + (i % 8) * 128 + 64, y0 = Math.floor(i / 8) * 1024, letters = [...text.replace(/^LA /, '').slice(0, 13)], step = Math.min(118, 940 / letters.length)
        letters.forEach((l, k) => { if (l !== ' ') glowing(l, x, y0 + 512 + (k - (letters.length - 1) / 2) * step, hue, Math.min(96, step * 0.95), 100) })
      })
    }).toDataURL('image/webp', 0.92)
  }
  /* The boards in the old west, in the order of `name` in west.ts */
  {
    const SIGNS = [
      ['Saloon', '#6d1f16', '#f0d9a0', 'Whiskey · Beer · Billiards'], ['Sheriff', '#e4d6b4', '#2a1a10'], ['Bank of Los Angeles', '#1f3a30', '#e8cf8c'], ['Grand Hotel', '#efe2c4', '#5a1d14', 'Rooms and baths'],
      ['General Store', '#22384a', '#f1dfb2', 'Dry goods · Hardware · Boots'], ['LA Riding School', '#f2c230', '#20140c', 'Since 1879 · Your horse has two reins too'], ['Blacksmith', '#2b2522', '#e0a95a'], ['Livery Stable', '#7a2c1b', '#f0dcae', 'Horses for hire'],
      ['Barber', '#eadfca', '#1d4664', 'Teeth pulled, no waiting'], ['Undertaker', '#1c1a19', '#d8cfb8'], ['Assay Office', '#dcc79a', '#3a2413'], ['Telegraph', '#273d2c', '#ecdca8', 'Your message in a day'],
    ]
    const ROW = 128, ACROSS = 1024
    const rand = seeded(7)
    done['west-signs'] = canvas(ACROSS, ROW * 16, (c) => {
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        SIGNS.forEach(([text, back, ink, small], i) => {
          const y = i * ROW
          c.fillStyle = back
          c.fillRect(0, y, ACROSS, ROW)
          c.strokeStyle = ink
          c.lineWidth = 4
          c.strokeRect(12, y + 12, ACROSS - 24, ROW - 24)
          c.fillStyle = ink
          let size = small ? 62 : 80
          do c.font = `${size}px Rye, serif`
          while (c.measureText(text).width > ACROSS - 90 && (size -= 2) > 10)
          c.fillText(text, ACROSS / 2, y + (small ? 50 : 68))
          if (small) { c.font = '27px Rye, serif'; c.fillText(small, ACROSS / 2, y + 95) }
          // Boards and scratches
          for (let k = 1; k < 4; k++) { c.fillStyle = 'rgba(20,10,4,.35)'; c.fillRect(0, y + k * 32, ACROSS, 1.5) }
          c.fillStyle = 'rgba(150,110,70,.5)'
          for (let k = 0; k < 170; k++) c.fillRect(rand() * ACROSS, y + rand() * ROW, 4 + rand() * 34, 1 + rand() * 1.6)
        })
        const y = 12 * ROW
        c.fillStyle = '#d9b98a'
        c.fillRect(0, y, ACROSS, ROW * 4)
        c.fillStyle = '#2b1a0f'
        c.font = '84px Rye, serif'
        c.fillText('Welcome to', ACROSS / 2, y + 78)
        c.font = '128px Rye, serif'
        c.fillText('Los Angeles', ACROSS / 2, y + 208)
        c.font = '58px Rye, serif'
        c.fillText('Population 11,183. Now 11,185.', ACROSS / 2, y + 330)
        c.fillText('No horseless carriages', ACROSS / 2, y + 420)
        c.fillStyle = 'rgba(90,55,25,.45)'
        for (let k = 0; k < 900; k++) c.fillRect(rand() * ACROSS, y + rand() * 512, 6 + rand() * 60, 1 + rand() * 2)
      }).toDataURL('image/webp', 0.92)
  }
  /* The slopes of the river */
  const words = (w, h, draw) => canvas(w, h, (c) => { c.textAlign = 'center'; draw(c) }).toDataURL('image/webp', 0.95)
  done['river-name'] = words(2048, 512, (c) => { c.lineJoin = 'round'; c.lineWidth = 34; c.strokeStyle = '#13265c'; c.font = '900 400px Overpass, sans-serif'; c.strokeText('LA RIVER', 1024, 400, 1900); const f = c.createLinearGradient(0, 60, 0, 440); f.addColorStop(0, '#ffcf3f'); f.addColorStop(0.55, '#ff7a3c'); f.addColorStop(1, '#d63b6b'); c.fillStyle = f; c.fillText('LA RIVER', 1024, 400, 1900) })
  done['river-rise'] = words(1300, 400, (c) => { c.fillStyle = '#f1ede2'; fitText(c, 'WATER MAY RISE', 650, 170, 1240, 170, 900); fitText(c, 'WITHOUT WARNING', 650, 330, 1240, 150, 900) })
  done['river-told'] = words(1000, 300, (c) => { c.fillStyle = '#f1ede2'; fitText(c, 'TOLD YOU', 500, 215, 900, 230, 900) })
  return done
}

const browser = await chromium.launch(), page = await browser.newPage()
await page.setContent(`<style>${css}</style>`)
await page.evaluate(() => Promise.all(['700 90px Overpass', '900 90px Overpass', '80px Rye'].map((f) => document.fonts.load(f, 'Aa'))))
for (const [name, url] of Object.entries(await page.evaluate(paint))) { writeFileSync(`${out}/${name}.webp`, Buffer.from(url.split(',')[1], 'base64')); console.log(name) }
await browser.close()
