import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProduct } from '@/hooks/useProducts'
import { useCartStore } from '@/store/cartStore'
import { resolveUnitPrice, nextTierMessage } from '@/lib/pricing'

export default function ProductDetail() {
  const { slug } = useParams()
  const { product, loading, error } = useProduct(slug)
  const addItem = useCartStore((s) => s.addItem)

  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [material, setMaterial] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const variants = product?.variants ?? []
  const sizes = useMemo(() => Array.from(new Set(variants.map((v) => v.size).filter(Boolean))), [variants])
  const colors = useMemo(() => Array.from(new Set(variants.map((v) => v.color).filter(Boolean))), [variants])
  const materials = useMemo(
    () => Array.from(new Set(variants.map((v) => v.material).filter(Boolean))),
    [variants],
  )

  const selectedVariant = variants.find(
    (v) =>
      (!sizes.length || v.size === size) &&
      (!colors.length || v.color === color) &&
      (!materials.length || v.material === material),
  )

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-16 text-ink-700">Loading…</div>
  if (error || !product)
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-ink-700">Product not found.</p>
        <Link to="/shop" className="text-brand-600 hover:underline">
          Back to shop
        </Link>
      </div>
    )

  const needsSelection = variants.length > 0 && !selectedVariant
  const baseUnitPrice = selectedVariant?.price_override ?? product.base_price
  const tiers = product.price_tiers ?? []
  const price = resolveUnitPrice(baseUnitPrice, tiers, quantity)
  const tierMessage = nextTierMessage(tiers, quantity)

  function handleAddToCart() {
    if (needsSelection) return
    addItem(product!, selectedVariant ?? null, quantity, price)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-2xl bg-ink-900/5">
          {product.image_url && (
            <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
          )}
        </div>

        <div>
          <h1 className="font-display text-3xl font-semibold text-ink-900">{product.name}</h1>
          <p className="mt-2 text-2xl font-semibold text-brand-600">${price.toFixed(2)}</p>
          {tierMessage && <p className="mt-1 text-sm text-ink-700">{tierMessage}</p>}
          {product.description && <p className="mt-4 text-ink-700">{product.description}</p>}

          <div className="mt-6 space-y-4">
            {sizes.length > 0 && (
              <div>
                <span className="mb-2 block text-sm font-medium text-ink-900">Size</span>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s === size ? '' : (s as string))}
                      className={`rounded-full border px-4 py-1.5 text-sm ${
                        size === s ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-900/15 text-ink-900'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {colors.length > 0 && (
              <div>
                <span className="mb-2 block text-sm font-medium text-ink-900">Color</span>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c === color ? '' : (c as string))}
                      className={`rounded-full border px-4 py-1.5 text-sm ${
                        color === c ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-900/15 text-ink-900'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {materials.length > 0 && (
              <div>
                <span className="mb-2 block text-sm font-medium text-ink-900">Material</span>
                <div className="flex flex-wrap gap-2">
                  {materials.map((m) => (
                    <button
                      key={m}
                      onClick={() => setMaterial(m === material ? '' : (m as string))}
                      className={`rounded-full border px-4 py-1.5 text-sm ${
                        material === m ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-900/15 text-ink-900'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-ink-900">Qty</span>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-20 rounded-lg border border-ink-900/15 px-3 py-1.5"
              />
            </div>
          </div>

          {needsSelection && (
            <p className="mt-4 text-sm text-red-600">Please select all options above.</p>
          )}

          {product.is_customizable ? (
            <Link
              to={`/product/${product.slug}/customize`}
              className="mt-6 inline-block w-full rounded-full bg-brand-600 px-6 py-3 text-center font-medium text-white hover:bg-brand-700 sm:w-auto"
            >
              Customize This Product
            </Link>
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={needsSelection}
              className="mt-6 w-full rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {added ? 'Added ✓' : 'Add to Cart'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
