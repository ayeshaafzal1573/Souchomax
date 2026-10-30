import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'

export default function CheckoutSuccess() {
  const clear = useCartStore((s) => s.clear)

  useEffect(() => {
    clear()
  }, [clear])

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <div className="mb-4 text-5xl">🎉</div>
      <h1 className="font-display text-3xl font-semibold text-ink-900">Thank you for your order!</h1>
      <p className="mt-2 text-ink-700">
        Your payment was successful. We've received your order and will start production shortly — a
        confirmation email is on its way.
      </p>
      <Link
        to="/shop"
        className="mt-8 inline-block rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700"
      >
        Continue Shopping
      </Link>
    </div>
  )
}
