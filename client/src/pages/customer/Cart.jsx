import { useState } from 'react'
import { Link } from 'react-router-dom'
import CartItem from '../../components/cart/CartItem'
import Button from '../../components/common/Button'
import { buttonClass } from '../../components/common/buttonClass'
import { EmptyState } from '../../components/common/States'
import { useCart } from '../../context/CartContext'
import { useSettings } from '../../hooks/useSettings'
import { formatCurrency } from '../../utils/formatCurrency'

export default function Cart() {
  const { deliveryMessage } = useSettings()
  const { items, subtotal, needsReview, clear, acceptChanges } = useCart()
  const [confirming, setConfirming] = useState(false)

  if (!items.length) {
    return <EmptyState title="Your cart is empty" message="Add onions, potatoes or garlic to get started."
      action={<Link to="/products" className={buttonClass()}>Browse products</Link>} />
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-extrabold">Your cart</h1>
      {items.some((i) => i.changed) && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent bg-white p-4">
          <p>Prices or bag weights have changed since you added these items.</p>
          <Button variant="accent" onClick={acceptChanges}>Accept new prices</Button>
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
        <ul className="flex flex-col gap-4">{items.map((i) => <CartItem key={i.id} item={i} />)}</ul>
        <aside className="flex flex-col gap-4 rounded-xl border border-line bg-white p-5">
          <p className="flex justify-between gap-3 text-lg" aria-live="polite">
            <span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong>
          </p>
          <p className="text-sm text-muted">{deliveryMessage}</p>
          {needsReview
            ? <><Button disabled>Proceed to checkout</Button><p className="text-sm text-danger">Review the marked items first.</p></>
            : <Link to="/checkout" className={buttonClass()}>Proceed to checkout</Link>}
          {confirming ? (
            <div className="flex flex-wrap items-center gap-2">
              <span>Remove everything?</span>
              <Button variant="secondary" onClick={() => { clear(); setConfirming(false) }}>Yes, clear</Button>
              <Button variant="secondary" onClick={() => setConfirming(false)}>Keep items</Button>
            </div>
          ) : <Button variant="secondary" onClick={() => setConfirming(true)}>Clear cart</Button>}
        </aside>
      </div>
    </div>
  )
}
