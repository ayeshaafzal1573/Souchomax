import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminLayout } from '@/components/AdminLayout'
import { supabase } from '@/lib/supabaseClient'

export default function Dashboard() {
  const [counts, setCounts] = useState({ products: 0, orders: 0, newQuotes: 0 })

  useEffect(() => {
    async function load() {
      const [{ count: products }, { count: orders }, { count: newQuotes }] = await Promise.all([
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('quote_requests').select('*', { count: 'exact', head: true }).eq('status', 'new'),
      ])
      setCounts({ products: products ?? 0, orders: orders ?? 0, newQuotes: newQuotes ?? 0 })
    }
    load()
  }, [])

  return (
    <AdminLayout>
      <h1 className="font-display text-2xl font-semibold text-ink-900">Overview</h1>
      <p className="mt-1 text-sm text-ink-700">A quick look at what's happening on the site.</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink-700">Products</p>
            <span className="text-xl" aria-hidden>🛍️</span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-ink-900">{counts.products}</p>
          <Link to="/admin/products" className="mt-2 inline-block text-xs font-medium text-brand-600 hover:underline">
            Manage products →
          </Link>
        </div>
        <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink-700">Orders</p>
            <span className="text-xl" aria-hidden>📦</span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-ink-900">{counts.orders}</p>
          <Link to="/admin/orders" className="mt-2 inline-block text-xs font-medium text-brand-600 hover:underline">
            View orders →
          </Link>
        </div>
        <div className="rounded-2xl border border-brand-500/30 bg-brand-50 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink-700">New Quote Requests</p>
            <span className="text-xl" aria-hidden>✉️</span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-brand-600">{counts.newQuotes}</p>
          <Link to="/admin/quote-requests" className="mt-2 inline-block text-xs font-medium text-brand-600 hover:underline">
            Review requests →
          </Link>
        </div>
      </div>
    </AdminLayout>
  )
}
