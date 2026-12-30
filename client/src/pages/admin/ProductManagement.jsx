import { useState } from 'react'
import DataTable from '../../components/admin/DataTable'
import PageHeading from '../../components/admin/PageHeading'
import ProductForm from '../../components/admin/ProductForm'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import { EmptyState } from '../../components/common/States'
import ProductImage from '../../components/products/ProductImage'
import { getAllProducts, saveProduct } from '../../services/productService'
import { formatCurrency } from '../../utils/formatCurrency'

export default function ProductManagement() {
  // null: list only, 'new': add form, otherwise the product being edited
  const [editing, setEditing] = useState(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [message, setMessage] = useState('')

  const save = (product) => {
    setMessage(saveProduct(product) ? `${product.name} saved.` : 'Saved for now, but browser storage is full or blocked.')
    setEditing(null)
  }

  if (editing) {
    return <ProductForm product={editing === 'new' ? null : editing} onSave={save} onCancel={() => setEditing(null)} />
  }

  const rows = getAllProducts().filter((p) =>
    `${p.name} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase())
    && (filter === 'all' || p.isActive === (filter === 'active')))

  const toggleUnit = (p, key) => save({ ...p, pricing: { ...p.pricing, [key]: { ...p.pricing[key], available: !p.pricing[key].available } } })
  const toggleActive = (p) => {
    if (!p.isActive && !p.pricing.kg.enabled && !p.pricing.bag.enabled) setMessage('Edit the product and enable KG or Bag first.')
    else save({ ...p, isActive: !p.isActive })
  }

  const unitCell = (p, key) => {
    const u = p.pricing[key]
    if (!u.enabled) return <span className="text-muted">Disabled</span>
    return (
      <label className="flex min-h-11 items-center gap-2">
        <input type="checkbox" checked={u.available} onChange={() => toggleUnit(p, key)} aria-label={`${p.name} ${key} available`} />
        {formatCurrency(u.price)}{key === 'bag' && ` / ${u.weightInKg} KG`}
      </label>
    )
  }

  const columns = [
    { key: 'image', label: 'Image', render: (p) => <ProductImage key={p.image} src={p.image} alt={p.name} className="size-12 overflow-hidden rounded-lg text-[10px]" /> },
    { key: 'name', label: 'Product' },
    { key: 'kg', label: 'KG (tick = available)', render: (p) => unitCell(p, 'kg') },
    { key: 'bag', label: 'Bag (tick = available)', render: (p) => unitCell(p, 'bag') },
    { key: 'status', label: 'Status', render: (p) => (p.isActive ? 'Active' : 'Inactive') },
    { key: 'actions', label: 'Actions', render: (p) => (
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="secondary" onClick={() => setEditing(p)}>Edit</Button>
        <Button variant="secondary" onClick={() => toggleActive(p)}>{p.isActive ? 'Deactivate' : 'Activate'}</Button>
      </div>
    ) },
  ]

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Products" action={<Button onClick={() => setEditing('new')}>Add product</Button>} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Search products" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Select label="Show" value={filter} onChange={(e) => setFilter(e.target.value)}
          options={[{ value: 'all', label: 'All' }, { value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]} />
      </div>
      <p role="status" className="text-sm font-semibold text-secondary">{message}</p>
      {rows.length ? <DataTable caption="Products" columns={columns} rows={rows} /> : <EmptyState title="No products match" />}
    </div>
  )
}
