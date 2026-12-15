import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { film } from '../lib/content'

// The journey film. The cover is a still from the film; the player loads from
// youtube-nocookie only after the visitor presses play, so nothing third-party
// runs on page load. If embedding is not permitted, `film.embed` stays empty
// and the cover opens the film on YouTube instead.
export default function FilmStage() {
  const [playing, setPlaying] = useState(false)
  const canEmbed = Boolean(film.embed)
  const showPlayer = playing && canEmbed

  const cover = (
    <>
      <span className="grid size-16 place-items-center rounded-full border border-cream/40 text-cream transition-colors duration-500 group-hover:border-mustard group-hover:bg-mustard group-hover:text-charcoal sm:size-20">
        <Play className="ml-1 size-5" fill="currentColor" aria-hidden="true" />
      </span>
      <span className="font-display text-[clamp(1.6rem,4vw,3.1rem)] font-light leading-tight">
        {film.title}
      </span>
      <span className="text-[10px] uppercase tracking-[0.26em] text-cream/75">
        {canEmbed ? `${film.playLabel} · 12:52` : 'Watch on YouTube · 12:52'}
      </span>
    </>
  )

  return (
    <section aria-labelledby="film-heading" className="relative bg-charcoal text-cream">
      <div className="container-editorial pb-12 sm:pb-16 lg:pb-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-cream/15 pt-6">
          <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/70">
            <span className="size-1.5 bg-mustard" aria-hidden="true" />
            {film.label}
          </p>
          <p className="text-[10px] uppercase tracking-[0.24em] text-cream/55">
            {film.kicker}
          </p>
        </div>

        {showPlayer ? (
          <h2 id="film-heading" className="sr-only">
            {film.title}
          </h2>
        ) : null}

        <div
          data-reveal-media
          className="group relative mt-5 aspect-[4/3] w-full overflow-hidden bg-charcoal sm:aspect-[16/9] lg:aspect-[2/1]"
        >
          {showPlayer ? (
            <iframe
              src={film.embed}
              title={`${film.title} — Chiya Maya, on film`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <>
              <img
                src={film.poster}
                alt={film.posterAlt}
                width={856}
                height={720}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[50%_42%] opacity-90 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:opacity-100"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/45 to-charcoal/25"
                aria-hidden="true"
              />

              {canEmbed ? (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-4 px-6 text-center"
                  aria-label={`${film.playLabel} — ${film.title}`}
                >
                  {cover}
                </button>
              ) : (
                <a
                  href={film.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center"
                  aria-label={`Watch the Chiya Maya film on YouTube — ${film.title}`}
                >
                  {cover}
                </a>
              )}

              {!showPlayer && !canEmbed ? (
                <h2 id="film-heading" className="sr-only">
                  {film.title}
                </h2>
              ) : null}
            </>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
          <p className="flex max-w-xl items-start gap-3 text-[12px] leading-relaxed text-cream/70 sm:text-[13px]">
            <span className="mt-1.5 size-1 shrink-0 bg-clay" aria-hidden="true" />
            <span>
              {film.caption}
              <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-cream/50">
                {film.credit}
              </span>
            </span>
          </p>
          <a
            href={film.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/75 transition-colors hover:text-mustard"
          >
            Watch on YouTube
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
