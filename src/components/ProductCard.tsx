import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '@/types/database'
import { useCartStore } from '@/store/cartStore'
import { useCompareStore, MAX_COMPARE } from '@/store/compareStore'

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)
  const compareIds = useCompareStore((s) => s.productIds)
  const toggleCompare = useCompareStore((s) => s.toggle)
  const isComparing = compareIds.includes(product.id)
  const hasVariants = (product.variants?.length ?? 0) > 0
  const [added, setAdded] = useState(false)
  const onSale = product.compare_at_price != null && product.compare_at_price > product.base_price
  const totalStock = hasVariants ? (product.variants ?? []).reduce((sum, v) => sum + v.stock_qty, 0) : null
  const outOfStock = totalStock !== null && totalStock <= 0

  function handleAdd() {
    addItem(product, null, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-ink-900/5 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Link to={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden bg-ink-900/5">
        {onSale && (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            Sale
          </span>
        )}
        {outOfStock && (
          <span className="absolute right-2 top-2 z-10 rounded-full bg-ink-900/80 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            Out of Stock
          </span>
        )}
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-700/40">No image</div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/product/${product.slug}`} className="font-medium text-ink-900 hover:text-brand-600">
          {product.name}
        </Link>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-600">
          ${product.base_price.toFixed(2)}
          {onSale && <span className="text-xs text-ink-700/50 line-through">${product.compare_at_price!.toFixed(2)}</span>}
        </p>
        {hasVariants && <p className="text-xs text-ink-700/60">This product has multiple variants</p>}
        <label className="flex items-center gap-1.5 text-xs text-ink-700">
          <input
            type="checkbox"
            checked={isComparing}
            disabled={!isComparing && compareIds.length >= MAX_COMPARE}
            onChange={() => toggleCompare(product.id)}
          />
          Compare
        </label>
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
              disabled={outOfStock}
              className={`w-full rounded-full px-4 py-2 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                added ? 'animate-bump bg-green-600' : 'bg-brand-600 hover:bg-brand-700'
              }`}
            >
              {outOfStock ? 'Out of Stock' : added ? 'Added ✓' : 'Add to cart'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
