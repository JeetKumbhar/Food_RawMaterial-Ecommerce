import { Link } from 'react-router-dom'
import Logo from '../common/Logo'
import ContactDetails from './ContactDetails'
import Container from './Container'

export default function CustomerFooter() {
  return (
    <footer className="bg-primary text-white">
      <Container className="grid gap-8 py-10 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-white/80">Wholesale onions, potatoes and garlic. Cash on delivery.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3">
          <Link to="/products" className="hover:underline">Products</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
        </nav>
        <ContactDetails />
      </Container>
      <p className="border-t border-white/20 py-4 text-center text-sm text-white/80">Demo website. No orders are sent.</p>
    </footer>
  )
}
