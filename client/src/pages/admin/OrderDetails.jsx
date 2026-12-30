import { useState } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumb from '../../components/admin/Breadcrumb'
import PageHeading from '../../components/admin/PageHeading'
import StatusBadge from '../../components/admin/StatusBadge'
import StatusControl from '../../components/admin/StatusControl'
import OrderSummary from '../../components/cart/OrderSummary'
import { EmptyState } from '../../components/common/States'
import ProductImage from '../../components/products/ProductImage'
import { getOrder, saveOrder } from '../../services/orderService'
import { changeStatus, historyOf } from '../../utils/admin'
import { formatDate } from '../../utils/formatDate'

export default function OrderDetails() {
  const { orderId } = useParams()
  const [, setVersion] = useState(0)
  const order = getOrder(orderId)
  if (!order) return <EmptyState title="Order not found" />

  const c = order.customer
  const update = (status, reason) => {
    saveOrder(changeStatus(order, status, reason))
    setVersion((v) => v + 1)
  }
  const card = 'flex flex-col gap-2 rounded-xl border border-line bg-white p-4 break-words'

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={[{ label: 'Orders', to: '/admin/orders' }, { label: order.orderNumber }]} />
      <PageHeading title={order.orderNumber} action={<StatusBadge status={order.status} />} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start">
        <section className={card}>
          <h2 className="font-extrabold">Customer and delivery</h2>
          <p>{c.name}, {c.mobile}</p>
          {c.email && <p>{c.email}</p>}
          <p>{c.address}, {c.city}, {c.state} {c.pincode}</p>
          {c.instructions && <p>Instructions: {c.instructions}</p>}
          <p className="text-muted">{order.paymentMethod}: {order.status === 'Delivered' ? 'collected on delivery' : order.status === 'Cancelled' ? 'not collected' : 'to be collected'}</p>
        </section>
        <section className={card}>
          <h2 className="font-extrabold">Items</h2>
          <div className="flex flex-wrap gap-2">
            {order.lines.map((l) => <ProductImage key={`${l.productId}-${l.unit}`} src={l.image} alt={l.name} className="size-16 rounded-lg text-xs" />)}
          </div>
          <OrderSummary lines={order.lines} subtotal={order.subtotal} />
        </section>
        <section className={card}>
          <h2 className="font-extrabold">Update</h2>
          <StatusControl key={order.status} current={order.status} onChange={update} />
        </section>
        <section className={card}>
          <h2 className="font-extrabold">Status history</h2>
          <ol className="flex flex-col gap-2">
            {historyOf(order).map((h) => (
              <li key={`${h.status}-${h.at}`}>{h.status} <span className="text-sm text-muted">{formatDate(h.at)}</span>{h.reason && <p className="text-sm">Reason: {h.reason}</p>}</li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
