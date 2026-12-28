import { CLINIC, DOCTORS, NOT_SURE_ROUTE } from '../../data/clinic'
import { doctorForCategory, getService } from '../../data/services'
import { getDoctorOption, getPurpose, NOT_SURE } from './bookingOptions'
import { formatReadableDate } from './dates'
import { MORNING_SLOTS } from './slots'
import type { BookingValues } from './types'
import { formatPhone, normalisePhone } from './validate'

/*
 * Sending a booking request: the form opens WhatsApp on the patient's phone with a
 * ready-written message to the chosen doctor's number. Nothing is sent to or stored on
 * a server. Call these only after validate() has found no errors.
 */

/**
 * The title of the service the booking came from, e.g. 'Hernia Repair', or undefined.
 * Left out once it no longer fits: when the patient switched to the other doctor
 * (a hernia repair sent to the paediatrician) or to a health-talk invitation.
 * The form's "For: …" pill uses it too, so the pill and the message always agree.
 */
export function bookingServiceTitle(values: BookingValues): string | undefined {
  const service = getService(values.service)
  if (!service || values.purpose === 'health-talk') return undefined
  const otherDoctor = values.doctor !== NOT_SURE && values.doctor !== doctorForCategory(service.category).slug
  return otherDoctor ? undefined : service.title
}

/** The message the patient sends, one detail per line. */
export function buildBookingMessage(values: BookingValues): string {
  const doctor = getDoctorOption(values.doctor)?.label ?? values.doctor
  const purpose = getPurpose(values.purpose)
  const phone = normalisePhone(values.phone)
  const time = MORNING_SLOTS.find((slot) => slot.value === values.time)?.label ?? values.time
  const email = values.email.trim()
  const service = bookingServiceTitle(values)

  const greeting =
    purpose?.value === 'health-talk'
      ? `Hello, I'd like to invite a doctor from ${CLINIC.name} for a health talk.`
      : `Hello, I'd like to book an appointment at ${CLINIC.name}.`

  const lines = [
    greeting,
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${phone ? formatPhone(phone) : values.phone.trim()}`,
    ...(email ? [`Email: ${email}`] : []),
    `Doctor: ${doctor}`,
    // e.g. 'Purpose: Consultation (Hernia Repair)' when booked from a service page
    `Purpose: ${purpose?.label ?? values.purpose}${service ? ` (${service})` : ''}`,
    `Preferred date: ${formatReadableDate(values.date)}`,
    `Preferred time: ${time}`,
    '',
    'Please call me to confirm. Thank you!',
  ]
  return lines.join('\n')
}

// A WhatsApp number: country code + number, digits only (wa.me rejects '+', spaces and dashes).
const WHATSAPP_NUMBER = /^\d{10,15}$/

/** The WhatsApp number a request goes to: the chosen doctor's, or NOT_SURE_ROUTE's for "Not sure yet". */
function recipientNumber(doctorValue: string): string | undefined {
  const slug = doctorValue === NOT_SURE ? NOT_SURE_ROUTE : doctorValue
  const number = DOCTORS.find((doctor) => doctor.slug === slug)?.whatsapp
  return number && WHATSAPP_NUMBER.test(number) ? number : undefined
}

/**
 * The wa.me link that opens WhatsApp with the message ready to send, or null when the
 * recipient has no WhatsApp number set up yet (the form should then offer the phone number).
 */
export function bookingWhatsAppUrl(values: BookingValues): string | null {
  const number = recipientNumber(values.doctor)
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(buildBookingMessage(values))}`
}
