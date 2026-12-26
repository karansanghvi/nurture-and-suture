import mrCampaignPhoto from '../../../../nurture-suture-assets/social-work/mr-campaign-nurture-and-suture-clinic.webp';
import bloodDonationPhoto from '../../../../nurture-suture-assets/social-work/blood-donation-nanavati-hospital.webp';
import { programPath } from '../../../../data/programs';
import { PROGRAM_PHOTOS } from '../../../../data/programPhotos';

export type EventTone = 'mint' | 'peach' | 'blue' | 'butter';

export interface CommunityEvent {
  title: string;
  /** Page the card links to */
  to: string;
  /** Colour of the photo panel (shows behind the photo, or alone if there's none) */
  tone: EventTone;
  /** Imported .webp; leave out to show just the coloured panel */
  photo?: string;
}

export const COMMUNITY_EVENTS: ReadonlyArray<CommunityEvent> = [
  { title: 'MR vaccine campaign at our clinic', to: '/social-work', tone: 'mint', photo: mrCampaignPhoto },
  // Program cards open that program's details on the Programs page (typed slugs).
  {
    title: 'CPR awareness, Chetna College',
    to: programPath('cpr-awareness-at-chetna-college-bandra'),
    tone: 'peach',
    photo: PROGRAM_PHOTOS['cpr-awareness-at-chetna-college-bandra']?.src,
  },
  {
    title: 'National Deworming Day, Cooper Hospital',
    to: programPath('national-deworming-day-at-cooper-hospital'),
    tone: 'blue',
    photo: PROGRAM_PHOTOS['national-deworming-day-at-cooper-hospital']?.src,
  },
  // Listed under social work (donations) on the old site, so it links there.
  { title: 'Blood donation at Nanavati Hospital', to: '/social-work', tone: 'butter', photo: bloodDonationPhoto },
];
