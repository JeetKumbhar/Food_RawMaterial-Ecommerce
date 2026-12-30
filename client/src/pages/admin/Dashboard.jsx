import { Link } from 'react-router-dom'
import OrdersTable from '../../components/admin/OrdersTable'
import PageHeading from '../../components/admin/PageHeading'
import StatCard from '../../components/admin/StatCard'
import { buttonClass } from '../../components/common/buttonClass'
import { getOrders } from '../../services/orderService'
import { historyOf, orderStats, STATUSES } from '../../utils/admin'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'

export default function Dashboard() {
  const orders = getOrders()
  const stats = orderStats(orders)
  const activity = orders
    .flatMap((o) => historyOf(o).map((h) => ({ ...h, orderNumber: o.orderNumber })))
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 6)

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Dashboard" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Total orders" value={stats.total} />
        <StatCard label="New (last 24 hours)" value={stats.recent} />
        {STATUSES.map((s) => <StatCard key={s} label={s} value={stats.byStatus[s]} />)}
        <StatCard label="Order value (excl. cancelled)" value={formatCurrency(stats.value)} />
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/admin/products" className={buttonClass()}>Manage products</Link>
        <Link to="/admin/orders" className={buttonClass('secondary')}>View orders</Link>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-line bg-white p-4">
          <h2 className="mb-3 font-extrabold">Order status</h2>
          {STATUSES.map((s) => (
            <div key={s} className="flex items-center gap-3 py-1">
              <span className="w-20 shrink-0 text-sm">{s}</span>
              <meter className="min-w-0 flex-1" min="0" max={stats.total || 1} value={stats.byStatus[s]} aria-label={s} />
              <span className="w-6 text-right text-sm">{stats.byStatus[s]}</span>
            </div>
          ))}
        </section>
        <section className="rounded-xl border border-line bg-white p-4">
          <h2 className="mb-3 font-extrabold">Recent activity</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {activity.map((a) => (
              <li key={`${a.orderNumber}-${a.status}-${a.at}`}>{a.orderNumber}: {a.status} <span className="text-muted">({formatDate(a.at)})</span></li>
            ))}
          </ul>
        </section>
      </div>
      <h2 className="text-xl font-extrabold">Recent orders</h2>
      <OrdersTable orders={orders.slice(0, 5)} caption="Recent orders" />
    </div>
  )
}
