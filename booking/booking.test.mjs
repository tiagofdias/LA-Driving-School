import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { test } from 'node:test'
import { loadBooking } from './fake-google.mjs'

const inDays = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10)
const request = (change) => ({ id: randomUUID(), plan: 'car', date: inDays(3), first: 'Ana', last: 'Reyes', phone: '(323) 555-0142', email: 'ana@example.com', ...change })

test('a request becomes a row and an email the school can reply to', () => {
  const b = loadBooking(), r = request()
  assert.deepEqual(b.post(r), { ok: true })
  assert.equal(b.rows.length, 2)
  assert.deepEqual(b.rows[1].slice(1), ['Driver’s license', r.date, 'Ana', 'Reyes', '(323) 555-0142', 'ana@example.com', 'Yes', r.id])
  assert.equal(b.mails.length, 1)
  assert.equal(b.mails[0].to, 'school@example.com')
  assert.equal(b.mails[0].replyTo, 'ana@example.com')
  assert.match(b.mails[0].body, /\(323\) 555-0142/)
})

test('a retry with the same ID is accepted once', () => {
  const b = loadBooking(), r = request()
  b.post(r)
  assert.deepEqual(b.post(r), { ok: true })
  assert.equal(b.rows.length, 2)
  assert.equal(b.mails.length, 1)
})

test('a request is kept when the email fails', () => {
  const b = loadBooking({ mailFails: true })
  assert.deepEqual(b.post(request()), { ok: true })
  assert.equal(b.rows[1][7], 'No')
})

test('email is optional', () => {
  const b = loadBooking()
  assert.equal(b.post(request({ email: '' })).ok, true)
  assert.equal('replyTo' in b.mails[0], false)
})

test('wrong or missing details are refused', () => {
  const b = loadBooking()
  const bad = [
    { id: '' }, { plan: 'boat' }, { plan: 'toString' }, { first: ' ' }, { last: 'x'.repeat(25) }, { phone: '555' }, { phone: 'call me on 3235550142' },
    { email: 'ana' }, { email: 'a@b.co,c@d.co' }, { email: `${'x'.repeat(100)}@b.co` }, { date: '' }, { date: '2027-02-31' }, { date: inDays(-3) }, { date: inDays(500) },
  ]
  for (const change of bad) assert.deepEqual(b.post(request(change)), { ok: false, error: 'invalid' }, JSON.stringify(change))
  assert.deepEqual(b.post('null'), { ok: false, error: 'invalid' })
  assert.deepEqual(b.post('not json'), { ok: false, error: 'failed' })
  assert.equal(b.rows.length, 0)
  assert.equal(b.mails.length, 0)
})

test('text cannot turn into a formula or an extra email line', () => {
  const b = loadBooking()
  b.post(request({ first: '=NOW()', last: 'A\r\nBcc: x@y.z', phone: '+1 323 555 0142' }))
  assert.deepEqual(b.rows[1].slice(3, 6), ["'=NOW()", 'A Bcc: x@y.z', "'+1 323 555 0142"])
  assert.doesNotMatch(b.mails[0].subject, /[\r\n]/)
})

test('a flood stops at the daily limit and opens again a day later', () => {
  const b = loadBooking()
  for (let i = 0; i < 300; i++) assert.equal(b.post(request()).ok, true)
  assert.deepEqual(b.post(request()), { ok: false, error: 'full' })
  b.rows[1][0] = new Date(Date.now() - 25 * 36e5)
  assert.equal(b.post(request()).ok, true)
})

test('setup prepares the sheet and sends a test email', () => {
  const b = loadBooking()
  b.setup()
  assert.equal(b.rows[0][0], 'Received')
  assert.equal(b.mails.length, 1)
})
