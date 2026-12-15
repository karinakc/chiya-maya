const phrases = [
  { text: 'चिया त माया हो', deva: true },
  { text: 'Tea is love', deva: false },
  { text: 'Kathmandu', deva: false },
  { text: 'तीन पसल, एक माया', deva: true },
]

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {phrases.map((phrase) => (
        <span key={phrase.text} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 sm:px-9 ${
              phrase.deva
                ? 'font-deva text-lg sm:text-xl'
                : 'text-[11px] font-semibold uppercase tracking-[0.32em]'
            }`}
          >
            {phrase.text}
          </span>
          <span className="text-mustard/80" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-charcoal/10 bg-clay py-3 text-cream">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}
