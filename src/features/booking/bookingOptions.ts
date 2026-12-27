import { DOCTORS, type Doctor } from '../../data/clinic'

/*
 * The choices in the Contact form's "Doctor" and "Purpose" dropdowns.
 */

/** The "Not sure yet" doctor choice. Who receives it is NOT_SURE_ROUTE in clinic.ts. */
export const NOT_SURE = 'not-sure'

export interface DoctorOption {
  /** A doctor's slug, or NOT_SURE */
  value: string
  /** e.g. 'Dr. Parthiv Sanghvi · Surgery' */
  label: string
  /** The doctor, or undefined for "Not sure yet" */
  doctor?: Doctor
}

export const DOCTOR_OPTIONS: readonly DoctorOption[] = [
  ...DOCTORS.map((doctor) => ({
    value: doctor.slug,
    label: `${doctor.name} · ${doctor.department}`,
    doctor,
  })),
  { value: NOT_SURE, label: 'Not sure yet' },
]

/** The option for a doctor value, or undefined if it isn't one of DOCTOR_OPTIONS. */
export function getDoctorOption(value: string): DoctorOption | undefined {
  return DOCTOR_OPTIONS.find((option) => option.value === value)
}

export const PURPOSES = [
  { value: 'consultation', label: 'Consultation' },
  { value: 'dressing', label: 'Dressing' },
  { value: 'vaccination', label: 'Vaccination' },
  { value: 'follow-up', label: 'Follow-up visit' },
  { value: 'health-talk', label: 'Invite for a health talk' },
  { value: 'other', label: 'Other' },
] as const

/** A purpose's value, e.g. 'follow-up'. */
export type PurposeValue = (typeof PURPOSES)[number]['value']

/** The purpose with this value, or undefined (e.g. for a value from a URL). */
export function getPurpose(value: string): (typeof PURPOSES)[number] | undefined {
  return PURPOSES.find((purpose) => purpose.value === value)
}
