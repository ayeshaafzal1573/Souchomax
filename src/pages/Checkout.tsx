import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { supabase } from '@/lib/supabaseClient'
import { notifyDataChanged } from '@/lib/liveData'

const SHIPPING_OPTIONS = [
  { id: 'flat', label: 'Flat rate', cost: 5 },
  { id: 'pickup', label: 'Local pickup', cost: 0 },
] as const

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', desc: 'Pay securely online via Stripe.' },
  { id: 'manual', label: 'E-Transfer / Bank Transfer', desc: "We'll email you payment instructions." },
] as const

export default function Checkout() {
  const { lines, totalPrice } = useCartStore()
  const [shippingId, setShippingId] = useState<(typeof SHIPPING_OPTIONS)[number]['id']>('flat')
  const [paymentMethod, setPaymentMethod] = useState<(typeof PAYMENT_METHODS)[number]['id']>('card')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [manualOrderPlaced, setManualOrderPlaced] = useState(false)

  const shipping = SHIPPING_OPTIONS.find((s) => s.id === shippingId)!
  const subtotal = totalPrice()
  const total = subtotal + shipping.cost

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = new FormData(e.currentTarget)
    const customer = {
      name: `${form.get('firstName')} ${form.get('lastName')}`,
      email: String(form.get('email')),
      phone: String(form.get('phone')),
      company: String(form.get('company') ?? ''),
      address: {
        line1: String(form.get('address1')),
        line2: String(form.get('address2') ?? ''),
        city: String(form.get('city')),
        province: String(form.get('province')),
        postalCode: String(form.get('postalCode')),
        country: String(form.get('country')),
      },
    }

    if (paymentMethod === 'manual') {
      try {
        const itemsList = lines
          .map((l) => `${l.quantity} × ${l.name}${l.variantLabel ? ` (${l.variantLabel})` : ''}`)
          .join('\n')
        const { error: insertError } = await supabase.from('quote_requests').insert({
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          product_type: 'Online order — E-Transfer / Bank Transfer',
          quantity: lines.reduce((sum, l) => sum + l.quantity, 0),
          message: `Order total: $${total.toFixed(2)} (incl. ${shipping.label} shipping)\n\nItems:\n${itemsList}\n\nShip to: ${customer.address.line1}, ${customer.address.city}, ${customer.address.province} ${customer.address.postalCode}, ${customer.address.country}\n\nNotes: ${String(form.get('notes') ?? '')}`,
        })
        if (insertError) throw insertError
        notifyDataChanged('quote_requests')
        setManualOrderPlaced(true)
      } catch (err) {
        setError((err as Error).message)
      } finally {
        setLoading(false)
      }
      return
    }

    try {
      const { data, error: fnError } = await supabase.functions.invoke('create-checkout-session', {
        body: {
          items: lines.map((l) => ({
            productId: l.productId,
            variantId: l.variantId,
            quantity: l.quantity,
            customization: l.customization,
          })),
          customer,
          shippingMethod: shipping.id,
          shippingFee: shipping.cost,
          notes: String(form.get('notes') ?? ''),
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

  if (manualOrderPlaced) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <p className="text-4xl" aria-hidden>✓</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink-900">Order Received</h1>
        <p className="mt-2 text-ink-700">
          We've got your order and will email you payment instructions (e-transfer or bank transfer)
          shortly. Your items will go into production once payment is confirmed.
        </p>
        <Link to="/shop" className="mt-6 inline-block text-brand-600 hover:underline">
          Continue shopping →
        </Link>
      </div>
    )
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ink-900">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        {/* Billing details */}
        <div>
          <h2 className="font-display text-lg font-semibold text-ink-900">Billing Details</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input name="firstName" placeholder="First name" required className="rounded-lg border border-ink-900/15 px-3 py-2" />
            <input name="lastName" placeholder="Last name" required className="rounded-lg border border-ink-900/15 px-3 py-2" />
            <input
              name="company"
              placeholder="Company name (optional)"
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
            <select name="country" required defaultValue="Canada" className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2">
              <option value="Canada">Canada</option>
              <option value="United States">United States</option>
            </select>
            <input
              name="address1"
              placeholder="Street address"
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
            <input
              name="address2"
              placeholder="Apartment, suite, unit, etc. (optional)"
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
            <input name="city" placeholder="Town / City" required className="rounded-lg border border-ink-900/15 px-3 py-2" />
            <input name="province" placeholder="Province / State" required className="rounded-lg border border-ink-900/15 px-3 py-2" />
            <input name="postalCode" placeholder="Postal code" required className="rounded-lg border border-ink-900/15 px-3 py-2" />
            <input name="phone" type="tel" placeholder="Phone" required className="rounded-lg border border-ink-900/15 px-3 py-2" />
            <input
              name="email"
              type="email"
              placeholder="Email address"
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
            <textarea
              name="notes"
              placeholder="Order notes (optional) — e.g. special instructions for your order"
              rows={3}
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
          </div>
        </div>

        {/* Order summary */}
        <div className="h-fit rounded-2xl border border-ink-900/10 p-5">
          <h2 className="font-display text-lg font-semibold text-ink-900">Your Order</h2>
          <div className="mt-4 space-y-2 border-b border-ink-900/10 pb-4 text-sm">
            {lines.map((line) => {
              const feesTotal = line.customization?.locations.reduce((s, l) => s + l.feeSnapshot, 0) ?? 0
              const effectiveUnitPrice = line.unitPrice + feesTotal
              return (
                <div key={`${line.productId}-${line.variantId}-${line.customization?.sessionId ?? ''}`} className="flex justify-between">
                  <span className="text-ink-700">
                    {line.name}
                    {line.variantLabel ? ` (${line.variantLabel})` : ''} × {line.quantity}
                  </span>
                  <span className="font-medium text-ink-900">${(effectiveUnitPrice * line.quantity).toFixed(2)}</span>
                </div>
              )
            })}
          </div>

          <div className="space-y-2 border-b border-ink-900/10 py-4">
            <div className="flex justify-between text-sm">
              <span className="text-ink-700">Subtotal</span>
              <span className="font-medium text-ink-900">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-sm font-medium text-ink-900">Shipment</p>
            {SHIPPING_OPTIONS.map((opt) => (
              <label key={opt.id} className="flex items-center justify-between text-sm text-ink-700">
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingId === opt.id}
                    onChange={() => setShippingId(opt.id)}
                  />
                  {opt.label}
                </span>
                <span>{opt.cost === 0 ? 'Free' : `$${opt.cost.toFixed(2)}`}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-between border-b border-ink-900/10 py-4 text-base font-semibold text-ink-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="space-y-2 py-4">
            <p className="text-sm font-medium text-ink-900">Payment Method</p>
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.id}
                className={`block cursor-pointer rounded-xl border p-3 text-sm transition-colors ${
                  paymentMethod === method.id ? 'border-brand-600 bg-brand-50' : 'border-ink-900/15'
                }`}
              >
                <span className="flex items-center gap-2 font-medium text-ink-900">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                  />
                  {method.label}
                </span>
                <span className="mt-1 block pl-5 text-xs text-ink-700/70">{method.desc}</span>
                {method.id === 'card' && paymentMethod === 'card' && (
                  <span className="mt-2 flex gap-1.5 pl-5">
                    {['VISA', 'MASTERCARD', 'AMEX', 'DISCOVER'].map((brand) => (
                      <span
                        key={brand}
                        className="rounded border border-ink-900/15 bg-white px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-ink-700"
                      >
                        {brand}
                      </span>
                    ))}
                  </span>
                )}
              </label>
            ))}
          </div>

          <p className="mb-3 text-xs text-ink-700/70">
            {paymentMethod === 'card'
              ? "You'll enter your card details on Stripe's secure payment page — we never see or store your card number."
              : "We'll email you e-transfer or bank transfer instructions after you place your order."}
          </p>

          {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-50"
          >
            {loading
              ? 'Processing…'
              : paymentMethod === 'card'
                ? 'Continue To Secure Payment'
                : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  )
}
