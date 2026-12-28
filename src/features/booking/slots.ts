import { CLINIC_HOURS, formatClockTime } from '../../data/clinic'
import { clinicNow, parseIsoDate } from './dates'

/*
 * Preferred-time slots for the booking form. There's no booking system behind them:
 * a slot is the patient's preferred time, and the clinic calls back to confirm.
 */

/** Minutes between slots. */
const SLOT_STEP = 15

export interface Slot {
  /** 24-hour 'HH:MM', e.g. '13:15' (stored in the form) */
  value: string
  /** e.g. '1:15 pm' (shown to the patient) */
  label: string
  /** Minutes since midnight, for comparing with the time now */
  minutes: number
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

function toTimeValue(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

/**
 * Every morning slot, from opening to the last start time that still fits before closing
 * (10:30 am … 1:15 pm with hours of 10:30–13:30: 12 slots).
 */
export const MORNING_SLOTS: readonly Slot[] = (() => {
  const slots: Slot[] = []
  const close = toMinutes(CLINIC_HOURS.morning.close)
  for (let start = toMinutes(CLINIC_HOURS.morning.open); start + SLOT_STEP <= close; start += SLOT_STEP) {
    const value = toTimeValue(start)
    slots.push({ value, label: formatClockTime(value), minutes: start })
  }
  return slots
})()

/** True if the clinic's morning session runs on this 'YYYY-MM-DD' date (false on Sundays and for invalid dates). */
export function isClinicDay(date: string): boolean {
  const parsed = parseIsoDate(date)
  return parsed !== undefined && (CLINIC_HOURS.openDays as readonly number[]).includes(parsed.getUTCDay())
}

/**
 * The slots a patient can still pick on this date, judged by the clinic's clock in Mumbai:
 * - none for a past date, an invalid date or a day the clinic is closed;
 * - today: only slots that haven't started yet (at 11:05, 11:15 onwards);
 * - a later date: all of them.
 */
export function availableSlots(date: string, now: Date): readonly Slot[] {
  if (!isClinicDay(date)) return []
  const today = clinicNow(now)
  // 'YYYY-MM-DD' strings sort the same way as the dates they stand for.
  if (date < today.date) return []
  if (date > today.date) return MORNING_SLOTS
  return MORNING_SLOTS.filter((slot) => slot.minutes > today.minutes)
}

/**
 * The slot chips the form shows for a date: today's remaining slots when the date is
 * today (and the clinic is open), otherwise all of them. With no date, a past date or a
 * Sunday the patient still sees every time; the date's own error explains the problem.
 */
export function slotChoices(date: string, now: Date): readonly Slot[] {
  return date === clinicNow(now).date && isClinicDay(date) ? availableSlots(date, now) : MORNING_SLOTS
}
