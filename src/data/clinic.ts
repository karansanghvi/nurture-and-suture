import parthivPhoto from '../nurture-suture-assets/doctors/dr-parthiv-cutout.webp'
import jagrutiPhoto from '../nurture-suture-assets/doctors/dr-jagruti-cutout.webp'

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
    /** Short form for badges and one-line mentions */
    area: 'Vile Parle (W), Mumbai',
  },
  hours: 'Mon – Sat, 10:30 am – 1:30 pm',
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
  },
]

/** The doctor of a department, e.g. 'Surgery'. Throws if DOCTORS has none (a data mistake). */
export function doctorByDepartment(department: Doctor['department']): Doctor {
  const doctor = DOCTORS.find((d) => d.department === department)
  if (!doctor) throw new Error(`No doctor with department "${department}" in DOCTORS`)
  return doctor
}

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
