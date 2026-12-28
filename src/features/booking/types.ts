import type { PurposeValue } from './bookingOptions'

/*
 * The Contact form's values. Everything is a string, exactly as the form fields hold it
 * ('' = not filled in), so the form can use these values directly.
 */

export interface BookingValues {
  name: string
  /** As typed, e.g. '+91 98200 12345'; validate() checks it, normalisePhone() tidies it */
  phone: string
  /** Optional */
  email: string
  /** A DOCTOR_OPTIONS value: a doctor's slug or NOT_SURE; '' until chosen */
  doctor: string
  /** '' until chosen */
  purpose: PurposeValue | ''
  /** 'YYYY-MM-DD' (the value of an <input type="date">) */
  date: string
  /** A slot's value, 'HH:MM' in 24-hour time, e.g. '13:15' */
  time: string
  /**
   * The service the patient came from (a ServiceSlug, from ?service= on the URL), or ''.
   * Not a form field: it only adds the service's name to the WhatsApp message.
   */
  service: string
}

/** A blank form. */
export const EMPTY_BOOKING: BookingValues = {
  name: '',
  phone: '',
  email: '',
  doctor: '',
  purpose: '',
  date: '',
  time: '',
  service: '',
}

/** One message per field that has a problem; a field with no key is fine. */
export type BookingErrors = Partial<Record<keyof BookingValues, string>>
