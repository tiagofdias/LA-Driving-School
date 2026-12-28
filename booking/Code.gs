/**
 * Takes booking requests from the website, adds each one to the "Bookings" sheet and emails the school.
 * It runs in Google Apps Script, inside the spreadsheet that holds the requests. README.md has the setup.
 */

/** Who gets the emails. Leave it empty to use the Google account that owns this script. Separate several with commas. */
const SEND_TO = ''

const TIME_ZONE = 'America/Los_Angeles'
const COLUMNS = ['Received', 'License', 'First meeting', 'First name', 'Last name', 'Phone', 'Email', 'School emailed', 'Request ID']
const PLANS = { motorcycle: 'Motorcycle', car: 'Driver’s license', commercial: 'Commercial' }
/** Anyone can find the address of a public form, so a flood stops here instead of filling the sheet. */
const MOST_PER_DAY = 300
const DAY = 864e5

/** Run this once from the editor. Google asks for permission, the sheet is prepared and a test email arrives. */
function setup() {
  bookingSheet()
  MailApp.sendEmail({ to: recipient(), subject: 'Booking emails work', body: 'Requests from the website will arrive at this address.' })
}

/** Open the web app address in a browser to see whether it is up. */
function doGet() {
  return ContentService.createTextOutput('Booking is running.')
}

function doPost(e) {
  try {
    return reply(book(JSON.parse(e.postData.contents)))
  } catch (error) {
    console.error(error)
    return reply({ ok: false, error: 'failed' })
  }
}

function book(input) {
  const request = read(input)
  if (!request) return { ok: false, error: 'invalid' }

  const lock = LockService.getScriptLock()
  if (!lock.tryLock(15000)) return { ok: false, error: 'busy' }
  try {
    const sheet = bookingSheet()
    const last = sheet.getLastRow()
    // The site sends the same ID again when a visitor retries, so one request never becomes two rows.
    if (last > 1 && sheet.getRange(2, COLUMNS.length, last - 1, 1).createTextFinder(request.id).matchEntireCell(true).findNext()) return { ok: true }
    if (last > MOST_PER_DAY) {
      const received = sheet.getRange(last - MOST_PER_DAY + 1, 1).getValue()
      if (Date.now() - new Date(received).getTime() < DAY) return { ok: false, error: 'full' }
    }

    sheet.appendRow([new Date(), PLANS[request.plan], request.date, ...[request.first, request.last, request.phone, request.email].map(asText), 'No', request.id])
    SpreadsheetApp.flush()
    // The request is safe in the sheet by now. A failed email must not tell the visitor that it was lost.
    try {
      email(request)
      sheet.getRange(last + 1, COLUMNS.indexOf('School emailed') + 1).setValue('Yes')
    } catch (error) {
      console.error(error)
    }
    return { ok: true }
  } finally {
    lock.releaseLock()
  }
}

/** Returns the cleaned request, or null if something is missing or wrong. The website shows the friendly messages. */
function read(input) {
  const text = (key, most) => {
    const value = String((input && input[key]) || '').replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim()
    return value.length <= most ? value : ''
  }
  const r = {
    id: text('id', 36), plan: text('plan', 20), date: text('date', 10),
    first: text('first', 24), last: text('last', 24), phone: text('phone', 30), email: text('email', 100),
  }
  const digits = r.phone.replace(/\D/g, '').length
  const day = (offset) => Utilities.formatDate(new Date(Date.now() + offset * DAY), TIME_ZONE, 'yyyy-MM-dd')
  const valid = /^[0-9a-f-]{36}$/.test(r.id)
    && Object.keys(PLANS).includes(r.plan)
    && r.first && r.last
    && /^\+?[\d\s().-]+$/.test(r.phone) && digits >= 10 && digits <= 15
    && (input.email ? /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(r.email) : true)
    // One day of slack, because "today" depends on where the visitor is.
    && isDate(r.date) && r.date >= day(-1) && r.date <= day(367)
  return valid ? r : null
}

function isDate(text) {
  const date = new Date(text + 'T00:00:00Z')
  return /^\d{4}-\d\d-\d\d$/.test(text) && !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text
}

/** Sheets would run a name such as "=IMPORTXML(...)" as a formula, and drop the + of a phone number. */
function asText(value) {
  return /^[=+\-@']/.test(value) ? "'" + value : value
}

function email(r) {
  const [y, m, d] = r.date.split('-').map(Number)
  const day = Utilities.formatDate(new Date(Date.UTC(y, m - 1, d, 12)), 'UTC', 'EEEE, MMMM d, yyyy')
  const message = {
    to: recipient(),
    subject: `New booking request: ${r.first} ${r.last}, ${day}`,
    body: [
      `${r.first} ${r.last} wants to meet an instructor.`, '',
      `First meeting: ${day}`,
      `License: ${PLANS[r.plan]}`,
      `Phone: ${r.phone}`,
      `Email: ${r.email || 'not given'}`, '',
      'The website told them that you will call to confirm.', '',
      `All requests: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}`,
    ].join('\n'),
  }
  if (r.email) message.replyTo = r.email
  MailApp.sendEmail(message)
}

function recipient() {
  return SEND_TO || Session.getEffectiveUser().getEmail()
}

function bookingSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet()
  const sheet = book.getSheetByName('Bookings') || book.insertSheet('Bookings')
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS)
    sheet.setFrozenRows(1)
  }
  return sheet
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON)
}
