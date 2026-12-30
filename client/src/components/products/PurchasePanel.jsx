import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'
import Input from '../common/Input'
import { useCart } from '../../context/CartContext'
import { useSettings } from '../../hooks/useSettings'
import { formatCurrency } from '../../utils/formatCurrency'
import { getUnits } from '../../utils/productUnits'

export default function PurchasePanel({ product }) {
  const { deliveryMessage } = useSettings()
  const units = getUnits(product)
  const [unitKey, setUnitKey] = useState(units.find((u) => u.available)?.key)
  const [quantity, setQuantity] = useState('1')

  const unit = units.find((u) => u.key === unitKey && u.available)
  const count = Number(quantity)
  const valid = Number.isInteger(count) && count >= 1
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  const addToCart = () => {
    add(product.id, unit.key, count)
    setAdded(true)
  }

  return (
    <div className="flex flex-col gap-4">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold">Selling unit</legend>
        {units.map((u) => (
          <label key={u.key} className="flex min-h-12 items-center gap-3 rounded-lg border border-line bg-white px-3 has-checked:border-primary has-disabled:opacity-60">
            <input type="radio" name="unit" value={u.key} checked={u.key === unitKey} disabled={!u.available} onChange={() => { setUnitKey(u.key); setAdded(false) }} />
            <span className="font-semibold">{u.label}</span>
            <span className="ml-auto text-right">{u.available ? `${formatCurrency(u.price)} ${u.priceLabel}` : 'Unavailable'}</span>
          </label>
        ))}
      </fieldset>

      {unit ? (
        <>
          <Input label={unit.key === 'kg' ? 'Quantity in KG' : 'Number of bags'} type="number" inputMode="numeric" min="1" step="1"
            value={quantity} onChange={(e) => { setQuantity(e.target.value); setAdded(false) }} error={valid ? undefined : 'Enter a whole number, 1 or more'} />
          <p className="flex justify-between gap-3 text-lg" aria-live="polite">
            <span>Subtotal</span>
            <strong>{valid ? formatCurrency(count * unit.price) : '–'}</strong>
          </p>
          <p className="text-sm text-muted">{deliveryMessage}</p>
        </>
      ) : (
        <p className="font-semibold text-danger">This product is currently unavailable.</p>
      )}

      <Button disabled={!unit || !valid} onClick={addToCart}>Add to cart</Button>
      <p role="status" className="text-sm font-semibold text-secondary">
        {added && <>Added to your cart. <Link to="/cart" className="underline">View cart</Link></>}
      </p>
    </div>
  )
}
