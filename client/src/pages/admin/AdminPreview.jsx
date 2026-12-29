import { ShoppingBag } from 'lucide-react'
import Breadcrumb from '../../components/admin/Breadcrumb'
import DataTable from '../../components/admin/DataTable'
import PageHeading from '../../components/admin/PageHeading'
import StatCard from '../../components/admin/StatCard'
import StatusBadge from '../../components/admin/StatusBadge'

const statuses = ['Pending', 'Confirmed', 'Preparing', 'Shipped', 'Delivered', 'Cancelled']
const rows = statuses.map((status, i) => ({ id: `DEMO-${1001 + i}`, customer: 'Sample customer', status }))
const columns = [
  { key: 'id', label: 'Order' },
  { key: 'customer', label: 'Customer' },
  { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
]

export default function AdminPreview() {
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={[{ label: 'Dashboard', to: '/admin' }, { label: 'Component preview' }]} />
      <PageHeading title="Component preview" />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Sample statistic" value={rows.length} icon={ShoppingBag} />
      </div>
      <DataTable caption="Sample orders" columns={columns} rows={rows} />
    </div>
  )
}
