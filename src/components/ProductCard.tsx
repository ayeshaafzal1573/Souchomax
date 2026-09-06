import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '@/types/database'
import { useCartStore } from '@/store/cartStore'

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)
  const hasVariants = (product.variants?.length ?? 0) > 0
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem(product, null, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-ink-900/5 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Link to={`/product/${product.slug}`} className="block aspect-square overflow-hidden bg-ink-900/5">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-700/40">No image</div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/product/${product.slug}`} className="font-medium text-ink-900 hover:text-brand-600">
          {product.name}
        </Link>
        <p className="text-sm font-semibold text-brand-600">${product.base_price.toFixed(2)}</p>
        {hasVariants && <p className="text-xs text-ink-700/60">This product has multiple variants</p>}
        <div className="mt-auto pt-2">
          {hasVariants ? (
            <Link
              to={`/product/${product.slug}`}
              className="block w-full rounded-full border border-ink-900 px-4 py-2 text-center text-sm font-medium text-ink-900 hover:bg-ink-900 hover:text-white"
            >
              Select options
            </Link>
          ) : (
            <button
              onClick={handleAdd}
              className={`w-full rounded-full px-4 py-2 text-sm font-medium text-white transition-colors ${
                added ? 'animate-bump bg-green-600' : 'bg-brand-600 hover:bg-brand-700'
              }`}
            >
              {added ? 'Added ✓' : 'Add to cart'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
