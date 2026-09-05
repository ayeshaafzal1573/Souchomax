import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

const LINKS = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/quote-requests', label: 'Quote Requests' },
]

export function AdminLayout({ children }: { children: ReactNode }) {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <aside className="w-56 shrink-0">
        <p className="mb-4 font-display text-lg font-semibold">Admin</p>
        <nav className="flex flex-col gap-1">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-ink-900/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={async () => {
              await signOut()
              navigate('/admin/login')
            }}
            className="mt-4 rounded-lg px-3 py-2 text-left text-sm font-medium text-ink-700 hover:bg-ink-900/5"
          >
            Sign out
          </button>
        </nav>
      </aside>
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  )
}
