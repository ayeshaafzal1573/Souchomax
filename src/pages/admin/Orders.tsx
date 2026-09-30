import { useEffect, useState } from 'react'
import { AdminLayout } from '@/components/AdminLayout'
import { OrderItemCustomizationView } from '@/components/admin/OrderItemCustomization'
import { supabase } from '@/lib/supabaseClient'
import { notifyDataChanged } from '@/lib/liveData'
import type { Order, OrderStatus } from '@/types/database'

const STATUSES: OrderStatus[] = ['pending', 'paid', 'fulfilled', 'cancelled']
const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: 'bg-ink-900/10 text-ink-700',
  paid: 'bg-blue-100 text-blue-700',
  fulfilled: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}
const FILTERS: Array<{ label: string; value: OrderStatus | 'all-except-pending' }> = [
  { label: 'All (except pending)', value: 'all-except-pending' },
  { label: 'Pending', value: 'pending' },
  { label: 'Paid', value: 'paid' },
  { label: 'Fulfilled', value: 'fulfilled' },
  { label: 'Cancelled', value: 'cancelled' },
]

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<OrderStatus | 'all-except-pending'>('all-except-pending')
  const [trackingDrafts, setTrackingDrafts] = useState<Record<string, { number: string; url: string }>>({})

  async function refresh() {
    setLoading(true)
    const { data } = await supabase
      .from('orders')
      .select('*, items:order_items(*, product:products(*))')
      .order('created_at', { ascending: false })
    setOrders(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    refresh()
  }, [])

  async function updateStatus(id: string, status: OrderStatus) {
    const { error } = await supabase.from('orders').update({ status }).eq('id', id)
    if (error) {
      console.error('Could not update order status:', error.message)
      return
    }
    notifyDataChanged('orders')
    refresh()
  }

  async function saveTracking(id: string) {
    const draft = trackingDrafts[id]
    if (!draft) return
    await supabase
      .from('orders')
      .update({ tracking_number: draft.number || null, tracking_url: draft.url || null })
      .eq('id', id)
    notifyDataChanged('orders')
    refresh()
  }

  const visibleOrders = orders.filter((o) => (filter === 'all-except-pending' ? o.status !== 'pending' : o.status === filter))

  return (
    <AdminLayout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Orders</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as OrderStatus | 'all-except-pending')}
          className="rounded-lg border border-ink-900/15 px-3 py-1.5 text-sm"
        >
          {FILTERS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-ink-700">Loading…</p>
      ) : visibleOrders.length === 0 ? (
        <p className="text-ink-700">No orders in this view.</p>
      ) : (
        <div className="divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
          {visibleOrders.map((order) => {
            const draft = trackingDrafts[order.id] ?? {
              number: order.tracking_number ?? '',
              url: order.tracking_url ?? '',
            }
            return (
              <div key={order.id} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-2 font-medium text-ink-900">
                      Order #{order.id.slice(0, 8)}
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[order.status]}`}>
                        {order.status}
                      </span>
                    </p>
                    <p className="text-sm text-ink-700">
                      {new Date(order.created_at).toLocaleString()} · ${order.total.toFixed(2)}
                    </p>
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value as OrderStatus)}
                    className="rounded-lg border border-ink-900/15 px-3 py-1.5 text-sm capitalize"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <ul className="mt-2 text-sm text-ink-700">
                  {order.items?.map((item) => (
                    <li key={item.id}>
                      {item.quantity} × {item.product?.name ?? 'Product'} — ${item.unit_price.toFixed(2)}
                      {item.customization && <OrderItemCustomizationView customization={item.customization} />}
                    </li>
                  ))}
                </ul>

                {order.status === 'fulfilled' && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-ink-900/10 pt-3">
                    <input
                      placeholder="Tracking number"
                      value={draft.number}
                      onChange={(e) =>
                        setTrackingDrafts((prev) => ({ ...prev, [order.id]: { ...draft, number: e.target.value } }))
                      }
                      className="rounded-lg border border-ink-900/15 px-3 py-1.5 text-sm"
                    />
                    <input
                      placeholder="Tracking URL"
                      value={draft.url}
                      onChange={(e) =>
                        setTrackingDrafts((prev) => ({ ...prev, [order.id]: { ...draft, url: e.target.value } }))
                      }
                      className="flex-1 min-w-[200px] rounded-lg border border-ink-900/15 px-3 py-1.5 text-sm"
                    />
                    <button
                      onClick={() => saveTracking(order.id)}
                      className="rounded-full bg-ink-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-ink-700"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </AdminLayout>
  )
}
