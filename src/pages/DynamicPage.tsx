import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SectionStack } from '@/components/builder/SectionRenderer'
import { usePage } from '@/hooks/usePage'
import { usePageMeta } from '@/hooks/usePageMeta'
import type { Page } from '@/types/builder'

/** Renders an editable page's sections, falling back to legacy content for
 * un-migrated schemas. Used by Home, About, Contact, and any fixed path. */
export function DynamicOrLegacy({ slug, legacy }: { slug: string; legacy: ReactNode }) {
  const { page, loading, missing } = usePage(slug)
  if (loading) return <div className="py-24 text-center text-ink-700">Loading…</div>
  if (missing || !page) return <>{legacy}</>
  return (
    <div className="bg-white">
      <SectionStack sections={page.sections} />
    </div>
  )
}

export default function DynamicPage({
  slug: slugProp,
  page: pageProp,
  missing: missingProp,
}: {
  slug?: string
  page?: Page | null
  missing?: boolean
}) {
  // When rendered at the :slug catch-all the prop isn't passed; when used for
  // a fixed path (like the homepage) it is.
  const params = useParams()
  const slug = slugProp ?? params.slug ?? ''
  // SlugRoute already ran this query and hands the row down, so pass `undefined`
  // to skip a duplicate round-trip. The hook is still called unconditionally
  // to respect the rules of hooks.
  const preloaded = pageProp !== undefined
  const { page: localPage, loading, missing: localMissing } = usePage(preloaded ? undefined : slug)
  const page = preloaded ? (pageProp ?? null) : localPage
  const missing = preloaded ? !page : missingProp ?? localMissing

  usePageMeta(
    page ? `${page.title} | Sochmax Kreative` : 'Sochmax Kreative',
    page?.meta_description ?? 'Custom apparel, printing, promotional products, signage and branding.'
  )

  if (loading) return <div className="py-24 text-center text-ink-700">Loading…</div>

  if (missing || !page) {
    return (
      <div className="bg-white py-24 text-center">
        <p className="font-display text-6xl font-bold text-brand-600">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink-900">Page not found</h1>
        <p className="mt-2 text-ink-700">The page you're looking for doesn't exist or was unpublished.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-brand-700">
          Back Home
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white">
      <SectionStack sections={page.sections} />
    </div>
  )
}