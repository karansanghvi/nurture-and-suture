import { programPath } from '../../../../data/programs';
import { PROGRAM_PHOTOS } from '../../../../data/programPhotos';
import { socialWorkPath } from '../../../../data/socialWork';
import { SOCIAL_WORK_PHOTOS } from '../../../../data/socialWorkPhotos';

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
  // Social work cards link to their section of the Social Work page.
  {
    title: 'MR vaccine campaign at our clinic',
    to: socialWorkPath('vaccines'),
    tone: 'mint',
    photo: SOCIAL_WORK_PHOTOS['mr-campaign-clinic']?.src,
  },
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
  {
    title: 'Blood donation at Nanavati Hospital',
    to: socialWorkPath('donations'),
    tone: 'butter',
    photo: SOCIAL_WORK_PHOTOS['blood-donation-nanavati']?.src,
  },
];
