import type { PlanId } from '../content'

export interface BookingRequest { plan: PlanId; date: string; first: string; last: string; phone: string; email: string }

const URL: string = import.meta.env.VITE_BOOKING_URL ?? ''
/** False until the school has set up the script in /booking. */
export const canBook = URL !== ''

let last = { details: '', id: '' }

/** Resolves once the school has the request, and throws if that is not certain. */
export async function sendBooking(request: BookingRequest) {
  // Retrying the same details keeps the ID, so the school does not get the request twice.
  const details = JSON.stringify(request)
  if (last.details !== details) last = { details, id: crypto.randomUUID() }
  // A plain text body avoids a CORS preflight, which Apps Script cannot answer.
  const response = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...request, id: last.id }),
    signal: AbortSignal.timeout(30000),
  })
  const answer = await response.json() as { ok: boolean; error?: string }
  if (!answer.ok) throw new Error(answer.error)
}
