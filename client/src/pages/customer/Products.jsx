import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import { EmptyState } from '../../components/common/States'
import ProductCard from '../../components/products/ProductCard'
import { getProducts } from '../../services/productService'

// Products without a KG price sort last
const kgPrice = (p, fallback) => (p.pricing.kg.enabled ? p.pricing.kg.price : fallback)

const sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  low: (a, b) => kgPrice(a, Infinity) - kgPrice(b, Infinity),
  high: (a, b) => kgPrice(b, -Infinity) - kgPrice(a, -Infinity),
}

export default function Products() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('name')

  const all = getProducts()
  const categories = [...new Set(all.map((p) => p.category))]
  const term = query.trim().toLowerCase()
  const shown = all
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(term))
    .sort(sorters[sort])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-extrabold">Products</h1>
        <p className="text-muted">Wholesale onions, potatoes and garlic. Demo prices are not final.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Input label="Search products" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Select label="Category" value={category} onChange={(e) => setCategory(e.target.value)}
          options={[{ value: 'all', label: 'All categories' }, ...categories.map((c) => ({ value: c, label: c }))]} />
        <Select label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}
          options={[{ value: 'name', label: 'Name' }, { value: 'low', label: 'KG price, low to high' }, { value: 'high', label: 'KG price, high to low' }]} />
      </div>
      <h2 className="sr-only" aria-live="polite">{shown.length} products found</h2>
      {shown.length ? (
        <MotionConfig reducedMotion="user">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </MotionConfig>
      ) : (
        <EmptyState title="No products found" message="Try another name or category."
          action={<Button variant="secondary" onClick={() => { setQuery(''); setCategory('all') }}>Clear search</Button>} />
      )}
    </div>
  )
}
