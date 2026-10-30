import { Link } from 'react-router-dom'
import { useCartStore, lineKey } from '@/store/cartStore'

export default function Cart() {
  const { lines, removeLine, setQuantity, totalPrice } = useCartStore()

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
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ink-900">Your Cart</h1>

      <div className="mt-8 divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
        {lines.map((line) => {
          const key = lineKey(line)
          const feesTotal = line.customization?.locations.reduce((s, l) => s + l.feeSnapshot, 0) ?? 0
          const effectiveUnitPrice = line.unitPrice + feesTotal
          return (
            <div key={key} className="flex items-center gap-4 p-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-ink-900/5">
                {line.image && <img src={line.image} alt={line.name} className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-ink-900">{line.name}</p>
                {line.variantLabel && <p className="text-sm text-ink-700">{line.variantLabel}</p>}
                {line.customization && (
                  <p className="text-xs text-ink-700">
                    Custom print: {line.customization.locations.map((l) => l.printLocationName).join(', ')}
                  </p>
                )}
                <p className="text-sm text-brand-600">${effectiveUnitPrice.toFixed(2)}</p>
              </div>
              <input
                type="number"
                min={1}
                value={line.quantity}
                onChange={(e) => setQuantity(key, Number(e.target.value))}
                className="w-16 rounded-lg border border-ink-900/15 px-2 py-1 text-center"
              />
              <p className="w-20 text-right font-medium text-ink-900">
                ${(effectiveUnitPrice * line.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeLine(key)}
                className="text-sm text-ink-700 hover:text-red-600"
                aria-label={`Remove ${line.name}`}
              >
                Remove
              </button>
            </div>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <Link to="/shop" className="text-sm font-medium text-brand-600 hover:underline">
          ← Continue shopping
        </Link>
        <div className="text-right">
          <p className="text-sm text-ink-700">Subtotal</p>
          <p className="text-2xl font-semibold text-ink-900">${totalPrice().toFixed(2)}</p>
        </div>
      </div>

      <Link
        to="/checkout"
        className="mt-6 block w-full rounded-full bg-brand-600 px-6 py-3 text-center font-medium text-white hover:bg-brand-700"
      >
        Proceed to Checkout
      </Link>
    </div>
  )
}
