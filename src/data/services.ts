import {
  AppleIcon, BottleIcon, CalendarCheckIcon, DropIcon, LungsIcon, PersonIcon, PlusCircleIcon,
  PlusSquareIcon, PulseIcon, RibbonIcon, SearchPlusIcon, StaplerIcon, SyringeIcon, ThyroidIcon,
  VeinsIcon, type IconComponent,
} from '../components/ui/icons'
import { doctorByDepartment, type Doctor } from './clinic'
import { bookingFormPath } from './nav'
import { SERVICE_DETAILS, type ServiceDetail } from './serviceDetails'

/*
 * All services, in display order (surgical first, then paediatric).
 * Used by the Services page, the service detail pages and the Home bento links.
 */

export type ServiceCategory = 'surgical' | 'paediatric'

export interface Service {
  /** URL id: /services/<slug> */
  slug: string
  title: string
  category: ServiceCategory
  /** One or two sentences for the service cards */
  summary: string
  Icon: IconComponent
  /** Longer content for the detail page (src/data/serviceDetails.ts). Without it the page
      shows the compact version: hero, glance card, related services and CTA. */
  detail?: ServiceDetail
}

// `as const satisfies`: each entry is checked against Service, and the slugs keep
// their literal types, so ServiceSlug (below) is the exact list of valid slugs.
const SERVICE_LIST = [
  // ---------- Surgical ----------
  {
    slug: 'general-gi-laparoscopic-surgery',
    title: 'General, GI & Laparoscopic Surgery',
    category: 'surgical',
    Icon: SearchPlusIcon,
    summary:
      'Major, supra-major and minor surgeries of the thyroid, breast, gall bladder, intestines, stomach, hernia and more, plus lumps, earlobe repair and wound suturing.',
  },
  {
    slug: 'laparoscopic-surgery',
    title: 'Laparoscopic Surgery',
    category: 'surgical',
    Icon: PulseIcon,
    summary:
      'Key-hole surgery on the appendix, gall bladder, spleen and stomach, and for hernias, reflux and ulcers: smaller scars, less pain, faster recovery.',
  },
  {
    slug: 'hernia-repair',
    title: 'Hernia Repair',
    category: 'surgical',
    Icon: PlusCircleIcon,
    summary:
      'Groin, abdominal, sliding and thigh hernias, including recurrent hernias, repaired by open or laparoscopic surgery.',
  },
  {
    slug: 'thyroid-surgery',
    title: 'Thyroid Surgery',
    category: 'surgical',
    Icon: ThyroidIcon,
    summary: 'Swellings and nodules of the thyroid, treated with medicines, hormone therapy or surgery.',
  },
  {
    slug: 'varicose-veins',
    title: 'Varicose Veins Treatment',
    category: 'surgical',
    Icon: VeinsIcon,
    summary: 'Conservative care, laser therapy and surgery for enlarged, painful leg veins and varicose ulcers.',
  },
  {
    slug: 'breast-lumps',
    title: 'Breast Lumps & Cancer',
    category: 'surgical',
    Icon: RibbonIcon,
    summary: 'Careful examination and treatment of all breast lumps, whether benign or malignant.',
  },
  {
    slug: 'piles-surgery',
    title: 'Surgery for Piles',
    category: 'surgical',
    Icon: StaplerIcon,
    summary: 'Minimally invasive options for bleeding piles: stapler surgery, laser, banding and injection therapy.',
  },
  {
    slug: 'anal-fissures',
    title: 'Anal Fissures',
    category: 'surgical',
    Icon: DropIcon,
    summary: 'Conservative and operative treatment for painful bowel movements, with or without bleeding.',
  },
  {
    slug: 'anal-fistulae',
    title: 'Anal Fistulae',
    category: 'surgical',
    Icon: PlusSquareIcon,
    summary:
      'Traditional open surgery or video-endoscopic, minimal-access treatment for recurrent peri-anal pain and discharge.',
  },

  // ---------- Paediatric ----------
  {
    slug: 'childhood-vaccination',
    title: 'Childhood Vaccination',
    category: 'paediatric',
    Icon: SyringeIcon,
    summary:
      'Every compulsory and recommended vaccine as per IAP, given by Dr. Jagruti herself, with a growth check at each visit.',
  },
  {
    slug: 'adolescent-vaccination',
    title: 'Adolescent Vaccination',
    category: 'paediatric',
    Icon: CalendarCheckIcon,
    summary:
      'Catch-up and missed vaccines, study-abroad vaccines, and help filling university vaccination forms.',
  },
  {
    slug: 'paediatric-allergy-asthma',
    title: 'Paediatric Allergy & Asthma',
    category: 'paediatric',
    Icon: LungsIcon,
    summary: 'For children with recurrent rashes, colds, coughs, breathing difficulty or tummy troubles.',
  },
  {
    slug: 'adolescent-health',
    title: 'Adolescent Health',
    category: 'paediatric',
    Icon: PersonIcon,
    summary: 'BP tracking, PCOS, period problems, weight, acne, anaemia, nutrition and counselling referrals.',
  },
  {
    slug: 'lactation-counselling',
    title: 'Lactation Counselling',
    category: 'paediatric',
    Icon: BottleIcon,
    summary: 'Antenatal and post-delivery breastfeeding counselling, plus hands-on breastfeeding workshops.',
  },
  {
    slug: 'childhood-nutrition',
    title: 'Childhood Nutrition',
    category: 'paediatric',
    Icon: AppleIcon,
    summary: 'From weaning at 4–6 months to picky eaters: detailed nutrition plans for toddlers and older kids.',
  },
] as const satisfies readonly Service[]

/** Every valid slug, e.g. 'hernia-repair'. A typo in a ServiceSlug is a type error. */
export type ServiceSlug = (typeof SERVICE_LIST)[number]['slug']

/** A service from SERVICES: same as Service, but its slug is known to be valid. */
export type KnownService = Service & { slug: ServiceSlug }

export const SERVICES: readonly KnownService[] = SERVICE_LIST.map((service) => ({
  ...service,
  detail: SERVICE_DETAILS[service.slug],
}))

/** Categories in display order. */
export const SERVICE_CATEGORIES: readonly ServiceCategory[] = ['surgical', 'paediatric']

/** Services in one category, in display order. */
export function servicesByCategory(category: ServiceCategory): readonly KnownService[] {
  return SERVICES.filter((service) => service.category === category)
}

/** The service with this slug, or undefined (e.g. for a mistyped /services/<slug> URL). */
export function getService(slug: string): KnownService | undefined {
  return SERVICES.find((service) => service.slug === slug)
}

/** Link to a service's detail page. Takes a ServiceSlug, so a wrong slug fails the typecheck. */
export function servicePath(slug: ServiceSlug): string {
  return `/services/${slug}`
}

/** Link to the Services page filtered to one category. */
export function servicesListPath(category: ServiceCategory): string {
  return `/services?filter=${category}`
}

const DEPARTMENT: Record<ServiceCategory, Doctor['department']> = {
  surgical: 'Surgery',
  paediatric: 'Paediatrics',
}

/** The doctor who runs a category (looked up by department in DOCTORS). */
export function doctorForCategory(category: ServiceCategory): Doctor {
  return doctorByDepartment(DEPARTMENT[category])
}

/** Booking link for a service: the Contact page's form with its doctor and the service preselected. */
export function bookingPath(service: KnownService): string {
  return bookingFormPath({ doctor: doctorForCategory(service.category).slug, service: service.slug })
}

/** How many related services to show when a service doesn't list its own. */
const RELATED_COUNT = 3

/**
 * Services to suggest on a service's page: its detail.related if set, otherwise the
 * next RELATED_COUNT services in the same category (wrapping round to the start).
 * Never includes the service itself.
 */
export function getRelated(slug: ServiceSlug): readonly KnownService[] {
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) return []

  const explicit = service.detail?.related
  if (explicit) {
    // Every slug in `related` is a ServiceSlug, so each lookup finds exactly one service;
    // flatMap + filter just keeps the types free of `undefined`.
    return explicit.filter((s) => s !== slug).flatMap((s) => SERVICES.filter((x) => x.slug === s))
  }

  const sameCategory = servicesByCategory(service.category)
  const start = sameCategory.indexOf(service)
  return Array.from({ length: Math.min(RELATED_COUNT, sameCategory.length - 1) }, (_, i) =>
    sameCategory[(start + 1 + i) % sameCategory.length],
  )
}
