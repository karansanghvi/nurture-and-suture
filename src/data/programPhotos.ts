/*
 * Photo for each program, matched to src/nurture-suture-assets/manifest.json by title.
 * Alt text is copied from the manifest. All photos are 611 x 578 (PROGRAM_PHOTO_SIZE).
 *
 * Keyed by ProgramSlug, so a mistyped slug fails the typecheck. A program left out
 * here has no photo: its card shows the category's tinted panel and icon instead.
 * This file imports only a type from programs.ts, so data flows programs -> programPhotos.
 */
import medicalHealthCheckupSaneGurujiVidyalayaPhoto from '../nurture-suture-assets/programs/medical-health-checkup-sane-guruji-vidyalaya.webp';
import cprAwarenessAudiShowroomMumbaiPhoto from '../nurture-suture-assets/programs/cpr-awareness-audi-showroom-mumbai.webp';
import cprAwarenessChetnaCollegePhoto from '../nurture-suture-assets/programs/cpr-awareness-chetna-college.webp';
import menstrualHygieneAdarshFoundationPhoto from '../nurture-suture-assets/programs/menstrual-hygiene-adarsh-foundation.webp';
import firstAidEducationKdnShrutiSchoolPhoto from '../nurture-suture-assets/programs/first-aid-education-kdn-shruti-school.webp';
import worldKidneyDayCooperHospitalPhoto from '../nurture-suture-assets/programs/world-kidney-day-cooper-hospital.webp';
import sayingNoToAddictionSamataKridaBhavanPhoto from '../nurture-suture-assets/programs/saying-no-to-addiction-samata-krida-bhavan.webp';
import newbornWeekAdvancedMultispecialityHospitalPhoto from '../nurture-suture-assets/programs/newborn-week-advanced-multispeciality-hospital.webp';
import cmeGoodPracticesInPaediatricsPhoto from '../nurture-suture-assets/programs/cme-good-practices-in-paediatrics.webp';
import teenageRelationshipsGurukulJuniorCollegePhoto from '../nurture-suture-assets/programs/teenage-relationships-gurukul-junior-college.webp';
import adolescentWeekDrugAbuseAwarenessBhagubhaiPolytechnicPhoto from '../nurture-suture-assets/programs/adolescent-week-drug-abuse-awareness-bhagubhai-polytechnic.webp';
import dietToPreventObesityChandulalNanavatiSchoolPhoto from '../nurture-suture-assets/programs/diet-to-prevent-obesity-chandulal-nanavati-school.webp';
import firstAidSessionBhaidasBhutaHighSchoolPhoto from '../nurture-suture-assets/programs/first-aid-session-bhaidas-bhuta-high-school.webp';
import healthCheckupCampNsmSchoolPhoto from '../nurture-suture-assets/programs/health-checkup-camp-nsm-school.webp';
import basicLifeSupportGarodiaInternationalSchoolPhoto from '../nurture-suture-assets/programs/basic-life-support-garodia-international-school.webp';
import nutritionAndAddictionBpmSchoolPhoto from '../nurture-suture-assets/programs/nutrition-and-addiction-bpm-school.webp';
import cprWorkshopIrlaNursingHomePhoto from '../nurture-suture-assets/programs/cpr-workshop-irla-nursing-home.webp';
import kangarooMotherCareAdvancedHospitalPhoto from '../nurture-suture-assets/programs/kangaroo-mother-care-advanced-hospital.webp';
import childhoodObesityTalkAdityaBirlaHospitalPhoto from '../nurture-suture-assets/programs/childhood-obesity-talk-aditya-birla-hospital.webp';
import pubertyWorkshopShrutiSchoolJuhuPhoto from '../nurture-suture-assets/programs/puberty-workshop-shruti-school-juhu.webp';
import nationalDewormingDayCooperHospitalPhoto from '../nurture-suture-assets/programs/national-deworming-day-cooper-hospital.webp';
import substanceAbuseInTeenagersSathayeCollegePhoto from '../nurture-suture-assets/programs/substance-abuse-in-teenagers-sathaye-college.webp';
import pulsePolioCampaignNurtureAndSuturePhoto from '../nurture-suture-assets/programs/pulse-polio-campaign-nurture-and-suture.webp';
import faqsInVaccinationIndianMedicalAssociationPhoto from '../nurture-suture-assets/programs/faqs-in-vaccination-indian-medical-association.webp';
import healthCheckupCampSlumChildrenPhoto from '../nurture-suture-assets/programs/health-checkup-camp-slum-children.webp';
import womensDayBhagubhaiMafatlalPolytechnicPhoto from '../nurture-suture-assets/programs/womens-day-bhagubhai-mafatlal-polytechnic.webp';
import cashlessRashlessTrashlessCarefreePeriodsPhoto from '../nurture-suture-assets/programs/cashless-rashless-trashless-carefree-periods.webp';
import micronutrientDeficiencyInChildrenPhoto from '../nurture-suture-assets/programs/micronutrient-deficiency-in-children.webp';
import cmeGeneticsNanavatiHospitalPhoto from '../nurture-suture-assets/programs/cme-genetics-nanavati-hospital.webp';
import type { ProgramSlug } from './programs';

export interface ProgramPhoto {
  /** Imported .webp URL */
  src: string;
  /** From the manifest; use it where the photo stands alone (the modal). */
  alt: string;
}

/** Intrinsic size of every program photo, for width/height attributes (avoids layout shift). */
export const PROGRAM_PHOTO_SIZE = { width: 611, height: 578 } as const;

export const PROGRAM_PHOTOS: Partial<Record<ProgramSlug, ProgramPhoto>> = {
  'medical-health-check-up-at-sane-guruji-vidyalaya': {
    src: medicalHealthCheckupSaneGurujiVidyalayaPhoto,
    alt: 'Collage of doctors examining schoolchildren and a large group of students and staff at a health checkup camp at Sane Guruji Vidyalaya',
  },
  'cpr-awareness-at-audi-showroom-mumbai': {
    src: cprAwarenessAudiShowroomMumbaiPhoto,
    alt: 'Group with a CPR training mannequin beside an IAP \'CPR saves lives\' poster, and a doctor addressing an audience at a car showroom',
  },
  'cpr-awareness-at-chetna-college-bandra': {
    src: cprAwarenessChetnaCollegePhoto,
    alt: 'Dr. Jagruti Sanghvi and two colleagues with a CPR mannequin in front of an Indian Academy of Pediatrics Mumbai banner',
  },
  'menstrual-hygiene-at-adarsh-foundation': {
    src: menstrualHygieneAdarshFoundationPhoto,
    alt: 'Adolescent girls and women seated on the floor listening to a menstrual hygiene talk at a community centre',
  },
  'first-aid-education-at-kdn-shruti-school': {
    src: firstAidEducationKdnShrutiSchoolPhoto,
    alt: 'Collage of a first aid bandaging demonstration and cheering students at KDN Shruti School for the Hearing Impaired',
  },
  'world-kidney-day-at-cooper-hospital': {
    src: worldKidneyDayCooperHospitalPhoto,
    alt: 'Collage of children and parents at a World Kidney Day session at Cooper Hospital, with doctors and a child holding a kidney drawing',
  },
  'saying-no-to-addiction-at-samata-krida-bhavan': {
    src: sayingNoToAddictionSamataKridaBhavanPhoto,
    alt: 'Dr. Jagruti Sanghvi speaking into a microphone beside a projected slide titled \'Your idea of drugs?\'',
  },
  'newborn-week-at-advanced-multispeciality-hospital': {
    src: newbornWeekAdvancedMultispecialityHospitalPhoto,
    alt: 'Dr. Jagruti Sanghvi presenting slides on a laptop to nurses in pink uniforms during Newborn Week',
  },
  'cme-on-good-practices-in-paediatrics': {
    src: cmeGoodPracticesInPaediatricsPhoto,
    alt: 'Collage of doctors attending a CME on good practices in paediatrics in a conference hall, with speakers presenting slides',
  },
  'teenage-relationships-at-gurukul-junior-college': {
    src: teenageRelationshipsGurukulJuniorCollegePhoto,
    alt: 'Collage of a \'Relationships\' session for uniformed students at Gurukul Junior College, with the speaker receiving a bouquet',
  },
  'adolescent-week-at-bhagubhai-polytechnic': {
    src: adolescentWeekDrugAbuseAwarenessBhagubhaiPolytechnicPhoto,
    alt: 'Collage of a large group of polytechnic students in a lecture hall at a drug abuse awareness session, and a speaker beside an IAP banner',
  },
  'diet-to-prevent-obesity-at-chandulal-nanavati-school': {
    src: dietToPreventObesityChandulalNanavatiSchoolPhoto,
    alt: 'Collage of a talk on reading food labels to prevent obesity, doctors beside an IAP banner, and students raising their hands',
  },
  'first-aid-session-at-bhaidas-bhuta-high-school': {
    src: firstAidSessionBhaidasBhutaHighSchoolPhoto,
    alt: 'Collage of a doctor demonstrating first aid on a student volunteer for students in yellow uniforms seated on the floor',
  },
  'health-check-up-camp-at-nsm-school': {
    src: healthCheckupCampNsmSchoolPhoto,
    alt: 'Doctors and two schoolchildren at a health checkup table in front of a Nava Samaj Mandal\'s NSM School banner',
  },
  'basic-life-support-at-garodia-international-school': {
    src: basicLifeSupportGarodiaInternationalSchoolPhoto,
    alt: 'Collage of a CPR demonstration on mannequins for uniformed students at Garodia International School, plus a group photo',
  },
  'nutrition-and-addiction-at-bpm-school': {
    src: nutritionAndAddictionBpmSchoolPhoto,
    alt: 'Collage of a speaker addressing a hall full of students in pink uniforms seated on the floor at BPM School',
  },
  'cpr-workshop-at-irla-nursing-home': {
    src: cprWorkshopIrlaNursingHomePhoto,
    alt: 'Collage of nurses and ward staff practising CPR on adult and infant mannequins under a National CPR Day 2023 banner',
  },
  'kangaroo-mother-care-at-advanced-hospital': {
    src: kangarooMotherCareAdvancedHospitalPhoto,
    alt: 'Dr. Jagruti Sanghvi with nurses in purple uniforms in a hospital ward after a Kangaroo Mother Care session',
  },
  'childhood-obesity-talk-at-aditya-birla-hospital': {
    src: childhoodObesityTalkAdityaBirlaHospitalPhoto,
    alt: 'Dr. Jagruti Sanghvi speaking on stage at the Aditya Birla Memorial Hospital Hypertension Conclave 2023',
  },
  'puberty-workshop-at-shruti-school-juhu': {
    src: pubertyWorkshopShrutiSchoolJuhuPhoto,
    alt: 'Collage of a puberty session with schoolgirls at Shruti School, Juhu, and doctors beside an IAP Mumbai banner',
  },
  'national-deworming-day-at-cooper-hospital': {
    src: nationalDewormingDayCooperHospitalPhoto,
    alt: 'Collage of a deworming awareness event: a speaker, hand-drawn hygiene posters, boxes of medicine, the audience and junior doctors',
  },
  'perils-of-substance-abuse-at-sathaye-college': {
    src: substanceAbuseInTeenagersSathayeCollegePhoto,
    alt: 'Collage of doctors speaking to a packed auditorium of students at Sathaye College on substance abuse',
  },
  'pulse-polio-campaign-at-nurture-and-suture': {
    src: pulsePolioCampaignNurtureAndSuturePhoto,
    alt: 'Dr. Jagruti Sanghvi giving oral polio drops to a toddler at the clinic while a girl watches',
  },
  'faqs-in-vaccination-at-the-indian-medical-association': {
    src: faqsInVaccinationIndianMedicalAssociationPhoto,
    alt: 'Dr. Jagruti Sanghvi speaking at a podium in front of an Indian Medical Association Mumbai West Branch banner',
  },
  // Manifest title: 'Health Checkup Camp For Slum Children' (the design renamed this program).
  'health-check-up-camp-for-children-of-juhu-bandra': {
    src: healthCheckupCampSlumChildrenPhoto,
    alt: 'Collage of a doctor in a face mask examining children\'s eyes and chests at a health checkup camp, plus a photo at the \'Aarogya\' backdrop',
  },
  'womens-day-at-shri-bhagubhai-mafatlal-polytechnic': {
    src: womensDayBhagubhaiMafatlalPolytechnicPhoto,
    alt: 'Collage of a Women\'s Day talk to female students in an auditorium at Shri Bhagubhai Mafatlal Polytechnic',
  },
  'cashless-rashless-trashless-and-carefree-periods': {
    src: cashlessRashlessTrashlessCarefreePeriodsPhoto,
    alt: 'Collage of Dr. Jagruti Sanghvi presenting at a podium to women\'s college students seated on floor mats',
  },
  'micronutrient-deficiency-in-children': {
    src: micronutrientDeficiencyInChildrenPhoto,
    alt: 'Dr. Jagruti Sanghvi presenting beside a screen at a Nutrination Grow event on micronutrient deficiency',
  },
  'cme-on-genetics-at-nanavati-super-speciality-hospital': {
    src: cmeGeneticsNanavatiHospitalPhoto,
    alt: 'Dr. Jagruti Sanghvi presenting a \'Clinical differentials\' slide at a podium during the CME on Genetics at Nanavati Hospital',
  },
};
