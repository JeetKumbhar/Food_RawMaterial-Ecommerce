import { Link } from 'react-router-dom'
import DataTable from './DataTable'
import StatusBadge from './StatusBadge'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'

const columns = [
  { key: 'orderNumber', label: 'Order ID', render: (o) => <Link to={`/admin/orders/${o.orderNumber}`} className="font-semibold text-primary underline">{o.orderNumber}</Link> },
  { key: 'name', label: 'Customer', render: (o) => o.customer.name },
  { key: 'mobile', label: 'Mobile', render: (o) => o.customer.mobile },
  { key: 'date', label: 'Date', render: (o) => formatDate(o.createdAt) },
  { key: 'items', label: 'Items', render: (o) => o.lines.length },
  { key: 'total', label: 'Total (before delivery)', render: (o) => formatCurrency(o.subtotal) },
  { key: 'payment', label: 'Payment', render: () => 'COD' },
  { key: 'status', label: 'Status', render: (o) => <StatusBadge status={o.status} /> },
]

export default function OrdersTable({ orders, caption = 'Orders' }) {
  return <DataTable caption={caption} columns={columns} rows={orders.map((o) => ({ ...o, id: o.orderNumber }))} />
}
