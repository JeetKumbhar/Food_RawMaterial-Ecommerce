import ErrorBoundary from '../components/common/ErrorBoundary'
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import AdminNav from '../components/admin/AdminNav'
import Logo from '../components/common/Logo'
import { signOut } from '../services/adminService'

export default function AdminLayout() {
  const drawer = useRef(null)
  const close = () => drawer.current?.close()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const logOut = () => {
    signOut()
    navigate('/admin/login')
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = () => desktop.matches && close()
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="hidden flex-col gap-6 bg-primary p-4 text-white lg:flex">
        <Logo to="/admin" />
        <AdminNav />
      </aside>

      <dialog ref={drawer} aria-label="Admin menu" className="m-0 h-dvh max-h-none w-64 bg-primary p-4 text-white backdrop:bg-ink/50">
        <button type="button" aria-label="Close menu" onClick={close} className="mb-3 ml-auto grid size-11 place-items-center">
          <X aria-hidden="true" />
        </button>
        <AdminNav onNavigate={close} />
      </dialog>

      <div className="min-w-0">
        <header className="flex min-h-16 items-center gap-2 border-b border-line bg-white px-3 sm:gap-3 sm:px-4 lg:px-8">
          <button type="button" aria-label="Open menu" onClick={() => drawer.current?.showModal()} className="grid size-11 shrink-0 place-items-center lg:hidden">
            <Menu aria-hidden="true" />
          </button>
          <p className="min-w-0 truncate font-semibold"><span className="sm:hidden">Admin</span><span className="hidden sm:inline">Owner workspace (demo)</span></p>
          <Link to="/" className="ml-auto whitespace-nowrap font-semibold text-primary underline">View store</Link>
          <button type="button" onClick={logOut} className="min-h-11 whitespace-nowrap font-semibold underline">Log out</button>
        </header>
        <main className="p-4 lg:p-8"><ErrorBoundary key={pathname}><Outlet /></ErrorBoundary></main>
      </div>
    </div>
  )
}
