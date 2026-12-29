import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductImage from './ProductImage'
import { buttonClass } from '../common/buttonClass'
import { formatCurrency } from '../../utils/formatCurrency'

export default function ProductCard({ product, index = 0 }) {
  const { kg, bag } = product.pricing
  const units = [
    kg.enabled && { label: 'Per KG', ...kg },
    bag.enabled && { label: `Per bag (${bag.weightInKg} KG)`, ...bag },
  ].filter(Boolean)
  const inStock = product.isActive && units.some((u) => u.available)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white hover:border-secondary hover:shadow-lg"
    >
      <div className="aspect-4/3 overflow-hidden">
        <ProductImage src={product.image} alt={product.name} className="size-full transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl font-extrabold">{product.name}</h3>
        <p className="text-muted">{product.description}</p>
        <dl className="mt-auto divide-y divide-line">
          {units.map((u) => (
            <div key={u.label} className="flex justify-between gap-3 py-2">
              <dt className="text-muted">{u.label}</dt>
              <dd className="font-extrabold">{u.available ? formatCurrency(u.price) : 'Unavailable'}</dd>
            </div>
          ))}
        </dl>
        <p className={inStock ? 'text-sm font-semibold text-secondary' : 'text-sm font-semibold text-danger'}>
          {inStock ? 'Available' : 'Currently unavailable'}
        </p>
        <Link to={`/products/${product.slug}`} className={buttonClass('primary')}>View {product.category.toLowerCase()}</Link>
      </div>
    </motion.article>
  )
}
