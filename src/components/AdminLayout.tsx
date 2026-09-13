import type { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

const LINKS = [
  { to: '/admin', label: 'Overview', end: true, icon: '📊' },
  { to: '/admin/products', label: 'Products', icon: '🛍️' },
  { to: '/admin/orders', label: 'Orders', icon: '📦' },
  { to: '/admin/quote-requests', label: 'Quote Requests', icon: '✉️' },
  { to: '/admin/customers', label: 'Customers', icon: '👤' },
  { to: '/admin/bundles', label: 'Bundles', icon: '🎁' },
  { to: '/admin/testimonials', label: 'Reviews', icon: '⭐' },
]

export function AdminLayout({ children }: { children: ReactNode }) {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="border-b border-ink-900/10 bg-ink-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/admin" className="flex items-center gap-2">
            <img src="/logo.png" alt="Sochmax Kreative" className="h-9 w-auto rounded bg-white p-0.5" />
            <span className="font-display text-sm font-semibold uppercase tracking-wide text-brand-200">
              Admin Panel
            </span>
          </Link>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/" target="_blank" className="font-medium text-white/70 hover:text-white">
              View Site ↗
            </Link>
            <button
              onClick={async () => {
                await signOut()
                navigate('/login')
              }}
              className="rounded-full border border-white/20 px-4 py-1.5 font-medium text-white hover:border-brand-500 hover:text-brand-200"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <aside className="w-56 shrink-0">
          <nav className="flex flex-col gap-1 rounded-2xl border border-ink-900/10 bg-white p-2">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'bg-brand-600 text-white' : 'text-ink-700 hover:bg-ink-900/5'
                  }`
                }
              >
                <span aria-hidden>{link.icon}</span>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  )
}
