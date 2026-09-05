import { Link } from 'react-router-dom'

export default function CheckoutCancel() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold text-ink-900">Checkout cancelled</h1>
      <p className="mt-2 text-ink-700">No worries — your cart is still saved.</p>
      <Link
        to="/cart"
        className="mt-8 inline-block rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700"
      >
        Back to Cart
      </Link>
    </div>
  )
}
