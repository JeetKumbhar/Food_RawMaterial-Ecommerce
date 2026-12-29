import { Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockSettings } from '../../data/mockSettings'

export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="flex min-w-0 items-center gap-2 font-extrabold">
      <Sprout className="shrink-0" aria-hidden="true" />
      <span className="truncate">{mockSettings.businessName}</span>
    </Link>
  )
}
