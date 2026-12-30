import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductImage from '../products/ProductImage'
import { buttonClass } from '../common/buttonClass'
import { getProducts } from '../../services/productService'

const positions = ['left-0 top-0 w-3/5', 'right-0 top-1/4 w-1/2', 'left-1/4 bottom-0 w-2/5']

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="grid items-center gap-10 py-6 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <h1 className="text-4xl font-extrabold leading-tight text-primary lg:text-6xl">Fresh quality. Honest prices. Direct to your business.</h1>
        <p className="max-w-prose text-lg text-muted">Source onions, potatoes and garlic for your food business with a simple ordering process.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/products" className={buttonClass('primary')}>Explore products</Link>
          <Link to="/contact" className={buttonClass('secondary')}>Contact us</Link>
        </div>
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-md">
        {getProducts().slice(0, 3).map((p, i) => (
          <motion.div
            key={p.id}
            className={`absolute aspect-square ${positions[i]}`}
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ProductImage src={p.image} alt={p.category} lazy={false} className="size-full rounded-full border-4 border-white shadow-lg" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
