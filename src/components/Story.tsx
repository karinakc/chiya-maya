import { brand } from '../lib/content'

function Pillar({ value, label }: { value: string; label: string }) {
  return (
    <div data-reveal className="border-t border-charcoal/20 pt-4">
      <p className="font-deva text-3xl leading-none text-clay sm:text-4xl">{value}</p>
      <p className="mt-2 text-[12px] leading-relaxed text-charcoal/80 sm:text-[13px]">
        {label}
      </p>
    </div>
  )
}

export default function Story() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-cream py-14 text-charcoal sm:py-20 lg:py-24"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-4 select-none font-deva text-[30vw] leading-none text-charcoal/[0.035]"
      >
        माया
      </span>

      <div className="container-editorial relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <p
              data-reveal
              className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-ink"
            >
              <span className="size-1.5 bg-clay" aria-hidden="true" />
              अध्याय ०१ — Chapter One
            </p>
            <h2
              data-reveal
              className="mt-4 max-w-4xl font-display text-[clamp(2rem,4.5vw,3.9rem)] font-light leading-[1.05] tracking-[-0.015em]"
            >
              In Kathmandu, chiya is not a drink.
              <span className="block italic text-clay">
                It is the reason we sit down together.
              </span>
            </h2>
          </div>

          <div data-reveal className="lg:col-span-3 lg:col-start-10">
            <p className="text-sm leading-relaxed text-charcoal/85">
              Our first courtyard opened in Jhamsikhel. The same cup now waits in
              three neighbourhoods.
            </p>
            <p className="mt-3 border-t border-charcoal/20 pt-3 text-[10px] uppercase tracking-[0.22em] text-ink">
              Jhamsikhel → Panipokhari → Gairidhara
            </p>
          </div>
        </div>

        <div className="mt-9 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <figure className="lg:col-span-5">
            <div
              data-parallax
              data-reveal-media
              className="relative aspect-[4/5] overflow-hidden bg-sand"
            >
              <img
                src="/images/story-hands.webp"
                alt="Friends raise small glasses of chiya together above a table at Chiya Maya."
                width={975}
                height={1300}
                loading="lazy"
                className="absolute inset-0 h-[112%] w-full object-cover object-[50%_48%]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="absolute bottom-4 left-4 text-[9px] uppercase tracking-[0.26em] text-cream">
                चिया · माया · सम्झना
              </p>
            </div>
            <figcaption className="mt-3 flex items-start gap-3 text-[11px] leading-relaxed text-charcoal/85">
              <span className="mt-0.5 text-clay" aria-hidden="true">
                ✦
              </span>
              A tray of chiya, passed hand to hand.
            </figcaption>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
            <p
              data-reveal
              className="font-display text-[clamp(1.4rem,2.1vw,1.8rem)] font-light leading-[1.4]"
            >
              Chiya Maya started in Jhamsikhel with one simple thought: a cup of
              tea tastes better when it is made with माया.
            </p>

            <p
              data-reveal
              className="mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal/85"
            >
              The tea is strong, the glasses are small, and nobody is in a hurry.
              Bamboo above, warm light around, conversation in between.
            </p>

            <blockquote
              data-reveal
              className="mt-6 border-l-2 border-mustard pl-6"
            >
              <p className="font-deva text-[2.15rem] font-bold leading-[1.08] tracking-[-0.01em] sm:text-[2.65rem]">
                {brand.taglineNepali}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-charcoal/85">
                Tea is love. It is the whole idea, and it is still the only recipe
                we follow.
              </p>
            </blockquote>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <Pillar
                value="१"
                label="recipe, followed at every counter from the first cup to the last."
              />
              <Pillar
                value="३"
                label="tea houses across Kathmandu, one shared love for chiya."
              />
              <Pillar value="माया" label="strong chiya, small glasses, no hurry." />
            </div>
          </div>
        </div>

        {/* Image-led band: a wide light study and a narrow counter detail */}
        <div className="mt-10 grid gap-6 sm:grid-cols-12 sm:gap-8 lg:mt-14">
          <figure className="sm:col-span-8">
            <div
              data-parallax
              data-reveal-media
              className="relative aspect-[16/10] overflow-hidden bg-sand"
            >
              <img
                src="/images/story-neon.webp"
                alt="The चिया त माया हो। sign glowing in warm neon on a brick wall under the thatched roof."
                width={975}
                height={1300}
                loading="lazy"
                className="absolute inset-0 h-[112%] w-full object-cover object-[50%_55%]"
              />
            </div>
            <figcaption className="mt-3 text-[11px] leading-relaxed text-charcoal/85">
              <span className="mr-2 text-clay" aria-hidden="true">
                ✦
              </span>
              चिया त माया हो, written in light under the bamboo roof.
            </figcaption>
          </figure>

          <figure className="sm:col-span-4 sm:pt-10">
            <div
              data-reveal-media
              className="relative aspect-[4/5] overflow-hidden bg-sand"
            >
              <img
                src="/images/story-counter.webp"
                alt="A guest writing on the chalkboard menu at the Chiya Maya counter while staff prepare tea."
                width={975}
                height={1300}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[50%_45%]"
              />
            </div>
            <figcaption className="mt-3 text-[11px] leading-relaxed text-charcoal/85">
              <span className="mr-2 text-clay" aria-hidden="true">
                ✦
              </span>
              At the counter, where every cup starts.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
