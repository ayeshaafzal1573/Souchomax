import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabaseClient'
import { useLiveRefresh } from '@/lib/liveData'
import { useCompareStore } from '@/store/compareStore'
import { useCartStore } from '@/store/cartStore'
import { Eyebrow } from '@/components/Eyebrow'
import type { Product } from '@/types/database'

const ROWS: Array<{ label: string; render: (p: Product) => React.ReactNode }> = [
  {
    label: 'Category',
    render: (p) => p.category?.name ?? '—',
  },
  {
    label: 'Sizes',
    render: (p) => Array.from(new Set((p.variants ?? []).map((v) => v.size).filter(Boolean))).join(', ') || '—',
  },
  {
    label: 'Colors',
    render: (p) => Array.from(new Set((p.variants ?? []).map((v) => v.color).filter(Boolean))).join(', ') || '—',
  },
  {
    label: 'Materials',
    render: (p) => Array.from(new Set((p.variants ?? []).map((v) => v.material).filter(Boolean))).join(', ') || '—',
  },
  { label: 'Turnaround', render: (p) => p.turnaround ?? '—' },
  {
    label: 'Customizable',
    render: (p) =>
      p.is_customizable ? (
        <span className="inline-flex items-center gap-1 font-medium text-green-700">✓ Yes</span>
      ) : (
        <span className="text-ink-700/50">— No</span>
      ),
  },
  {
    label: 'Stock',
    render: (p) => {
      if (!p.variants?.length) return '—'
      const total = p.variants.reduce((sum, v) => sum + v.stock_qty, 0)
      return total > 0 ? (
        <span className="text-green-700">{total} available</span>
      ) : (
        <span className="text-red-600">Out of stock</span>
      )
    },
  },
]

export default function Compare() {
  const productIds = useCompareStore((s) => s.productIds)
  const remove = useCompareStore((s) => s.remove)
  const clear = useCompareStore((s) => s.clear)
  const addItem = useCartStore((s) => s.addItem)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [addedId, setAddedId] = useState<string | null>(null)

  const fetchCompare = useCallback(
    async (ids: string[], signal?: { cancelled: boolean }) => {
      if (!ids.length) {
        setProducts([])
        setLoading(false)
        return
      }
      setLoading(true)
      const { data } = await supabase
        .from('products')
        .select('*, category:categories(*), variants:product_variants(*)')
        .in('id', ids)
      if (signal?.cancelled) return
      // Preserve the order the user picked them in, not the DB's order.
      const byId = new Map((data ?? []).map((p) => [p.id, p]))
      setProducts(ids.map((id) => byId.get(id)).filter((p): p is Product => !!p))
      setLoading(false)
    },
    [],
  )

  useEffect(() => {
    const state = { cancelled: false }
    void fetchCompare(productIds, state)
    return () => {
      state.cancelled = true
    }
  }, [productIds, fetchCompare])

  // A price or spec change in the admin panel must be visible in the
  // comparison table straight away.
  useLiveRefresh(() => void fetchCompare(productIds), ['products', 'product_variants'])

  function handleAdd(p: Product) {
    if ((p.variants?.length ?? 0) > 0) return
    addItem(p, null, 1)
    setAddedId(p.id)
    setTimeout(() => setAddedId(null), 1200)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Eyebrow>Side By Side</Eyebrow>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold text-ink-900">Compare Products</h1>
        {products.length > 0 && (
          <button onClick={clear} className="text-sm font-medium text-ink-700 hover:text-red-600">
            Clear All
          </button>
        )}
      </div>

      {loading ? (
        <p className="mt-8 text-ink-700">Loading…</p>
      ) : products.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-ink-900/15 py-16 text-center">
          <p className="text-3xl" aria-hidden>⚖️</p>
          <p className="mt-3 text-ink-900">You haven't picked any products to compare yet.</p>
          <p className="mt-1 text-sm text-ink-700">
            Tick "Compare" on up to 4 products from the shop to see them side by side.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-brand-700"
          >
            Browse Products →
          </Link>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-ink-900/10">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-cream-50">
                <th className="w-32 p-4"></th>
                {products.map((p) => {
                  const onSale = p.compare_at_price != null && p.compare_at_price > p.base_price
                  const hasVariants = (p.variants?.length ?? 0) > 0
                  return (
                    <th key={p.id} className="p-4 align-top">
                      <div className="w-40">
                        <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
                          {p.image_url && (
                            <img src={p.image_url} alt={p.name} className="h-full w-full object-contain p-2" />
                          )}
                          <button
                            onClick={() => remove(p.id)}
                            aria-label={`Remove ${p.name} from comparison`}
                            className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-ink-700 shadow hover:text-red-600"
                          >
                            ✕
                          </button>
                        </div>
                        <Link
                          to={`/product/${p.slug}`}
                          className="mt-2 block font-display font-semibold text-ink-900 hover:text-brand-600"
                        >
                          {p.name}
                        </Link>
                        <p className="mt-0.5 flex items-center gap-1.5 font-semibold text-brand-600">
                          ${p.base_price.toFixed(2)}
                          {onSale && (
                            <span className="text-xs font-normal text-ink-700/50 line-through">
                              ${p.compare_at_price!.toFixed(2)}
                            </span>
                          )}
                        </p>
                        <div className="mt-2">
                          {hasVariants ? (
                            <Link
                              to={`/product/${p.slug}`}
                              className="block rounded-full border border-ink-900 px-3 py-1.5 text-center text-xs font-semibold uppercase tracking-wide text-ink-900 hover:bg-ink-900 hover:text-white"
                            >
                              Select Options
                            </Link>
                          ) : (
                            <button
                              onClick={() => handleAdd(p)}
                              className={`w-full rounded-full px-3 py-1.5 text-center text-xs font-semibold uppercase tracking-wide text-white ${
                                addedId === p.id ? 'bg-green-600' : 'bg-brand-600 hover:bg-brand-700'
                              }`}
                            >
                              {addedId === p.id ? 'Added ✓' : 'Add To Cart'}
                            </button>
                          )}
                        </div>
                      </div>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-cream-50/50'}>
                  <td className="border-t border-ink-900/10 p-4 font-medium text-ink-900">{row.label}</td>
                  {products.map((p) => (
                    <td key={p.id} className="border-t border-ink-900/10 p-4 text-ink-700">
                      {row.render(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
