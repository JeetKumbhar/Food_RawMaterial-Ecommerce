import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Fades content up once as it scrolls into view. Opacity (not visibility) keeps it reachable by keyboard.
export function useReveal({ delay = 0 } = {}) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const parts = ref.current.querySelectorAll('[data-reveal]')
      gsap.from(parts.length ? parts : ref.current, {
        y: 32,
        opacity: 0,
        delay,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    })
  }, { scope: ref })

  return ref
}
