import { useReveal } from '../../hooks/useReveal'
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

  const ref = useReveal({ delay: (index % 3) * 0.12 })

  return (
    <article
      ref={ref}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[translate,box-shadow,border-color] duration-300 hover:border-secondary hover:shadow-xl motion-safe:hover:-translate-y-1.5"
    >
      <div className="aspect-4/3 overflow-hidden">
        <ProductImage src={product.image} alt={product.name} className="size-full transition duration-500 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-2" />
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
    </article>
  )
}
