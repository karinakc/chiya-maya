import { useEffect } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  // ?static=1 is a small QA hook: it renders the page without motion.
  if (new URLSearchParams(window.location.search).has('static')) return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Gentle reveals, image reveals and parallax for every story section. */
export function useStoryMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = root.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((node) => {
        gsap.from(node, {
          y: 24,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 90%', once: true },
        })
      })

      // Photographs open from a soft inset, with a slow settle of the frame.
      gsap.utils.toArray<HTMLElement>('[data-reveal-media]').forEach((frame) => {
        const image = frame.querySelector('img')
        gsap.fromTo(
          frame,
          { clipPath: 'inset(9% 9% 9% 9%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
          },
        )
        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.07 },
            {
              scale: 1,
              duration: 1.6,
              ease: 'power2.out',
              scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
            },
          )
        }
      })

      // The journey timeline fills as the reader walks down it.
      gsap.utils.toArray<HTMLElement>('[data-progress-line]').forEach((line) => {
        const track = line.closest('[data-timeline]')
        if (!track) return
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: track,
              start: 'top 78%',
              end: 'bottom 70%',
              scrub: true,
            },
          },
        )
      })

      // Food photographs lean in a little on hover. Pointer devices only.
      const hoverCleanups: (() => void)[] = []
      if (window.matchMedia('(hover: hover)').matches) {
        gsap.utils.toArray<HTMLElement>('[data-hover-media]').forEach((frame) => {
          const image = frame.querySelector('img')
          if (!image) return
          const grow = gsap.quickTo(image, 'scale', {
            duration: 0.7,
            ease: 'power3.out',
          })
          const enter = () => grow(1.05)
          const leave = () => grow(1)
          frame.addEventListener('pointerenter', enter)
          frame.addEventListener('pointerleave', leave)
          hoverCleanups.push(() => {
            frame.removeEventListener('pointerenter', enter)
            frame.removeEventListener('pointerleave', leave)
          })
        })
      }

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((frame) => {
        const image = frame.querySelector('img')
        if (!image) return
        gsap.fromTo(
          image,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      return () => hoverCleanups.forEach((cleanup) => cleanup())
    }, el)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh).catch(() => undefined)

    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [root])
}

export { gsap, ScrollTrigger }
