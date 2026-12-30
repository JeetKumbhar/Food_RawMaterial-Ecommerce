import { CircleCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import OrderSummary from '../../components/cart/OrderSummary'
import { buttonClass } from '../../components/common/buttonClass'
import { EmptyState } from '../../components/common/States'
import { getLatestPlacedOrder } from '../../services/orderService'

export default function OrderConfirmation() {
  const order = getLatestPlacedOrder()
  const browse = <Link to="/products" className={buttonClass()}>Browse products</Link>

  if (!order) return <EmptyState title="No order yet" message="Place a demo order to see it here." action={browse} />

  const c = order.customer
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <CircleCheck className="size-12 text-secondary" aria-hidden="true" />
        <h1 className="text-3xl font-extrabold">Demo order placed</h1>
        <p className="font-semibold">Order number: {order.orderNumber}</p>
        <p className="text-muted">This is a demonstration. No order or message has been sent to the business.</p>
      </div>
      <section className="rounded-xl border border-line bg-white p-5 wrap-break-word">
        <h2 className="text-xl font-extrabold">Delivery details</h2>
        <p>{c.name}, {c.mobile}</p>
        {c.email && <p>{c.email}</p>}
        <p>{c.address}, {c.city}, {c.state} {c.pincode}</p>
        {c.instructions && <p className="text-muted">Instructions: {c.instructions}</p>}
      </section>
      <section className="rounded-xl border border-line bg-white p-5">
        <h2 className="text-xl font-extrabold">Your items</h2>
        <p className="text-muted">Payment: {order.paymentMethod}</p>
        <OrderSummary lines={order.lines} subtotal={order.subtotal} />
      </section>
      <div className="self-center">{browse}</div>
    </div>
  )
}
