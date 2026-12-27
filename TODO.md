# TODO

Follow-ups that aren't part of the current stage.

## Check with the clinic

- **WhatsApp Business numbers for both doctors** (`whatsapp` on each doctor in `DOCTORS`, `src/data/clinic.ts`; country code + number, digits only, e.g. `919820012345`): the Contact form sends booking requests to these through WhatsApp. Until they're set, the form can't send to that doctor.
- **Who handles "Not sure yet" requests** (`NOT_SURE_ROUTE` in `src/data/clinic.ts`): the slug of the doctor whose WhatsApp receives Contact form requests where the patient picked "Not sure yet" (this includes every health-talk invitation from the Programs page).
- **PPE donation numbers** (`DONATIONS` in `src/data/socialWork.ts`): "50 PPE kits" (`kits`, also the Social Work hero stat) and "450 bananas" for HBT Hospital, Jogeshwari. Confirm both.
- **MR school drives** (`MR_CAMPAIGN.schoolDrives` in `src/data/socialWork.ts`): confirm the three schools (Jamnabai Narsee, Utpal Sanghvi International, Chatrabhuj Narsee Memorial), that both doctors ran the first two, and that the CNMS drive was organised with Dr. Deepak Sawant, then Health Minister of Maharashtra.
- **Programs hero stats** (`PROGRAM_STATS` in `src/data/programs.ts`): "10+ schools & colleges" and "1,500+ students reached" come from the design and are unverified. Confirm both numbers, or drop them.
- **Program photos**: every one of the 29 programs has a photo (`src/data/programPhotos.ts`). One match relies on the manifest's old title: "Health Check-up Camp for Children of Juhu–Bandra" uses `health-checkup-camp-slum-children` (old title "Health Checkup Camp For Slum Children"). Confirm it's the same event.
- **Dr. Jagruti's "Medical associations" chip** (`hospitals` in `src/data/clinic.ts`): replace with the real association names, or remove it.
- **Both doctors' bios** (`bio` in `src/data/clinic.ts`): confirm the wording.
- **Media claim** (About page, "In the media" card, and `MEDIA_CHANNELS`): confirm that both doctors appeared on all four channels, and that it was about COVID-19.
- **Detail content for 13 services** (`SERVICE_DETAILS` in `src/data/serviceDetails.ts`): only laparoscopic surgery and childhood vaccination have it. The rest show the compact detail page (hero, "At a glance", related, CTA) until the clinic supplies an intro, sections, benefits and a list for each:
  - Surgical: General, GI & Laparoscopic Surgery · Hernia Repair · Thyroid Surgery · Varicose Veins Treatment · Breast Lumps & Cancer · Surgery for Piles · Anal Fissures · Anal Fistulae
  - Paediatric: Adolescent Vaccination · Paediatric Allergy & Asthma · Adolescent Health · Lactation Counselling · Childhood Nutrition
  - Nothing in this repo has detail text for any of them (searched the asset README and manifest, git history and the source). The only related content is each doctor's "Specialist in" list (`specialistIn` in `src/data/clinic.ts`), e.g. laparoscopic splenectomy, surgery of GERD, complex GI surgery: procedure names only, no descriptions.

## Later pages

- **Contact page `?topic=talk`**: the Programs CTA ("Contact us") links to `/contact?topic=talk`. `parseBookingParams` (`src/features/booking/prefill.ts`) already turns it into purpose "Invite for a health talk" + doctor "Not sure yet"; the Contact page UI (Stage 2) still has to use it.
