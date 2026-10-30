import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useProducts } from '@/hooks/useProducts'
import { ProductCard } from '@/components/ProductCard'
import { Eyebrow } from '@/components/Eyebrow'
import { FaqAccordion } from '@/components/FaqAccordion'
import { ServiceCta } from '@/components/ServiceCta'
import { getRelatedSubCategories, getSubCategory, type SubCategory } from '@/lib/subCategories'

/**
 * Renders a sub-category landing page from the static registry in
 * `@/lib/subCategories`. Structure: breadcrumb, hero, live product grid,
 * specs, FAQ, sibling cross-links, quote CTA.
 *
 * The product grid is queried from the parent category and then narrowed with
 * the sub-category's `products` hints, so adding a product to the catalogue
 * automatically surfaces it on every relevant sub-category page — no page
 * edits needed.
 */
export function SubCategoryPage({ slug }: { slug: string }) {
  const sub = getSubCategory(slug)
  const { products, loading } = useProducts({ categorySlug: sub?.parentSlug })

  const matched = useMemo(() => {
    if (!sub) return []
    const hints = sub.products ?? []
    if (hints.length === 0) return []
    return products.filter((p) =>
      hints.some((h) => (h.slug && p.slug === h.slug) || (h.nameIncludes && p.name.toLowerCase().includes(h.nameIncludes.toLowerCase()))),
    )
  }, [products, sub])

  // Only render a grid when we actually matched something, otherwise a
  // sub-category with no catalogue products yet gets a dead "0 products"
  // section instead of useful content.
  const showGrid = !loading && matched.length > 0

  if (!sub) return null

  return (
    <SubCategoryBody sub={sub} matched={matched} showGrid={showGrid} loading={loading} />
  )
}

/** Split out so the `useMemo` above is never called with an unknown slug —
 *  hooks must run unconditionally across renders. */
function SubCategoryBody({
  sub,
  matched,
  showGrid,
  loading,
}: {
  sub: SubCategory
  matched: ReturnType<typeof useProducts>['products']
  showGrid: boolean
  loading: boolean
}) {
  usePageMeta(sub.metaTitle, sub.metaDescription)

  const related = getRelatedSubCategories(sub)
  const specs = sub.specs ?? []

  return (
    <div>
      {/* Breadcrumb — also the clearest internal link path back up the tree. */}
      <nav aria-label="Breadcrumb" className="border-b border-ink-900/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-ink-700 sm:px-6 lg:px-8">
          <Link to="/" className="hover:text-brand-600">
            Home
          </Link>
          <span className="mx-2 text-ink-900/25">/</span>
          <Link to={sub.parentPath} className="hover:text-brand-600">
            {sub.parentName}
          </Link>
          <span className="mx-2 text-ink-900/25">/</span>
          <span className="text-ink-900">{sub.name}</span>
        </div>
      </nav>

      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{sub.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-ink-900 sm:text-5xl">{sub.heading}</h1>
            <p className="mt-5 max-w-lg text-ink-700/80">{sub.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={sub.parentPath}
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
              >
                {sub.ctaLabel} →
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-ink-900/25 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-ink-900 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-white"
              >
                Request A Quote
              </Link>
            </div>
          </div>
          <img src={sub.image} alt={sub.name} className="w-full rounded-2xl" />
        </div>
      </section>

      {showGrid && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Eyebrow>{`Shop ${sub.name}`}</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            Ready To Order?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-ink-700/80">
            Browse the {sub.name.toLowerCase()} we have in stock, or{' '}
            <Link to="/contact" className="text-brand-600 hover:underline">
              request a custom quote
            </Link>{' '}
            for a size, material, or quantity that is not listed.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {matched.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {!loading && matched.length === 0 && (
        <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-ink-900/15 px-6 py-10 text-center">
            <p className="font-display text-xl font-semibold text-ink-900">
              Looking for {sub.name.toLowerCase()}?
            </p>
            <p className="mt-2 text-sm text-ink-700">
              This product is quoted to order. Tell us your size, quantity, and timeline and we will come back with
              pricing — usually within one business day.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-brand-700"
            >
              Request A Quote →
            </Link>
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className="bg-cream-100 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Why Sochmax</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            Local, Reliable, Toronto-Based.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {sub.benefits.map((b) => (
              <div key={b.title} className="rounded-2xl bg-white p-6">
                <h3 className="font-display text-lg font-bold text-ink-900">{b.title}</h3>
                <p className="mt-2 text-sm text-ink-700/80">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs — the concrete details a buyer compares before quoting. */}
      {specs.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold text-ink-900 sm:text-3xl">
            {sub.name} Specifications
          </h2>
          <dl className="mt-8 divide-y divide-ink-900/10 overflow-hidden rounded-2xl border border-ink-900/10">
            {specs.map((s) => (
              <div key={s.label} className="grid grid-cols-1 gap-1 bg-white px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                <dt className="text-sm font-semibold text-ink-900">{s.label}</dt>
                <dd className="text-sm text-ink-700/85">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-center text-xs text-ink-700/60">
            Specifications are typical and can be customised.{' '}
            <Link to="/artwork-guidelines" className="text-brand-600 hover:underline">
              See artwork guidelines
            </Link>{' '}
            before uploading your design.
          </p>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-cream-100 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center font-display text-2xl font-bold text-ink-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={sub.faqs} />
        </div>
      </section>

      {/* Sibling cross-links — keeps every sub-category one click from every
          other one, which is the point of having this page set at all. */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-bold text-ink-900 sm:text-3xl">
            Explore More {sub.parentName}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/${r.slug}`}
                className="group rounded-2xl border border-ink-900/10 bg-white p-5 transition-colors hover:border-brand-500/50"
              >
                <h3 className="font-display text-base font-bold text-ink-900 group-hover:text-brand-600">{r.name}</h3>
                <p className="mt-1 text-sm text-ink-700/75">{r.tagline}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={sub.parentPath}
              className="inline-flex items-center gap-2 rounded-full border border-ink-900/25 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-ink-900 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-white"
            >
              View All {sub.parentName} →
            </Link>
            <Link
              to="/bulk-orders"
              className="inline-flex items-center gap-2 rounded-full border border-ink-900/25 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-ink-900 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-white"
            >
              Bulk & Corporate Orders →
            </Link>
          </div>
        </section>
      )}

      <ServiceCta
        heading={`Need ${sub.name}?`}
        text={`Tell us your size, quantity, and timeline — we'll come back with pricing, usually within one business day.`}
      />
    </div>
  )
}
