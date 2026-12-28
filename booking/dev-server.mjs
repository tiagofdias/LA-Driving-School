// Runs Code.gs on this computer, so the form can be tried without a Google account. Nothing is stored or emailed.
import { createServer } from 'node:http'
import { loadBooking } from './fake-google.mjs'

const booking = loadBooking(), answers = new Map()
createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  const url = new URL(req.url, 'http://localhost:8787')
  if (req.method === 'POST') {
    let body = ''
    for await (const chunk of req) body += chunk
    const before = booking.mails.length, answer = booking.post(body), key = String(answers.size)
    console.log(answer, ...booking.mails.slice(before).map((m) => `\nEmail to ${m.to}\n${m.subject}\n\n${m.body}\n`))
    // Google answers with a redirect to a second address, so this does too.
    answers.set(key, JSON.stringify(answer))
    res.writeHead(302, { Location: `/answer?key=${key}` }).end()
  } else if (req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json')
    res.end(answers.get(url.searchParams.get('key')) ?? 'Booking is running.')
  } else {
    // Google does not answer preflight requests either.
    res.writeHead(405).end()
  }
}).listen(8787, () => console.log('Booking runs on http://localhost:8787. Start the site with VITE_BOOKING_URL=http://localhost:8787 npm run dev'))
