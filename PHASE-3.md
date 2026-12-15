# Chiya Maya — Phase 3: Chiya & Khaja

Phase 3 adds `#menu` (Chapter ०३) between Our Journey and the chapter index.
It keeps the Phase 1 type, palette and spacing system. No new colours, no new
libraries, no 3D or scroll hijacking.

## What shipped

- `src/components/MenuChapter.tsx` — the chapter, in five bands:
  1. Opening spread (cream): chapter label, statement, the two short passages,
     a small meta rail, and one wide photograph of a khaja table.
  2. The cup (charcoal): a square photograph of the masala chiya beside the copy
     about the six chiya on the list.
  3. The plate (cream): three photographed plates (sel roti, alu chop, pani puri)
     at three different crops, then the two Butwal Bata dishes and a small
     hookah note.
  4. The list (sand): the filterable menu.
  5. Order band (clay): the “Order on Jiffy” button and the phone number.
  6. Hand-off (mustard): links to the chapter index.
- `src/components/MenuExplorer.tsx` — filterable list. Buttons use
  `aria-pressed` and `aria-controls`; the visible count is an `aria-live` region;
  rows animate in with `.menu-enter`.
- `src/lib/content.ts` — `menu` (all copy, the 15 items) and `menuCategories`.
  `siteSections` now marks `menu` as `ready: true`.
- `src/lib/motion.ts` — `[data-hover-media]` gives the food photographs a small
  scale on hover, on pointer devices only, with listeners removed on unmount.
- `src/index.css` — `@keyframes menu-in` / `.menu-enter`, switched off under
  `prefers-reduced-motion`.
- `src/App.tsx` — renders `<MenuChapter />` after `<Journey />`.
- `src/components/Journey.tsx` / `content.ts` — the journey hand-off now points at
  `#menu` instead of the chapter index.
- `src/components/Chapters.tsx` — the index starts at ०४ Moments; the copy now
  says three chapters are open.
- `src/components/Nav.tsx` — the menu link is live; gaps and letter spacing were
  reduced so six links fit beside the buttons at 1024 px.
- `public/images/` — six food photographs taken from the brand’s own site.

## The 15 items, and where each one is verified

| Item | Category | Source |
| --- | --- | --- |
| Masala Chiya | Chiya | Brand site gallery photo, captioned Masala Chiya |
| Kalo Chiya | Chiya | Brand-published menu on BiteOut (Gairidhara) |
| Maya Chiya | Chiya | BiteOut (Gairidhara) |
| Khuwa Chiya | Chiya | BiteOut (Gairidhara) |
| Cutting Chiya | Chiya | BiteOut (Gairidhara) |
| Lemon Chiya | Chiya | BiteOut (Gairidhara) |
| Sel Roti | Khaja | Brand site gallery photo |
| Alu Chop | Khaja | Brand site gallery photo |
| Pani Puri | Khaja | Brand site gallery photo |
| Pakoda | Khaja | Brand site gallery photo (photo file was corrupt and was deleted) |
| Chicken Samosa | Khaja | Brand Instagram post, October 2026 |
| Local Donut | Khaja | BiteOut (Gairidhara) |
| Chukauni | From Butwal | BiteOut (Gairidhara), listed under “Butwal Bata” |
| Batuk | From Butwal | BiteOut (Gairidhara), listed under “Butwal Bata” |
| Cloud Hookah | Hookah | BiteOut (Gairidhara) |

Sources:

- https://symphonious-sunshine-8a49e6.netlify.app/ (brand site, gallery)
- https://biteout.app/r/chiya-maya-gairidhara (brand-published partner menu)
- https://chiyamaya.paisasell.com/ (brand-published partner menu)
- https://www.instagram.com/chiyamaya_ (brand posts)

The six photographed items use the brand’s own images, downloaded to
`public/images/food-*.jpg|webp`. The other nine are text only: there is no
brand photograph of them.

## Missing menu information

The page is written as a selection, not a complete menu, because these are still
missing:

1. **A full menu.** “View Full Menu” on the current brand site points at
   `#gallery`, not at a menu. No itemised list is published anywhere.
2. **Prices.** The brand site prints no prices. The two partner menus disagree
   with each other, and both show delivery prices, not counter prices. Nothing is
   printed on the page; the copy says prices are confirmed at the counter and on
   Jiffy.
3. **Availability per branch.** The partner menus are for Gairidhara only. The
   page does not claim any item is available at all three outlets.
4. **A direct Jiffy store link.** `brand.order` is the Jiffy home page. The
   brand’s own store page on Jiffy was not found, so the button opens Jiffy.
5. **Item-level photographs.** Only six items have one. Pakoda has none: its file
   in the brand’s gallery was corrupt (about 2.9 KB, not decodable) and was
   deleted rather than replaced with a guess.
6. **Excluded for now.** Noodles, momo and a Marsi pudding appear on partner
   menus in names that could not be tied to the brand’s own counter. They are
   left out until the brand confirms them.
7. **Spellings.** “Khuwa”, “Batuk”, “Chukauni” and “Sel Roti” follow the brand’s
   published partner menus. The brand should confirm the house spellings.
8. **`chapter-khaja.webp`.** This file in the repository looks generated rather
   than photographed, so it is not used on the page.

## How to add or change an item

1. Open `src/lib/content.ts`.
2. Add one object to `menu.items`: `id`, `name`, optional `nepali`, `category`
   (`chiya`, `khaja`, `butwal`, `hookah`) and a one-line `note` that describes
   the dish, not a claim about the recipe.
3. Nothing else is needed. The list, the counts and the filters read from that
   array. A new category needs one entry in `menuCategories` as well.
4. Only add an item you can source, the way the table above does. Do not add a
   price until the brand confirms the counter price for each branch.

## Checks

- `npm run build` (tsc + vite) passes.
- The page was not viewed in a browser in this session: the food photographs
  were not seen, so their crops and colour were not checked by eye.
