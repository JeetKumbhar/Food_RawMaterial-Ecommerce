import { MotionConfig } from 'framer-motion'
import Hero from '../../components/customer/Hero'
import { About, Benefits, Contact, HowOrderingWorks } from '../../components/customer/HomeSections'
import ProductCard from '../../components/products/ProductCard'
import { getProducts } from '../../services/productService'

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-16">
        <Hero />
        <section className="flex flex-col gap-6">
          <div>
            <h2 className="text-3xl font-extrabold">Our products</h2>
            <p className="text-muted">Demo prices for review. They are not final.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {getProducts().map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
        <Benefits />
        <HowOrderingWorks />
        <About />
        <Contact />
      </div>
    </MotionConfig>
  )
}
