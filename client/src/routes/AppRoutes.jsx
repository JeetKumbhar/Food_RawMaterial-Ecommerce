import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import CustomerLayout from '../layouts/CustomerLayout'
import ComponentPreview from '../pages/ComponentPreview'
import AdminPreview from '../pages/admin/AdminPreview'
import { About, Contact } from '../components/customer/HomeSections'
import Home from '../pages/customer/Home'
import ProductDetails from '../pages/customer/ProductDetails'
import Products from '../pages/customer/Products'
import Cart from '../pages/customer/Cart'
import Checkout from '../pages/customer/Checkout'
import OrderConfirmation from '../pages/customer/OrderConfirmation'
import RequireDemoLogin from '../components/admin/RequireDemoLogin'
import Customers from '../pages/admin/Customers'
import Dashboard from '../pages/admin/Dashboard'
import Login from '../pages/admin/Login'
import OrderDetails from '../pages/admin/OrderDetails'
import Orders from '../pages/admin/Orders'
import ProductManagement from '../pages/admin/ProductManagement'
import NotFound from '../pages/NotFound'
import Placeholder from '../pages/Placeholder'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/preview" element={<ComponentPreview />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/admin/login" element={<Login />} />
      <Route element={<RequireDemoLogin />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:orderId" element={<OrderDetails />} />
          <Route path="customers" element={<Customers />} />
          <Route path="settings" element={<Placeholder title="Settings" />} />
          <Route path="preview" element={<AdminPreview />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  )
}
