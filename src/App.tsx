import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { SiteLayout } from '@/components/SiteLayout'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { SiteSettingsProvider } from '@/lib/siteSettings'

import Home from '@/pages/Home'
import Shop from '@/pages/Shop'
import ProductDetail from '@/pages/ProductDetail'
import Compare from '@/pages/Compare'
import Cart from '@/pages/Cart'
import Checkout from '@/pages/Checkout'
import CheckoutSuccess from '@/pages/CheckoutSuccess'
import CheckoutCancel from '@/pages/CheckoutCancel'
import Contact from '@/pages/Contact'
import BrandingDesign from '@/pages/BrandingDesign'
import WebMarketing from '@/pages/WebMarketing'
import Portfolio from '@/pages/Portfolio'
import BulkOrders from '@/pages/BulkOrders'
import About from '@/pages/About'
import Faqs from '@/pages/Faqs'
import ArtworkGuidelines from '@/pages/ArtworkGuidelines'
import CustomTShirtPrintingToronto from '@/pages/seo/CustomTShirtPrintingToronto'
import PrintingServicesToronto from '@/pages/seo/PrintingServicesToronto'
import PromotionalProductsToronto from '@/pages/seo/PromotionalProductsToronto'
import WebDesignToronto from '@/pages/seo/WebDesignToronto'
import SeoServicesToronto from '@/pages/seo/SeoServicesToronto'
import Terms from '@/pages/Terms'
import Privacy from '@/pages/Privacy'
import ShippingReturns from '@/pages/ShippingReturns'
import NotFound from '@/pages/NotFound'
import SlugRoute from '@/pages/SlugRoute'
import { DynamicOrLegacy } from '@/pages/DynamicPage'
import TradeShowBannersToronto from '@/pages/seo/TradeShowBannersToronto'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import ForgotPassword from '@/pages/ForgotPassword'
import ResetPassword from '@/pages/ResetPassword'
import Account from '@/pages/Account'

// Lazy-loaded: the drag/canvas customizer and the whole admin panel are only
// ever needed by a fraction of visits, so they ship as separate chunks
// instead of bloating the bundle everyone downloads on first load.
const Customize = lazy(() => import('@/pages/Customize'))
const Dashboard = lazy(() => import('@/pages/admin/Dashboard'))
const AdminProducts = lazy(() => import('@/pages/admin/Products'))
const AdminOrders = lazy(() => import('@/pages/admin/Orders'))
const AdminQuoteRequests = lazy(() => import('@/pages/admin/QuoteRequests'))
const AdminCustomers = lazy(() => import('@/pages/admin/Customers'))
const AdminBundles = lazy(() => import('@/pages/admin/Bundles'))
const AdminTestimonials = lazy(() => import('@/pages/admin/Testimonials'))
const AdminCategories = lazy(() => import('@/pages/admin/Categories'))
const AdminSiteSettings = lazy(() => import('@/pages/admin/Site'))
const AdminPages = lazy(() => import('@/pages/admin/Pages'))
const AdminPageBuilder = lazy(() => import('@/pages/admin/PageBuilder'))

function PageFallback() {
  return <div className="mx-auto max-w-7xl px-4 py-24 text-center text-ink-700">Loading…</div>
}

export default function App() {
  return (
    <SiteSettingsProvider>
    <Suspense fallback={<PageFallback />}>
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:categorySlug" element={<Shop />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="compare" element={<Compare />} />
        <Route path="product/:slug/customize" element={<Customize />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="checkout/success" element={<CheckoutSuccess />} />
        <Route path="checkout/cancel" element={<CheckoutCancel />} />
        <Route path="contact" element={<DynamicOrLegacy slug="contact" legacy={<Contact />} />} />
        <Route path="branding-design" element={<DynamicOrLegacy slug="branding-design" legacy={<BrandingDesign />} />} />
        <Route path="web-marketing" element={<DynamicOrLegacy slug="web-marketing" legacy={<WebMarketing />} />} />
        <Route path="portfolio" element={<DynamicOrLegacy slug="portfolio" legacy={<Portfolio />} />} />
        <Route path="bulk-orders" element={<DynamicOrLegacy slug="bulk-orders" legacy={<BulkOrders />} />} />
        <Route path="about" element={<DynamicOrLegacy slug="about" legacy={<About />} />} />
        <Route path="faqs" element={<DynamicOrLegacy slug="faqs" legacy={<Faqs />} />} />
        <Route path="artwork-guidelines" element={<DynamicOrLegacy slug="artwork-guidelines" legacy={<ArtworkGuidelines />} />} />
        <Route path="custom-t-shirt-printing-toronto" element={<DynamicOrLegacy slug="custom-t-shirt-printing-toronto" legacy={<CustomTShirtPrintingToronto />} />} />
        <Route path="printing-services-toronto" element={<DynamicOrLegacy slug="printing-services-toronto" legacy={<PrintingServicesToronto />} />} />
        <Route path="promotional-products-toronto" element={<DynamicOrLegacy slug="promotional-products-toronto" legacy={<PromotionalProductsToronto />} />} />
        <Route path="web-design-toronto" element={<DynamicOrLegacy slug="web-design-toronto" legacy={<WebDesignToronto />} />} />
        <Route path="seo-services-toronto" element={<DynamicOrLegacy slug="seo-services-toronto" legacy={<SeoServicesToronto />} />} />
        <Route path="trade-show-banners-toronto" element={<DynamicOrLegacy slug="trade-show-banners-toronto" legacy={<TradeShowBannersToronto />} />} />
        <Route path="terms" element={<DynamicOrLegacy slug="terms" legacy={<Terms />} />} />
        <Route path="privacy" element={<DynamicOrLegacy slug="privacy" legacy={<Privacy />} />} />
        <Route path="shipping-returns" element={<DynamicOrLegacy slug="shipping-returns" legacy={<ShippingReturns />} />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route
          path="account"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />

        {/* Sub-category pages and content pages built in the admin panel
            (see /admin/pages). SlugRoute prefers a published CMS page, then a
            registered sub-category, then the 404. */}
        <Route path=":slug" element={<SlugRoute />} />
        <Route path="*" element={<NotFound />} />
      </Route>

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
      <Route
        path="admin/customers"
        element={
          <ProtectedRoute requireAdmin>
            <AdminCustomers />
          </ProtectedRoute>
        }
      />
      <Route
        path="admin/bundles"
        element={
          <ProtectedRoute requireAdmin>
            <AdminBundles />
          </ProtectedRoute>
        }
      />
      <Route
        path="admin/categories"
        element={
          <ProtectedRoute requireAdmin>
            <AdminCategories />
          </ProtectedRoute>
        }
      />
        <Route
          path="admin/testimonials"
          element={
            <ProtectedRoute requireAdmin>
              <AdminTestimonials />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/site"
          element={
            <ProtectedRoute requireAdmin>
              <AdminSiteSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/pages"
          element={
            <ProtectedRoute requireAdmin>
              <AdminPages />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/pages/:id"
          element={
            <ProtectedRoute requireAdmin>
              <AdminPageBuilder />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
    </SiteSettingsProvider>
  )
}
