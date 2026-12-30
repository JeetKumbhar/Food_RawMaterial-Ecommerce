import { Link } from 'react-router-dom'
import { buttonClass } from '../common/buttonClass'
import HeroVisual from './HeroVisual'

const lines = ['Fresh quality.', 'Honest prices.', 'Direct to your business.']

// CSS animation runs smoothly even while the 3D scene is still being prepared
const delay = (ms) => ({ animationDelay: `${ms}ms` })

export default function Hero() {
  return (
    <section className="grid items-center gap-6 py-6 md:grid-cols-2 md:gap-10">
      <div className="flex flex-col gap-5">
        <h1 className="text-4xl font-extrabold leading-tight text-primary lg:text-6xl">
          {lines.map((line, i) => <span key={line} className="rise block" style={delay(i * 80)}>{line} </span>)}
        </h1>
        <p style={delay(240)} className="rise max-w-prose text-lg text-muted">Source onions, potatoes and garlic for your food business with a simple ordering process.</p>
        <div style={delay(340)} className="rise flex flex-wrap gap-3">
          <Link to="/products" className={buttonClass('primary', 'hover:scale-105 transition')}>Explore products</Link>
          <Link to="/contact" className={buttonClass('secondary', 'hover:scale-105 transition')}>Contact us</Link>
        </div>
      </div>
      <HeroVisual />
    </section>
  )
}
