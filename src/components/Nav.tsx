import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { InstagramIcon } from './BrandIcons'
import { brand, navLinks } from '../lib/content'

// navLinks holds only sections that exist on the page today.
// Our Journey shipped with Phase 2 and Chiya & Khaja with Phase 3.
// Moments stays in src/lib/content.ts with ready: false until Phase 4.

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')

  useEffect(() => {
    let frame = 0

    const update = () => {
      setScrolled(window.scrollY > 40)

      const probe = window.scrollY + window.innerHeight * 0.4
      let current = 'top'
      for (const link of navLinks) {
        const section = document.getElementById(link.id)
        if (section && section.offsetTop <= probe) current = link.id
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 8
      if (atBottom) current = navLinks[navLinks.length - 1].id
      setActive(current)
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const goTo = (id: string) => {
    setOpen(false)
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  // The full-screen menu is dark, so the bar stays dark while it is open.
  const onLight = scrolled && !open

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,color,border-color,backdrop-filter] duration-500',
          onLight
            ? 'border-charcoal/10 bg-cream/95 text-charcoal backdrop-blur-md'
            : 'border-cream/10 bg-transparent text-cream',
        ].join(' ')}
      >
        <div className="container-editorial flex h-16 items-center justify-between gap-6 md:h-20">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault()
              goTo('top')
            }}
            className="group flex items-center gap-3"
            aria-label="Chiya Maya — back to top"
          >
            <img
              src="/images/chiya-maya-logo.png"
              alt=""
              className="size-10 shrink-0 rounded-full object-cover transition-transform duration-500 group-hover:rotate-6 md:size-11"
            />
            <span className="flex flex-col leading-none">
              <span className="font-deva text-lg tracking-tight md:text-xl">
                {brand.nepali}
              </span>
              <span
                className={`mt-1 text-[8px] font-semibold uppercase tracking-[0.34em] ${
                  onLight ? 'text-ink' : 'text-cream/70'
                }`}
              >
                Kathmandu
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-4 xl:gap-7">
              {navLinks.map((link) => {
                const isActive = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(event) => {
                        event.preventDefault()
                        goTo(link.id)
                      }}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative flex items-center gap-2 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors xl:tracking-[0.24em] ${
                        isActive
                          ? onLight
                            ? 'text-charcoal'
                            : 'text-cream'
                          : onLight
                            ? 'text-ink hover:text-charcoal'
                            : 'text-cream/75 hover:text-cream'
                      }`}
                    >
                      <span
                        className={`size-1 rounded-full transition-all duration-300 ${
                          isActive ? 'bg-clay' : 'bg-transparent'
                        }`}
                      />
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chiya Maya on Instagram"
              className={`hidden size-9 place-items-center rounded-full border transition-colors sm:grid ${
                onLight
                  ? 'border-charcoal/15 text-charcoal hover:border-charcoal/40'
                  : 'border-cream/20 text-cream hover:border-cream/50'
              }`}
            >
              <InstagramIcon className="size-4" />
            </a>

            <a
              href={brand.order}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full bg-mustard px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-charcoal transition-colors duration-300 hover:bg-clay hover:text-cream sm:px-5"
            >
              <span className="hidden sm:inline">Order on Jiffy</span>
              <span className="sm:hidden">Order</span>
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`grid size-10 place-items-center rounded-full border transition-colors lg:hidden ${
                onLight
                  ? 'border-charcoal/15 text-charcoal'
                  : 'border-cream/20 text-cream'
              }`}
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-charcoal px-6 pb-10 pt-24 text-cream lg:hidden"
      >
        <nav aria-label="Mobile" className="mt-6">
          <ul className="space-y-1">
            {navLinks.map((link, index) => (
              <li key={link.id} className="border-b border-cream/10">
                <a
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    goTo(link.id)
                  }}
                  className="flex items-baseline gap-4 py-4 font-display text-4xl font-medium tracking-tight text-cream transition-colors hover:text-mustard"
                >
                  <span className="font-body text-[10px] tracking-[0.2em] text-mustard/85">
                    0{index + 1}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-5">
          <p className="font-display text-2xl italic text-cream/70">
            {brand.taglineNepali}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/75">
            <a href={brand.phoneHref} className="link-underline">
              {brand.phone}
            </a>
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              Instagram
            </a>
            <a
              href={brand.order}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-mustard"
            >
              Order on Jiffy
            </a>
          </div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-cream/60">
            {brand.hours}
          </p>
        </div>
      </div>
    </>
  )
}
