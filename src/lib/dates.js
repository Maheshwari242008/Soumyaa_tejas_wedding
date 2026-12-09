const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const pad = (n) => String(n).padStart(2, '0')

export const monthName = (m) => MONTHS[m - 1]
export const hasYear = (w) => /^\d{4}$/.test(String(w.year || '').trim())
export const mainEvent = (w) => w.events.find((e) => e.id === w.mainEventId) || w.events[w.events.length - 1]

export function eventLabel(w, e) {
  const base = `${e.day} ${monthName(e.month)}`
  return hasYear(w) ? `${base} ${String(w.year).trim()}` : base
}

export function eventWeekday(w, e) {
  if (!hasYear(w)) return ''
  return new Date(Number(w.year), e.month - 1, e.day).toLocaleDateString('en-IN', { weekday: 'long' })
}

// ISO string for countdown purposes. Empty until the year is known.
export function eventISO(w, e) {
  if (!hasYear(w)) return ''
  const t = /^\d{2}:\d{2}$/.test(e.startTime || '') ? e.startTime : '00:00'
  return `${String(w.year).trim()}-${pad(e.month)}-${pad(e.day)}T${t}:00${w.timezoneOffset || '+05:30'}`
}

export function buildICS(w, e) {
  if (!hasYear(w)) return ''
  const y = String(w.year).trim()
  const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const place = [w.venue.name, w.venue.address].filter(Boolean).join(', ')
  let when
  if (/^\d{2}:\d{2}$/.test(e.startTime || '')) {
    const start = new Date(eventISO(w, e))
    when = `DTSTART:${stamp(start)}\nDTEND:${stamp(new Date(start.getTime() + 2 * 3600000))}`
  } else {
    const next = new Date(Date.UTC(Number(y), e.month - 1, e.day + 1))
    when = `DTSTART;VALUE=DATE:${y}${pad(e.month)}${pad(e.day)}\nDTEND;VALUE=DATE:${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`
  }
  return `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Tejas and Soumya//Invitation//EN\nBEGIN:VEVENT\nUID:${e.id}-${y}@tejas-soumya\nDTSTAMP:${stamp(new Date())}\n${when}\nSUMMARY:${e.name} – ${w.groom.name} & ${w.bride.name}\nLOCATION:${place}\nDESCRIPTION:With the blessings of our families.\nEND:VEVENT\nEND:VCALENDAR`
}
