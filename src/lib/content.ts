// All copy and links here come from the existing Chiya Maya website
// (symphonious-sunshine-8a49e6.netlify.app), the brand's own posts, or the
// published sources listed in PHASE-2.md. Nothing in this file is invented.

export const brand = {
  name: 'Chiya Maya',
  nepali: 'चिया माया',
  taglineNepali: 'चिया त माया हो।',
  taglineEnglish: 'Tea is love.',
  intro:
    "Kathmandu's cosy tea house — three locations, one shared love for chiya.",
  hours: 'Open daily, 7:00 AM – 9:30 PM',
  phone: '+977 985-7089995',
  phoneHref: 'tel:+9779857089995',
  whatsapp: 'https://wa.me/9779857089995',
  email: 'Chiyamaya.nepal@gmail.com',
  order: 'https://www.jiffy-services.com/',
  video: 'https://youtu.be/s6ly4HJ5J4I',
  instagram: 'https://www.instagram.com/chiyamaya_',
  facebook: 'https://www.facebook.com/p/Chiya-Maya-61555177881412/',
  family: 'https://www.instagram.com/maya.co.bagaicha',
}

export type Outlet = {
  name: string
  address: string
  maps: string
  since: string
}

export const outlets: Outlet[] = [
  {
    name: 'Jhamsikhel',
    address: 'Thadodhunga Galli, Jhamsikhel, Kathmandu 44600',
    maps: 'https://maps.app.goo.gl/ohJSQMb9SrurZu3g7',
    since: 'Since January 2024',
  },
  {
    name: 'Panipokhari, Maharajgunj',
    address: 'Docha-Marga, Panipokhari, Maharajgunj, Kathmandu',
    maps: 'https://maps.app.goo.gl/D3QymcRX8scztCj4A',
    since: 'Since 2024',
  },
  {
    name: 'Gairidhara',
    address: 'Gairidhara, Kathmandu',
    maps: 'https://maps.app.goo.gl/ur8mQyLyf2k3Xacf7',
    since: 'Since May 2025',
  },
]

// The navigation model for the finished site. Only `ready` entries render, so
// no link ever points at a missing section. Moments waits for Phase 4.
export type SiteSection = {
  id: string
  label: string
  ready: boolean
  note?: string
}

export const siteSections: SiteSection[] = [
  { id: 'top', label: 'Home', ready: true },
  { id: 'story', label: 'Our Story', ready: true },
  { id: 'journey', label: 'Our Journey', ready: true },
  { id: 'menu', label: 'Menu', ready: true },
  { id: 'moments', label: 'Moments', ready: false, note: 'Phase 4' },
  { id: 'chapters', label: 'Chapters', ready: true },
  { id: 'visit', label: 'Visit Us', ready: true },
]

export const navLinks = siteSections
  .filter((section) => section.ready)
  .map((section) => ({ id: section.id, label: section.label }))

export type Chapter = {
  index: string
  title: string
  nepali: string
  copy: string
  image: string
  alt: string
  crop: string
}

// The index now starts at Chapter ०४: Chiya & Khaja is a finished section
// above it, not a promise.
export const chapters: Chapter[] = [
  {
    index: '०४',
    title: 'Moments',
    nepali: 'सम्झना',
    copy: 'Poetry, live music, book launches. The culture that grew around the cup.',
    image: '/images/chapter-moments.webp',
    alt: 'A musician singing into a microphone under the bamboo roof at Chiya Maya, with a crowd listening.',
    crop: 'object-[50%_45%]',
  },
  {
    index: '०५',
    title: 'Visit & Family',
    nepali: 'पसल र परिवार',
    copy: 'Directions to all three outlets, and the Maya family around us.',
    image: '/images/chapter-visit.webp',
    alt: 'Guests sitting under the thatched bamboo roof of the Chiya Maya tea house in the afternoon light.',
    crop: 'object-[50%_55%]',
  },
]

// The journey film. Cover is a still from the film itself; the player loads
// only after a click, from youtube-nocookie.
export const film = {
  href: brand.video,
  embed:
    'https://www.youtube-nocookie.com/embed/s6ly4HJ5J4I?autoplay=1&rel=0&modestbranding=1&playsinline=1',
  poster: '/images/film-cover.jpg',
  posterAlt:
    'Two guests touch small glasses of chiya under the bamboo roof of a Chiya Maya courtyard, warm lights behind them.',
  label: 'The film · यात्रा',
  title: '3 brands. 5 outlets. 2 years.',
  kicker: 'How It’s Done · Ep 02 — Sisan Baniya, 12:52',
  playLabel: 'Play the film',
  caption:
    'The founder talks through the launch, the systems and the team behind three brands and five outlets. It starts in the first courtyard.',
  credit: 'Film by Sisan Baniya, April 2026.',
}

export type Milestone = {
  id: string
  date: string
  place: string
  title: string
  copy: string
  status: 'confirmed' | 'open'
  image?: string
  alt?: string
  crop?: string
  caption?: string
  imageSide?: 'left' | 'right'
}

// Verified milestones only. The evidence for each entry is in PHASE-2.md.
export const journey: {
  label: string
  kicker: string
  titleLead: string
  titleTail: string
  intro: string
  note: string
  portrait: string
  portraitAlt: string
  portraitCaption: string
  sourceNote: string
  milestones: Milestone[]
  routeLabel: string
  routeTitle: string
  routeCopy: string
  next: { label: string; line: string; tail: string; cta: string; href: string }
} = {
  label: 'अध्याय ०२ — Chapter Two',
  kicker: 'यात्रा · The Journey',
  titleLead: 'One courtyard in Jhamsikhel.',
  titleTail: 'Then the city opened up.',
  intro:
    'Chiya Maya opened at the English New Year, 2024. Shubham Ghimire had run a tea house in Butwal since he was twenty-one. He named the Kathmandu house after his mother.',
  note:
    'The name travelled from Chiyaholic, the Butwal tea house. The recipe did not change: strong chiya, small glasses, a table to sit at.',
  portrait: '/images/chapter-journey.webp',
  portraitAlt:
    'The Chiya Maya courtyard at night: string lights above guests at bamboo tables under the thatched roof.',
  portraitCaption: 'The courtyard after dark. Thatch, warm lamps, full tables.',
  sourceNote:
    'Dates come from the brand’s anniversary and opening posts, and from a Nepal News feature published in October 2025. Where the month is not confirmed, only the year is shown.',
  milestones: [
    {
      id: 'jhamsikhel',
      date: 'January 2024',
      place: 'Jhamsikhel — the first courtyard',
      title: 'A galli, a roof, one counter',
      copy:
        'The first Chiya Maya opened on Thadodhunga Galli at the English New Year. Thatch above, bamboo tables below, the recipe brought from Butwal.',
      status: 'confirmed',
      image: '/images/chapter-visit.webp',
      alt:
        'Guests sitting under the thatched bamboo roof of the Chiya Maya tea house in the afternoon light.',
      crop: 'object-[50%_55%]',
      caption: 'The courtyard in the afternoon.',
      imageSide: 'right',
    },
    {
      id: 'panipokhari',
      date: '2024',
      place: 'Panipokhari — the second courtyard',
      title: 'The cup moves north',
      copy:
        'A second tea house opened on Docha-Marga, Panipokhari. Same glass, same counter, a new neighbourhood to sit in.',
      status: 'confirmed',
    },
    {
      id: 'gairidhara',
      date: 'May 2025',
      place: 'Gairidhara — the third courtyard',
      title: 'The queue gets longer',
      copy:
        'Gairidhara opened in May. Five months later, a national paper wrote about the footfall at the new branch.',
      status: 'confirmed',
      image: '/images/chapter-neon-tree.webp',
      alt:
        'Guests at bamboo tables under the thatched roof, below the glowing चिया माया sign at night.',
      crop: 'object-[50%_45%]',
      caption: 'Full tables under the sign, after dark.',
      imageSide: 'left',
    },
    {
      id: 'film',
      date: 'April 2026',
      place: 'On film',
      title: 'Two years, on camera',
      copy:
        'Sisan Baniya brought “How It’s Done” into the courtyard: three brands, five outlets, two years. The founder tells it himself, in 12 minutes.',
      status: 'confirmed',
    },
    {
      id: 'nagpokhari',
      date: 'Now',
      place: 'Nagpokhari — announced',
      title: 'A fourth address',
      copy:
        'The brand’s Instagram profile now lists Nagpokhari. There is no confirmed opening date, so this page does not print one.',
      status: 'open',
    },
  ],
  routeLabel: 'हाम्रा पसलहरू — The route',
  routeTitle: 'The same recipe, three neighbourhoods.',
  routeCopy:
    'Each courtyard keeps the first one’s habits: open early, close late, free parking, and a table you do not have to leave.',
  next: {
    label: 'अध्याय ०३ — Next',
    line: 'The chiya is on the table.',
    tail: 'Now for the khaja.',
    cta: 'Chiya & Khaja',
    href: '#menu',
  },
}

export type MenuCategoryId = 'chiya' | 'khaja' | 'butwal' | 'hookah'

export type MenuCategory = {
  id: MenuCategoryId
  label: string
}

export const menuCategories: MenuCategory[] = [
  { id: 'chiya', label: 'Chiya' },
  { id: 'khaja', label: 'Khaja' },
  { id: 'butwal', label: 'From Butwal' },
  { id: 'hookah', label: 'Hookah' },
]

export type MenuItem = {
  id: string
  name: string
  nepali?: string
  category: MenuCategoryId
  note: string
}

// Verified items only. The six photographed items come from the brand's own
// site; the rest come from the menus the brand publishes on its ordering
// platforms, or from the brand's own posts. No prices: see PHASE-3.md.
export const menu: {
  label: string
  kicker: string
  titleLead: string
  titleTail: string
  intro: string
  note: string
  table: { image: string; alt: string; caption: string; meta: string[] }
  chiya: {
    label: string
    title: string
    body: string
    bodyTail: string
    image: string
    alt: string
    caption: string
  }
  khaja: {
    label: string
    title: string
    body: string
    plates: { name: string; note: string; image: string; alt: string }[]
    butwal: { title: string; body: string }
  }
  hookah: {
    label: string
    title: string
    body: string
    image: string
    alt: string
    caption: string
  }
  explorer: {
    label: string
    title: string
    intro: string
    disclaimer: string
  }
  order: { label: string; title: string; body: string; note: string }
  next: { label: string; line: string; tail: string; cta: string; href: string }
  items: MenuItem[]
} = {
  label: 'अध्याय ०३ — Chapter Three',
  kicker: 'चिया र खाजा · Chiya & Khaja',
  titleLead: 'Chiya first.',
  titleTail: 'Then something to eat.',
  intro:
    'A glass of masala chiya, poured hot. Sel roti, alu chop, pani puri, pakoda: small plates made to sit beside the glass, not to replace it.',
  note:
    'The same counter runs at every courtyard. Order at the table, or take a flask home for the people waiting there.',
  table: {
    image: '/images/khaja-thali.webp',
    alt: 'Small plates of khaja on a table at Chiya Maya: sel roti, bread, greens, fried bites and bowls of achar.',
    caption: 'Khaja on the table, passed around.',
    meta: ['Chiya · 6 cups listed', 'Khaja · 6 plates listed', 'Hookah · after dark'],
  },
  chiya: {
    label: 'चिया · The cup',
    title: 'Strong tea, small glass.',
    body:
      'Masala chiya is the house cup: milk, tea leaves and spice, boiled together and poured hot. Kalo, Maya, khuwa and cutting chiya sit beside it on the list, with lemon for the days you want no milk.',
    bodyTail:
      'The glass is small so the next one is still hot. Nobody is in a hurry here.',
    image: '/images/food-chiya.jpg',
    alt: 'A glass of masala chiya at Chiya Maya.',
    caption: 'Masala chiya, the house cup.',
  },
  khaja: {
    label: 'खाजा · The plate',
    title: 'Fried, salted, passed around.',
    body:
      'The khaja is Nepali tea-house food: crisp, warm and easy to share. Sel roti rings, alu chop, pani puri and pakoda are the four the brand photographs itself. Chicken samosa joined the counter in 2026.',
    plates: [
      {
        name: 'Sel Roti',
        note: 'Ring-shaped rice bread.',
        image: '/images/food-sel-roti.jpg',
        alt: 'Sel roti, the ring-shaped rice bread, at Chiya Maya.',
      },
      {
        name: 'Alu Chop',
        note: 'Spiced potato, fried.',
        image: '/images/food-alu-chop.jpg',
        alt: 'Alu chop, a fried potato cutlet, on a plate at Chiya Maya.',
      },
      {
        name: 'Pani Puri',
        note: 'Crisp shells, spiced water.',
        image: '/images/food-pani-puri.webp',
        alt: 'Pani puri, crisp shells filled and ready to eat, at Chiya Maya.',
      },
    ],
    butwal: {
      title: 'Two plates from Butwal',
      body:
        'The menu keeps a small section called Butwal Bata: batuk, fried soybeans, and chukauni, potato in a tangy curd dressing. Both travelled with the recipe from the first tea house.',
    },
  },
  hookah: {
    label: 'After dark',
    title: 'Cloud Hookah.',
    body:
      'Normal and premium flavours, listed with the food. It is for the courtyard tables, when the plates are done and the lamps are on.',
    image: '/images/food-hookah.jpg',
    alt: 'A hookah on a table at Chiya Maya.',
    caption: 'Hookah, for the courtyard tables.',
  },
  explorer: {
    label: 'The counter',
    title: 'What is on the list.',
    intro:
      'Fifteen items the brand publishes, sorted the way the menu sorts them. Filter by what you came for.',
    disclaimer:
      'A selection, not the complete menu. The brand publishes no full menu of its own, and the branch menus differ. Prices are confirmed at the counter and on Jiffy, so none are printed here.',
  },
  order: {
    label: 'माया मागियो? · Craving a cup?',
    title: 'Order on Jiffy.',
    body:
      'The order link the brand publishes. Pick the branch, and the current price and delivery time are shown there.',
    note: 'Prefer to call? +977 985-7089995',
  },
  next: {
    label: 'अध्याय ०४ — Next',
    line: 'The glass is empty.',
    tail: 'The courtyard is not.',
    cta: 'Moments',
    href: '#chapters',
  },
  items: [
    {
      id: 'masala-chiya',
      name: 'Masala Chiya',
      nepali: 'मसला चिया',
      category: 'chiya',
      note: 'The house cup. Milk, spice, poured hot.',
    },
    {
      id: 'maya-chiya',
      name: 'Maya Chiya',
      category: 'chiya',
      note: 'The cup that carries the house name.',
    },
    {
      id: 'kalo-chiya',
      name: 'Kalo Chiya',
      category: 'chiya',
      note: 'Black tea, no milk.',
    },
    {
      id: 'khuwa-chiya',
      name: 'Khuwa Chiya',
      category: 'chiya',
      note: 'Milk tea with khuwa, thick and sweet.',
    },
    {
      id: 'cutting-chiya',
      name: 'Cutting Chiya',
      category: 'chiya',
      note: 'A small glass of strong tea.',
    },
    {
      id: 'lemon-chiya',
      name: 'Lemon Chiya',
      category: 'chiya',
      note: 'Tea with lemon, no milk.',
    },
    {
      id: 'sel-roti',
      name: 'Sel Roti',
      nepali: 'सेल रोटी',
      category: 'khaja',
      note: 'Ring-shaped rice bread, fried until crisp.',
    },
    {
      id: 'alu-chop',
      name: 'Alu Chop',
      nepali: 'आलु चप',
      category: 'khaja',
      note: 'Spiced potato, shaped and fried.',
    },
    {
      id: 'pani-puri',
      name: 'Pani Puri',
      nepali: 'पानी पुरी',
      category: 'khaja',
      note: 'Crisp shells, spiced water, one bite each.',
    },
    {
      id: 'pakoda',
      name: 'Pakoda',
      nepali: 'पकौडा',
      category: 'khaja',
      note: 'Gram-flour fritters, fried to order.',
    },
    {
      id: 'chicken-samosa',
      name: 'Chicken Samosa',
      nepali: 'चिकन समोसा',
      category: 'khaja',
      note: 'Samosa with a chicken filling. Added to the counter in 2026.',
    },
    {
      id: 'local-donut',
      name: 'Local Donut',
      category: 'khaja',
      note: 'A small sweet, listed with the chiya.',
    },
    {
      id: 'chukauni',
      name: 'Chukauni',
      nepali: 'चुकाउनी',
      category: 'butwal',
      note: 'Potato in a tangy curd dressing. Listed under Butwal Bata.',
    },
    {
      id: 'batuk',
      name: 'Batuk',
      nepali: 'बटुक',
      category: 'butwal',
      note: 'Fried soybeans, salted. Listed under Butwal Bata.',
    },
    {
      id: 'cloud-hookah',
      name: 'Cloud Hookah',
      category: 'hookah',
      note: 'Normal and premium flavours, for the courtyard.',
    },
  ],
}

// Content that is inconsistent on the current site, or not verified.
// These are reported, not corrected, until the brand confirms them.
export type ContentFlag = {
  id: string
  label: string
  note: string
}

export const contentFlags: ContentFlag[] = [
  {
    id: 'hours',
    label: 'Opening hours',
    note: 'The current site prints “daily 7:00 AM – 9:30 PM” for all three outlets. Google shows three different sets (6:30–9:50, 7:00–9:50, 7:00–9:45). One confirmed set is needed.',
  },
  {
    id: 'places',
    label: 'Place names',
    note: '“Panipokhari, Maharajgunj” is written as one outlet with two names. Gairidhara has no street or ward, and the Jhamsikhel galli spelling is not confirmed.',
  },
  {
    id: 'founder',
    label: 'Origin details',
    note: 'The founder’s name, the Butwal tea house and the naming story come from a Nepal News interview (October 2025). The brand has not confirmed them in writing for this site.',
  },
  {
    id: 'outlets',
    label: 'Fourth outlet',
    note: 'The brand’s Instagram lists a Nagpokhari address. The current website still says three locations, and no opening date is published. This page shows Nagpokhari without a date.',
  },
  {
    id: 'history',
    label: 'History',
    note: 'The opening month of the Panipokhari courtyard is not confirmed. The journey timeline shows 2024 for that entry and no month.',
  },
]
