import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { SupabaseSetupBanner } from './SupabaseSetupBanner'
import { WhatsAppButton } from './WhatsAppButton'
import { CompareBar } from './CompareBar'
import { useCanonical, useRobots } from '@/hooks/usePageMeta'

// Cart, checkout, accounts, comparison and the design customizer have no search
// value and must not be indexed. (Keep the matching Disallow lines in
// public/robots.txt for crawl budget.)
const NOINDEX_PREFIXES = [
  '/cart',
  '/checkout',
  '/account',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/compare',
  '/order',
  '/orders',
]

export function SiteLayout() {
  const { pathname, search } = useLocation()
  const isPrivate = NOINDEX_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  // Product customizer, internal search and upload-design filter URLs.
  const isUtilityUrl = /\/customize\/?$/.test(pathname) || /[?&](search|customizable)=/.test(search)
  useCanonical()
  useRobots(isPrivate || isUtilityUrl ? 'noindex, follow' : null)

  return (
    <div className="flex min-h-screen flex-col">
      <SupabaseSetupBanner />
      <WhatsAppButton />
      <Header />
      {/* min-h keeps the footer below the fold until page content has loaded,
          so it does not jump when content arrives (layout shift). */}
      <main className="min-h-[100vh] flex-1 pb-14">
        <Outlet />
      </main>
      <Footer />
      <CompareBar />
    </div>
  )
}
