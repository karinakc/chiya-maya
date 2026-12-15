import { ArrowDownRight, ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import MenuExplorer from './MenuExplorer'
import { brand, menu } from '../lib/content'

/**
 * Chapter ०३ — Chiya & Khaja.
 * A cinematic opening, the cup, the plate, then the filterable list.
 * Every dish here is a verified item from src/lib/content.ts. The list is a
 * selection, not the brand's complete menu: see PHASE-3.md.
 */
export default function MenuChapter() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="relative overflow-hidden bg-cream text-charcoal"
    >
      {/* Opening spread: the table on the right, the statement on the left */}
      <div className="container-editorial pb-10 pt-14 sm:pb-14 sm:pt-20 lg:pb-16 lg:pt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-charcoal/20 pt-6">
          <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink">
            <span className="size-1.5 bg-clay" aria-hidden="true" />
            {menu.label}
          </p>
          <p className="text-[10px] uppercase tracking-[0.24em] text-ink/80">
            {menu.kicker}
          </p>
        </div>

        <div className="mt-7 grid gap-8 lg:mt-9 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-6">
            <h2
              id="menu-heading"
              data-reveal
              className="font-display text-[clamp(2rem,4.6vw,3.8rem)] font-light leading-[1.04] tracking-[-0.02em]"
            >
              {menu.titleLead}
              <span className="block italic text-clay">{menu.titleTail}</span>
            </h2>

            <p data-reveal className="mt-5 max-w-lg text-[15px] leading-relaxed text-charcoal/85">
              {menu.intro}
            </p>
            <p
              data-reveal
              className="mt-3 max-w-lg border-l border-clay/40 pl-4 text-[13px] leading-relaxed text-charcoal/75"
            >
              {menu.note}
            </p>

            <ul
              data-reveal
              className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-charcoal/15 pt-4 text-[9px] uppercase tracking-[0.24em] text-ink"
            >
              {menu.table.meta.map((entry) => (
                <li key={entry} className="flex items-center gap-2">
                  <span className="size-1 bg-mustard" aria-hidden="true" />
                  {entry}
                </li>
              ))}
            </ul>
          </div>

          <figure className="lg:col-span-5 lg:col-start-8">
            <div
              data-reveal-media
              data-parallax
              className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-[5/4]"
            >
              <img
                src={menu.table.image}
                alt={menu.table.alt}
                width={1200}
                height={900}
                loading="lazy"
                className="absolute inset-0 h-[112%] w-full object-cover object-[50%_55%]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="absolute bottom-4 left-4 text-[9px] uppercase tracking-[0.26em] text-cream">
                खाजा · चिया · माया
              </p>
            </div>
            <figcaption className="mt-3 text-[11px] leading-relaxed text-ink">
              <span className="mr-2 text-clay" aria-hidden="true">
                ✦
              </span>
              {menu.table.caption}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* The cup: charcoal band, one square photograph of the glass itself */}
      <div className="relative bg-charcoal text-cream">
        <div className="container-editorial py-12 sm:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <figure className="lg:col-span-5">
              <div
                data-reveal-media
                data-hover-media
                className="relative aspect-square overflow-hidden bg-cream/5"
              >
                <img
                  src={menu.chiya.image}
                  alt={menu.chiya.alt}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span
                  className="absolute left-4 top-4 bg-charcoal/70 px-3 py-1.5 font-deva text-[11px] text-mustard backdrop-blur-sm"
                  aria-hidden="true"
                >
                  चिया
                </span>
              </div>
              <figcaption className="mt-3 text-[11px] leading-relaxed text-cream/70">
                <span className="mr-2 text-mustard" aria-hidden="true">
                  ✦
                </span>
                {menu.chiya.caption}
              </figcaption>
            </figure>

            <div className="lg:col-span-6 lg:col-start-7">
              <p
                data-reveal
                className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/70"
              >
                <span className="size-1.5 bg-mustard" aria-hidden="true" />
                {menu.chiya.label}
              </p>
              <h3
                data-reveal
                className="mt-4 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-[1.05] tracking-[-0.015em]"
              >
                {menu.chiya.title}
              </h3>
              <p data-reveal className="mt-4 max-w-xl text-[15px] leading-relaxed text-cream/85">
                {menu.chiya.body}
              </p>
              <p data-reveal className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-cream/65">
                {menu.chiya.bodyTail}
              </p>
              <a
                href="#menu-list"
                className="group mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cream transition-colors hover:text-mustard"
              >
                What is on the list
                <ArrowDownRight
                  className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* The plate: three photographed plates, then the two Butwal dishes */}
      <div className="container-editorial py-12 sm:py-16 lg:py-20">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p
              data-reveal
              className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink"
            >
              <span className="size-1.5 bg-clay" aria-hidden="true" />
              {menu.khaja.label}
            </p>
            <h3
              data-reveal
              className="mt-4 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-[1.05] tracking-[-0.015em]"
            >
              {menu.khaja.title}
            </h3>
          </div>
          <p
            data-reveal
            className="max-w-sm text-[13px] leading-relaxed text-charcoal/80 lg:col-span-4 lg:col-start-9"
          >
            {menu.khaja.body}
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-12 sm:items-start sm:gap-6 lg:mt-10">
          {menu.khaja.plates.map((plate, index) => {
            const shapes = ['sm:col-span-4', 'sm:col-span-4 sm:pt-10', 'sm:col-span-4']
            const frames = ['aspect-[3/5]', 'aspect-square', 'aspect-[4/5]']
            return (
              <figure key={plate.name} data-reveal className={shapes[index]}>
                <div
                  data-reveal-media
                  data-hover-media
                  className={`relative overflow-hidden bg-sand ${frames[index]}`}
                >
                  <img
                    src={plate.image}
                    alt={plate.alt}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-charcoal/15 pt-2">
                  <span className="font-display text-lg font-light leading-tight sm:text-xl">
                    {plate.name}
                  </span>
                  <span className="text-right text-[11.5px] leading-snug text-ink">
                    {plate.note}
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>

        {/* Butwal, and the hookah, read as notes beside the plates */}
        <div className="mt-8 grid gap-6 border-t border-charcoal/15 pt-6 sm:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h4 className="font-display text-xl font-light leading-tight sm:text-2xl">
              {menu.khaja.butwal.title}
            </h4>
            <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-charcoal/80">
              {menu.khaja.butwal.body}
            </p>
          </div>

          <div className="flex items-center gap-4 border border-charcoal/15 p-4 lg:col-span-6 lg:col-start-7">
            <div
              data-hover-media
              className="relative size-20 shrink-0 overflow-hidden bg-sand sm:size-24"
            >
              <img
                src={menu.hookah.image}
                alt={menu.hookah.alt}
                width={446}
                height={448}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-clay">
                {menu.hookah.label}
              </p>
              <h4 className="mt-1 font-display text-lg font-light leading-tight sm:text-xl">
                {menu.hookah.title}
              </h4>
              <p className="mt-1 text-[12.5px] leading-relaxed text-charcoal/80">
                {menu.hookah.body}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* The list: sand band, filters, verified items only */}
      <div id="menu-list" className="relative bg-sand">
        <div className="container-editorial py-12 sm:py-16 lg:py-20">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p
                data-reveal
                className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink"
              >
                <span className="size-1.5 bg-clay" aria-hidden="true" />
                {menu.explorer.label}
              </p>
              <h3
                data-reveal
                className="mt-4 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-[1.05] tracking-[-0.015em]"
              >
                {menu.explorer.title}
              </h3>
            </div>
            <p
              data-reveal
              className="max-w-sm text-[13px] leading-relaxed text-charcoal/80 lg:col-span-4 lg:col-start-9"
            >
              {menu.explorer.intro}
            </p>
          </div>

          <div className="mt-7 sm:mt-9">
            <MenuExplorer />
          </div>
        </div>
      </div>

      {/* The order: clay band, one button and one phone number */}
      <div className="relative bg-clay text-cream">
        <div className="container-editorial py-10 sm:py-12 lg:py-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/80">
                {menu.order.label}
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.8rem,3.8vw,2.9rem)] font-light leading-tight">
                {menu.order.title}
              </h3>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-cream/85">
                {menu.order.body}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={brand.order}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-mustard"
              >
                Order on Jiffy
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={brand.phoneHref}
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-cream/90 transition-colors hover:text-cream"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                {brand.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Hand-off to the chapter index */}
      <a href={menu.next.href} className="group block bg-mustard text-charcoal">
        <div className="container-editorial flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:py-9">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-charcoal/70">
              {menu.next.label}
            </p>
            <p className="mt-2 font-display text-[clamp(1.6rem,3.4vw,2.5rem)] font-light leading-tight">
              {menu.next.line}
              <span className="italic"> {menu.next.tail}</span>
            </p>
          </div>
          <span className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em]">
            {menu.next.cta}
            <span className="grid size-10 place-items-center rounded-full border border-charcoal/30 transition-colors duration-300 group-hover:bg-charcoal group-hover:text-mustard">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </a>
    </section>
  )
}
