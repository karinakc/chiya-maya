# Chiya Maya — Phase 1

A premium editorial site for Chiya Maya, built from scratch on the audited
content of the existing website.

## Run

```bash
npm install
npm run dev     # http://127.0.0.1:5178
npm run build   # typecheck + production build
npm run preview
```

Stack: React 19, Vite, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lucide.

## Phase 1 scope

Built:

- Design system (colour, type, spacing, grain, motion rules).
- Sticky responsive navigation with active-section highlighting, a full-screen
  mobile menu and a persistent "Order on Jiffy" button.
- Cinematic split hero: Devanagari headline, English line, story CTA, Jiffy CTA,
  journey film link, outlet/hours rail, scroll cue. Two authentic frames
  crossfade slowly (courtyard at dusk, neon line under the roof), with a shallow
  parallax drift.
- Brand ticker strip used as the transition into the story.
- Chapter One (The Origin): editorial statement, asymmetric photography,
  pull quote, verified outlet and opening facts.
- Film stage (prepared for Phase 2): full-width cinematic frame of the courtyard
  at night, centred play control, linking to the verified film on YouTube.
- Chapter index: one lead chapter with a large photograph, then three compact
  rows, all with authentic photography.
- Closing footer: verified outlets with directions, contact links, sister brands,
  and a short block that flags unconfirmed content.

Phase 2 shipped the journey chapter (timeline, film player, outlet route) — see
`PHASE-2.md`.

Not built yet (Phase 3): signature food section, full interactive menu, moments
gallery, franchise section, Jiffy order section.

Motion is GSAP + ScrollTrigger only (no 3D, no scroll hijacking). Everything is
disabled under `prefers-reduced-motion`, including the hero crossfade (the second
frame stays hidden). `?static=1` renders the page without motion for visual QA.

Navigation is data-driven. `siteSections` in `src/lib/content.ts` lists the
finished navigation (Home, Our Story, Our Journey, Menu, Moments, Chapters, Visit
Us) and marks each entry `ready`. Only ready entries render, so no link points at
a section that does not exist. When a section ships, set `ready: true`; Our
Journey was switched on with Phase 2.

## Refinement pass (after Phase 1 review)

- Hero: one cinematic stage for both breakpoints instead of duplicated pictures
  (two images, not four). Slow crossfade every ~9 seconds, 2.6 s dissolves, a
  22 s scale drift and a 2.5% parallax. Crops chosen per breakpoint.
- Vertical rhythm: section padding cut from 144 px to 96 px at the largest
  breakpoint, 112 px to 80 px at the middle one, 80 px to 56 px on phones. Inner
  gaps cut to match. Shorter passages: the origin copy is now two sentences plus
  the brand line.
- Photography: mostly image-led layouts. Lead chapter is now a 4:3 photograph
  rather than a row of thumbnails. Reveals now open each frame from a 9% inset
  with a 1.07 to 1 settle, and parallax is capped at 4%.
- Contrast: body copy raised from 50–65% to 70–85% cream on charcoal, and to
  80–85% charcoal on cream. Labels stay quieter but no lower than 55–60%.
- Footer: hours line no longer breaks mid-phrase, all text meets 70% cream, and
  the flags block sits above the legal line.
- Content flags are listed below and shown in the footer until the brand replies.

## Audit of the existing website

Source: https://symphonious-sunshine-8a49e6.netlify.app/ (single page, April 2026).

Preserved, verified content:

- Brand lines: "चिया त माया हो।" / "Tea is love." / "Kathmandu's cosy tea house —
  3 locations, one shared love for chiya."
- Three outlets and exact addresses:
  - Jhamsikhel — Thadodhunga Galli, Jhamsikhel, Kathmandu 44600
  - Panipokhari, Maharajgunj — Docha-Marga, Panipokhari, Maharajgunj, Kathmandu
  - Gairidhara — Gairidhara, Kathmandu
- Direction links (Google Maps short links) — unchanged.
- Opening hours printed on the site: daily 7:00 AM – 9:30 PM. Free parking.
- Phone / WhatsApp +977 985-7089995, email Chiyamaya.nepal@gmail.com.
- Jiffy order link: https://www.jiffy-services.com/
- Journey film: https://youtu.be/s6ly4HJ5J4I
- Instagram, Facebook, Maya Co. Bagaicha family, Maya Chulo and Maya Sekuwa links.
- Menu teasers (no prices on the site): Masala Chiya, Sel Roti, Alu Chop, Pani
  Puri, Pakoda, Hookah.
- Franchise copy and contact route (WhatsApp / email).
- Brand palette from the live CSS: cream `#F7EFDD`, charcoal `#1C1B18`, clay
  `#C1502E`, mustard `#F5B800`, off-white `#FFFDF8`, sand `#EDE3CC`, ink `#6B5B3E`.
- Brand type: Fraunces (display), Nunito (body), Tiro Devanagari Hindi.
- Photography: 15 brand photos used on the old site, now optimised to WebP in
  `public/images/`. All pictures in this build come from the existing website.

## Missing information and assets (needed before Phase 2)

1. Origin story. The old site has no founding story, founder name, founding
   date or "why". Chapter One currently uses only verified lines and observable
   facts. The founder name (Subham, from Butwal) appears only in a third-party
   Facebook post — not confirmed by the brand, so it is not used.
2. Milestones. No timeline exists. Verified dates are thin: a brand post shows a
   "1 Year Anniversary" poster dated 01.01.2025, and a news article says the
   Gairidhara branch opened in May. Both need confirmation before a timeline is
   published.
3. Full menu. There is no menu page, no categories, descriptions or prices.
   "View Full Menu" has nothing to open. Needed: dish names, Nepali names,
   descriptions, prices, dietary notes and food photography.
4. Outlet details. Only street addresses exist. Needed: exact timings per branch
   (Google lists different hours: 6:30–9:50, 7:00–9:50, 7:00–9:45), phone
   numbers per branch, maps place links, seating/parking notes and one good
   interior photo per outlet.
5. Logo. No vector logo file was found; the site uses text. A logo SVG/PNG with
   transparent background is needed for favicon, social and print.
6. Video. Only the YouTube link exists; no local file, poster frame or embed
   permission. Confirm that embedding the film on the site is allowed.
7. Jiffy. The button points to the Jiffy homepage, not a Chiya Maya store page.
   A direct store link (and delivery area info) is needed for one-tap ordering.
8. Franchise. No investment range, requirements, process or FAQ. The current
   section can only use the existing copy.
9. Customer moments. Photos exist (poetry night, live music, book launch,
   anniversary) but no names, dates or quotes. Written testimonials with
   permission are needed.
10. Food photos. Some menu teaser images (chiya glass, hookah) look like stock
    or generated images. Real photography is preferred.
11. Social proof. Google ratings and review counts exist but are not brand-owned
    content. Confirm before publishing any rating.

## Flags shown on the page

These are reported, not corrected. The same text renders in the footer under
"Still being confirmed" and must be removed once the brand confirms each item.

1. Opening hours. The current site prints one set for all outlets, daily
   7:00 AM – 9:30 PM. Google lists 6:30–9:50, 7:00–9:50 and 7:00–9:45 for the
   three branches. One confirmed set is needed.
2. Geographic labels. "Panipokhari, Maharajgunj" is written as one outlet with
   two place names. Gairidhara has no street or ward. The Jhamsikhel galli
   spelling ("Thadodhunga") is not confirmed.
3. History. The founding date and the order the courtyards opened are not
   confirmed. The journey chapter therefore uses the outlet list only, with no
   dates. The origin chapter says "started in Jhamsikhel" because that outlet is
   listed first on the current site, and the brand's own anniversary post.
