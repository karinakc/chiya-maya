import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { chapters } from '../lib/content'

export default function Chapters() {
  const [feature, ...rest] = chapters

  return (
    <section
      id="chapters"
      className="relative overflow-hidden bg-charcoal pb-14 pt-12 text-cream sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div className="container-editorial">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p
              data-reveal
              className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/60"
            >
              <span className="size-1.5 bg-mustard" aria-hidden="true" />
              अध्यायहरू — The Chapters
            </p>
            <h2
              data-reveal
              className="mt-4 font-display text-[clamp(2rem,4.2vw,3.7rem)] font-light leading-[1.05] tracking-[-0.015em]"
            >
              The story is still
              <span className="italic text-mustard"> brewing.</span>
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm text-sm leading-relaxed text-cream/70 lg:col-span-4 lg:col-start-9"
          >
            Three chapters are open. The moments and the places come next.
          </p>
        </div>

        {/* Lead chapter: large photograph, small text block */}
        <article
          data-reveal
          className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-8"
        >
          <div className="lg:col-span-7">
            <div
              data-parallax
              data-reveal-media
              className="group relative aspect-[4/3] overflow-hidden bg-cream/5"
            >
              <img
                src={feature.image}
                alt={feature.alt}
                width={750}
                height={1000}
                loading="lazy"
                className={`absolute inset-0 h-[112%] w-full object-cover opacity-90 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:opacity-100 ${feature.crop}`}
              />
              <span
                className="absolute left-4 top-4 bg-charcoal/70 px-3 py-1.5 font-deva text-[11px] text-mustard backdrop-blur-sm"
                aria-hidden="true"
              >
                {feature.index}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-display text-3xl font-light leading-tight sm:text-4xl">
                {feature.title}
              </h3>
              <span className="font-deva text-sm text-cream/60">{feature.nepali}</span>
            </div>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/70">
              {feature.copy}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 border border-cream/20 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-cream/60">
              Opens in Phase 4
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </p>
          </div>
        </article>

        {/* Remaining chapters: compact rows */}
        <div className="mt-8 border-t border-cream/15 lg:mt-10">
          {rest.map((chapter) => (
            <article
              key={chapter.title}
              data-reveal
              className="group grid grid-cols-[auto_1fr] items-start gap-5 border-b border-cream/15 py-5 sm:grid-cols-[2.5rem_7rem_1fr_auto] sm:items-center sm:gap-7"
            >
              <span className="pt-1 font-deva text-sm text-mustard/80 sm:pt-0">
                {chapter.index}
              </span>

              <div className="hidden h-20 w-28 overflow-hidden bg-cream/5 sm:block">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  width={750}
                  height={1000}
                  loading="lazy"
                  className={`h-full w-full object-cover opacity-85 grayscale-[30%] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:opacity-100 group-hover:grayscale-0 ${chapter.crop}`}
                />
              </div>

              <div className="pr-2">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl font-light leading-tight sm:text-2xl">
                    {chapter.title}
                  </h3>
                  <span className="font-deva text-sm text-cream/55">{chapter.nepali}</span>
                </div>
                <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-cream/70">
                  {chapter.copy}
                </p>
              </div>

              <div className="col-span-2 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-cream/55 sm:col-span-1 sm:self-center">
                <span className="hidden border border-cream/20 px-3 py-1.5 sm:inline">
                  Phase 4
                </span>
                <ArrowDownRight
                  className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:text-mustard"
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
