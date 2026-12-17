import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, MapPin, Play } from 'lucide-react'
import { brand } from '../lib/content'
import { gsap, prefersReducedMotion } from '../lib/motion'

// Two authentic frames, crossfaded slowly: the courtyard at dusk, then the
// neon line on the brick wall. The second frame is decorative.
const frames = [
  {
    src: '/images/hero-courtyard.webp',
    alt: 'Evening light over the Chiya Maya courtyard: the round चिया माया sign glowing above the thatched roof, guests at bamboo tables.',
    width: 1350,
    height: 1800,
    crop: 'object-[50%_66%] lg:object-[50%_54%]',
  },
  {
    src: '/images/story-neon.webp',
    alt: '',
    width: 975,
    height: 1300,
    crop: 'object-[50%_50%] lg:object-[50%_52%]',
  },
]

export default function Hero() {
  const section = useRef<HTMLElement | null>(null)
  const stage = useRef<HTMLDivElement | null>(null)
  const content = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const root = section.current
    if (!root) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (stage.current) {
        gsap.from(stage.current, {
          scale: 1.06,
          duration: 2.4,
          ease: 'power2.out',
        })
      }

      tl.from('[data-hero-eyebrow]', { opacity: 0, y: 12, duration: 0.7 }, 0.2)
        .from(
          '[data-hero-line]',
          { yPercent: 118, duration: 1.1, stagger: 0.08, ease: 'power4.out' },
          0.25,
        )
        .from('[data-hero-english]', { opacity: 0, y: 10, duration: 0.7 }, 0.65)
        .from('[data-hero-sub]', { opacity: 0, y: 14, duration: 0.8 }, 0.72)
        .from(
          '[data-hero-actions] > *',
          { opacity: 0, y: 12, duration: 0.6, stagger: 0.07 },
          0.85,
        )
        .from(
          '[data-hero-meta] > *',
          { opacity: 0, y: 8, duration: 0.7, stagger: 0.05 },
          1,
        )
        .from('[data-hero-caption]', { opacity: 0, duration: 1.2 }, 1.1)

      const slides = gsap.utils.toArray<HTMLElement>('[data-hero-slide]')
      const [first, second] = slides

      if (first && second) {
        const cross = gsap.timeline({
          repeat: -1,
          defaults: { duration: 2.6, ease: 'sine.inOut' },
        })
        cross
          .to(first, { opacity: 0 }, '+=6')
          .to(second, { opacity: 1 }, '<')
          .to(second, { opacity: 0 }, '+=6.5')
          .to(first, { opacity: 1 }, '<')
      }

      // Very slow drift, so the stills breathe.
      gsap.to(slides, {
        scale: 1.045,
        duration: 22,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 5,
      })

      // Shallow parallax inside the frame.
      gsap.fromTo(
        slides,
        { yPercent: -2.5 },
        {
          yPercent: 2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      if (content.current) {
        gsap.to(content.current, {
          y: -24,
          opacity: 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={section}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-charcoal text-cream"
    >
      {/* One cinematic stage: full bleed on phones, right half on desktop */}
      <div
        ref={stage}
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden lg:left-1/2 lg:border-l lg:border-cream/10"
      >
        {frames.map((frame, index) => (
          <img
            key={frame.src}
            data-hero-slide
            src={frame.src}
            alt=""
            width={frame.width}
            height={frame.height}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            className={`absolute inset-x-0 -top-[3%] h-[106%] w-full object-cover brightness-[1.08] saturate-[1.08] lg:brightness-110 ${frame.crop} ${
              index === 0 ? '' : 'opacity-0'
            }`}
          />
        ))}

        {/* Phone gradient: keeps the Devanagari headline readable without hiding the courtyard */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/35 to-charcoal lg:hidden" />
        {/* Desktop: the split edge melts into the type column */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(25,25,22,0.96)_0%,rgba(25,25,22,0.48)_20%,rgba(25,25,22,0.08)_48%,transparent_72%)] lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal/75 via-charcoal/25 to-transparent" />
      </div>

      {/* Accessible copy of the visible headline */}
      <h1 className="sr-only">
        चिया त माया हो। Tea is love. Kathmandu&apos;s cosy tea house.
      </h1>

      <div
        ref={content}
        className="relative z-10 mx-auto flex w-full max-w-[100rem] flex-1 flex-col justify-center px-6 pb-28 pt-32 sm:px-10 lg:justify-center lg:pb-28 lg:pl-[max(2.5rem,5vw)] lg:pt-24"
      >
        <div className="max-w-[38rem]">
          <p
            data-hero-eyebrow
            className="mb-5 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-cream/75 sm:text-[10px]"
          >
            <span className="h-px w-7 bg-mustard" aria-hidden="true" />
            Kathmandu · Three tea houses · One shared love
          </p>

          <div className="font-deva font-bold leading-[1.02] tracking-[-0.015em]" aria-hidden="true">
            <span className="block overflow-hidden py-1">
              <span
                data-hero-line
                className="block text-[clamp(4rem,11.5vw,5.75rem)] sm:text-[clamp(4.5rem,9.5vw,6.75rem)]"
              >
                चिया त
              </span>
            </span>
            <span className="block overflow-hidden py-1">
              <span
                data-hero-line
                className="block text-[clamp(4rem,11.5vw,5.75rem)] sm:text-[clamp(4.5rem,9.5vw,6.75rem)]"
              >
                माया हो<span className="text-mustard">।</span>
              </span>
            </span>
          </div>

          <div
            data-hero-english
            className="mt-3 flex items-center gap-4"
            aria-hidden="true"
          >
            <span className="h-px w-10 bg-cream/35" />
            <span className="font-display text-2xl italic text-cream sm:text-3xl">
              Tea is love.
            </span>
          </div>

          <p
            data-hero-sub
            className="mt-4 max-w-[26rem] text-[15px] leading-relaxed text-cream/80"
          >
            A warm courtyard, a small glass of chiya, and the people you share it
            with.
          </p>

          <div
            data-hero-actions
            className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#story"
              className="group inline-flex items-center gap-2.5 rounded-full bg-mustard px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:bg-cream"
            >
              Step inside our story
              <ArrowDown
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={brand.order}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:border-cream/70 hover:bg-cream/5"
            >
              Order on Jiffy
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <a
            href={brand.video}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/70 transition-colors hover:text-cream [@media(max-height:760px)]:hidden"
          >
            <span className="grid size-10 place-items-center rounded-full border border-cream/25 transition-colors group-hover:border-mustard group-hover:text-mustard">
              <Play className="ml-0.5 size-3.5" fill="currentColor" aria-hidden="true" />
            </span>
            Watch the Chiya Maya film
          </a>
        </div>

        {/* Caption sitting on the photograph, desktop only */}
        <div
          data-hero-caption
          className="pointer-events-none absolute bottom-24 right-10 hidden max-w-[15rem] items-end justify-between gap-6 lg:flex"
        >
          <p className="text-[10px] uppercase leading-relaxed tracking-[0.22em] text-cream/80">
            Warm light, full tables,
            <br />
            one cup of chiya
          </p>
          <span className="font-deva text-3xl text-mustard" aria-hidden="true">
            ✦
          </span>
        </div>

        <p
          className="absolute right-6 top-24 hidden text-[9px] uppercase tracking-[0.4em] text-cream/50 [writing-mode:vertical-rl] lg:block"
          aria-hidden="true"
        >
          चिया · माया · कथा
        </p>
      </div>

      {/* Bottom meta rail */}
      <div className="relative z-20 border-t border-cream/15 bg-charcoal/40 backdrop-blur-[2px]">
        <div
          data-hero-meta
          className="container-editorial flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-cream/70 sm:text-[10px]">
            <MapPin className="size-3.5 text-clay" aria-hidden="true" />
            <span>Jhamsikhel</span>
            <span className="text-cream/40">/</span>
            <span>Panipokhari</span>
            <span className="text-cream/40">/</span>
            <span>Gairidhara</span>
          </div>
          <p className="hidden text-[10px] uppercase tracking-[0.24em] text-cream/70 md:block">
            {brand.hours}
          </p>
          <a
            href="#story"
            className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-cream/80 transition-colors hover:text-cream sm:flex"
          >
            Scroll to begin
            <ArrowDown className="scroll-cue size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
