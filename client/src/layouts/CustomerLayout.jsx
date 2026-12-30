import ErrorBoundary from '../components/common/ErrorBoundary'
import { Outlet, useLocation } from 'react-router-dom'
import CustomerFooter from '../components/layout/CustomerFooter'
import DemoBanner from '../components/layout/DemoBanner'
import CustomerHeader from '../components/layout/CustomerHeader'
import Container from '../components/layout/Container'
import { useCart } from '../context/CartContext'

export default function CustomerLayout() {
  const { items } = useCart()
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-dvh flex-col">
      <DemoBanner />
      <CustomerHeader cartCount={items.length} />
      <main className="flex-1">
        <Container className="py-8"><ErrorBoundary key={pathname}><Outlet /></ErrorBoundary></Container>
      </main>
      <CustomerFooter />
    </div>
  )
}
