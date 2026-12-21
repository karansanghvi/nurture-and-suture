# Nurture & Suture: image assets

Every image from the old `nurture-suture` React site, renamed and sorted into folders.
**50 images** in total (41 also come as optimised `.webp` copies).

## Folder structure

| Folder | Images | `.webp` copies | Contents |
|---|---|---|---|
| `brand/` | 2 | — | Clinic logo and favicon |
| `doctors/` | 4 | 4 | Dr. Parthiv and Dr. Jagruti Sanghvi: transparent cutouts (home page) and desk photos (About Us) |
| `illustrations/` | 1 | 1 | 3D illustration of two doctors (home hero) |
| `programs/` | 29 | 29 | One photo/collage per program in src/data/programsData.json (29 programs) |
| `social-work/` | 6 | 6 | MR vaccine campaign, blood donation and PPE kit donation photos (socialWorkData.json) |
| `credentials/` | 1 | 1 | Certificates (AWESOME EMBICON 2023); not used on the old site |
| `backgrounds/` | 2 | — | Light hexagon/ECG line-art backgrounds (hero and footer/page banners) |
| `icons/` | 3 | — | Contact icons: phone, location, clock |
| `unused/` | 2 | — | Images in the old repo that no code referenced |

## Naming
- All names are lowercase kebab-case. Program and social-work images are named after their titles in `programsData.json` / `socialWorkData.json`, with spelling fixed (awareness, hygiene, deworming, obesity, checkup, children).
- Every photo has two versions with the same name: the original `.png` and a `.webp` (quality 80, longest side max 1600px; none of the originals is larger than that, so none were resized). **Use the `.webp` on the web.**
- Icons, the logo, the favicon and the backgrounds are kept only in their original format.

## manifest.json
One entry per image:

| Field | Meaning |
|---|---|
| `file` | The file to use (the `.webp` if there is one, otherwise the original) |
| `original` | The original-format copy in this folder |
| `oldPath` | Where it lived in the old repo |
| `category` | Folder name |
| `width`, `height` | Pixel size of the original |
| `alt` | Alt text written from looking at the image (empty for the decorative backgrounds, which should get `alt=""`) |
| `usedFor` | Where/how the old site used it; for programs and social work, it gives the exact title from the data JSON |
| `usedInOldSite` | `false` if no code in the old repo referenced it |

## Notes
- `programs/cpr-awareness-audi-showroom-mumbai` was `cpr_awarness_bmw.png` in the old repo. The old code and data map it to the Audi showroom program, so the Audi name is kept.
- `unused/mail-icon.png` and `unused/user-icon.png` (old `Group 2.png` / `Group 3.png`) are icons with transparent backgrounds that nothing referenced.
- The default React `src/logo.svg` was left out on purpose.
