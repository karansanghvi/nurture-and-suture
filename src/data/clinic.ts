import parthivPhoto from '../nurture-suture-assets/doctors/dr-parthiv-cutout.webp'
import jagrutiPhoto from '../nurture-suture-assets/doctors/dr-jagruti-cutout.webp'

/*
 * Opening hours. Times are 24-hour 'HH:MM' strings in Mumbai time.
 * The Contact form's time slots (features/booking/slots.ts) and the CLINIC.hours
 * text are both worked out from this, so change the hours here only.
 */
export const CLINIC_HOURS = {
  /** Days with the morning session: 0 = Sunday, 1 = Monday … 6 = Saturday (keep them consecutive) */
  openDays: [1, 2, 3, 4, 5, 6],
  morning: { open: '10:30', close: '13:30' },
  evenings: 'By appointment',
  sunday: 'Closed',
} as const

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const WEEKDAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const

/** '13:30' → '1:30 pm'. Used for the hours text and the booking time slots. */
export function formatClockTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  const suffix = hours < 12 ? 'am' : 'pm'
  const hours12 = hours % 12 === 0 ? 12 : hours % 12
  return `${hours12}:${String(minutes).padStart(2, '0')} ${suffix}`
}

// e.g. 'Mon – Sat, 10:30 am – 1:30 pm'
const { openDays, morning } = CLINIC_HOURS
const HOURS_TEXT = `${WEEKDAY_SHORT[openDays[0]]} – ${WEEKDAY_SHORT[openDays[openDays.length - 1]]}, ${formatClockTime(morning.open)} – ${formatClockTime(morning.close)}`

export interface HoursRow {
  label: string
  value: string
  /** True for a closed day (shown in a warning colour) */
  closed?: boolean
}

/** The hours as table rows (Contact page hours card), e.g. 'Monday – Saturday' / '10:30 am – 1:30 pm'. */
export const CLINIC_HOURS_ROWS: readonly HoursRow[] = [
  {
    label: `${WEEKDAY_LONG[openDays[0]]} – ${WEEKDAY_LONG[openDays[openDays.length - 1]]}`,
    value: `${formatClockTime(morning.open)} – ${formatClockTime(morning.close)}`,
  },
  { label: 'Evenings', value: CLINIC_HOURS.evenings },
  { label: 'Sunday', value: CLINIC_HOURS.sunday, closed: true },
]

const ADDRESS = {
  line1: '406, D Square, Dadabhai Road, Opposite CNMS School, Vile Parle (West), Mumbai 400056',
  line2: '',
  /** Short form for badges and one-line mentions */
  area: 'Vile Parle (W), Mumbai',
  landmark: 'Opposite CNMS School',
} as const

// The postal address on one line, e.g. for the map search below.
const ADDRESS_ONE_LINE = `${ADDRESS.line1}, ${ADDRESS.line2}`

/** Clinic details shown in the footer, contact page, etc. Edit here, not in components. */
export const CLINIC = {
  name: 'Nurture & Suture',
  legalName: 'Nurture And Suture Clinic',
  subtitle: 'Surgical & Paediatric Clinic',
  tagline: '…where care comes first',
  phone: {
    display: '022 2620 4142',
    /** International format (+91 India, 22 Mumbai) so it dials from any phone */
    href: 'tel:+912226204142',
  },
  address: {
    ...ADDRESS,
    oneLine: ADDRESS_ONE_LINE,
    /** Opens Google Maps searching for the address (works in the app and the browser) */
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_ONE_LINE)}`,
    /** Google Maps embed for an <iframe>: the clinic's own Google Maps listing ("Share" →
        "Embed a map" on the listing; no API key needed). Replace the whole URL to change it. */
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30160.322601289707!2d72.80280017431642!3d19.105886799999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c912b8d2087f%3A0x40caf85baa88a862!2sPaediatrician%20DR.%20JAGRUTI%20PARTHIV%20SANGHVI!5e0!3m2!1sen!2sin!4v1798470828763!5m2!1sen!2sin',
  },
  /** Morning hours as text, e.g. 'Mon – Sat, 10:30 am – 1:30 pm' (structured: CLINIC_HOURS) */
  hours: HOURS_TEXT,
  certification: 'ISO 9001:2015 Certified Clinic',
} as const

/** Hospitals the doctors are attached to (About page affiliations card). */
export const HOSPITALS: readonly string[] = [
  'Nanavati Max',
  'Advanced Multispeciality',
  'Criticare Hospital',
  'BSES MG Hospital',
]

/** National TV channels the doctors have appeared on (About page media card). */
export const MEDIA_CHANNELS: readonly string[] = ['Republic Bharat', 'ABP News', 'Zee News', 'Zee Bharat']

/** Headline numbers used around the site (hero badge, ring badge, stats, why-us).
    The programs count isn't here: it's programsCountLabel in programs.ts (from PROGRAMS.length). */
export const CLINIC_FACTS = {
  yearsOfCare: '25+',
  /** Year the clinic opened */
  since: 2001,
  /** National TV channels the doctors have appeared on */
  tvChannels: MEDIA_CHANNELS.length,
  certification: 'ISO 9001:2015',
} as const

export type DoctorTone = 'mint' | 'peach'

export interface Doctor {
  /** URL-friendly id, e.g. 'parthiv-sanghvi' */
  slug: string
  name: string
  specialty: string
  /** Year they started practising */
  since: number
  department: 'Surgery' | 'Paediatrics'
  /** About page profile paragraph */
  bio: string
  /** Full hospital names, shown as chips on the About profile (not on Home cards) */
  hospitals: readonly string[]
  /** "Specialist in" checklist on the About profile */
  specialistIn: readonly string[]
  /** Small card floating on the About profile photo */
  floatCard: { title: string; subtitle: string }
  /** Transparent cutout photo (imported .webp) */
  photo: string
  photoAlt: string
  /** Colour of the panel behind the photo and of the accents on their card */
  tone: DoctorTone
  /** WhatsApp Business number for booking requests: country code + number, digits only,
      e.g. '919820012345'. Undefined = not set up, so the Contact form can't send to them. */
  whatsapp?: string
}

// Dr. Parthiv founded the clinic, so his start year is the clinic's (CLINIC_FACTS.since).
const JAGRUTI_SINCE = 2002

export const DOCTORS: readonly Doctor[] = [
  {
    slug: 'parthiv-sanghvi',
    name: 'Dr. Parthiv Sanghvi',
    specialty: 'General, Gastrointestinal & Laparoscopic Surgeon',
    since: CLINIC_FACTS.since,
    department: 'Surgery',
    bio: `An eminent general, GI and laparoscopic surgeon practising since ${CLINIC_FACTS.since}. He is a leader with a vision, a compassionate doctor, and a dedicated surgeon with great finesse in his work.`,
    hospitals: ['Nanavati Max Super Speciality', 'BSES MG Hospital', 'Advanced Multispeciality', 'Criticare Hospital'],
    specialistIn: [
      'Stapler surgery for piles',
      'Laparoscopic appendicectomy',
      'Laparoscopic hernia',
      'Laparoscopic splenectomy',
      'Surgery of GERD',
      'Complex GI surgery',
      'Varicose veins treatment',
      'Thyroid surgery',
    ],
    floatCard: {
      title: `Practising since ${CLINIC_FACTS.since}`,
      subtitle: `${CLINIC_FACTS.yearsOfCare} years in surgery`,
    },
    photo: parthivPhoto,
    photoAlt: 'Portrait of Dr. Parthiv Sanghvi',
    tone: 'mint',
    whatsapp: undefined, // TODO (TODO.md): the clinic's number for Dr. Parthiv
  },
  {
    slug: 'jagruti-sanghvi',
    name: 'Dr. Jagruti Sanghvi',
    specialty: 'Newborn, Child & Adolescent Specialist',
    since: JAGRUTI_SINCE,
    department: 'Paediatrics',
    bio: `A leading newborn, child and adolescent specialist in Mumbai, practising since ${JAGRUTI_SINCE} and certified in Global Adolescent Health from the University of Melbourne. An acclaimed orator and a clinician par excellence, with childcare and adolescent health as her passion.`,
    hospitals: ['Nanavati Super Speciality', 'Advanced Multispeciality', 'Medical associations'],
    specialistIn: [
      'Adolescent health',
      'Lactation counselling',
      'Immunization',
      'Paediatric allergy & asthma',
      'Childhood nutrition',
    ],
    floatCard: {
      title: `Practising since ${JAGRUTI_SINCE}`,
      subtitle: 'Newborn to adolescent',
    },
    photo: jagrutiPhoto,
    photoAlt: 'Portrait of Dr. Jagruti Sanghvi',
    tone: 'peach',
    whatsapp: undefined, // TODO (TODO.md): the clinic's number for Dr. Jagruti
  },
]

/** The doctor of a department, e.g. 'Surgery'. Throws if DOCTORS has none (a data mistake). */
export function doctorByDepartment(department: Doctor['department']): Doctor {
  const doctor = DOCTORS.find((d) => d.department === department)
  if (!doctor) throw new Error(`No doctor with department "${department}" in DOCTORS`)
  return doctor
}

/**
 * Slug of the doctor who receives Contact form requests marked "Not sure yet"
 * (e.g. 'parthiv-sanghvi'). Undefined = nobody yet, so those requests can't be sent.
 */
export const NOT_SURE_ROUTE: string | undefined = undefined // TODO (TODO.md): ask the clinic

export type SocialNetwork = 'facebook' | 'instagram' | 'whatsapp' | 'youtube'

export interface SocialLink {
  network: SocialNetwork
  label: string
  /** '#' = not set up yet. */
  href: string
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { network: 'facebook', label: 'Facebook', href: '#' },
  { network: 'instagram', label: 'Instagram', href: '#' },
  { network: 'whatsapp', label: 'WhatsApp', href: '#' },
  { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@nurturesuture80' },
]
