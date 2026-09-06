import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { SupabaseSetupBanner } from './SupabaseSetupBanner'
import { WhatsAppButton } from './WhatsAppButton'
import { CompareBar } from './CompareBar'

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SupabaseSetupBanner />
      <WhatsAppButton />
      <Header />
      <main className="flex-1 pb-14">
        <Outlet />
      </main>
      <Footer />
      <CompareBar />
    </div>
  )
}
