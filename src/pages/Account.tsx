import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useOrders } from '@/hooks/useOrders'

export default function Account() {
  const { user, profile, signOut } = useAuth()
  const { orders, loading } = useOrders(user?.id)
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-ink-900">
          Hi{profile?.full_name ? `, ${profile.full_name}` : ''} 👋
        </h1>
        <button
          onClick={async () => {
            await signOut()
            navigate('/')
          }}
          className="text-sm font-medium text-ink-700 hover:text-brand-600"
        >
          Sign out
        </button>
      </div>

      <h2 className="mt-10 mb-4 font-display text-xl font-semibold text-ink-900">Order History</h2>
      {loading ? (
        <p className="text-ink-700">Loading…</p>
      ) : orders.length === 0 ? (
        <p className="text-ink-700">No orders yet.</p>
      ) : (
        <div className="divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
          {orders.map((order) => (
            <div key={order.id} className="p-4">
              <div className="flex items-center justify-between">
                <p className="font-medium text-ink-900">Order #{order.id.slice(0, 8)}</p>
                <span className="rounded-full bg-ink-900/5 px-3 py-1 text-xs font-medium capitalize text-ink-700">
                  {order.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-ink-700">
                {new Date(order.created_at).toLocaleDateString()} · ${order.total.toFixed(2)}
              </p>
              {order.tracking_url && (
                <a
                  href={order.tracking_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-sm font-medium text-brand-600 hover:underline"
                >
                  Track Package{order.tracking_number ? ` (${order.tracking_number})` : ''} →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
