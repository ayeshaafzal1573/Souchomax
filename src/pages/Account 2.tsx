import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useOrders } from '@/hooks/useOrders'
import { useCartStore } from '@/store/cartStore'
import { supabase } from '@/lib/supabaseClient'
import { notifyDataChanged } from '@/lib/liveData'
import type { Order, SavedDesign } from '@/types/database'

export default function Account() {
  const { user, profile, signOut } = useAuth()
  const { orders, loading } = useOrders(user?.id)
  const addItem = useCartStore((s) => s.addItem)
  const navigate = useNavigate()
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([])
  const [designsLoading, setDesignsLoading] = useState(true)

  const [nameDraft, setNameDraft] = useState('')
  const [savingName, setSavingName] = useState(false)
  const [nameSaved, setNameSaved] = useState(false)

  useEffect(() => {
    if (!user) return
    supabase
      .from('saved_designs')
      .select('*, product:products(*)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setSavedDesigns(data ?? [])
        setDesignsLoading(false)
      })
  }, [user])

  useEffect(() => {
    setNameDraft(profile?.full_name ?? '')
  }, [profile?.full_name])

  async function handleSaveName(e: React.FormEvent) {
    e.preventDefault()
    if (!user) return
    setSavingName(true)
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: nameDraft.trim() || null })
      .eq('id', user.id)
    setSavingName(false)
    if (error) {
      console.error('Could not save your name:', error.message)
      return
    }
    notifyDataChanged('profiles')
    setNameSaved(true)
    setTimeout(() => setNameSaved(false), 2000)
  }

  function handleReorder(order: Order) {
    for (const item of order.items ?? []) {
      if (!item.product) continue
      addItem(item.product, item.variant ?? null, item.quantity, item.unit_price)
    }
    navigate('/cart')
  }

  async function deleteSavedDesign(id: string) {
    await supabase.from('saved_designs').delete().eq('id', id)
    setSavedDesigns((prev) => prev.filter((d) => d.id !== id))
  }

  return (
    <div className="bg-cream-50 py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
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

        {/* My Profile */}
        <div className="mt-6 rounded-2xl border border-ink-900/10 bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-ink-900">My Profile</h2>
          <form onSubmit={handleSaveName} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-ink-900">Full Name</span>
              <input
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-ink-900/15 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-ink-900">Email</span>
              <input
                value={profile?.email ?? user?.email ?? ''}
                disabled
                className="w-full rounded-lg border border-ink-900/15 bg-ink-900/5 px-3 py-2 text-ink-700"
              />
            </label>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={savingName}
                className="rounded-full bg-brand-600 px-5 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
              >
                {savingName ? 'Saving…' : nameSaved ? 'Saved ✓' : 'Save Changes'}
              </button>
            </div>
          </form>

          {profile?.is_corporate && (
            <p className="mt-4 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
              Corporate Account{profile.business_name ? ` — ${profile.business_name}` : ''}
              {profile.discount_percent > 0 && ` · ${profile.discount_percent}% off every order`}
            </p>
          )}
        </div>

        {/* Order History */}
        <h2 className="mt-10 mb-4 font-display text-xl font-semibold text-ink-900">Order History</h2>
        {loading ? (
          <p className="text-ink-700">Loading…</p>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-900/15 bg-white p-6 text-center">
            <p className="text-ink-700">No orders yet.</p>
            <Link to="/shop" className="mt-2 inline-block text-sm font-medium text-brand-600 hover:underline">
              Start shopping →
            </Link>
          </div>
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
                {(order.items?.length ?? 0) > 0 && (
                  <button
                    onClick={() => handleReorder(order)}
                    className="mt-2 block text-sm font-medium text-brand-600 hover:underline"
                  >
                    Reorder →
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Saved Designs */}
        <h2 className="mt-10 mb-4 font-display text-xl font-semibold text-ink-900">Saved Designs</h2>
        {designsLoading ? (
          <p className="text-ink-700">Loading…</p>
        ) : savedDesigns.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-900/15 bg-white p-6 text-center">
            <p className="text-ink-700">No unfinished designs saved yet.</p>
            <Link to="/shop?customizable=1" className="mt-2 inline-block text-sm font-medium text-brand-600 hover:underline">
              Start designing →
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
            {savedDesigns.map((d) => (
              <div key={d.id} className="flex items-center gap-4 p-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-ink-900/5">
                  {d.customization.locations[0]?.previewImageUrl && (
                    <img
                      src={d.customization.locations[0].previewImageUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink-900">{d.product?.name ?? 'Product'}</p>
                  <p className="text-sm text-ink-700">Qty {d.quantity} · Saved {new Date(d.created_at).toLocaleDateString()}</p>
                </div>
                {d.product && (
                  <Link
                    to={`/product/${d.product.slug}/customize`}
                    state={{ variantId: d.variant_id, quantity: d.quantity, savedDesignId: d.id }}
                    className="text-sm font-medium text-brand-600 hover:underline"
                  >
                    Resume →
                  </Link>
                )}
                <button onClick={() => deleteSavedDesign(d.id)} className="text-sm font-medium text-ink-700 hover:text-red-600">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
