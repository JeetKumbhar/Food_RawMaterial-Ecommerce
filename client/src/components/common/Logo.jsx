import { Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSettings } from '../../hooks/useSettings'

export default function Logo({ to = '/' }) {
  const { businessName, logo } = useSettings()

  return (
    <Link to={to} className="flex min-w-0 items-center gap-2 font-extrabold">
      {logo
        ? <img src={logo} alt="" className="size-8 shrink-0 rounded bg-white object-contain" />
        : <Sprout className="shrink-0" aria-hidden="true" />}
      <span className="truncate">{businessName}</span>
    </Link>
  )
}
