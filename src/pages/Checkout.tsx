import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { supabase } from '@/lib/supabaseClient'

export default function Checkout() {
  const { lines, totalPrice } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleCheckout() {
    setLoading(true)
    setError(null)
    try {
      const { data, error: fnError } = await supabase.functions.invoke('create-checkout-session', {
        body: {
          items: lines.map((l) => ({
            productId: l.productId,
            variantId: l.variantId,
            quantity: l.quantity,
            customization: l.customization,
          })),
          successUrl: `${window.location.origin}/checkout/success`,
          cancelUrl: `${window.location.origin}/checkout/cancel`,
        },
      })
      if (fnError) throw fnError
      if (!data?.url) throw new Error('No checkout URL returned')
      window.location.href = data.url
    } catch (err) {
      setError((err as Error).message)
      setLoading(false)
    }
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Your cart is empty</h1>
        <Link to="/shop" className="mt-4 inline-block text-brand-600 hover:underline">
          Continue shopping →
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ink-900">Checkout</h1>
      <p className="mt-2 text-ink-700">You'll be redirected to Stripe to complete payment securely.</p>

      <div className="mt-8 divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white p-4">
        {lines.map((line) => {
          const feesTotal = line.customization?.locations.reduce((s, l) => s + l.feeSnapshot, 0) ?? 0
          const effectiveUnitPrice = line.unitPrice + feesTotal
          return (
            <div key={`${line.productId}-${line.variantId}-${line.customization?.sessionId ?? ''}`} className="flex justify-between py-2 text-sm">
              <span className="text-ink-900">
                {line.name} {line.variantLabel ? `(${line.variantLabel})` : ''} × {line.quantity}
              </span>
              <span className="font-medium text-ink-900">${(effectiveUnitPrice * line.quantity).toFixed(2)}</span>
            </div>
          )
        })}
        <div className="flex justify-between pt-3 text-base font-semibold text-ink-900">
          <span>Total</span>
          <span>${totalPrice().toFixed(2)}</span>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="mt-6 w-full rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-50"
      >
        {loading ? 'Redirecting…' : 'Pay with Stripe'}
      </button>
    </div>
  )
}
