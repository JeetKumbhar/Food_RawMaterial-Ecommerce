import { useState } from 'react'
import Button from '../common/Button'
import Input from '../common/Input'
import Textarea from '../common/Textarea'
import ProductImage from '../products/ProductImage'
import { validateProduct } from '../../utils/admin'

const MAX_IMAGE = 500 * 1024

const toForm = (p) => ({
  name: p?.name ?? '', category: p?.category ?? '', description: p?.description ?? '', image: p?.image ?? '',
  kgEnabled: p?.pricing.kg.enabled ?? true, kgPrice: String(p?.pricing.kg.price ?? ''), kgAvailable: p?.pricing.kg.available ?? true,
  bagEnabled: p?.pricing.bag.enabled ?? true, bagPrice: String(p?.pricing.bag.price ?? ''),
  bagWeight: String(p?.pricing.bag.weightInKg ?? ''), bagAvailable: p?.pricing.bag.available ?? true,
  isActive: p?.isActive ?? true,
})

function toProduct(f, existing) {
  const id = existing?.id ?? `product-${Date.now().toString(36)}`
  const base = f.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return {
    ...existing,
    id,
    slug: existing?.slug ?? `${base}-${id.slice(8)}`,
    name: f.name.trim(), category: f.category.trim(), description: f.description.trim(), image: f.image, isActive: f.isActive,
    pricing: {
      kg: { enabled: f.kgEnabled, price: Number(f.kgPrice) || 0, available: f.kgAvailable },
      bag: { enabled: f.bagEnabled, price: Number(f.bagPrice) || 0, weightInKg: Number(f.bagWeight) || 0, available: f.bagAvailable },
    },
  }
}

export default function ProductForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState(() => toForm(product))
  const [errors, setErrors] = useState({})

  const field = (key, label, extra) => (
    <Input label={label} value={form[key]} error={errors[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} {...extra} />
  )
  const check = (key, label) => (
    <label className="flex min-h-11 items-center gap-2">
      <input type="checkbox" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} /> {label}
    </label>
  )
  const price = { type: 'number', min: '0', step: 'any', inputMode: 'decimal' }

  const chooseImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > MAX_IMAGE) {
      setErrors((x) => ({ ...x, image: 'Choose an image under 500 KB' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setForm((f) => ({ ...f, image: reader.result }))
      setErrors((x) => ({ ...x, image: undefined }))
    }
    reader.readAsDataURL(file)
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validateProduct(form)
    setErrors(found)
    if (!Object.keys(found).length) onSave(toProduct(form, product))
  }

  return (
    <form noValidate onSubmit={submit} className="flex max-w-2xl flex-col gap-4 rounded-xl border border-line bg-white p-4">
      <h2 className="text-xl font-extrabold">{product ? `Edit ${product.name}` : 'Add product'}</h2>
      {field('name', 'Product name')}
      {field('category', 'Category')}
      <Textarea label="Description" value={form.description} error={errors.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <Input label="Product image" type="file" accept="image/*" error={errors.image} onChange={chooseImage} />
      <ProductImage key={form.image} src={form.image} alt="Image preview" className="size-32 rounded-lg" />

      <fieldset className="flex min-w-0 flex-col gap-2 rounded-lg border border-line p-3">
        <legend className="px-1 font-semibold">KG</legend>
        {check('kgEnabled', 'Sell by KG')}
        {form.kgEnabled && <>{field('kgPrice', 'Price per KG (₹)', price)}{check('kgAvailable', 'KG available')}</>}
      </fieldset>
      <fieldset className="flex min-w-0 flex-col gap-2 rounded-lg border border-line p-3">
        <legend className="px-1 font-semibold">Bag</legend>
        {check('bagEnabled', 'Sell by bag')}
        {form.bagEnabled && <>{field('bagPrice', 'Price per bag (₹)', price)}{field('bagWeight', 'Bag weight (KG)', price)}{check('bagAvailable', 'Bag available')}</>}
      </fieldset>

      {check('isActive', 'Product is active')}
      {errors.isActive && <p role="alert" className="text-sm text-danger">{errors.isActive}</p>}
      {Object.values(errors).some(Boolean) && <p role="alert" className="text-sm text-danger">Check the marked fields.</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Save product</Button>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  )
}
