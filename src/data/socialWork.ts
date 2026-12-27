/*
 * Social work: the government MR vaccine campaign (at the clinic and in schools)
 * and donations. Photos are matched separately (socialWorkPhotos.ts), so this file
 * stays plain text. Data flows one way: this file imports from clinic.ts, never the reverse.
 */
import { HeartIcon, SyringeIcon, type IconComponent } from '../components/ui/icons';
import { doctorByDepartment } from './clinic';

export interface SocialWorkItem {
  /** Unique id (also keys the photo map) */
  slug: string;
  /** Small label above the title, e.g. 'School drive' */
  tag: string;
  title: string;
  text: string;
}

/** A donation; `kits` is set where a number is shown on its own (the hero stat). */
export interface DonationItem extends SocialWorkItem {
  kits?: number;
}

const paediatrician = doctorByDepartment('Paediatrics');

/** PPE kits donated to HBT Hospital (unverified, see TODO.md). Read by the hero stat. */
const PPE_KITS = 50;

const MR_FEATURED = {
  slug: 'mr-campaign-clinic',
  tag: 'Government campaign',
  title: 'Government MR campaign at our clinic',
  text: `Nurture & Suture was a centre for the government Measles-Rubella (MR) vaccine campaign. ${paediatrician.name} herself vaccinated children aged 9 months to 15 years.`,
} as const satisfies SocialWorkItem;

const SCHOOL_DRIVES = [
  {
    slug: 'jamnabai-narsee-school',
    tag: 'School drive',
    title: 'Jamnabai Narsee School',
    text: 'Both doctors ran the MR vaccine drive for students.',
  },
  {
    slug: 'utpal-sanghvi-school',
    tag: 'School drive',
    title: 'Utpal Sanghvi International School',
    text: 'Both doctors ran the MR vaccine drive for students.',
  },
  {
    slug: 'cnms',
    tag: 'School drive',
    title: 'Chatrabhuj Narsee Memorial School',
    text: 'Organised with the then Health Minister of Maharashtra, Dr. Deepak Sawant.',
  },
] as const satisfies readonly SocialWorkItem[];

/** The MR vaccine campaign: the clinic centre (featured) plus the school drives. */
export const MR_CAMPAIGN = {
  featured: MR_FEATURED,
  schoolDrives: SCHOOL_DRIVES,
  /** Fallback icon for an item with no photo */
  Icon: SyringeIcon as IconComponent,
} as const;

export const DONATIONS = [
  {
    slug: 'blood-donation-nanavati',
    tag: 'Donation',
    title: 'Blood donation at Nanavati Hospital',
    text: 'Dr. Jagruti and Dr. Parthiv Sanghvi donated blood when the hospital blood bank was facing a shortage.',
  },
  {
    slug: 'ppe-kits-hbt-hospital',
    tag: 'Donation',
    title: 'PPE kits for a COVID hospital',
    text: `Dr. Parthiv Sanghvi helped donate ${PPE_KITS} PPE kits for doctors and 450 bananas for patients and staff at HBT Hospital & Trauma Centre, Jogeshwari, with the Jain Social Group.`,
    kits: PPE_KITS,
  },
] as const satisfies readonly DonationItem[];

/** Fallback icon for a donation with no photo. */
export const DONATIONS_ICON: IconComponent = HeartIcon;

export type SocialWorkSlug =
  | typeof MR_FEATURED.slug
  | (typeof SCHOOL_DRIVES)[number]['slug']
  | (typeof DONATIONS)[number]['slug'];

/** MR vaccine drives: the clinic centre plus each school (4). */
export const mrDriveCount = 1 + MR_CAMPAIGN.schoolDrives.length;

/** Section ids on the Social Work page (the page gives its sections these ids). */
export type SocialWorkSection = 'vaccines' | 'donations';

/** Link to one section of the Social Work page, e.g. /social-work#vaccines. */
export function socialWorkPath(section: SocialWorkSection): string {
  return `/social-work#${section}`;
}
