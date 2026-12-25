# TODO

Follow-ups that aren't part of the current stage.

## Check with the clinic

- **Dr. Jagruti's "Medical associations" chip** (`hospitals` in `src/data/clinic.ts`): replace with the real association names, or remove it.
- **Both doctors' bios** (`bio` in `src/data/clinic.ts`): confirm the wording.
- **Media claim** (About page, "In the media" card, and `MEDIA_CHANNELS`): confirm that both doctors appeared on all four channels, and that it was about COVID-19.
- **Detail content for 13 services** (`SERVICE_DETAILS` in `src/data/serviceDetails.ts`): only laparoscopic surgery and childhood vaccination have it. The rest show the compact detail page (hero, "At a glance", related, CTA) until the clinic supplies an intro, sections, benefits and a list for each:
  - Surgical: General, GI & Laparoscopic Surgery · Hernia Repair · Thyroid Surgery · Varicose Veins Treatment · Breast Lumps & Cancer · Surgery for Piles · Anal Fissures · Anal Fistulae
  - Paediatric: Adolescent Vaccination · Paediatric Allergy & Asthma · Adolescent Health · Lactation Counselling · Childhood Nutrition
  - Nothing in this repo has detail text for any of them (searched the asset README and manifest, git history and the source). The only related content is each doctor's "Specialist in" list (`specialistIn` in `src/data/clinic.ts`), e.g. laparoscopic splenectomy, surgery of GERD, complex GI surgery: procedure names only, no descriptions.
