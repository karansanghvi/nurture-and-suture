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

/** Headline numbers used around the site (hero badge, ring badge, stats, why-us). */
export const CLINIC_FACTS = {
  yearsOfCare: '25+',
  /** Year the clinic opened */
  since: 2001,
  /** Talks & health camps */
  communityEvents: '29+',
  /** National TV channels the doctors have appeared on */
  tvChannels: 4,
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
  /** Not shown on the Home page cards; kept for the About page. */
  affiliations: readonly string[]
  /** Transparent cutout photo (imported .webp) */
  photo: string
  photoAlt: string
  /** Colour of the panel behind the photo and of the accents on their card */
  tone: DoctorTone
}

export const DOCTORS: readonly Doctor[] = [
  {
    slug: 'parthiv-sanghvi',
    name: 'Dr. Parthiv Sanghvi',
    specialty: 'General, Gastrointestinal & Laparoscopic Surgeon',
    since: 2001,
    affiliations: ['Nanavati Max', 'BSES MG', 'Advanced Multispeciality', 'Criticare'],
    photo: parthivPhoto,
    photoAlt: 'Portrait of Dr. Parthiv Sanghvi',
    tone: 'mint',
  },
  {
    slug: 'jagruti-sanghvi',
    name: 'Dr. Jagruti Sanghvi',
    specialty: 'Newborn, Child & Adolescent Specialist',
    since: 2002,
    affiliations: ['Global Adolescent Health, Univ. of Melbourne', 'Nanavati', 'Advanced Multispeciality'],
    photo: jagrutiPhoto,
    photoAlt: 'Portrait of Dr. Jagruti Sanghvi',
    tone: 'peach',
  },
]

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
