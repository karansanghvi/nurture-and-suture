/*
 * Community programs: talks, camps and workshops by the clinic's doctors.
 * Content taken from the Nurture & Suture design file (29 programs).
 * Photos are matched separately (programPhotos.ts), so this file stays plain text.
 */
import {
  AppleIcon, HeartIcon, PersonIcon, PlusSquareIcon, StethoscopeIcon, UsersIcon, type IconComponent,
} from '../components/ui/icons';

/** Pastel tones a category can use: each is a global .tone-<name> class (background).
    The matching text colour (ink) is set in the component's CSS module. */
export type ProgramTone = 'mint' | 'peach' | 'blue' | 'butter' | 'green' | 'lavender';

/**
 * Filter categories, in chip order.
 * `Icon` is the fallback shown on a tinted panel when a program has no photo.
 */
export const PROGRAM_CATEGORIES = [
  { id: 'adolescent-health', label: 'Adolescent health', tone: 'peach', Icon: PersonIcon },
  { id: 'cpr-first-aid', label: 'CPR & first aid', tone: 'mint', Icon: HeartIcon },
  { id: 'doctors-nurses', label: 'For doctors & nurses', tone: 'blue', Icon: StethoscopeIcon },
  { id: 'health-camps', label: 'Health camps', tone: 'butter', Icon: PlusSquareIcon },
  { id: 'nutrition', label: 'Nutrition', tone: 'green', Icon: AppleIcon },
  { id: 'public-awareness', label: 'Public awareness', tone: 'lavender', Icon: UsersIcon },
] as const satisfies ReadonlyArray<{ id: string; label: string; tone: ProgramTone; Icon: IconComponent }>;

export type ProgramCategory = (typeof PROGRAM_CATEGORIES)[number]['id'];
export type ProgramCategoryInfo = (typeof PROGRAM_CATEGORIES)[number];

export interface Program {
  slug: string;
  title: string;
  category: ProgramCategory;
  description: string;
}

/** In display order: the first 8 are what "All" shows before "Show all". */
export const PROGRAMS = [
  {
    slug: 'medical-health-check-up-at-sane-guruji-vidyalaya',
    title: 'Medical Health Check-up at Sane Guruji Vidyalaya',
    category: 'health-camps',
    description:
      'Dr. Jagruti Sanghvi volunteered with other doctors at a school health check-up camp organised by the Inner Wheel Club of Bombay Airport.',
  },
  {
    slug: 'cpr-awareness-at-audi-showroom-mumbai',
    title: 'CPR Awareness at Audi Showroom, Mumbai',
    category: 'cpr-first-aid',
    description:
      'A CPR awareness programme at the Audi showroom in Mumbai, organised by the Indian Academy of Paediatrics (IAP).',
  },
  {
    slug: 'cpr-awareness-at-chetna-college-bandra',
    title: 'CPR Awareness at Chetna College, Bandra',
    category: 'cpr-first-aid',
    description:
      'With colleagues Dr. Amruta Shirodkar and Dr. Reepa Agrawal, a CPR awareness session at Chetna College of Management Studies, organised by IAP Mumbai.',
  },
  {
    slug: 'menstrual-hygiene-at-adarsh-foundation',
    title: 'Menstrual Hygiene at Adarsh Foundation',
    category: 'adolescent-health',
    description:
      'A talk on menstrual hygiene for adolescent girls living along the railway line near Kurla station.',
  },
  {
    slug: 'first-aid-education-at-kdn-shruti-school',
    title: 'First Aid Education at KDN Shruti School',
    category: 'cpr-first-aid',
    description:
      'First aid taught to hearing-impaired adolescent students at Juhu, who lip-read, interacted brilliantly and asked many questions.',
  },
  {
    slug: 'world-kidney-day-at-cooper-hospital',
    title: 'World Kidney Day at Cooper Hospital',
    category: 'public-awareness',
    description:
      'A talk on genital hygiene for patients with kidney disease and their parents, marking World Kidney Day on 14 March.',
  },
  {
    slug: 'saying-no-to-addiction-at-samata-krida-bhavan',
    title: 'Saying No to Addiction at Samata Krida Bhavan',
    category: 'adolescent-health',
    description:
      'A talk for the youth of Kandivali at the \'Truth for Youth\' workshop by Ayurdeep Trust and Arogya Bharati.',
  },
  {
    slug: 'newborn-week-at-advanced-multispeciality-hospital',
    title: 'Newborn Week at Advanced Multispeciality Hospital',
    category: 'doctors-nurses',
    description:
      'Sessions for nurses on identifying common confusing signs in healthy newborns, at Advanced Multispeciality Hospital and Irla Maternity Home.',
  },
  {
    slug: 'cme-on-good-practices-in-paediatrics',
    title: 'CME on Good Practices in Paediatrics',
    category: 'doctors-nurses',
    description:
      'A continuing medical education session on good practices in paediatrics, conducted for IAP Mumbai.',
  },
  {
    slug: 'teenage-relationships-at-gurukul-junior-college',
    title: 'Teenage Relationships at Gurukul Junior College',
    category: 'adolescent-health',
    description:
      'An interactive, introspective session on teenage relationships for 550 Std 12 students in four batches at Ghatkopar.',
  },
  {
    slug: 'adolescent-week-at-bhagubhai-polytechnic',
    title: 'Adolescent Week at Bhagubhai Polytechnic',
    category: 'adolescent-health',
    description:
      'A drug abuse and addiction awareness session covering smoking, vaping, cannabis and alcohol, ending with a pledge to say no to drugs.',
  },
  {
    slug: 'diet-to-prevent-obesity-at-chandulal-nanavati-school',
    title: 'Diet to Prevent Obesity at Chandulal Nanavati School',
    category: 'nutrition',
    description:
      'Sessions for 400+ students across two schools on preventing childhood obesity through exercise, diet and reading food labels.',
  },
  {
    slug: 'first-aid-session-at-bhaidas-bhuta-high-school',
    title: 'First Aid Session at Bhaidas Bhuta High School',
    category: 'cpr-first-aid',
    description:
      'An engaging session with practical demonstrations of first aid safety measures for 90–100 students.',
  },
  {
    slug: 'health-check-up-camp-at-nsm-school',
    title: 'Health Check-up Camp at NSM School',
    category: 'health-camps',
    description:
      'A school health check-up camp for pre-primary and primary children in Vile Parle East, organised by the Rotary Club of Bombay.',
  },
  {
    slug: 'basic-life-support-at-garodia-international-school',
    title: 'Basic Life Support at Garodia International School',
    category: 'cpr-first-aid',
    description:
      'A Basic Life Support session for IBDP students, with fellow paediatricians on behalf of IAP Mumbai.',
  },
  {
    slug: 'nutrition-and-addiction-at-bpm-school',
    title: 'Nutrition and Addiction at BPM School',
    category: 'nutrition',
    description:
      'An awareness session for around 450 students on junk food, reading food labels, \'eating a rainbow\' and saying no to drugs.',
  },
  {
    slug: 'cpr-workshop-at-irla-nursing-home',
    title: 'CPR Workshop at Irla Nursing Home',
    category: 'cpr-first-aid',
    description:
      'A hands-on BLS workshop for around 22 nurses, aayahs and ward boys during CPR week, practising on mannequins.',
  },
  {
    slug: 'kangaroo-mother-care-at-advanced-hospital',
    title: 'Kangaroo Mother Care at Advanced Hospital',
    category: 'doctors-nurses',
    description:
      'An interactive session on kangaroo mother care with the nurses and aayahs of Advanced Multispeciality Hospital.',
  },
  {
    slug: 'childhood-obesity-talk-at-aditya-birla-hospital',
    title: 'Childhood Obesity Talk at Aditya Birla Hospital',
    category: 'nutrition',
    description:
      'An invited talk on childhood obesity at the Hypertension Conclave, Aditya Birla Memorial Hospital, Pune.',
  },
  {
    slug: 'puberty-workshop-at-shruti-school-juhu',
    title: 'Puberty Workshop at Shruti School, Juhu',
    category: 'adolescent-health',
    description:
      '\'Puberty: I am Ready\', a session for hearing-impaired children organised by IAP Mumbai with the Inner Wheel Club of Bombay.',
  },
  {
    slug: 'national-deworming-day-at-cooper-hospital',
    title: 'National Deworming Day at Cooper Hospital',
    category: 'public-awareness',
    description:
      'A public awareness programme on worm infestations, with handwashing steps and a street play by junior doctors (17 Feb 2023).',
  },
  {
    slug: 'perils-of-substance-abuse-at-sathaye-college',
    title: 'Perils of Substance Abuse at Sathaye College',
    category: 'adolescent-health',
    description:
      'With IAP Mumbai colleagues, a talk for 200 junior college students in Vile Parle on substance abuse in teenagers.',
  },
  {
    slug: 'pulse-polio-campaign-at-nurture-and-suture',
    title: 'Pulse Polio Campaign at Nurture & Suture',
    category: 'public-awareness',
    description:
      'A pulse polio vaccination campaign held at the clinic.',
  },
  {
    slug: 'faqs-in-vaccination-at-the-indian-medical-association',
    title: 'FAQs in Vaccination at the Indian Medical Association',
    category: 'doctors-nurses',
    description:
      'An interactive session on frequently asked questions in vaccination for senior doctors of IMA (Mumbai West).',
  },
  {
    slug: 'health-check-up-camp-for-children-of-juhu-bandra',
    title: 'Health Check-up Camp for Children of Juhu–Bandra',
    category: 'health-camps',
    description:
      'A health check-up camp for children from the Juhu–Bandra area, organised by Kshamata, an NMIMS pharmacy students\' initiative.',
  },
  {
    slug: 'womens-day-at-shri-bhagubhai-mafatlal-polytechnic',
    title: 'Women\'s Day at Shri Bhagubhai Mafatlal Polytechnic',
    category: 'adolescent-health',
    description:
      '\'Guiding Girls Safely into Womanhood\', a session for 100+ teenage students on International Women\'s Day.',
  },
  {
    slug: 'cashless-rashless-trashless-and-carefree-periods',
    title: 'Cashless, Rashless, Trashless and Carefree Periods',
    category: 'adolescent-health',
    description:
      'A session on period care for students of Maniben Nanavati Women\'s College, as part of a National Social Service camp.',
  },
  {
    slug: 'micronutrient-deficiency-in-children',
    title: 'Micronutrient Deficiency in Children',
    category: 'doctors-nurses',
    description:
      'A talk on micronutrient deficiency in children for a group of budding paediatricians.',
  },
  {
    slug: 'cme-on-genetics-at-nanavati-super-speciality-hospital',
    title: 'CME on Genetics at Nanavati Super Speciality Hospital',
    category: 'doctors-nurses',
    description:
      'A case discussion at the CME \'Genetics: The Present and Future of Medicine\'.',
  },
] as const satisfies readonly Program[];

export type ProgramSlug = (typeof PROGRAMS)[number]['slug'];

/* ---------- Helpers ---------- */

/** Every program slug, for checking a value read from the URL. */
const PROGRAM_SLUGS: ReadonlySet<string> = new Set(PROGRAMS.map((p) => p.slug));

export function isProgramSlug(value: string | null | undefined): value is ProgramSlug {
  return value != null && PROGRAM_SLUGS.has(value);
}

export function isProgramCategory(value: string | null | undefined): value is ProgramCategory {
  return PROGRAM_CATEGORIES.some((c) => c.id === value);
}

/** The program with this slug, or undefined (e.g. a mistyped ?program= in the URL). */
export function getProgram(slug: string): (typeof PROGRAMS)[number] | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

/** A category's label, tone and fallback icon. */
export function getProgramCategory(id: ProgramCategory): ProgramCategoryInfo {
  // Safe: `id` is typed, so it is always one of PROGRAM_CATEGORIES.
  return PROGRAM_CATEGORIES.find((c) => c.id === id)!;
}

/** Programs in one category, in display order. */
export function programsByCategory(category: ProgramCategory) {
  return PROGRAMS.filter((p) => p.category === category);
}

/** How many programs each category has (the counts on the filter chips). */
export const categoryCounts = Object.fromEntries(
  PROGRAM_CATEGORIES.map((c) => [c.id, programsByCategory(c.id).length]),
) as Record<ProgramCategory, number>;

/** Link that opens one program's details on the Programs page. Only real slugs are accepted. */
export function programPath(slug: ProgramSlug): string {
  return `/programs?program=${slug}`;
}

/** "29+": the program count shown around the site (Home community stats, About stats and values). */
export const programsCountLabel = `${PROGRAMS.length}+`;

/** Hero numbers from the design that the clinic hasn't confirmed yet (see TODO.md). */
export const PROGRAM_STATS = {
  schools: '10+',
  students: '1,500+',
} as const;

/** "In partnership with" card on the Programs hero, in display order. */
export interface Partner {
  name: string;
  /** Second line, e.g. the branch */
  detail: string;
  tone: ProgramTone;
}

export const PARTNERS: readonly Partner[] = [
  { name: 'Indian Academy of Paediatrics', detail: 'Mumbai branch', tone: 'mint' },
  { name: 'Rotary Club of Bombay', detail: '& Interact club', tone: 'peach' },
  { name: 'Inner Wheel Club', detail: 'of Bombay', tone: 'blue' },
  { name: 'Indian Medical Association', detail: 'Mumbai West', tone: 'butter' },
  { name: 'Cooper Hospital', detail: 'Juhu', tone: 'lavender' },
  { name: 'Nanavati Super Speciality', detail: 'Hospital', tone: 'green' },
];
