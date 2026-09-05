import { Routes, Route } from 'react-router-dom'
import { SiteLayout } from '@/components/SiteLayout'
import { ProtectedRoute } from '@/components/ProtectedRoute'

import Home from '@/pages/Home'
import Shop from '@/pages/Shop'
import ProductDetail from '@/pages/ProductDetail'
import Cart from '@/pages/Cart'
import Checkout from '@/pages/Checkout'
import CheckoutSuccess from '@/pages/CheckoutSuccess'
import CheckoutCancel from '@/pages/CheckoutCancel'
import Contact from '@/pages/Contact'
import DesignServices from '@/pages/DesignServices'
import About from '@/pages/About'
import Faqs from '@/pages/Faqs'
import Terms from '@/pages/Terms'
import Privacy from '@/pages/Privacy'
import ShippingReturns from '@/pages/ShippingReturns'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import Account from '@/pages/Account'

import AdminLogin from '@/pages/admin/AdminLogin'
import Dashboard from '@/pages/admin/Dashboard'
import AdminProducts from '@/pages/admin/Products'
import AdminOrders from '@/pages/admin/Orders'
import AdminQuoteRequests from '@/pages/admin/QuoteRequests'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:categorySlug" element={<Shop />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="checkout/success" element={<CheckoutSuccess />} />
        <Route path="checkout/cancel" element={<CheckoutCancel />} />
        <Route path="contact" element={<Contact />} />
        <Route path="design-services" element={<DesignServices />} />
        <Route path="about" element={<About />} />
        <Route path="faqs" element={<Faqs />} />
        <Route path="terms" element={<Terms />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="shipping-returns" element={<ShippingReturns />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route
          path="account"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="admin/login" element={<AdminLogin />} />
      <Route
        path="admin"
        element={
          <ProtectedRoute requireAdmin>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="admin/products"
        element={
          <ProtectedRoute requireAdmin>
            <AdminProducts />
          </ProtectedRoute>
        }
      />
      <Route
        path="admin/orders"
        element={
          <ProtectedRoute requireAdmin>
            <AdminOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="admin/quote-requests"
        element={
          <ProtectedRoute requireAdmin>
            <AdminQuoteRequests />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
