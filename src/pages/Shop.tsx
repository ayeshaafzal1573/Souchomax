import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { useProducts, type SortOption } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import { ProductCard } from '@/components/ProductCard'
import { SUBCATEGORY_GROUPS } from '@/lib/subCategories'
import { usePageMeta } from '@/hooks/usePageMeta'
import { SHOP_META, breadcrumbLd } from '@/lib/seo'
import { CATEGORY_INTROS } from '@/lib/categoryContent'
import { SITE_NAME } from '@/lib/config'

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

  // Sub-category pages for the active category, so every product listing page
  // deep-links into the matching landing pages.
  const subCategories = useMemo(
    () => (activeCategory ? SUBCATEGORY_GROUPS.find((g) => g.parentSlug === activeCategory.slug)?.items ?? [] : []),
    [activeCategory],
  )

  const customizableOnly = searchParams.get('customizable') === '1'

  const visibleProducts = useMemo(
    () =>
      products.filter(
        (p) => p.name.toLowerCase().includes(query.trim().toLowerCase()) && (!customizableOnly || p.is_customizable),
      ),
    [products, query, customizableOnly],
  )

  // Title/description from the SEO audit. Categories without an audited entry
  // fall back to their own name/description once the category has loaded.
  const audited = categorySlug ? SHOP_META.categories[categorySlug] : SHOP_META.index
  const metaTitle = customizableOnly
    ? `Upload Your Design | ${SITE_NAME}`
    : audited?.title ?? (activeCategory ? `${activeCategory.name} | ${SITE_NAME}` : null)
  const metaDescription = customizableOnly
    ? 'Pick a product, upload your artwork and customize it online.'
    : audited?.description ??
      (activeCategory ? activeCategory.description ?? `Shop ${activeCategory.name.toLowerCase()} from ${SITE_NAME}.` : null)
  usePageMeta(metaTitle, metaDescription, {
    jsonLd: breadcrumbLd(
      categorySlug && activeCategory
        ? [
            { name: 'Home', path: '/' },
            { name: 'Shop', path: '/shop' },
            { name: activeCategory.name, path: `/shop/${categorySlug}` },
          ]
        : [
            { name: 'Home', path: '/' },
            { name: 'Shop', path: '/shop' },
          ],
    ),
  })
  const intro = categorySlug && !customizableOnly ? CATEGORY_INTROS[categorySlug] : undefined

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

      {/* Product landing pages for this category — the main path from a
          category listing into its sub-categories. */}
      {subCategories.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-ink-900">
            {activeCategory?.name} by product
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {subCategories.map((sc) => (
              <Link
                key={sc.slug}
                to={`/${sc.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-ink-900/10 bg-cream-50 p-4 transition-colors hover:border-brand-500/50"
              >
                <img src={sc.image} alt="" aria-hidden className="h-14 w-14 shrink-0 rounded-xl bg-white object-contain" />
                <span className="min-w-0">
                  <span className="block font-display text-sm font-bold text-ink-900 group-hover:text-brand-600">
                    {sc.name}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-ink-700/75">{sc.tagline}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-8">
          <div>
            <h3 className="mb-3 font-semibold text-ink-900">Categories</h3>
            <ul className="space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/shop/${c.slug}`}
                    className={`hover:text-brand-600 ${c.slug === categorySlug ? 'font-semibold text-brand-600' : 'text-ink-700'}`}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {subCategories.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold text-ink-900">Browse By Product</h3>
              <ul className="space-y-2 text-sm">
                {subCategories.map((sc) => (
                  <li key={sc.slug}>
                    <Link to={`/${sc.slug}`} className="text-ink-700 hover:text-brand-600">
                      {sc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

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
            <p className="min-h-[40vh] text-ink-700">Loading products…</p>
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

          {intro && (
            <section className="mt-12 border-t border-ink-900/10 pt-10">
              <h2 className="font-display text-2xl font-semibold text-ink-900">{intro.heading}</h2>
              <div className="mt-4 space-y-4 text-ink-700">
                {intro.paragraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
                {categorySlug === 'signs-banners' && (
                  <p>
                    Planning a booth? See our{' '}
                    <Link to="/trade-show-banners-toronto" className="font-medium text-brand-600 hover:underline">
                      trade show banners and displays
                    </Link>{' '}
                    page.
                  </p>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
