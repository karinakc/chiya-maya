import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon } from './BrandIcons'
import { brand, contentFlags, outlets } from '../lib/content'

const family = [
  { name: 'Maya Chulo', nepali: 'घरको स्वाद', href: 'https://www.instagram.com/maya.chulo' },
  { name: 'Maya Sekuwa', nepali: 'बियर गार्डेन', href: 'https://www.instagram.com/mayasekuwa' },
  { name: 'Chiya Maya', nepali: 'चिया माया', href: brand.instagram },
]

export default function Footer() {
  return (
    <footer id="visit" className="border-t border-cream/15 bg-charcoal text-cream">
      <div className="container-editorial py-12 sm:py-16">
        <div className="grid gap-8 border-b border-cream/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <img
              src="/images/chiya-maya-logo.png"
              alt="Chiya Maya"
              className="mb-6 size-20 rounded-full object-cover sm:size-24"
            />
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/70">
              Visit us — हाम्रा पसलहरू
            </p>
            <p className="mt-4 font-deva text-[clamp(2.8rem,6.4vw,4.9rem)] font-bold leading-[1.02] tracking-[-0.01em]">
              धन्यवाद।
            </p>
            <p className="mt-2 font-display text-xl italic text-cream/80">
              Thank you for sitting with us.
            </p>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-xs text-sm leading-relaxed text-cream/80">
              Three courtyards, open every day. Order at home on Jiffy, or come sit
              with us for a glass.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={brand.order}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-mustard px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-cream"
              >
                Order on Jiffy
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:border-cream/70"
              >
                Say hello
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cream/60">
              Find us
            </h2>
            <ul className="mt-4 space-y-4">
              {outlets.map((outlet) => (
                <li key={outlet.name}>
                  <a
                    href={outlet.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <span className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-clay transition-colors group-hover:text-mustard"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="block text-sm font-bold text-cream transition-colors group-hover:text-mustard">
                          {outlet.name}
                        </span>
                        <span className="mt-1 block max-w-xs text-[13px] leading-relaxed text-cream/70">
                          {outlet.address}
                        </span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 pl-7 text-[10px] uppercase leading-relaxed tracking-[0.2em] text-cream/60">
              {brand.hours}
              <span className="whitespace-nowrap"> · Free parking</span>
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cream/60">
              Say hi
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li>
                <a
                  href={brand.phoneHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-mustard"
                >
                  <Phone className="size-4 text-clay" aria-hidden="true" />
                  {brand.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-3 break-all transition-colors hover:text-mustard"
                >
                  <Mail className="size-4 shrink-0 text-clay" aria-hidden="true" />
                  {brand.email}
                </a>
              </li>
              <li className="flex gap-3 pt-2">
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chiya Maya on Instagram"
                  className="grid size-9 place-items-center rounded-full border border-cream/25 transition-colors hover:border-mustard hover:text-mustard"
                >
                  <InstagramIcon className="size-4" />
                </a>
                <a
                  href={brand.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chiya Maya on Facebook"
                  className="grid size-9 place-items-center rounded-full border border-cream/25 transition-colors hover:border-mustard hover:text-mustard"
                >
                  <FacebookIcon className="size-4" />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-cream/60">
              The Maya family
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-cream/70">
              Proudly part of{' '}
              <a
                href={brand.family}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream underline decoration-cream/40 underline-offset-4 transition-colors hover:text-mustard"
              >
                Maya Co. Bagaicha
              </a>
              , alongside our sister brands.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {family.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-baseline gap-2 text-cream/85 transition-colors hover:text-mustard"
                  >
                    {item.name}
                    <span className="font-deva text-[11px] text-cream/55 group-hover:text-mustard/80">
                      {item.nepali}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Content that is not confirmed yet. Remove these once the brand replies. */}
        <div className="border-t border-cream/15 pt-6">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.26em] text-mustard/90">
            Still being confirmed
          </h2>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {contentFlags.map((flag) => (
              <li key={flag.id} className="text-[11.5px] leading-relaxed text-cream/70 sm:text-[12px]">
                <span className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-cream/85">
                  {flag.label}
                </span>
                {flag.note}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] leading-relaxed text-cream/70">
            Please{' '}
            <a
              href={brand.phoneHref}
              className="text-cream underline decoration-cream/40 underline-offset-4 transition-colors hover:text-mustard"
            >
              call ahead
            </a>{' '}
            before you travel.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-cream/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] uppercase tracking-[0.22em] text-cream/55">
            © {new Date().getFullYear()} Chiya Maya. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-cream/70 transition-colors hover:text-cream"
          >
            Back to the top
            <ArrowUp
              className="size-3.5 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
