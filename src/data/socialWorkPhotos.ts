/*
 * Photo for each social work item, matched to src/nurture-suture-assets/manifest.json.
 * Alt text is copied from the manifest. All photos are 611 x 578 (SOCIAL_WORK_PHOTO_SIZE).
 *
 * Keyed by SocialWorkSlug, so a mistyped slug fails the typecheck. An item left out
 * here has no photo: its card shows a tinted panel with the section's icon instead.
 * This file imports only a type from socialWork.ts, so data flows socialWork -> socialWorkPhotos.
 */
import mrCampaignClinicPhoto from '../nurture-suture-assets/social-work/mr-campaign-nurture-and-suture-clinic.webp';
import jamnabaiNarseeSchoolPhoto from '../nurture-suture-assets/social-work/mr-campaign-jamnabai-narsee-school.webp';
import utpalSanghviSchoolPhoto from '../nurture-suture-assets/social-work/mr-campaign-utpal-sanghvi-school.webp';
import cnmsPhoto from '../nurture-suture-assets/social-work/mr-campaign-chatrabhuj-narsee-memorial-school.webp';
import bloodDonationNanavatiPhoto from '../nurture-suture-assets/social-work/blood-donation-nanavati-hospital.webp';
import ppeKitsHbtHospitalPhoto from '../nurture-suture-assets/social-work/ppe-kits-donation-hbt-hospital.webp';
import type { SocialWorkSlug } from './socialWork';

export interface SocialWorkPhoto {
  /** Imported .webp URL */
  src: string;
  /** From the manifest; use it where the photo stands alone. */
  alt: string;
}

/** Intrinsic size of every social work photo, for width/height attributes (avoids layout shift). */
export const SOCIAL_WORK_PHOTO_SIZE = { width: 611, height: 578 } as const;

export const SOCIAL_WORK_PHOTOS: Partial<Record<SocialWorkSlug, SocialWorkPhoto>> = {
  'mr-campaign-clinic': {
    src: mrCampaignClinicPhoto,
    alt: 'Dr. Jagruti Sanghvi with mothers and toddlers holding vaccination cards during the MR vaccine campaign at the Nurture & Suture clinic',
  },
  'jamnabai-narsee-school': {
    src: jamnabaiNarseeSchoolPhoto,
    alt: 'A schoolgirl receiving the MR vaccine at Jamnabai Narsee School while Dr. Parthiv Sanghvi and staff look on',
  },
  'utpal-sanghvi-school': {
    src: utpalSanghviSchoolPhoto,
    alt: 'Students of Utpal Sanghvi International School holding vaccination cards with doctors and staff after the MR vaccine campaign',
  },
  'cnms': {
    src: cnmsPhoto,
    alt: 'Dr. Parthiv Sanghvi with Maharashtra Health Minister Dr. Deepak Sawant and vaccinated children at the MR vaccine campaign at CNMS',
  },
  'blood-donation-nanavati': {
    src: bloodDonationNanavatiPhoto,
    alt: 'Dr. Jagruti Sanghvi and Dr. Parthiv Sanghvi donating blood in donor chairs at Nanavati Hospital',
  },
  'ppe-kits-hbt-hospital': {
    src: ppeKitsHbtHospitalPhoto,
    alt: 'Dr. Parthiv Sanghvi handing over a PPE kit donation letter to hospital staff at HBT Hospital, Jogeshwari',
  },
};
