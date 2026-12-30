import { useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import OrderSummary from '../../components/cart/OrderSummary'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Textarea from '../../components/common/Textarea'
import { useCart } from '../../context/CartContext'
import { saveOrder } from '../../services/orderService'
import { buildOrder, emptyForm, validateCheckout } from '../../utils/checkout'

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'mobile', label: 'Mobile number', type: 'tel', autoComplete: 'tel' },
  { name: 'address', label: 'Delivery address', multiline: true, autoComplete: 'street-address' },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'state', label: 'State', autoComplete: 'address-level1' },
  { name: 'pincode', label: 'Pincode', inputMode: 'numeric', maxLength: 6, autoComplete: 'postal-code' },
  { name: 'email', label: 'Email (optional)', type: 'email', autoComplete: 'email' },
  { name: 'instructions', label: 'Delivery instructions (optional)', multiline: true },
]

export default function Checkout() {
  const { items, needsReview, clear } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)
  // A ref blocks a second click before the screen updates
  const submitted = useRef(false)

  if (!submitted.current && (!items.length || needsReview)) return <Navigate to="/cart" replace />

  const preview = buildOrder(form, items.filter((i) => i.product))

  const submit = (e) => {
    e.preventDefault()
    if (submitted.current) return

    const found = validateCheckout(form)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      e.target.elements[first].focus()
      return
    }

    submitted.current = true
    setPlacing(true)
    saveOrder(buildOrder(form, items))
    navigate('/order-confirmation', { replace: true })
    clear()
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-extrabold">Checkout</h1>
      <p className="rounded-lg border border-accent bg-white p-3">This is a demo. Use sample details. Nothing is sent to the business.</p>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <form noValidate onSubmit={submit} className="flex flex-col gap-4">
          {fields.map(({ multiline, ...field }) => {
            const Field = multiline ? Textarea : Input
            return (
              <Field key={field.name} {...field} value={form[field.name]} error={errors[field.name]}
                onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} />
            )
          })}
          <fieldset className="rounded-lg border border-line bg-white p-3">
            <legend className="px-1 font-semibold">Payment</legend>
            <label className="flex min-h-11 items-center gap-3">
              <input type="radio" checked readOnly /> Cash on Delivery
            </label>
          </fieldset>
          <Button type="submit" disabled={placing}>{placing ? 'Placing order' : 'Place demo order'}</Button>
        </form>
        <aside className="rounded-xl border border-line bg-white p-5">
          <h2 className="text-xl font-extrabold">Order summary</h2>
          <OrderSummary lines={preview.lines} subtotal={preview.subtotal} />
        </aside>
      </div>
    </div>
  )
}
