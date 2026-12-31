import { readFileSync } from 'node:fs'
import vm from 'node:vm'

/** Runs the real Code.gs with an in-memory stand-in for the Google services it uses. */
export function loadBooking({ mailFails = false } = {}) {
  const rows = [], mails = []
  const sheet = {
    getLastRow: () => rows.length,
    appendRow: (row) => { rows.push([...row]) },
    setFrozenRows() {},
    getRange: (row, col, height = 1) => ({
      getValue: () => rows[row - 1][col - 1],
      setValue: (v) => { rows[row - 1][col - 1] = v },
      createTextFinder: (text) => ({
        matchEntireCell: () => ({ findNext: () => rows.slice(row - 1, row - 1 + height).find((r) => r[col - 1] === text) ?? null }),
      }),
    }),
  }
  let made = false
  const book = { getUrl: () => 'https://docs.google.com/spreadsheets/d/example', getSheetByName: () => (made ? sheet : null), insertSheet: () => { made = true; return sheet } }
  const context = vm.createContext({
    console: { error() {} },
    SpreadsheetApp: { getActiveSpreadsheet: () => book, flush() {} },
    MailApp: { sendEmail: (m) => { if (mailFails) throw new Error('Service invoked too many times for one day: email.'); mails.push(m) } },
    Session: { getEffectiveUser: () => ({ getEmail: () => 'school@example.com' }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: 'application/json' }, createTextOutput: (text) => ({ text, setMimeType() { return this } }) },
    Utilities: {
      formatDate: (date, timeZone, format) => (format === 'yyyy-MM-dd'
        ? new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
        : new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date)),
    },
  })
  vm.runInContext(readFileSync(new URL('./Code.gs', import.meta.url), 'utf8'), context)
  return { rows, mails, setup: context.setup, post: (body) => JSON.parse(context.doPost({ postData: { contents: typeof body === 'string' ? body : JSON.stringify(body) } }).text) }
}
