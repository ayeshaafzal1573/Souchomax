import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminLayout } from '@/components/AdminLayout'
import { Card, PageHeader, Badge } from '@/components/admin/ui'
import { Icon } from '@/components/admin/icons'
import { supabase } from '@/lib/supabaseClient'
import { useLiveRefresh } from '@/lib/liveData'
import type { Page } from '@/types/builder'

interface Counts {
  products: number
  orders: number
  newQuotes: number
  pages: number
}

const QUICK_ACTIONS = [
  { to: '/admin/pages', label: 'Add a new page', description: 'Create a fresh page with the block builder.', icon: 'plus' as const },
  { to: '/admin/site', label: 'Edit site settings', description: 'Menu, logo, colours and contact details.', icon: 'palette' as const },
  { to: '/admin/products', label: 'Add a product', description: 'Add or edit something in the catalog.', icon: 'package' as const },
  { to: '/admin/quote-requests', label: 'Check quote requests', description: 'Review new enquiries from customers.', icon: 'quote' as const },
]

export default function Dashboard() {
  const [counts, setCounts] = useState<Counts>({ products: 0, orders: 0, newQuotes: 0, pages: 0 })
  const [recentPages, setRecentPages] = useState<Page[]>([])

  const load = useCallback(async () => {
    const [{ count: products }, { count: orders }, { count: newQuotes }, { count: pages }, { data: recent }] =
      await Promise.all([
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('quote_requests').select('*', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('pages').select('*', { count: 'exact', head: true }),
        supabase.from('pages').select('*').order('updated_at', { ascending: false }).limit(5),
      ])
    setCounts({ products: products ?? 0, orders: orders ?? 0, newQuotes: newQuotes ?? 0, pages: pages ?? 0 })
    setRecentPages(recent ?? [])
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  // Keep the counters honest when something is added in another tab or a quote
  // arrives from the public form.
  useLiveRefresh(() => void load(), ['products', 'orders', 'quote_requests', 'pages'])

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  const stats = [
    { label: 'Products in store', value: counts.products, to: '/admin/products', icon: 'package' as const },
    { label: 'Pages on the site', value: counts.pages, to: '/admin/pages', icon: 'pages' as const },
    { label: 'Orders received', value: counts.orders, to: '/admin/orders', icon: 'orders' as const },
    { label: 'New quote requests', value: counts.newQuotes, to: '/admin/quote-requests', icon: 'quote' as const, highlight: true },
  ]

  return (
    <AdminLayout>
      <PageHeader
        title="Dashboard"
        description={`Good to see you! Here's what's happening on your website · ${today}.`}
        actions={
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-ink-900/15 bg-white px-4 py-2 text-sm font-medium text-ink-900 hover:bg-cream-50"
          >
            <Icon name="external" className="h-4 w-4" />
            View live site
          </a>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className={`group rounded-xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${
              s.highlight ? 'border-brand-600/30 bg-brand-50/60' : 'border-ink-900/10'
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink-700">{s.label}</p>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  s.highlight ? 'bg-brand-100 text-brand-700' : 'bg-ink-900/5 text-ink-700'
                }`}
              >
                <Icon name={s.icon} className="h-4.5 w-4.5" />
              </span>
            </div>
            <p className={`mt-3 font-display text-3xl font-bold ${s.highlight ? 'text-brand-700' : 'text-ink-900'}`}>
              {s.value}
            </p>
            <p className="mt-1 text-xs font-medium text-brand-600 opacity-0 transition-opacity group-hover:opacity-100">
              Open →
            </p>
          </Link>
        ))}
      </div>

      {/* Quick actions + recent pages */}
      <div className="mt-8 grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
        <Card title="Start here" description="Everyday tasks, one click away." icon="sparkles">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {QUICK_ACTIONS.map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className="group flex items-start gap-3 rounded-lg border border-ink-900/10 p-4 transition-colors hover:border-brand-600/40 hover:bg-brand-50/40"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-100">
                  <Icon name={a.icon} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{a.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-700/70">{a.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <Card
          title="Recently edited pages"
          description="Jump back into the editor — the five most recently changed pages."
          icon="pages"
        >
          {recentPages.length === 0 ? (
            <p className="text-sm text-ink-700/70">No pages yet. Create your first one to get started.</p>
          ) : (
            <ul className="divide-y divide-ink-900/10">
              {recentPages.map((page) => (
                <li key={page.id}>
                  <Link
                    to={`/admin/pages/${page.id}`}
                    className="group flex items-center gap-3 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink-900 group-hover:text-brand-700">{page.title}</p>
                      <p className="text-xs text-ink-700/70">
                        /{page.slug} · {page.sections?.length ?? 0} block
                        {page.sections?.length === 1 ? '' : 's'}
                      </p>
                    </div>
                    <Badge tone={page.published ? 'green' : 'gray'}>
                      {page.published ? 'Published' : 'Draft'}
                    </Badge>
                    <Icon name="chevronRight" className="h-4 w-4 text-ink-700/40" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </AdminLayout>
  )
}