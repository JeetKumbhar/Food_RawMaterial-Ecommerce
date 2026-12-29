import { Outlet } from 'react-router-dom'
import Container from '../components/layout/Container'

export default function CustomerLayout() {
  return (
    <main>
      <Container className="py-8">
        <Outlet />
      </Container>
    </main>
  )
}
