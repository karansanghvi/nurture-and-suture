import { doctorForCategory, getService } from '../../data/services'
import { getDoctorOption, NOT_SURE, type PurposeValue } from './bookingOptions'
import { EMPTY_BOOKING, type BookingValues } from './types'

/*
 * Starting values for the Contact form, from the page's URL. Links that use it:
 *   /contact?doctor=<slug>                   a doctor's "Book" button (About)
 *   /contact?doctor=<slug>&service=<slug>    a service's booking link (bookingPath in services.ts)
 *   /contact?topic=talk                      the Programs CTA ("invite us for a health talk")
 * Unknown or misspelt values are ignored, so a bad link just opens a blank form.
 */

/** Services booked as "Vaccination"; every other service is booked as "Consultation". */
const VACCINATION_SERVICES: ReadonlySet<string> = new Set(['childhood-vaccination', 'adolescent-vaccination'])

export function parseBookingParams(searchParams: URLSearchParams): BookingValues {
  const values: BookingValues = { ...EMPTY_BOOKING }
  const param = (name: string) => searchParams.get(name)?.trim().toLowerCase() ?? ''

  // Applied in this order, so a later rule wins: service, then topic, then an explicit doctor.

  // ?service=<slug>: that service's doctor, and a purpose that fits it.
  const service = getService(param('service'))
  if (service) {
    values.service = service.slug
    values.doctor = doctorForCategory(service.category).slug
    const purpose: PurposeValue = VACCINATION_SERVICES.has(service.slug) ? 'vaccination' : 'consultation'
    values.purpose = purpose
  }

  // ?topic=talk: a health talk or school program, which either doctor might give.
  if (param('topic') === 'talk') {
    values.purpose = 'health-talk'
    values.doctor = NOT_SURE
  }

  // ?doctor=<slug>: that doctor (only a real one; 'not-sure' counts too).
  const doctor = getDoctorOption(param('doctor'))
  if (doctor) values.doctor = doctor.value

  return values
}
