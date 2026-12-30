import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingCart, X } from 'lucide-react'
import Logo from '../common/Logo'
import Container from './Container'
import { cn } from '../../utils/cn'

const links = [['/', 'Home'], ['/products', 'Products'], ['/about', 'About'], ['/contact', 'Contact']]

const linkClass = ({ isActive }) =>
  cn('flex min-h-11 items-center border-b-2 font-semibold', isActive ? 'border-accent text-primary' : 'border-transparent text-muted hover:text-ink')

export default function CustomerHeader({ cartCount = 0 }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-page"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <Container className="flex h-16 items-center justify-between gap-3">
        <div className="min-w-0 text-primary"><Logo /></div>
        <nav aria-label="Main" className="hidden gap-7 md:flex">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={linkClass}>{label}</NavLink>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <Link to="/cart" aria-label={`Cart, ${cartCount} items`} className="relative grid size-11 place-items-center">
            <ShoppingCart aria-hidden="true" />
            <span className="absolute right-0 top-0 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold">{cartCount}</span>
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </Container>
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="border-t border-line md:hidden">
        <Container className="py-2">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </Container>
      </nav>
    </header>
  )
}
