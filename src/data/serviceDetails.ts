import { doctorByDepartment } from './clinic'
// Type-only import: erased at build time, so there's no runtime cycle with services.ts
// (services.ts imports SERVICE_DETAILS from here; data flows serviceDetails → services).
import type { ServiceSlug } from './services'

/*
 * Long-form content for the service detail pages (/services/<slug>), keyed by slug.
 * A service without an entry here gets the compact page: hero, "At a glance" card,
 * related services and CTA. See TODO.md for the services still waiting on content.
 */

export interface ServiceDetail {
  /** h1 split over two lines: lead + accent (coloured). Without it the h1 is the title. */
  heading?: { lead: string; accent: string }
  /** Hero paragraph (the page falls back to the service summary) */
  intro: string
  /** Book button text; default "Book a consultation" */
  bookLabel?: string
  /** Service-specific facts for the "At a glance" card, after Specialist and Experience (max 2) */
  glance: readonly { label: string; value: string }[]
  /** Body sections: an h2 and its paragraphs */
  sections: readonly { title: string; paragraphs: readonly string[] }[]
  /** Benefit cards (4 fill one row) */
  benefits?: readonly { title: string; text: string }[]
  /** Heading of the numbered list */
  listTitle?: string
  list?: readonly string[]
  /** Related services to show; without it, the next ones in the same category (getRelated) */
  related?: readonly ServiceSlug[]
  /** Closing banner heading: lead line + accent line */
  cta: { lead: string; accent: string }
}

const surgeon = doctorByDepartment('Surgery')
const paediatrician = doctorByDepartment('Paediatrics')

// Lists defined first, so the glance card can count them.
const LAPAROSCOPIC_SURGERIES = [
  'Appendicectomy (appendix removal)',
  'Cholecystectomy (gall bladder removal)',
  'Sliding hernia repair',
  'Surgery for acid-reflux disease',
  'Surgery for peptic ulcers',
  'All types of hernias',
  'Recurrent hernias',
] as const

export const SERVICE_DETAILS: Partial<Record<ServiceSlug, ServiceDetail>> = {
  'laparoscopic-surgery': {
    heading: { lead: 'Laparoscopic', accent: '(key-hole) surgery' },
    intro:
      'Avoid large scars when abdominal surgery is needed. Surgery on the appendix, gall bladder, spleen, hernias and stomach, and even removal of some cancers, can now be done through tiny key-holes.',
    glance: [
      { label: 'Procedures', value: `${LAPAROSCOPIC_SURGERIES.length} key-hole surgeries` },
      { label: 'First step', value: 'In-person consult' },
    ],
    sections: [
      {
        title: 'What is laparoscopic surgery?',
        paragraphs: [
          'Instead of one large cut, the surgeon works through a few small key-holes using a camera and fine instruments. Apart from the cosmetic benefit, it reduces pain, shortens your hospital stay and helps you recover early.',
          `Not every condition is suitable for key-hole surgery. To find out whether yours is, please consult ${surgeon.name} in person.`,
        ],
      },
    ],
    benefits: [
      { title: 'Smaller scars', text: 'A few tiny key-holes instead of one long cut.' },
      { title: 'Less pain', text: 'Gentler on the body, both during and after surgery.' },
      { title: 'Shorter hospital stay', text: 'Most patients go home sooner.' },
      { title: 'Early recovery', text: 'Back to your routine faster.' },
    ],
    listTitle: 'Surgeries we do by laparoscopy',
    list: LAPAROSCOPIC_SURGERIES,
    related: ['hernia-repair', 'piles-surgery', 'general-gi-laparoscopic-surgery'],
    cta: { lead: 'Is key-hole surgery right for you?', accent: 'Book a consultation.' },
  },

  'childhood-vaccination': {
    heading: { lead: 'Childhood', accent: 'vaccination' },
    intro:
      "Vaccines help build your child's immunity against several life-threatening infectious diseases. We offer every vaccination, both compulsory and recommended, for all age groups.",
    bookLabel: 'Book a vaccination visit',
    glance: [
      { label: 'Schedule', value: 'IAP recommended' },
      { label: 'Given by', value: 'The doctor herself' },
    ],
    sections: [
      {
        title: 'How vaccination works at our clinic',
        paragraphs: [
          `All vaccines are given by ${paediatrician.name} herself, after explaining what each one does and any possible side-effects. Vaccinations follow the latest recommendations of the Indian Academy of Paediatrics (IAP).`,
          'At every vaccination visit your baby also gets a regular check-up with a growth record, and any other concerns are addressed. So, be wise and immunize!',
        ],
      },
    ],
    benefits: [
      { title: 'Lasting protection', text: 'Builds immunity against several life-threatening infections.' },
      { title: 'Explained first', text: 'Effects and possible side-effects are explained before every dose.' },
      { title: 'Growth check', text: 'A check-up and growth record at every vaccination visit.' },
      { title: 'Latest IAP schedule', text: 'As per Indian Academy of Paediatrics recommendations.' },
    ],
    listTitle: 'What every visit includes',
    list: [
      'Compulsory vaccines',
      'Recommended vaccines',
      'A regular check-up',
      'Growth record',
      'Side-effects explained',
      'Any other concerns addressed',
    ],
    related: ['adolescent-vaccination', 'childhood-nutrition', 'paediatric-allergy-asthma'],
    cta: { lead: 'Is your child due for a vaccine?', accent: 'Book a visit.' },
  },
}
