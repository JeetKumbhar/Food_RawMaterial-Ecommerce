import { useState } from 'react'
import DataTable from '../../components/admin/DataTable'
import OrdersTable from '../../components/admin/OrdersTable'
import PageHeading from '../../components/admin/PageHeading'
import Button from '../../components/common/Button'
import { getOrders } from '../../services/orderService'
import { customersFrom } from '../../utils/admin'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'

export default function Customers() {
  const [selected, setSelected] = useState(null)
  const customers = customersFrom(getOrders())
  const current = customers.find((c) => c.id === selected)

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'mobile', label: 'Mobile' },
    { key: 'email', label: 'Email', render: (c) => c.email || '–' },
    { key: 'count', label: 'Orders', render: (c) => c.orders.length },
    { key: 'value', label: 'Value (excl. cancelled)', render: (c) => formatCurrency(c.value) },
    { key: 'latest', label: 'Latest order', render: (c) => formatDate(c.orders[0].createdAt) },
    { key: 'history', label: 'History', render: (c) => <Button variant="secondary" aria-label={`Order history of ${c.name}`} onClick={() => setSelected(c.id)}>View</Button> },
  ]

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Customers" />
      <DataTable caption="Customers" columns={columns} rows={customers} />
      {current && (
        <section className="flex flex-col gap-3" aria-live="polite">
          <h2 className="text-xl font-extrabold">Orders from {current.name}</h2>
          <OrdersTable orders={current.orders} caption="Customer order history" />
        </section>
      )}
    </div>
  )
}
