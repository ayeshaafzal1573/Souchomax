import { useParams } from 'react-router-dom'
import { usePage } from '@/hooks/usePage'
import { getSubCategory } from '@/lib/subCategories'
import { SubCategoryPage } from '@/components/SubCategoryPage'
import DynamicPage from '@/pages/DynamicPage'

/**
 * Single entry point for flat top-level slugs, mounted at the `:slug` route.
 *
 * Resolution order:
 *   1. A published CMS `pages` row for that slug — lets the admin page builder
 *      override anything, including a sub-category, without a code change.
 *   2. The static sub-category page from the registry.
 *   3. DynamicPage, which renders the CMS sections or its 404.
 *
 * Routing sub-categories through the existing `:slug` route (rather than
 * adding a fixed route per page) means the list can grow without touching
 * App.tsx, and no sub-category can be shadowed by route ordering.
 */
export default function SlugRoute({ slug: slugProp }: { slug?: string }) {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? ''
  const sub = getSubCategory(slug)
  const { page, loading, missing, error } = usePage(slug)

  if (loading) return <div className="py-24 text-center text-ink-700">Loading…</div>

  // A published CMS row wins over the registry, but delegate the actual render
  // to DynamicPage so page title/meta handling stays in one place.
  if (page) return <DynamicPage slug={slug} page={page} />

  if (sub) return <SubCategoryPage slug={slug} />

  // Surface fetch failures rather than disguising them as a 404.
  if (error) {
    return (
      <div className="bg-white py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Could not load this page</h1>
        <p className="mx-auto mt-2 max-w-md text-ink-700">
          Something went wrong while fetching the page. Please refresh and try again.
        </p>
        <p className="mx-auto mt-3 max-w-md text-xs text-ink-700/50">{error}</p>
      </div>
    )
  }

  // Reuse DynamicPage so the 404 view and its meta handling stay in one place.
  return <DynamicPage slug={slug} missing={missing} />
}
