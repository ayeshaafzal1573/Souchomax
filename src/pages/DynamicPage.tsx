import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SectionStack } from '@/components/builder/SectionRenderer'
import { usePage } from '@/hooks/usePage'
import { usePageMeta, useRobots } from '@/hooks/usePageMeta'
import { HOME_TAGLINE, HOME_H1 } from '@/components/HomeSeo'
import { PAGE_META } from '@/lib/seo'
import { SITE_NAME } from '@/lib/config'
import type { BuilderSection, Page } from '@/types/builder'

/** Home hero: keep the admin-entered tagline as the eyebrow and make the H1
 *  say what we sell and where. An admin headline that already names Toronto
 *  is left alone. */
function withSeoHomeHero(sections: BuilderSection[]): BuilderSection[] {
  const i = sections.findIndex((s) => s.type === 'hero')
  if (i === -1 || /toronto/i.test(sections[i].title ?? '')) return sections
  const hero = sections[i]
  const next = [...sections]
  next[i] = { ...hero, eyebrow: hero.title || HOME_TAGLINE, title: HOME_H1 }
  return next
}

/** Renders an editable page's sections, falling back to legacy content for
 * un-migrated schemas. Used by Home, About, Contact, and any fixed path.
 *
 * `afterFirstSection` is rendered under the first section (the hero) of the
 * editable page; `footer` is rendered at the bottom of both the editable and
 * legacy versions. */
export function DynamicOrLegacy({
  slug,
  legacy,
  afterFirstSection,
  footer,
}: {
  slug: string
  legacy: ReactNode
  afterFirstSection?: ReactNode
  footer?: ReactNode
}) {
  const { page, loading, missing } = usePage(slug)

  // Audited title/description win for fixed pages. Pages with no registry entry
  // keep whatever their own component sets (legacy) or the admin-entered values
  // (editable page); `null` leaves the tags alone.
  const audited = PAGE_META[slug]
  const useLegacy = !loading && (missing || !page)
  const title = audited?.title ?? (page && !useLegacy ? `${page.title} | ${SITE_NAME}` : null)
  const description = audited?.description ?? (page && !useLegacy ? page.meta_description : null)
  usePageMeta(title, description)

  // Reserve a full screen while loading so the footer cannot appear above the
  // content and then get pushed down (this was the main layout-shift source).
  if (loading) return <div className="min-h-screen py-24 text-center text-ink-700" aria-busy="true">Loading…</div>
  if (missing || !page)
    return (
      <>
        {legacy}
        {footer}
      </>
    )

  const sections = slug === 'home' ? withSeoHomeHero(page.sections) : page.sections
  return (
    <div className="bg-white">
      {afterFirstSection ? (
        <>
          <SectionStack sections={sections.slice(0, 1)} />
          {afterFirstSection}
          <SectionStack sections={sections.slice(1)} />
        </>
      ) : (
        <SectionStack sections={sections} />
      )}
      {footer}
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

  useRobots(!loading && (missing || !page) ? 'noindex, follow' : null)

  if (loading) return <div className="min-h-screen py-24 text-center text-ink-700" aria-busy="true">Loading…</div>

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