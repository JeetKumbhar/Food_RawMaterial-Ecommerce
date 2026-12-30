import { lazy, Suspense } from 'react'
import { LoadingState } from '../components/common/States'
import { Route, Routes } from 'react-router-dom'
import CustomerLayout from '../layouts/CustomerLayout'
import { About, Contact } from '../components/customer/HomeSections'
import Home from '../pages/customer/Home'
import ProductDetails from '../pages/customer/ProductDetails'
import Products from '../pages/customer/Products'
import Cart from '../pages/customer/Cart'
import Checkout from '../pages/customer/Checkout'
import OrderConfirmation from '../pages/customer/OrderConfirmation'
import NotFound from '../pages/NotFound'

const AdminLayout = lazy(() => import('../layouts/AdminLayout'))
const RequireDemoLogin = lazy(() => import('../components/admin/RequireDemoLogin'))
const Customers = lazy(() => import('../pages/admin/Customers'))
const Dashboard = lazy(() => import('../pages/admin/Dashboard'))
const Login = lazy(() => import('../pages/admin/Login'))
const OrderDetails = lazy(() => import('../pages/admin/OrderDetails'))
const Orders = lazy(() => import('../pages/admin/Orders'))
const ProductManagement = lazy(() => import('../pages/admin/ProductManagement'))
const Settings = lazy(() => import('../pages/admin/Settings'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingState />}>
      <Routes>
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About heading="h1" />} />
          <Route path="/contact" element={<Contact heading="h1" />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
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
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  )
}
