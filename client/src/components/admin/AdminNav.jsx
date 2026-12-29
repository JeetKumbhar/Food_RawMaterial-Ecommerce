import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, Settings, ShoppingBag, Users } from 'lucide-react'
import { cn } from '../../utils/cn'

const items = [
  ['/admin', 'Dashboard', LayoutDashboard],
  ['/admin/products', 'Products', Package],
  ['/admin/orders', 'Orders', ShoppingBag],
  ['/admin/customers', 'Customers', Users],
  ['/admin/settings', 'Settings', Settings],
]

export default function AdminNav({ onNavigate }) {
  return (
    <nav aria-label="Admin" className="flex flex-col gap-1">
      {items.map(([to, label, Icon]) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/admin'}
          onClick={onNavigate}
          className={({ isActive }) => cn('flex min-h-11 items-center gap-3 rounded-lg px-3 font-semibold', isActive ? 'bg-white text-primary' : 'hover:bg-white/10')}
        >
          <Icon className="size-5" aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
