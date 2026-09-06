import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { useProducts, type SortOption } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import { ProductCard } from '@/components/ProductCard'

const SORT_LABELS: Record<SortOption, string> = {
  default: 'Default sorting',
  latest: 'Sort by latest',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
}

export default function Shop() {
  const { categorySlug } = useParams()
  const [searchParams] = useSearchParams()
  const { categories } = useCategories()
  const [sort, setSort] = useState<SortOption>('default')
  const [material, setMaterial] = useState<string>('')
  const [size, setSize] = useState<string>('')
  const [color, setColor] = useState<string>('')
  const [query, setQuery] = useState(searchParams.get('search') ?? '')

  useEffect(() => {
    const fromUrl = searchParams.get('search')
    if (fromUrl !== null) setQuery(fromUrl)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.get('search')])

  const { products, loading } = useProducts({
    categorySlug,
    sort,
    material: material || undefined,
    size: size || undefined,
    color: color || undefined,
  })

  const activeCategory = categories.find((c) => c.slug === categorySlug)

  const customizableOnly = searchParams.get('customizable') === '1'

  const visibleProducts = useMemo(
    () =>
      products.filter(
        (p) => p.name.toLowerCase().includes(query.trim().toLowerCase()) && (!customizableOnly || p.is_customizable),
      ),
    [products, query, customizableOnly],
  )

  const materialOptions = useMemo(
    () => Array.from(new Set(products.flatMap((p) => (p.variants ?? []).map((v) => v.material).filter(Boolean)))) as string[],
    [products],
  )
  const sizeOptions = useMemo(
    () => Array.from(new Set(products.flatMap((p) => (p.variants ?? []).map((v) => v.size).filter(Boolean)))) as string[],
    [products],
  )
  const colorOptions = useMemo(
    () => Array.from(new Set(products.flatMap((p) => (p.variants ?? []).map((v) => v.color).filter(Boolean)))) as string[],
    [products],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ink-900">
        {customizableOnly ? 'Upload Your Design' : activeCategory ? activeCategory.name : 'Shop'}
      </h1>
      {customizableOnly ? (
        <p className="mt-2 text-ink-700">Pick a product below to upload your artwork and customize it.</p>
      ) : (
        activeCategory?.description && <p className="mt-2 text-ink-700">{activeCategory.description}</p>
      )}

      <div className="mt-6">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="w-full max-w-sm rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-8">
          <div>
            <h3 className="mb-3 font-semibold text-ink-900">Categories</h3>
            <ul className="space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c.id}>
                  <a
                    href={`/shop/${c.slug}`}
                    className={`hover:text-brand-600 ${c.slug === categorySlug ? 'font-semibold text-brand-600' : 'text-ink-700'}`}
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {materialOptions.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold text-ink-900">Material</h3>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
              >
                <option value="">All</option>
                {materialOptions.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          )}

          {sizeOptions.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold text-ink-900">Size</h3>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
              >
                <option value="">All</option>
                {sizeOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}

          {colorOptions.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold text-ink-900">Color</h3>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
              >
                <option value="">All</option>
                {colorOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          )}
        </aside>

        {/* Grid */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-ink-700">{visibleProducts.length} products</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
            >
              {Object.entries(SORT_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <p className="text-ink-700">Loading products…</p>
          ) : visibleProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-ink-900/15 py-16 text-center">
              <p className="text-ink-900">No products found{query ? ` for "${query}"` : ''}.</p>
              <p className="mt-1 text-sm text-ink-700">
                Try a different search, or{' '}
                <Link to="/contact" className="text-brand-600 hover:underline">
                  request a quote
                </Link>{' '}
                for what you need.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {visibleProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
