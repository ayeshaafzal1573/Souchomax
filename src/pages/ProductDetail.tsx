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
  const [activeImage, setActiveImage] = useState<string | null>(null)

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

  const gallery = [product.image_url, ...(product.images ?? []).map((i) => i.url)].filter(
    (u): u is string => !!u,
  )
  const mainImage = activeImage ?? gallery[0] ?? null

  const needsSelection = variants.length > 0 && !selectedVariant
  const baseUnitPrice = selectedVariant?.price_override ?? product.base_price
  const tiers = product.price_tiers ?? []
  const price = resolveUnitPrice(baseUnitPrice, tiers, quantity)
  const tierMessage = nextTierMessage(tiers, quantity)

  const outOfStock = selectedVariant ? selectedVariant.stock_qty <= 0 : false

  function handleAddToCart() {
    if (needsSelection || outOfStock) return
    addItem(product!, selectedVariant ?? null, quantity, price)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex flex-wrap items-center gap-1 text-xs text-ink-700/70">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span aria-hidden>/</span>
        <Link to="/shop" className="hover:text-brand-600">Shop</Link>
        {product.category && (
          <>
            <span aria-hidden>/</span>
            <Link to={`/shop/${product.category.slug}`} className="hover:text-brand-600">
              {product.category.name}
            </Link>
          </>
        )}
        <span aria-hidden>/</span>
        <span className="text-ink-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-2xl bg-ink-900/5">
            {mainImage && <img src={mainImage} alt={product.name} className="h-full w-full object-cover" />}
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 flex gap-2">
              {gallery.map((url) => (
                <button
                  key={url}
                  onClick={() => setActiveImage(url)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                    url === mainImage ? 'border-brand-600' : 'border-transparent'
                  }`}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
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

            <div>
              <span className="mb-2 block text-sm font-medium text-ink-900">Quantity</span>
              <div className="inline-flex items-center rounded-full border border-ink-900/15">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center text-lg text-ink-900 hover:text-brand-600"
                >
                  −
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="w-14 border-x border-ink-900/15 py-1.5 text-center outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center text-lg text-ink-900 hover:text-brand-600"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {selectedVariant && (
            <p className="mt-4 text-sm text-ink-700">
              Selected: <span className="font-medium text-ink-900">{[selectedVariant.size, selectedVariant.color, selectedVariant.material].filter(Boolean).join(' / ')}</span>
              {' · '}
              {selectedVariant.stock_qty > 10 ? (
                <span className="text-green-700">In stock</span>
              ) : selectedVariant.stock_qty > 0 ? (
                <span className="text-amber-600">Only {selectedVariant.stock_qty} left</span>
              ) : (
                <span className="text-red-600">Out of stock</span>
              )}
            </p>
          )}

          {needsSelection && (
            <p className="mt-4 text-sm text-red-600">Please select all options above.</p>
          )}

          {product.is_customizable ? (
            needsSelection ? (
              <button
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-full bg-brand-600/50 px-6 py-3 text-center font-medium text-white sm:w-auto"
              >
                Customize This Product
              </button>
            ) : (
              <Link
                to={`/product/${product.slug}/customize`}
                state={{ variantId: selectedVariant?.id ?? null, quantity }}
                className="mt-6 inline-block w-full rounded-full bg-brand-600 px-6 py-3 text-center font-medium text-white hover:bg-brand-700 sm:w-auto"
              >
                Customize This Product
              </Link>
            )
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={needsSelection || outOfStock}
              className={`mt-6 w-full rounded-full px-6 py-3 font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${
                added ? 'animate-bump bg-green-600' : 'bg-brand-600 hover:bg-brand-700'
              }`}
            >
              {outOfStock ? 'Out of Stock' : added ? 'Added ✓' : 'Add to Cart'}
            </button>
          )}

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink-900/10 pt-5 text-xs text-ink-700/70">
            <span className="flex items-center gap-1.5">🔒 Secure checkout</span>
            <span className="flex items-center gap-1.5">🚚 Fast production & shipping</span>
            <span className="flex items-center gap-1.5">💬 Real support if you need help</span>
          </div>
        </div>
      </div>
    </div>
  )
}
