import { useRef } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Story from './components/Story'
import Journey from './components/Journey'
import MenuChapter from './components/MenuChapter'
import Chapters from './components/Chapters'
import Footer from './components/Footer'
import { useStoryMotion } from './lib/motion'

export default function App() {
  const main = useRef<HTMLElement | null>(null)
  useStoryMotion(main)

  return (
    <div className="relative min-h-screen bg-cream">
      <a
        href="#story"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-mustard focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-charcoal"
      >
        Skip to content
      </a>

      <Nav />

      <main ref={main}>
        <Hero />
        <Marquee />
        <Story />
        <Journey />
        <MenuChapter />
        <Chapters />
      </main>

      <Footer />
    </div>
  )
}
