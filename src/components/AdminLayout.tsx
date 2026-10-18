import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { Icon } from '@/components/admin/icons'
import { useAuth } from '@/hooks/useAuth'
import { useRobots } from '@/hooks/usePageMeta'
import { Badge } from '@/components/admin/ui'

interface NavItem {
  to: string
  label: string
  icon: React.ComponentProps<typeof Icon>['name']
  end?: boolean
  badge?: number
}

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Content',
    items: [
      { to: '/admin', label: 'Dashboard', icon: 'dashboard', end: true },
      { to: '/admin/pages', label: 'Pages & Builder', icon: 'pages' },
      { to: '/admin/site', label: 'Site Settings', icon: 'palette' },
    ],
  },
  {
    title: 'Catalog',
    items: [
      { to: '/admin/products', label: 'Products', icon: 'package' },
      { to: '/admin/bundles', label: 'Bundles & Packages', icon: 'gift' },
      { to: '/admin/categories', label: 'Categories', icon: 'pages' },
    ],
  },
  {
    title: 'Sales & People',
    items: [
      { to: '/admin/orders', label: 'Orders', icon: 'orders' },
      { to: '/admin/quote-requests', label: 'Quote Requests', icon: 'quote' },
      { to: '/admin/customers', label: 'Customers', icon: 'users' },
    ],
  },
  {
    title: 'Website',
    items: [{ to: '/admin/testimonials', label: 'Customer Reviews', icon: 'star' }],
  },
]

function BrandMark() {
  return (
    <div className="flex items-center gap-2">
      <img src="/logo.png" alt="Sochmax Kreative" className="h-8 w-auto rounded bg-white p-0.5" />
      <div className="leading-tight">
        <p className="font-display text-sm font-semibold uppercase tracking-wide text-white">Sochmax Kreative</p>
        <p className="text-[11px] font-medium uppercase tracking-widest text-brand-200/80">Site Admin</p>
      </div>
    </div>
  )
}

export function AdminLayout({ children }: { children: ReactNode }) {
  const { profile, signOut } = useAuth()
  useRobots('noindex, nofollow')

  return (
    <div className="min-h-screen bg-[#f0f0f1]">
      {/* Dark admin bar (WordPress-style) */}
      <div className="z-20 border-b border-black/30 bg-ink-900">
        <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6">
          <NavLink to="/admin" className="shrink-0">
            <BrandMark />
          </NavLink>

          {/* Scrolling nav for small screens */}
          <nav className="-mb-px flex items-center gap-1 overflow-x-auto lg:hidden">
            {GROUPS.flatMap((g) => g.items).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white'
                  }`
                }
              >
                <Icon name={item.icon} className="h-3.5 w-3.5" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3 text-xs">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 font-medium text-white/70 hover:text-white sm:inline-flex"
            >
              <Icon name="external" className="h-3.5 w-3.5" />
              View Site
            </a>
            <div className="hidden h-6 w-px bg-white/15 md:block" />
            <span className="hidden items-center gap-2 text-white/70 md:flex">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-[10px] font-semibold text-white">
                {(profile?.full_name || profile?.email || 'A').slice(0, 1).toUpperCase()}
              </span>
              Howdy, {profile?.full_name || 'Admin'}
            </span>
            <button
              onClick={() => {
                void signOut()
              }}
              className="rounded-md border border-white/20 px-3 py-1.5 font-medium text-white hover:border-brand-500 hover:text-brand-200"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1500px]">
        {/* Fixed sidebar (WordPress-style grouped menu) */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 overflow-y-auto border-r border-ink-900/10 bg-white px-3 py-5 lg:block">
          <nav className="space-y-6">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <p className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-widest text-ink-700/50">
                  {group.title}
                </p>
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-brand-50 text-brand-700 ring-1 ring-brand-600/20'
                          : 'text-ink-700 hover:bg-ink-900/5 hover:text-ink-900'
                      }`
                    }
                  >
                    <Icon name={item.icon} className="h-4.5 w-4.5" />
                    <span>{item.label}</span>
                    {item.badge != null && item.badge > 0 && (
                      <Badge tone="brand" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-7 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  )
}