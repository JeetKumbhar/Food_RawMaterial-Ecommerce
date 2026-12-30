import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import ProductImage from '../products/ProductImage'
import { useCart } from '../../context/CartContext'
import { formatCurrency } from '../../utils/formatCurrency'

const iconButton = 'grid size-11 place-items-center rounded-lg border border-line disabled:opacity-40'

export default function CartItem({ item }) {
  const { setQuantity, remove } = useCart()
  const name = item.product?.name ?? 'Removed product'
  const unitLabel = item.unit === 'kg' ? 'KG' : `Bag (${item.weightInKg} KG)`

  const commit = (e) => {
    const n = Number(e.target.value)
    if (Number.isInteger(n) && n >= 1) setQuantity(item.id, n)
    else e.target.value = item.quantity
  }

  return (
    <li className="flex gap-4 rounded-xl border border-line bg-white p-4">
      <ProductImage src={item.product?.image} alt={name} className="size-20 shrink-0 rounded-lg sm:size-24" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {item.product ? <Link to={`/products/${item.product.slug}`} className="font-extrabold">{name}</Link> : <p className="font-extrabold">{name}</p>}
        <p className="text-sm text-muted">{unitLabel}, {formatCurrency(item.price)} {item.unit === 'kg' ? 'per KG' : 'per bag'}</p>
        {!item.available && <p className="text-sm font-semibold text-danger">No longer available. Remove it to continue.</p>}
        {item.changed && (
          <p className="text-sm font-semibold text-danger">
            Now {formatCurrency(item.current.price)}{item.unit === 'bag' && ` for a ${item.current.weightInKg} KG bag`}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={iconButton} aria-label={`Decrease ${name} ${unitLabel}`} disabled={!item.available || item.quantity <= 1} onClick={() => setQuantity(item.id, item.quantity - 1)}>
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <input key={item.quantity} type="number" min="1" step="1" inputMode="numeric" defaultValue={item.quantity} disabled={!item.available}
            aria-label={`Quantity of ${name} ${unitLabel}`} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && commit(e)}
            className="h-11 w-20 rounded-lg border border-line text-center" />
          <button type="button" className={iconButton} aria-label={`Increase ${name} ${unitLabel}`} disabled={!item.available} onClick={() => setQuantity(item.id, item.quantity + 1)}>
            <Plus className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className={`${iconButton} text-danger`} aria-label={`Remove ${name} ${unitLabel}`} onClick={() => remove(item.id)}>
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
          <strong className="ml-auto">{item.available ? formatCurrency(item.subtotal) : '–'}</strong>
        </div>
      </div>
    </li>
  )
}
