/**
 * Paints the signs over the shops, and what is painted on the walls, into two pictures.
 *
 *   npm i --no-save playwright @fontsource/{pacifico,bebas-neue,oswald,playfair-display,lobster,righteous,alfa-slab-one,abril-fatface,anton,josefin-sans,limelight,yellowtail,kanit,dm-serif-display,bungee,rye}
 *   FONTS=node_modules/@fontsource node scripts/build-signs.mjs public/textures
 *
 * The names stand in the same order as NAMES in src/engine/buildings.ts. All fonts have the Open Font License.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)('playwright')
const [, , out] = process.argv, FONTS = process.env.FONTS ?? 'node_modules/@fontsource'
const FACES = { Pacifico: ['pacifico', 400], Bebas: ['bebas-neue', 400], Oswald: ['oswald', 600], Playfair: ['playfair-display', 700], Lobster: ['lobster', 400], Righteous: ['righteous', 400], Slab: ['alfa-slab-one', 400], Abril: ['abril-fatface', 400], Anton: ['anton', 400], Josefin: ['josefin-sans', 600], Limelight: ['limelight', 400], Yellowtail: ['yellowtail', 400], Kanit: ['kanit', 700], Serif: ['dm-serif-display', 400], Bungee: ['bungee', 400], Rye: ['rye', 400] }
const css = Object.entries(FACES).map(([name, [pack, w]]) => `@font-face{font-family:${name};src:url(data:font/woff2;base64,${readFileSync(`${FONTS}/${pack}/files/${pack}-latin-${w}-normal.woff2`).toString('base64')})}`).join('')

// name, font, size, board, ink, kind: box = a lit plastic box, letters = metal letters on a board, paint = painted by hand
const NAMES = [
  ['Tacos El Sol', 'Slab', 46, '#c9b48a', '#8d2418', 'paint'], ['Echo Records', 'Righteous', 48, '#1f2022', '#d9cfb8', 'letters'], ['Sunset Laundry', 'Yellowtail', 56, '#dfe0da', '#1f4f86', 'box'], ['PALM HARDWARE', 'Bebas', 60, '#31452f', '#e3d9bd', 'paint'],
  ['Luna Café', 'Serif', 50, '#22292b', '#d8c79c', 'letters'], ['Golden Donuts', 'Lobster', 54, '#ece6d6', '#a8482c', 'box'], ['MATEO’S BARBERS', 'Oswald', 42, '#2a1f1c', '#dccfb2', 'paint'], ['PACIFIC OPTICS', 'Josefin', 44, '#d6d7d4', '#1d3a4d', 'letters'],
  ['Vista Florist', 'Playfair', 48, '#39453b', '#e6decb', 'paint'], ['Rosa’s Bakery', 'Pacifico', 44, '#e4d6c0', '#6d2b25', 'paint'], ['SILVER LAKE BOOKS', 'Abril', 40, '#27343f', '#d9d2c0', 'letters'], ['Cali Smoothies', 'Kanit', 46, '#e8e8e2', '#4a7a35', 'box'],
  ['BOULEVARD SHOES', 'Limelight', 40, '#1c1a19', '#c9a55c', 'letters'], ['ANGEL CITY GYM', 'Anton', 48, '#17181a', '#d2d2ce', 'letters'], ['Fig & Olive', 'Serif', 52, '#4b4a35', '#e6dfc8', 'letters'], ['CORNER MARKET', 'Bungee', 40, '#d8d4c6', '#8f1f1a', 'box'],
  ['SEOUL KITCHEN', 'Oswald', 46, '#7a1f1b', '#eee4d0', 'box'], ['Melrose Vintage', 'Yellowtail', 54, '#c7b594', '#3c2a24', 'paint'], ['HANA SUSHI', 'Josefin', 50, '#1a1a1b', '#d8d0c0', 'letters'], ['UNION PHARMACY', 'Kanit', 42, '#e2e4e2', '#1c5f45', 'box'],
  ['ARTS DISTRICT COFFEE', 'Bebas', 54, '#2b2724', '#d7c9ab', 'letters'], ['SURF & SKATE', 'Slab', 42, '#3b6b78', '#ece5d2', 'paint'], ['La Brea Tailor', 'Playfair', 48, '#2b2430', '#cdb98a', 'letters'], ['NOOR GRILL', 'Righteous', 48, '#d9d0b8', '#8a3a18', 'box'],
  ['CANYON CYCLES', 'Anton', 46, '#b9a37b', '#2a2a28', 'paint'], ['Mirage Nails', 'Lobster', 52, '#e6dadb', '#8c2f56', 'box'], ['Westside Pets', 'Kanit', 46, '#d9dbd2', '#2f5b7a', 'box'], ['OLIVE DELI', 'Slab', 46, '#3d4a2c', '#e4dcc2', 'paint'],
  ['NEON ARCADE', 'Righteous', 48, '#18161d', '#c98aa6', 'letters'], ['Jazz Room', 'Limelight', 52, '#1b1719', '#cfa75f', 'letters'], ['CITY PHONES', 'Oswald', 48, '#dcdedb', '#a3201c', 'box'], ['GARDEN THAI', 'Abril', 44, '#26443a', '#e3d3a4', 'letters'],
]
const cell = ([name, font, size, board, ink, kind]) => `<div class="c ${kind}" style="background-color:${board}"><span style="font:${size}px ${font};color:${ink}">${name}</span><i></i></div>`
const noise = (f, a, id) => `<svg width="0" height="0" style="position:absolute"><filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 ${a[0]} 0 0 0 0 ${a[1]} 0 0 0 0 ${a[2]} 0 0 0 ${a[3]} ${a[4]}"/></filter></svg>`
const signs = `<style>${css}
body{margin:0;width:2048px;display:grid;grid-template-columns:repeat(4,512px)}
.c{position:relative;height:86px;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:inset 0 0 0 3px rgba(0,0,0,.45),inset 0 5px 3px rgba(255,255,255,.18),inset 0 -6px 6px rgba(0,0,0,.3)}
span{white-space:nowrap;line-height:1;padding-top:2px}
.letters span{text-shadow:0 1px 0 rgba(0,0,0,.6),2px 4px 3px rgba(0,0,0,.7),4px 8px 6px rgba(0,0,0,.35)}
.box{background-image:radial-gradient(ellipse at 50% 50%,rgba(255,255,255,.2),rgba(0,0,0,.18));box-shadow:inset 0 0 0 5px #4a4845,inset 0 0 0 6px #1d1c1b,inset 0 0 12px rgba(0,0,0,.35)}
i{position:absolute;inset:0;filter:url(#dirt)}
.paint i{filter:url(#wear)}
</style>${noise('.012 .05', [0.1, 0.08, 0.06, 0.8, -0.3], 'dirt')}${noise('.05 .3', [0.42, 0.38, 0.32, 1.5, -0.78], 'wear')}${NAMES.map(cell).join('')}`

const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 2048, height: 688 } })
/** Lossy, but small. The browser packs it itself. */
const save = async (html, w, h, name, clear, quality) => {
  await page.setViewportSize({ width: w, height: h })
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  const png = (await page.screenshot({ omitBackground: clear })).toString('base64')
  const webp = await page.evaluate(async ([data, q]) => { const i = new Image(); i.src = `data:image/png;base64,${data}`; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', q).split(',')[1] }, [png, quality])
  writeFileSync(`${out}/${name}.webp`, Buffer.from(webp, 'base64'))
  console.log(name, Math.round(webp.length * 0.75 / 1000), 'kB')
}
await save(signs, 2048, 688, 'signs', false, 0.86)

// Advertisements from the twenties, faded to almost nothing, and the tall neon signs of old hotels
const ghost = (html, bg) => `<div class="g" style="background:${bg}">${html}<u></u></div>`
const tall = (word, font, size, board, ink) => `<div class="t" style="background:${board}"><b style="font:${size}px ${font};color:${ink}">${[...word].map((l) => `<em>${l}</em>`).join('')}</b><i></i></div>`
await save(`<style>${css}
body{margin:0;width:2048px;height:1024px;background:transparent}
.g{position:absolute;width:768px;height:512px;color:#e9e0cc;text-align:center;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.g:nth-of-type(2n){left:768px}.g:nth-of-type(n+3){top:512px}
.g>*{line-height:1.02;margin:0}
.t{position:absolute;top:0;width:128px;height:1024px;overflow:hidden;box-shadow:inset 0 0 0 5px #6b665c,inset 0 0 0 8px #171514}
.t b{display:flex;flex-direction:column;height:100%;justify-content:space-evenly;align-items:center;padding:14px 0;box-sizing:border-box}
.t em{font-style:normal;line-height:.95;text-shadow:0 0 3px rgba(255,255,255,.35),2px 3px 2px rgba(0,0,0,.6)}
i{position:absolute;inset:0;filter:url(#dirt)}
</style>${noise('.012 .02', [0.1, 0.08, 0.06, 1.3, -0.4], 'dirt')}
${ghost('<p style="font:64px Oswald">GOLDEN STATE</p><p style="font:102px Slab">FURNITURE</p><p style="font:52px Playfair">Easy terms since 1919</p>', 'rgba(38,48,60,.75)')}
${ghost('<p style="font:110px Limelight">HOTEL</p><p style="font:92px Abril">BROADWAY</p><p style="font:50px Oswald">200 ROOMS WITH BATH</p>', 'rgba(74,34,26,.7)')}
${ghost('<p style="font:120px Pacifico;line-height:1.3">Sunset</p><p style="font:92px Bebas">LAUNDRY &amp; DYE WORKS</p><p style="font:44px Josefin">We call for and deliver</p>', 'rgba(50,58,44,.7)')}
${ghost('<p style="font:78px Rye">PALM</p><p style="font:112px Anton">HARDWARE CO.</p><p style="font:46px Oswald">PAINTS · TOOLS · ROPE</p>', 'rgba(28,28,30,.72)')}
${[['HOTEL', 'Limelight', 150, '#4a1b17', '#e8d9b0'], ['THEATRE', 'Limelight', 118, '#1f2c3a', '#e6c777'], ['LOANS', 'Anton', 150, '#7a5a1e', '#efe6cf'], ['PARKING', 'Oswald', 112, '#22332b', '#e9e3d2']].map((t, i) => tall(...t).replace('class="t"', 'class="t"').replace('style="', `style="left:${1536 + i * 128}px;`)).join('')}`, 2048, 1024, 'paint', true, 0.8)
await browser.close()
