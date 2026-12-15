import { ArrowDownRight, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import FilmStage from './FilmStage'
import { brand, journey, outlets } from '../lib/content'

const numerals = ['०१', '०२', '०३']

export default function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative overflow-hidden bg-charcoal text-cream"
    >
      {/* Opening spread: statement on the left, one tall photograph on the right */}
      <div className="container-editorial pb-10 pt-14 sm:pb-14 sm:pt-20 lg:pb-16 lg:pt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-cream/15 pt-6">
          <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/70">
            <span className="size-1.5 bg-mustard" aria-hidden="true" />
            {journey.label}
          </p>
          <p className="text-[10px] uppercase tracking-[0.24em] text-cream/55">
            {journey.kicker}
          </p>
        </div>

        <div className="mt-7 grid gap-8 lg:mt-9 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-6">
            <h2
              id="journey-heading"
              data-reveal
              className="font-display text-[clamp(2rem,4.6vw,3.8rem)] font-light leading-[1.04] tracking-[-0.02em]"
            >
              {journey.titleLead}
              <span className="block italic text-mustard">{journey.titleTail}</span>
            </h2>

            <p
              data-reveal
              className="mt-5 max-w-lg text-[15px] leading-relaxed text-cream/80"
            >
              {journey.intro}
            </p>
            <p
              data-reveal
              className="mt-3 max-w-lg border-l border-cream/20 pl-4 text-[13px] leading-relaxed text-cream/70"
            >
              {journey.note}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="#journey-timeline"
                className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cream transition-colors hover:text-mustard"
              >
                The road so far
                <ArrowDownRight
                  className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={brand.order}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cream transition-colors hover:border-mustard hover:text-mustard"
              >
                Order on Jiffy
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <figure className="lg:col-span-5 lg:col-start-8">
            <div
              data-reveal-media
              data-parallax
              className="relative aspect-[4/3] overflow-hidden bg-cream/5 lg:aspect-[5/4]"
            >
              <img
                src={journey.portrait}
                alt={journey.portraitAlt}
                width={750}
                height={1000}
                loading="lazy"
                className="absolute inset-0 h-[112%] w-full object-cover object-[50%_82%] opacity-95"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
            <figcaption className="mt-3 text-[11px] leading-relaxed text-cream/70">
              <span className="mr-2 text-mustard" aria-hidden="true">
                ✦
              </span>
              {journey.portraitCaption}
            </figcaption>
          </figure>
        </div>
      </div>

      <FilmStage />

      {/* Timeline: cream band, so the chapter changes temperature */}
      <div id="journey-timeline" className="relative bg-cream text-charcoal">
        <div className="container-editorial pb-12 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p
                data-reveal
                className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink"
              >
                <span className="size-1.5 bg-clay" aria-hidden="true" />
                यात्रा · The milestones
              </p>
              <h3
                data-reveal
                className="mt-4 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-[1.05] tracking-[-0.015em]"
              >
                Two years, written down.
              </h3>
            </div>
            <p
              data-reveal
              className="max-w-sm text-[13px] leading-relaxed text-charcoal/80 lg:col-span-4 lg:col-start-9"
            >
              Five entries. Three are dated to the month. One is dated to the
              year. The last is announced, not yet dated.
            </p>
          </div>

          <div data-timeline className="relative mt-8 sm:mt-10">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[5px] top-1 w-px bg-charcoal/15"
            />
            <div
              aria-hidden="true"
              data-progress-line
              className="absolute bottom-4 left-[5px] top-1 w-px origin-top bg-clay"
            />

            <ol>
              {journey.milestones.map((milestone) => {
                const imageLeft = milestone.imageSide === 'left'
                return (
                  <li
                    key={milestone.id}
                    data-reveal
                    className="relative pl-8 last:pb-0 sm:pl-12 [&:not(:last-child)]:pb-10 sm:[&:not(:last-child)]:pb-12"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-[7px] size-2.5 rounded-full ring-4 ring-cream ${
                        milestone.status === 'open'
                          ? 'border border-clay bg-cream'
                          : 'bg-clay'
                      }`}
                    />

                    <div className="sm:grid sm:grid-cols-12 sm:items-start sm:gap-x-8">
                      <div
                        className={
                          milestone.image
                            ? imageLeft
                              ? 'sm:col-span-6 sm:col-start-7'
                              : 'sm:col-span-6'
                            : 'sm:col-span-8'
                        }
                      >
                        <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-ink">
                          {milestone.place}
                        </p>
                        <p className="mt-1.5 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-light leading-none">
                          {milestone.date}
                        </p>
                        <h4 className="mt-3 font-display text-xl font-light leading-tight sm:text-[1.4rem]">
                          {milestone.title}
                        </h4>
                        <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-charcoal/85">
                          {milestone.copy}
                        </p>

                        {milestone.status === 'open' && (
                          <p className="mt-3 inline-block border border-clay/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-clay">
                            Date to be confirmed
                          </p>
                        )}
                      </div>

                      {milestone.image && (
                        <figure
                          className={
                            imageLeft
                              ? 'mt-5 sm:col-span-5 sm:col-start-1 sm:row-start-1 sm:mt-0'
                              : 'mt-5 sm:col-span-5 sm:col-start-8 sm:row-start-1 sm:mt-0'
                          }
                        >
                          <div
                            data-reveal-media
                            data-parallax
                            className="relative aspect-[4/3] overflow-hidden bg-sand"
                          >
                            <img
                              src={milestone.image}
                              alt={milestone.alt ?? ''}
                              width={750}
                              height={1000}
                              loading="lazy"
                              className={`absolute inset-0 h-[112%] w-full object-cover ${milestone.crop ?? ''}`}
                            />
                          </div>
                          {milestone.caption && (
                            <figcaption className="mt-2 text-[11px] leading-relaxed text-ink">
                              <span className="mr-2 text-clay" aria-hidden="true">
                                ✦
                              </span>
                              {milestone.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <p className="mt-8 max-w-2xl border-t border-charcoal/15 pt-4 text-[11.5px] leading-relaxed text-ink sm:mt-10">
            {journey.sourceNote}
          </p>
        </div>
      </div>

      {/* The three outlets, read as growth rather than as cards */}
      <div className="container-editorial pb-12 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p
              data-reveal
              className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/70"
            >
              <span className="size-1.5 bg-mustard" aria-hidden="true" />
              {journey.routeLabel}
            </p>
            <h3
              data-reveal
              className="mt-4 font-display text-[clamp(1.8rem,3.8vw,3rem)] font-light leading-[1.06]"
            >
              {journey.routeTitle}
            </h3>
          </div>
          <p
            data-reveal
            className="max-w-sm text-[13px] leading-relaxed text-cream/75 lg:col-span-4 lg:col-start-9"
          >
            {journey.routeCopy}
          </p>
        </div>

        <ol className="mt-7 border-t border-cream/15 sm:mt-9">
          {outlets.map((outlet, index) => (
            <li key={outlet.name} data-reveal className="border-b border-cream/15">
              <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-3 py-5 sm:grid-cols-[2.5rem_minmax(0,30rem)_auto] sm:items-center sm:gap-6">
                <span className="pt-1 font-deva text-sm text-mustard/80 sm:pt-0">
                  {numerals[index]}
                </span>

                <div>
                  <h4 className="font-display text-xl font-light leading-tight text-cream sm:text-2xl">
                    {outlet.name}
                  </h4>
                  <p className="mt-1 text-[13px] leading-relaxed text-cream/75">
                    {outlet.address}
                  </p>
                  <p className="mt-1.5 text-[9px] uppercase tracking-[0.22em] text-cream/55">
                    {outlet.since}
                  </p>
                </div>

                <a
                  href={outlet.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 inline-flex w-fit items-center gap-2 border border-cream/20 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-cream/75 transition-colors hover:border-mustard hover:text-mustard sm:col-span-1"
                >
                  <MapPin className="size-3.5" aria-hidden="true" />
                  Directions
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Hand-off to the next chapter */}
      <a href={journey.next.href} className="group block bg-mustard text-charcoal">
        <div className="container-editorial flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:py-9">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-charcoal/70">
              {journey.next.label}
            </p>
            <p className="mt-2 font-display text-[clamp(1.6rem,3.4vw,2.5rem)] font-light leading-tight">
              {journey.next.line}
              <span className="italic"> {journey.next.tail}</span>
            </p>
          </div>
          <span className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.2em]">
            {journey.next.cta}
            <span className="grid size-10 place-items-center rounded-full border border-charcoal/30 transition-colors duration-300 group-hover:bg-charcoal group-hover:text-mustard">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </a>
    </section>
  )
}
