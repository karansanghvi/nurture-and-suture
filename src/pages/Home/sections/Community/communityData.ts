import mrCampaignPhoto from '../../../../nurture-suture-assets/social-work/mr-campaign-nurture-and-suture-clinic.webp';
import cprChetnaPhoto from '../../../../nurture-suture-assets/programs/cpr-awareness-chetna-college.webp';
import dewormingPhoto from '../../../../nurture-suture-assets/programs/national-deworming-day-cooper-hospital.webp';
import bloodDonationPhoto from '../../../../nurture-suture-assets/social-work/blood-donation-nanavati-hospital.webp';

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
  { title: 'CPR awareness, Chetna College', to: '/programs', tone: 'peach', photo: cprChetnaPhoto },
  { title: 'National Deworming Day, Cooper Hospital', to: '/programs', tone: 'blue', photo: dewormingPhoto },
  // Listed under social work (donations) on the old site, so it links there.
  { title: 'Blood donation at Nanavati Hospital', to: '/social-work', tone: 'butter', photo: bloodDonationPhoto },
];
