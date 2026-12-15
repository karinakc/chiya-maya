# Chiya Maya — Phase 2: The Journey

Phase 2 turns the prepared film stage into a full journey chapter. It adds
`#journey` between Our Story and the chapter index, and does not touch the hero,
palette, type or layout system from Phase 1.

## What shipped

- `src/components/Journey.tsx` — the chapter:
  1. Opening spread: chapter label, statement, two short passages (who, and
     where the name came from), a small meta rail and one tall photograph of the
     courtyard after dark.
  2. The film: a cinematic still from the film, one large play control, film
     title, length and credit. Pressing play loads the film from
     `youtube-nocookie.com`; nothing third-party loads before that. A "Watch on
     YouTube" link is always present.
  3. The timeline: a left rail with a progress line that fills as the reader
     scrolls, five milestones, two with photographs in alternating positions.
  4. The route: the three outlets read as growth (Devanagari numerals, address,
     "since" line, directions link), not as cards.
  5. Hand-off: a mustard band that links to the Chapter ०३ (Chiya & Khaja) entry
     in the chapter index.
- `src/components/FilmStage.tsx` — rewritten as a click-to-play player. If
  `film.embed` in `content.ts` is empty, the cover becomes a plain link to
  YouTube instead of an embed.
- `src/components/Chapters.tsx` — the index now starts at Chapter ०३ (Chiya &
  Khaja); the built journey no longer appears as a "next chapter".
- `src/lib/content.ts` — `journey` (copy, milestones, route, hand-off), `film`
  (cover, embed, credit), outlet `since` lines, `siteSections` with
  `journey: ready`.
- `src/lib/motion.ts` — `[data-progress-line]` scroll-scrubbed fill for the
  timeline (0 → 1 scaleY). Reveals, image reveals and parallax are the Phase 1
  ones, reused.
- Navigation: Our Journey is live. Home, Our Story, Our Journey, Chapters and
  Visit Us render; Menu and Moments stay `ready: false` for Phase 3.
- `public/images/film-cover.jpg` — a real still from the film (YouTube frame
  3, cropped to remove the pillarbox bars).

## Sources for every date and claim

| Claim on the page | Source |
| --- | --- |
| Opened in Jhamsikhel at the English New Year | Nepal News feature by Prabhakar Gautam, 4 Oct 2025 — "The 'Chiya Maya' that started in Jhamsikhel at the English New Year" |
| January 2024 as the year and month | The same article, plus the brand's "1 Year Anniversary" post dated 01.01.2025 (noted in Phase 1). The exact day is **not** printed. |
| Owner is Shubham Ghimire; he ran a tea house in Butwal at 21; the name came from "Chiyaholic"; the house is named after his mother | Same article: "Shubham Ghimire, owner of 'Chiya Maya'"; "I named the Kathmandu branch 'Chiya Maya' from the original 'Chiyaholic' in Butwal"; "Shubham was 21 when he started 'Chiyaholic' in Sukhhanagar, Butwal"; "'Chiya Maya' is named after the owner's mother" |
| Panipokhari is the second courtyard | Film transcript: "Launched in Jhamsikhel, scaled to Panipokhari and further expanded into Gairidhara"; the July 2024 third-party food video also calls Panipokhari the second outlet. **No month** is printed. |
| Gairidhara opened in May 2025 | Same article: "In May, 'Chiya Maya' opened its third branch in Gairidhara"; the brand's own reel "Chiya Maya Gairidhara begins today" |
| Third branch; queue at the new branch | Same article: "Even at the new branch, customer footfall is rising." |
| "Two years, on camera", April 2026 | YouTube: "3 BRANDS. 5 OUTLETS. 2 YEARS \\| CHIYAMAYA \\| HOW ITS DONE EP 2", Sisan Baniya, published 27 Apr 2026, 12:52 |
| Nagpokhari exists, date unknown | The brand's Instagram profile lists Jhamsikhel, Panipokhari, Gairidhara and Nagpokhari. No date on any post that was checked. |

Sources:

- https://english.nepalnews.com/s/entertainment-lifestyle/sipcity
- https://www.youtube.com/watch?v=s6ly4HJ5J4I
- https://www.instagram.com/chiyamaya_
- https://www.facebook.com/p/Chiya-Maya-61555177881412/

Nothing on the page is invented. The page prints "2024" where only the year is
confirmed, prints "Date to be confirmed" for the announced Nagpokhari address,
and labels the timeline's source in a note under it.

## Missing historical information

Still needed before the timeline can be called complete:

1. **Founding day.** News says "the English New Year". The anniversary poster
   suggests 1 January. The brand must confirm the exact day and year in writing.
2. **Panipokhari opening month.** Only the year is known.
3. **Nagpokhari.** Opening date, full address and whether it is a fourth Chiya
   Maya outlet. The current website still says "3 locations" and Instagram lists
   four.
4. **Founder confirmation.** Name, age, the Butwal tea house and the naming story
   come from a press interview. The brand has not confirmed them for this site.
   The mother's name is not published.
5. **Events with dates.** Poetry nights, open mics and the anniversary are real
   (brand posts, press) but no dated event record was provided.
6. **One photograph per outlet.** All journey photographs are brand images but
   are not tied to a named outlet, so no caption claims one.
7. **Film permission.** The film is published by Sisan Baniya. The embed uses the
   standard YouTube player and loads only after a click. Written permission for
   a local, self-hosted video is still preferred.
8. **Menu, prices, moments quotes, logo vector, direct Jiffy store link,
   franchise terms** — unchanged from Phase 1; needed for Phase 3.

The footer "Still being confirmed" block now lists five items: opening hours,
place names, origin details, the fourth outlet, and the Panipokhari month.

## Motion and accessibility

- Reveals, image reveals, parallax and the timeline progress use GSAP +
  ScrollTrigger only. No 3D, WebGL or scroll hijacking; scrolling is native.
- `prefers-reduced-motion` (and `?static=1` for QA) turns all of it off. The
  timeline renders as a plain list with a full rule.
- The film cover is one large button (or link) with an accessible name. The
  player, when loaded, has a `title`, `allowFullScreen` and a privacy-friendly
  host.
- The timeline is an ordered list. Milestone nodes and the progress line are
  decorative and hidden from assistive technology. The rail is not the only
  signal: every entry states its date in text.
- Jiffy stays available in the nav, the hero, the journey opening and the
  footer.

## Checks run

- `npm run build` (tsc --noEmit + vite build) passes.
- Desktop 1440 and mobile 375: no horizontal overflow (`scrollWidth` equals
  `clientWidth`); all navigation targets resolve; nav fits at 1024 with no
  overlap.
- Play interaction: clicking the cover replaces it with the nocookie iframe
  (`src`, `title` and `allow` verified in the DOM). No third-party request is
  made before the click.
- Console has no errors. Images load (`naturalWidth > 0` for every journey
  image).
- Not watched: the motion itself (the preview browser pauses GSAP), the real
  YouTube playback, and real touch input. Verify these in a normal browser.

## How to update

- Add or change a milestone in `journey.milestones` (`src/lib/content.ts`). Set
  `status: 'confirmed'` only with a source; `'open'` shows the "Date to be
  confirmed" tag. `imageSide` places a photograph left or right.
- Fill `film.embed` only if embedding is allowed; otherwise leave it empty.
- When Menu or Moments ships, set `ready: true` in `siteSections`; the nav
  updates itself.
