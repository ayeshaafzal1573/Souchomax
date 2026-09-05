import { useEffect, useState } from 'react'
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
      <h1 className="mb-6 font-display text-2xl font-semibold text-ink-900">Overview</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-ink-900/10 bg-white p-6">
          <p className="text-sm text-ink-700">Products</p>
          <p className="mt-1 text-3xl font-semibold text-ink-900">{counts.products}</p>
        </div>
        <div className="rounded-2xl border border-ink-900/10 bg-white p-6">
          <p className="text-sm text-ink-700">Orders</p>
          <p className="mt-1 text-3xl font-semibold text-ink-900">{counts.orders}</p>
        </div>
        <div className="rounded-2xl border border-ink-900/10 bg-white p-6">
          <p className="text-sm text-ink-700">New Quote Requests</p>
          <p className="mt-1 text-3xl font-semibold text-brand-600">{counts.newQuotes}</p>
        </div>
      </div>
    </AdminLayout>
  )
}
