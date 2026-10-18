import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProduct, useProducts } from '@/hooks/useProducts'
import { useCartStore } from '@/store/cartStore'
import { useAuth } from '@/hooks/useAuth'
import { resolveUnitPrice, nextTierMessage, applyDiscount } from '@/lib/pricing'
import { FaqAccordion } from '@/components/FaqAccordion'
import { GENERAL_FAQS } from '@/pages/Faqs'
import { usePageMeta } from '@/hooks/usePageMeta'
import { absoluteUrl, breadcrumbLd, clip, productTitle } from '@/lib/seo'
import { SITE_NAME } from '@/lib/config'

const FEATURES = [
  'Premium quality materials',
  'Secure payments',
  'Satisfaction guarantee',
  'Bulk order discounts',
  'Real support if you need help',
]

export default function ProductDetail() {
  const { slug } = useParams()
  const { product, loading, error } = useProduct(slug)
  const { products: related } = useProducts({ categorySlug: product?.category?.slug })
  const addItem = useCartStore((s) => s.addItem)
  const { profile } = useAuth()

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

  // Title, description, Product + BreadcrumbList structured data. Reviews are
  // deliberately not marked up: Google ignores self-served testimonials.
  const metaImage = product?.image_url ?? product?.images?.[0]?.url ?? null
  const inStock = variants.length === 0 || variants.some((v) => v.stock_qty > 0)
  usePageMeta(
    product ? productTitle(product.name) : null,
    product
      ? clip(
          product.description ||
            `Custom ${product.name} from ${SITE_NAME} in Toronto. Bulk pricing and free design help. Upload your design and order online.`,
        )
      : null,
    {
      jsonLd: product
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: product.name,
              description: product.description || undefined,
              image: metaImage ? [metaImage.startsWith('/') ? absoluteUrl(metaImage) : metaImage] : undefined,
              brand: { '@type': 'Brand', name: SITE_NAME },
              offers: {
                '@type': 'Offer',
                url: absoluteUrl(`/product/${product.slug}`),
                priceCurrency: 'CAD',
                price: product.base_price.toFixed(2),
                availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
              },
            },
            breadcrumbLd([
              { name: 'Home', path: '/' },
              { name: 'Shop', path: '/shop' },
              ...(product.category ? [{ name: product.category.name, path: `/shop/${product.category.slug}` }] : []),
              { name: product.name, path: `/product/${product.slug}` },
            ]),
          ]
        : null,
    },
  )

  if (loading) return <div className="mx-auto min-h-screen max-w-7xl px-4 py-16 text-ink-700">Loading…</div>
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
  const tierPrice = resolveUnitPrice(baseUnitPrice, tiers, quantity)
  const price = applyDiscount(tierPrice, profile?.discount_percent ?? 0)
  const tierMessage = nextTierMessage(tiers, quantity)
  const onSale = product.compare_at_price != null && product.compare_at_price > price
  const outOfStock = selectedVariant ? selectedVariant.stock_qty <= 0 : false

  const relatedProducts = related.filter((p) => p.id !== product.id).slice(0, 5)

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

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr_1fr]">
        {/* Related products sidebar */}
        {relatedProducts.length > 0 && (
          <aside className="order-3 lg:order-1">
            <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wide text-ink-900">
              You May Also Like
            </h2>
            <ul className="space-y-3">
              {relatedProducts.map((p) => (
                <li key={p.id}>
                  <Link to={`/product/${p.slug}`} className="flex items-center gap-3 group">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-ink-900/5">
                      {p.image_url && <img src={p.image_url} alt={p.name} className="h-full w-full object-cover" />}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm text-ink-900 group-hover:text-brand-600">{p.name}</p>
                      <p className="text-xs text-brand-600">${p.base_price.toFixed(2)}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Gallery */}
        <div className={relatedProducts.length > 0 ? 'order-1 lg:order-2' : 'order-1 lg:col-span-2 lg:max-w-lg'}>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-ink-900/5">
            {onSale && (
              <span className="absolute left-3 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold uppercase text-white">
                Sale
              </span>
            )}
            {mainImage && (
              <a
                href={mainImage}
                target="_blank"
                rel="noreferrer"
                aria-label="View full-size image"
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink-900 hover:bg-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </a>
            )}
            {mainImage && <img src={mainImage} alt={product.name} className="h-full w-full object-cover" />}
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 flex gap-2">
              {gallery.map((url, idx) => (
                <button
                  key={url}
                  onClick={() => setActiveImage(url)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                    url === mainImage ? 'border-brand-600' : 'border-transparent'
                  }`}
                >
                  <img src={url} alt={`${product.name} – view ${idx + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="order-2 lg:order-3">
          <h1 className="font-display text-3xl font-semibold text-ink-900">{product.name}</h1>
          <p className="mt-2 flex items-center gap-2">
            <span className="text-2xl font-semibold text-brand-600">${price.toFixed(2)}</span>
            {onSale && (
              <span className="text-base text-ink-700/50 line-through">${product.compare_at_price!.toFixed(2)}</span>
            )}
          </p>
          {tierMessage && <p className="mt-1 text-sm text-ink-700">{tierMessage}</p>}
          {profile?.is_corporate && profile.discount_percent > 0 && (
            <p className="mt-1 text-sm font-medium text-green-700">
              {profile.discount_percent}% corporate discount applied
            </p>
          )}
          {product.turnaround && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-700">
              <span aria-hidden>⏱</span> Turnaround: <span className="font-medium text-ink-900">{product.turnaround}</span>
            </p>
          )}

          {product.is_bundle && (product.bundle_items?.length ?? 0) > 0 && (
            <div className="mt-4 rounded-2xl bg-cream-100 p-4">
              <p className="text-sm font-semibold text-ink-900">What's Included</p>
              <ul className="mt-2 space-y-1.5">
                {product.bundle_items!.map((item) => (
                  <li key={item.id} className="flex items-center gap-2 text-sm text-ink-700">
                    <span className="text-brand-600" aria-hidden>✓</span>
                    {item.quantity}× {item.product?.name ?? 'Product'}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-ink-700">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-[10px] text-brand-600" aria-hidden>
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>

          {product.description && (
            <div className="mt-6 border-t border-ink-900/10 pt-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wide text-ink-900">Product Details</h2>
              <p className="mt-2 text-ink-700">{product.description}</p>
            </div>
          )}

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

          <div className="mt-10 border-t border-ink-900/10 pt-6">
            <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wide text-ink-900">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={GENERAL_FAQS} />
          </div>
        </div>
      </div>
    </div>
  )
}
