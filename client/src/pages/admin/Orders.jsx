import { useState } from 'react'
import OrdersTable from '../../components/admin/OrdersTable'
import PageHeading from '../../components/admin/PageHeading'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import { EmptyState } from '../../components/common/States'
import { getOrders } from '../../services/orderService'
import { STATUSES } from '../../utils/admin'

const PER_PAGE = 5
const empty = { query: '', status: '', from: '', to: '' }

export default function Orders() {
  const [filters, setFilters] = useState(empty)
  const [page, setPage] = useState(1)
  const set = (key) => (e) => { setFilters({ ...filters, [key]: e.target.value }); setPage(1) }

  const term = filters.query.trim().toLowerCase()
  const found = getOrders().filter((o) => {
    const day = new Date(o.createdAt).toLocaleDateString('en-CA')
    return `${o.orderNumber} ${o.customer.name} ${o.customer.mobile}`.toLowerCase().includes(term)
      && (!filters.status || o.status === filters.status)
      && (!filters.from || day >= filters.from)
      && (!filters.to || day <= filters.to)
  })
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE))

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Orders" action={<Button variant="secondary" onClick={() => { setFilters(empty); setPage(1) }}>Clear filters</Button>} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Input label="Search ID, name or mobile" type="search" value={filters.query} onChange={set('query')} />
        <Select label="Status" value={filters.status} onChange={set('status')}
          options={[{ value: '', label: 'All statuses' }, ...STATUSES.map((s) => ({ value: s, label: s }))]} />
        <Input label="From date" type="date" value={filters.from} onChange={set('from')} />
        <Input label="To date" type="date" value={filters.to} onChange={set('to')} />
      </div>
      {found.length ? <OrdersTable orders={found.slice((page - 1) * PER_PAGE, page * PER_PAGE)} /> : <EmptyState title="No orders match" />}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
        <span>Page {page} of {pages}</span>
        <Button variant="secondary" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  )
}
