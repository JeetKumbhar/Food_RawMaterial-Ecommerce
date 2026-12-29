import { Outlet } from 'react-router-dom'
import CustomerFooter from '../components/layout/CustomerFooter'
import CustomerHeader from '../components/layout/CustomerHeader'
import Container from '../components/layout/Container'

export default function CustomerLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <CustomerHeader />
      <main className="flex-1">
        <Container className="py-8"><Outlet /></Container>
      </main>
      <CustomerFooter />
    </div>
  )
}
