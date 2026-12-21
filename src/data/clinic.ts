/** Clinic details shown in the footer, contact page, etc. Edit here, not in components. */
export const CLINIC = {
  name: 'Nurture & Suture',
  legalName: 'Nurture And Suture Clinic',
  subtitle: 'Surgical & Paediatric Clinic',
  tagline: '…where care comes first',
  phone: {
    display: '+91 22 2620 4142',
    href: 'tel:+912226204142',
  },
  hours: 'Mon – Sat, 10:30 am – 1:30 pm',
  certification: 'ISO 9001:2015 Certified Clinic',
} as const

export interface Doctor {
  name: string
}

export const DOCTORS: readonly Doctor[] = [
  { name: 'Dr. Parthiv Sanghvi' },
  { name: 'Dr. Jagruti Sanghvi' },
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
