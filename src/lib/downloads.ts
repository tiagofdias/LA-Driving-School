import type { ParkingResult } from '../App'
import { SCHOOL } from '../content'

export interface CardDetails { name: string; plan: string; date: string; result: ParkingResult | null }

export const formatDay = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y) return 'Pick a date'
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export const describeResult = (r: ParkingResult | null) => (r ? `${r.time.toFixed(1)} s, ${r.bumps || 'no'} bump${r.bumps === 1 ? '' : 's'}` : 'Not tried yet')

function save(blob: Blob, name: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

/** Draws the learner card at print size and saves it as a PNG. */
export async function downloadCard({ name, plan, date, result }: CardDetails) {
  const W = 1600, H = 1000, u = W / 400
  const el = document.createElement('canvas')
  el.width = W
  el.height = H
  const c = el.getContext('2d')!
  const font = (weight: number, size: number) => { c.font = `${weight} ${size}px "Overpass Variable", sans-serif` }
  c.beginPath()
  c.roundRect(0, 0, W, H, 64)
  c.clip()
  const sky = c.createLinearGradient(0, 0, 0, H)
  for (const [k, v] of [[0, '#27336f'], [0.45, '#c9536f'], [0.8, '#ffae5c']] as const) sky.addColorStop(k, v)
  c.fillStyle = sky
  c.fillRect(0, 0, W, H)
  c.save()
  c.scale(u, u)
  for (const [fill, d] of [
    ['#ffdf9b', 'M246 150a46 46 0 1 0 92 0a46 46 0 1 0-92 0z'],
    ['#7a3a72', 'M0 190 60 158l52 18 70-46 66 40 58-26 94 42v64H0z'],
    ['#3c1f55', 'M0 214 90 188l86 20 92-26 132 30v38H0z'],
    ['#1c1233', 'm186 250 20-52h6l58 52z'],
    ['#ffc72c', 'm211 250-2-14h3l5 14zm-3-22-1-10h2l2 10z'],
  ]) { c.fillStyle = fill; c.fill(new Path2D(d)) }
  c.restore()
  const shade = c.createLinearGradient(0, H * 0.62, 0, H)
  shade.addColorStop(0, 'rgba(28,18,51,0)')
  shade.addColorStop(1, 'rgba(28,18,51,.75)')
  c.fillStyle = shade
  c.fillRect(0, 0, W, H)
  c.fillStyle = '#fff'
  font(800, 62)
  c.fillText(SCHOOL.name, 90, 140)
  font(600, 46)
  c.fillText('Learner card', 90, 204)
  let size = 150
  do { font(800, size); size -= 6 } while (c.measureText(name).width > W - 180)
  c.fillText(name, 90, 440)
  const facts = [['Learning', plan], ['First meeting', formatDay(date)], ['Parallel parking', describeResult(result)]]
  facts.forEach(([k, v], i) => {
    font(600, 38)
    c.fillText(k, 90 + i * 480, 850)
    font(800, 52)
    c.fillText(v, 90 + i * 480, 916)
  })
  const blob = await new Promise<Blob | null>((r) => el.toBlob(r, 'image/png'))
  if (blob) save(blob, 'la-driving-school-learner-card.png')
}

export function downloadCalendar(iso: string) {
  const day = iso.replaceAll('-', '')
  const [y, m, d] = iso.split('-').map(Number)
  const next = new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10).replaceAll('-', '')
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '')
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LA Driving School//Website//EN', 'BEGIN:VEVENT',
    `UID:${stamp}-${day}@la-driving-school`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${day}`, `DTEND;VALUE=DATE:${next}`,
    'SUMMARY:Meet my driving instructor', `LOCATION:${SCHOOL.address.join(', ').replaceAll(',', '\\,')}`,
    `DESCRIPTION:Call ${SCHOOL.phone} to confirm.`, 'END:VEVENT', 'END:VCALENDAR',
  ]
  save(new Blob([lines.join('\r\n')], { type: 'text/calendar' }), 'driving-lesson.ics')
}
