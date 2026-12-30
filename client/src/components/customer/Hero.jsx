import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Link } from 'react-router-dom'
import { buttonClass } from '../common/buttonClass'
import HeroVisual from './HeroVisual'

gsap.registerPlugin(useGSAP)

const lines = ['Fresh quality.', 'Honest prices.', 'Direct to your business.']

export default function Hero() {
  const scope = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } })
        .from('[data-line]', { y: 36, opacity: 0, stagger: 0.12 })
        .from('[data-text]', { y: 18, opacity: 0 }, '-=0.45')
        .from('[data-cta] > *', { y: 14, opacity: 0, stagger: 0.1, clearProps: 'transform' }, '-=0.45')
    })
  }, { scope })

  return (
    <section ref={scope} className="grid items-center gap-6 py-6 md:grid-cols-2 md:gap-10">
      <div className="flex flex-col gap-5">
        <h1 className="text-4xl font-extrabold leading-tight text-primary lg:text-6xl">
          {lines.map((line) => <span key={line} data-line className="block">{line} </span>)}
        </h1>
        <p data-text className="max-w-prose text-lg text-muted">Source onions, potatoes and garlic for your food business with a simple ordering process.</p>
        <div data-cta className="flex flex-wrap gap-3">
          <Link to="/products" className={buttonClass('primary', 'hover:scale-105 transition')}>Explore products</Link>
          <Link to="/contact" className={buttonClass('secondary', 'hover:scale-105 transition')}>Contact us</Link>
        </div>
      </div>
      <HeroVisual />
    </section>
  )
}
