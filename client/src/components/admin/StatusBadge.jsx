import { cn } from '../../utils/cn'

const styles = {
  Pending: 'bg-amber-100 text-amber-900',
  Confirmed: 'bg-sky-100 text-sky-900',
  Preparing: 'bg-violet-100 text-violet-900',
  Shipped: 'bg-indigo-100 text-indigo-900',
  Delivered: 'bg-green-100 text-green-900',
  Cancelled: 'bg-red-100 text-red-900',
}

export default function StatusBadge({ status }) {
  return <span className={cn('inline-block rounded-full px-3 py-1 text-sm font-semibold', styles[status])}>{status}</span>
}
