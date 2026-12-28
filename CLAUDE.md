# Nurture & Suture: clinic website redesign

A redesign of the website for Nurture & Suture, a surgical and paediatric clinic in Mumbai.
The design is 1440px wide. The owner writes parts of the code too, so keep code readable and add short comments wherever something isn't obvious.

## Working style
- Work in stages. After each stage (usually one commit), stop, report what changed and how it was checked, and wait for explicit approval before starting the next stage.

## Stack
- Vite + React 19 + TypeScript (strict), react-router-dom v6
- Plain CSS3: global files in `src/styles/`, CSS Modules (`Component.module.css`) for components
- Fonts are self-hosted through @fontsource: **Bricolage Grotesque** (500, 700, 800) for headings, **DM Sans** (400, 500, 700) for body text. They're imported in `src/main.tsx`.

## Scripts
- `npm run dev`: dev server
- `npm run build`: `tsc -b && vite build`
- `npm run typecheck`: type-check the app and vite config with no emit
- `npm run lint`: ESLint (typescript-eslint + react-hooks + react-refresh)

## Rules
- **No** Tailwind, styled-components or other CSS-in-JS. **No** inline style objects, except for genuinely dynamic values (such as a computed `top` or a CSS variable set from JS).
- **No** animation libraries (no framer-motion, no GSAP). Use CSS keyframes and small hooks only.
- **Keyframes live only in `src/styles/animations.css`.** CSS Modules reference them by name through `global(name)`, for example `animation-name: global(drift)` (inside a value this is the function form with no leading colon; `:global(...)` there is a syntax error). Never declare `@keyframes` in a module.
- Every animation and transition must be turned off under `prefers-reduced-motion: reduce`. `global.css` has a global rule for this, so don't override it.
- Scroll-driven CSS (`animation-timeline: view()` / `scroll()`) goes **only** inside `@supports (animation-timeline: view())`. Everywhere else the fallback is `hooks/useInView.ts` (IntersectionObserver) or a passive scroll listener with rAF.
- Sections use the global .container for width and side padding; modules only set vertical spacing, with `padding-block` (never the `padding` shorthand, which would wipe the container's side padding). Home sections after the hero use `padding-block: var(--section-space) 0`, so each gap between sections is one --section-space.
- Sections rise into view through `<Reveal>` (`components/ui/Reveal.tsx`).
- Accessibility: use semantic elements, give icon-only buttons an `aria-label`, mark decorative elements `aria-hidden`, and keep focus styles visible (global `:focus-visible { outline: 2px solid var(--teal); outline-offset: 3px }`, white inside the teal footer; aqua fails 3:1 contrast, so don't use it for focus rings).
- Mobile-first. Breakpoints are `max-width: 1024px` and `max-width: 768px` (plus 480px for small tweaks). There must be no horizontal scroll at 375px.
- Content data (nav links, clinic contact details, doctors) lives in `src/data/`, never hard-coded in components.
  Imports between data files go one way: other data files may import from `clinic.ts`, but **`clinic.ts` must not import from other data files** (that would create an import cycle; e.g. the services count is `SERVICES.length`, read where it's used). Doctor lookups by department: `doctorByDepartment` in clinic.ts.
  Data used by only one section can live beside it as `<name>Data.ts` (e.g. `Services/bentoData.ts`, `WhyUs/whyUsData.ts`); move it to `src/data/` once a second page needs it.
- Images live in `src/nurture-suture-assets/` (see its README and manifest.json, which has alt text). Use the `.webp` versions on the web. Don't rename or move these files.

## Folder structure
```
src/
  main.tsx, App.tsx          entry + routes
  styles/                    tokens.css, global.css, animations.css
  components/layout/         Background, ScrollProgress, Header, Footer, ChatLauncher, Layout (.tsx + .module.css); anchorScroll.ts (anchorTop / scrollToAnchor: scroll an element to just under the header)
  components/doctors/        DoctorCard (Home), DoctorProfile (About; root id = doctor slug, so /about#<slug> links to it), cutoutPhoto.module.css (shared cutout photo mask/size)
  components/ui/             Reveal, RingBadge, ButtonLink (pill button: `to` → Link, `href` → <a>; variants primary / secondary / coral / secondaryCoral (coral outline, paediatric pages)), FloatCard, PillBadge (white pill + coloured tag above an h1), StitchedCta (closing banner; size md = Home, lg = About; optional bookTo / bookLabel for the Book button), icons; Placeholder (TEMPORARY stand-in page content, delete once every page is real)
  hooks/                     useInView.ts, usePageTitle.ts, useHeightVar.ts (writes an element's height to a CSS variable), useScrollLock.ts (adds html.scroll-locked while a modal is open), useNow.ts (current time, re-read every 30 s)
  pages/                     Home, About, Services, ServiceDetail, Programs, SocialWork, Contact, NotFound
                             (a real page is <Page>.tsx plus <Page>/sections/<Section>/ folders, as Home, About, Services, ServiceDetail, Programs, SocialWork and Contact do)
                             Contact: Hero, Details (call / visit / hours cards + BookingForm), Map (Google Maps embed, no API key)
                             SocialWork: sections #vaccines / #donations / #media (hero jump links, Home cards via socialWorkPath) use SocialWork/sectionAnchor.module.css so the heading lands under the header; shared SectionHead + SocialWorkCard live at SocialWork/
                             ServiceDetail: one category class on the page root (ServiceDetail/serviceTone.module.css) sets colour variables (--accent, --glance-*, …) that every section reads; unknown slugs render NotFound
  features/booking/          The Contact page's booking form. BookingForm.tsx (+ module; section id #book = BOOKING_FORM_ID) is the only React file; the rest is pure TS: types.ts (BookingValues, EMPTY_BOOKING, BookingErrors), bookingOptions.ts (DOCTOR_OPTIONS incl. NOT_SURE, PURPOSES), dates.ts (Mumbai "today"/now, 'YYYY-MM-DD' helpers), slots.ts (MORNING_SLOTS, availableSlots(date, now), isClinicDay), prefill.ts (parseBookingParams: ?doctor / ?service / ?topic=talk; keeps the service slug in values.service so the message can name it), validate.ts (validate(values, now), normalisePhone), whatsapp.ts (buildBookingMessage, bookingWhatsAppUrl → wa.me link or null, bookingServiceTitle (the "For:" pill and the message's service share it)); slots.ts also has slotChoices (the chips the form shows)
  data/                      nav.ts (NAV_ITEMS, bookingFormPath(params?) → /contact?…#book: use it for every "Book" link, so it lands on the form), clinic.ts (CLINIC contact details + address (line1/line2/area/landmark, oneLine, directionsUrl), CLINIC_HOURS (structured; CLINIC.hours text, CLINIC_HOURS_ROWS (hours card) and the booking slots derive from it) + formatClockTime, CLINIC.address.mapEmbedUrl, CLINIC_FACTS headline numbers, DOCTORS (each with optional whatsapp), NOT_SURE_ROUTE), services.ts (SERVICES, SERVICE_CATEGORIES + helpers incl. getRelated and bookingPath (/contact?doctor=…&service=…); link to a service with servicePath(slug), which only accepts real slugs, or to a filtered list with servicesListPath(category)), serviceDetails.ts (SERVICE_DETAILS: optional long-form content per slug, merged into SERVICES as `detail`; it imports only types from services.ts, so data flows serviceDetails → services), programs.ts (PROGRAMS, PROGRAM_CATEGORIES with tone + fallback icon, helpers incl. getProgram, programsByCategory, categoryCounts, programPath(slug) (/programs?program=…), programsCountLabel ("29+", used on Home and About), PROGRAM_STATS), programPhotos.ts (PROGRAM_PHOTOS keyed by ProgramSlug, alt from the manifest; imports only types from programs.ts), socialWork.ts (MR_CAMPAIGN { featured, schoolDrives }, DONATIONS, mrDriveCount, socialWorkPath(section) → /social-work#vaccines | #donations), socialWorkPhotos.ts (SOCIAL_WORK_PHOTOS keyed by SocialWorkSlug; imports only types from socialWork.ts)
  nurture-suture-assets/     brand, doctors, programs, social-work and other images
```

## How the shell works
- `App.tsx` uses BrowserRouter with one layout route. `Layout` renders: skip link, ScrollProgress, Background (`variant="home"` on `/`, otherwise `"inner"`), Header, `<main id="main">` + `<Outlet />`, Footer, ChatLauncher. On a pathname or hash change it scrolls to the `#hash` element if there is one (smooth unless reduced motion; aimed at the layout position so Reveal's transform doesn't cause an overshoot), otherwise to the top. Give hash targets `scroll-margin-top: var(--anchor-offset)` so the sticky header doesn't cover them. For same-page hash links use `<Link to="#id">` (or ButtonLink `to`), not a plain `href="#id"`, so this smooth scroll runs. It runs on every navigation (it depends on `location.key`), so clicking the same hash link again scrolls again. A page that manages its own scroll can navigate with `state: { keepScroll: true }` to skip it (the Services and Programs filters do; ignored on Back/Forward). Back/Forward that only changes the ?query on the same page (no hash) keeps the scroll too, so closing the Programs dialog with Back doesn't jump.
- Header writes its measured height to `--header-h` on `<html>` (useHeightVar). Use it for anything that sticks under the header (e.g. `top: var(--header-h)`).
- Services page: the category filter lives in the URL (`?filter=surgical | paediatric`, none = all), changed with `replace`. Its sticky bar sits at `top: var(--header-h)` and writes its own height to `--filter-h`, and the `#surgical` / `#paediatric` sections use `scroll-margin-top: calc(var(--header-h) + var(--filter-h))` (the global --anchor-offset is unchanged).
- Programs page: everything is in the URL: `?category=<id>` (replace), `?all=1` ("Show all", replace), `?program=<slug>` (the details dialog; a card click pushes it with `state.programDialog`, so closing goes Back; opened from a link, closing just drops the param). A program opened from a link switches the filter / expands "All" so its card exists behind the dialog. The dialog is a native `<dialog>` + showModal(); focus returns to the opening card (or the sr-only grid heading). Category ink colours: `Programs/programTone.module.css` (one class per tone, with the global .tone-*).
- Contact form (booking): there's no booking backend. A time slot is only the patient's *preferred* time (no "booked" slots; the clinic calls to confirm), and submitting opens WhatsApp (`bookingWhatsAppUrl`) with a prefilled message to the chosen doctor's number, or NOT_SURE_ROUTE's for "Not sure yet". Nothing is sent to a server or stored. "Today" and past slots are judged in Mumbai time (IST), not the browser's time zone; pass `now` into availableSlots / validate.
- Every page calls `usePageTitle('About')` → "About | Nurture & Suture". Home calls `usePageTitle()` for the site default. An optional second argument sets the page's meta description (restored to index.html's default on unmount).
- Background blob `top`s in `BLOB_TOPS` (Background.tsx) are percentages of the page height, so they follow the page on every screen size. Home places one blob behind each of Services, Doctors, Why us and Community. Keep the last blob at ≤ ~76% so it ends above the footer, and retune the inner values when real inner pages land.
- Header menu state is "the path it was opened on", so a route change closes it with no effect. Keep that pattern (the react-hooks lint rules flag setState-in-effect).
- Z-index scale: skip link 100, ScrollProgress 60, Header 50, ChatLauncher 40, Services filter bar 30, Background -1 (inside Layout's isolated stacking context).

## Design tokens (`src/styles/tokens.css`, on `:root`)
| Token | Value |
|---|---|
| --bg | #F2F9F8 |
| --dot | #C6DEE0 |
| --surface | #FFFFFF |
| --border | #E2EEF0 |
| --ink | #0B2F33 |
| --ink-soft | #48676B |
| --teal | #116069 |
| --teal-dark | #0B4249 |
| --teal-tint | #E6F6F5 |
| --aqua | #00ADB3 |
| --aqua-light | #7FE3E7 |
| --aqua-text | #00989E (aqua for large text on --bg, 3.29:1; use instead of --aqua for text) |
| --coral | #FF6B6B |
| --coral-deep | #E8574F |
| --footer-text | #CFE6E8 |
| --footer-muted | #A9CFD2 |
| --footer-accent | #9BE3E6 |
| --blob-mint | #D9F4F1 |
| --blob-peach | #FFE3DC |
| --blob-blue | #E0EEFF |
| --blob-butter | #FFF4D6 |
| --blob-green | #E6F6E0 (Programs: nutrition) |
| --blob-lavender | #F1E8FF (Programs: public awareness) |
| --font-head | 'Bricolage Grotesque', sans-serif |
| --font-body | 'DM Sans', sans-serif |
| --radius-pill | 999px |
| --radius-lg | 44px |
| --container | 1200px |
| --section-space | clamp(72px, 9vw, 120px) (gap between Home sections) |
| --anchor-offset | 112px (scroll-margin-top for #hash targets; clears the sticky header) |
| --header-h | 96px (84px ≤768px): fallback; Header overwrites it with its measured height |
| --filter-h | 72px (67px ≤480px, 60px ≤380px): fallback; the Services filter bar overwrites it with its measured height |
| --shadow-card | 0 12px 32px -18px rgba(17,96,105,.35) |
| --shadow-lift | 0 30px 60px -28px rgba(17,96,105,.45) |
| --ease-out | cubic-bezier(.2,.8,.2,1) |

## Global utility classes
- `global.css`: `.h` (heading font, letter-spacing -0.035em; `h1`–`h3` and `.h` also get `text-wrap: balance`, so keep a hyphenated word in a heading together with a non-breaking hyphen `\u2011`), `.section-title` (section h2 size/weight; use as `h section-title`), `.tone-mint` / `.tone-peach` / `.tone-blue` / `.tone-butter` / `.tone-green` / `.tone-lavender` (pastel backgrounds; modules keep the matching text colours), `.button-row` (flex row of ButtonLinks, stacked full width under 480px; set the gap in the module), `.container` (max-width var(--container), centred, padding-inline 32px / 20px under 768px), `.grid-quad` (4-up card grid: 4 columns, 2 × 2 from 560–1123px, 1 below; used by WhyUs and Community, not the bento), `.sr-only`, `html.scroll-locked` (set by useScrollLock)
- `animations.css` utilities: `.spin` `.cspin` `.spin-s` `.draw` `.stitch` (animation only: set the dash pattern per element, summing to 28, e.g. 14 14) `.bob` `.bob2` `.rip` `.rip2` `.pulse` `.marquee`/`.track` `.lift`/`.arr` (an `.arr` anywhere inside a hovered/focused link or button nudges right; no module copies needed) `.out` `.fill`, `.blink` `.sway` `.wave` `.beat` `.fl` `.tw` `.words`. Keyframes used only by components through `global()`: `drift` (blobs), `grow` (progress bar), `drop` (mobile menu), `pop` (chat bubble), `dialog-in` (Programs dialog)

## Phases
- **Phase 1 (current):** setup and the shared foundation (background, scroll progress, header, footer, chat launcher, layout, routing, animation utilities). Pages are placeholders.
- Phase 2: Home page. Later phases: the other pages and the WhatsApp AI chat assistant.
