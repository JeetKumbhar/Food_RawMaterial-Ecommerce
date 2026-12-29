import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import CustomerLayout from '../layouts/CustomerLayout'
import ComponentPreview from '../pages/ComponentPreview'
import AdminPreview from '../pages/admin/AdminPreview'
import NotFound from '../pages/NotFound'
import Placeholder from '../pages/Placeholder'

const customer = [
  ['/', 'Home'], ['/products', 'Products'], ['/products/:slug', 'Product details'],
  ['/about', 'About'], ['/contact', 'Contact'], ['/cart', 'Cart'],
  ['/checkout', 'Checkout'], ['/order-confirmation', 'Order confirmation'],
]

const admin = [
  ['login', 'Admin login'], ['products', 'Product management'], ['orders', 'Orders'],
  ['orders/:orderId', 'Order details'], ['customers', 'Customers'], ['settings', 'Settings'],
]

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        {customer.map(([path, title]) => (
          <Route key={path} path={path} element={<Placeholder title={title} />} />
        ))}
        <Route path="/preview" element={<ComponentPreview />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Placeholder title="Admin dashboard" />} />
        <Route path="preview" element={<AdminPreview />} />
        <Route path="*" element={<NotFound />} />
        {admin.map(([path, title]) => (
          <Route key={path} path={path} element={<Placeholder title={title} />} />
        ))}
      </Route>
    </Routes>
  )
}
