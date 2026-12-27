/*
 * Date helpers for the booking form. Dates are 'YYYY-MM-DD' strings (what <input type="date">
 * gives), and "today" / "now" are always the clinic's, in Mumbai, whatever the visitor's
 * own time zone is (someone booking from abroad still sees Mumbai's remaining slots).
 */

/** India Standard Time is UTC+5:30 all year (no daylight saving), so a fixed offset is exact. */
const IST_OFFSET_MINUTES = 5 * 60 + 30

/** The clinic's current date and time: date 'YYYY-MM-DD' and minutes since midnight. */
export function clinicNow(now: Date): { date: string; minutes: number } {
  // Shift the instant by +5:30, then read it with the UTC getters: that gives Mumbai's wall clock.
  const ist = new Date(now.getTime() + IST_OFFSET_MINUTES * 60_000)
  const date = [
    ist.getUTCFullYear(),
    String(ist.getUTCMonth() + 1).padStart(2, '0'),
    String(ist.getUTCDate()).padStart(2, '0'),
  ].join('-')
  return { date, minutes: ist.getUTCHours() * 60 + ist.getUTCMinutes() }
}

/** Today's date in Mumbai, 'YYYY-MM-DD' (e.g. for the date input's min). */
export function clinicToday(now: Date): string {
  return clinicNow(now).date
}

/**
 * Reads a 'YYYY-MM-DD' string. Returns undefined if it isn't one or isn't a real date
 * (e.g. '2027-02-30'). The result is midnight UTC on that day: use only its UTC getters.
 */
export function parseIsoDate(date: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  if (!match) return undefined
  const [year, month, day] = match.slice(1).map(Number)
  const parsed = new Date(Date.UTC(year, month - 1, day))
  // Date.UTC rolls 30 Feb over into March; if the parts changed, the date wasn't real.
  const real = parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day
  return real ? parsed : undefined
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const

/** '2027-01-11' → 'Mon, 11 Jan 2027'. Built by hand so it reads the same in every browser. */
export function formatReadableDate(date: string): string {
  const parsed = parseIsoDate(date)
  if (!parsed) return date
  return `${WEEKDAYS[parsed.getUTCDay()]}, ${parsed.getUTCDate()} ${MONTHS[parsed.getUTCMonth()]} ${parsed.getUTCFullYear()}`
}
