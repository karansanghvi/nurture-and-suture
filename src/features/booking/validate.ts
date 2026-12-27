import { getDoctorOption, getPurpose } from './bookingOptions'
import { clinicToday, parseIsoDate } from './dates'
import { availableSlots, isClinicDay } from './slots'
import type { BookingErrors, BookingValues } from './types'

/*
 * Checks the Contact form before it opens WhatsApp. The messages are shown to patients
 * next to the field, so they say what to do, not what went wrong in code terms.
 */

/**
 * An Indian mobile number as its 10 digits, e.g. '+91 98200-12345' → '9820012345',
 * or undefined if it isn't one. Accepts spaces and dashes, and a +91, 91 or 0 in front.
 */
export function normalisePhone(raw: string): string | undefined {
  const compact = raw.replace(/[\s-]/g, '')
  // Optional prefix (+91, 0, or 91 when ten digits follow), then a 10-digit number starting 6–9.
  const match = /^(?:\+91|91(?=\d{10}$)|0)?([6-9]\d{9})$/.exec(compact)
  return match?.[1]
}

/** '9820012345' → '+91 98200 12345' (for the WhatsApp message). */
export function formatPhone(digits: string): string {
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
}

function phoneError(raw: string): string | undefined {
  if (raw.trim() === '') return 'Please enter your mobile number so the clinic can call you back'
  if (normalisePhone(raw)) return undefined
  // Explain the most likely mistake: right length, but not a mobile number.
  const digits = raw.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '')
  if (/^\d{10}$/.test(digits)) return 'Indian mobile numbers start with 6, 7, 8 or 9'
  return 'Please enter a 10-digit mobile number'
}

// Deliberately loose: something@something.something. The clinic only uses it to reply.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Returns a message for every field with a problem ({} = all good).
 * `now` is passed in (rather than read here) so "today" can be tested.
 */
export function validate(values: BookingValues, now: Date): BookingErrors {
  const errors: BookingErrors = {}

  const name = values.name.trim()
  if (name === '') errors.name = 'Please enter your name'
  else if (name.length < 2) errors.name = 'Please enter your full name'

  const phone = phoneError(values.phone)
  if (phone) errors.phone = phone

  const email = values.email.trim()
  if (email !== '' && !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please check your email address (or leave it blank)'
  }

  if (!getDoctorOption(values.doctor)) errors.doctor = 'Please choose a doctor, or "Not sure yet"'
  if (!getPurpose(values.purpose)) errors.purpose = 'Please choose the reason for your visit'

  // Date, then time: the time is only checked once the date is fine.
  const today = clinicToday(now)
  if (values.date === '') errors.date = 'Please choose a date'
  else if (!parseIsoDate(values.date)) errors.date = 'Please choose a valid date'
  else if (values.date < today) errors.date = 'Please choose today or a later date'
  else if (!isClinicDay(values.date)) errors.date = 'The clinic is closed on Sundays. Please choose another day'

  if (!errors.date) {
    const slots = availableSlots(values.date, now)
    if (slots.length === 0) {
      // Only possible for today, once the last slot has started.
      errors.date = "Today's clinic hours are over. Please choose another day"
    } else if (values.time === '') {
      errors.time = 'Please choose a time'
    } else if (!slots.some((slot) => slot.value === values.time)) {
      errors.time = 'That time has passed. Please choose a later time'
    }
  } else if (values.time === '') {
    errors.time = 'Please choose a time'
  }

  return errors
}
