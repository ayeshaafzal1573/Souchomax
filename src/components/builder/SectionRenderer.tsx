import { Link } from 'react-router-dom'
import { Eyebrow } from '@/components/Eyebrow'
import { ProductCard } from '@/components/ProductCard'
import { QuoteForm } from '@/components/QuoteForm'
import { FaqAccordion } from '@/components/FaqAccordion'
import { useProducts } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import { useTestimonials } from '@/hooks/useTestimonials'
import { useSiteSettings } from '@/lib/siteSettings'
import type { Category, Product } from '@/types/database'
import type { BuilderSection, IconName } from '@/types/builder'

// ---------------------------------------------------------------------------
// Named icon set (stroke style, 24x24). Editor can also store an emoji or any
// other string, which is rendered as text.
// ---------------------------------------------------------------------------
const ICON_PATHS: Record<IconName, { d: string; filled?: boolean }[]> = {
  map: [{ d: 'M1 3h13v13H1zM14 8h4l3 3v5h-7V8zM4 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' }],
  cart: [
    { d: 'M20 21a8 8 0 0 0-16 0' },
    { d: 'M12 7a5 5 0 0 1 5 5' },
    { d: 'M12 12a9 9 0 0 1-9 9' },
  ],
  users: [
    { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' },
    { d: 'M23 21v-2a4 4 0 0 0-3-3.87' },
    { d: 'M16 3.13a4 4 0 0 1 0 7.75' },
    { d: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' },
  ],
  chat: [
    { d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
  ],
  spark: [
    { d: 'M12 3v18' },
    { d: 'M3 12h18' },
    { d: 'M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5z' },
  ],
  shield: [
    { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' },
    { d: 'M9 12l2 2 4-4' },
  ],
  star: [
    { d: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z' },
  ],
  truck: [
    { d: 'M1 3h15v13H1zM15 8h4l3 3v5h-7V8zM4 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
  ],
  phone: [
    { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z' },
  ],
  leaf: [
    { d: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z' },
    { d: 'M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12' },
  ],
  bolt: [
    { d: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
  ],
  palette: [
    { d: 'M12 22a10 10 0 1 1 10-10c0 3-1 5-3 5h-2a2 2 0 0 0-2 2c0 .3.2.7.4 1.2.2.6.1 1.3-.5 1.6A2.7 2.7 0 0 1 12 22z' },
    { d: 'M7.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM11.5 6a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM16 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z' },
  ],
  check: [
    { d: 'M20 6L9 17l-5-5' },
  ],
  clock: [
    { d: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z' },
    { d: 'M12 6v6l4 2' },
  ],
  gift: [
    { d: 'M20 12v10H4V12' },
    { d: 'M2 7h20v5H2zM12 22V7' },
    { d: 'M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z' },
  ],
}

const EMOJI_ISH_BG = 'bg-brand-600'

function Icon({ name, className }: { name?: string; className?: string }) {
  if (!name) return null
  if (name in ICON_PATHS) {
    const paths = ICON_PATHS[name as IconName]
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className}>
        {paths.map((p, i) => (
          <path key={i} d={p.d} />
        ))}
      </svg>
    )
  }
  return <span className="text-3xl leading-none" aria-hidden>{name}</span>
}

// ---------------------------------------------------------------------------
// Shared bits
// ---------------------------------------------------------------------------
interface SectionProps {
  section: BuilderSection
  children: React.ReactNode
}

function bgClass(bg?: 'white' | 'dark' | 'cream') {
  if (bg === 'dark') return 'bg-ink-900 text-white'
  if (bg === 'cream') return 'bg-cream-100'
  return 'bg-white text-ink-900'
}

function Section({ section, children }: SectionProps) {
  const spacing = section.type === 'spacer' ? '' : 'py-16 lg:py-24'
  return (
    <section className={`${bgClass(section.bg)} ${spacing}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}

function HeadingBlock({ section, className }: { section: BuilderSection; className?: string }) {
  const onDark = section.bg === 'dark'
  return (
    <div className={`${className ?? ''} ${section.align === 'left' ? 'text-left' : 'text-center'}`}>
      {section.eyebrow && <Eyebrow>{section.eyebrow}</Eyebrow>}
      {section.title && (
        <h2 className={`mt-3 font-display text-3xl font-bold sm:text-4xl ${onDark ? 'text-white' : 'text-ink-900'}`}>
          {section.title}
        </h2>
      )}
      {section.subtitle && (
        <p className={`mx-auto mt-4 max-w-2xl ${onDark ? 'text-white/60' : 'text-ink-700/80'}`}>{section.subtitle}</p>
      )}
    </div>
  )
}

function ResolveLink({ to, className, children }: { to: string; className?: string; children: React.ReactNode }) {
  if (to.startsWith('http')) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}

function ButtonGroup({ section, align }: { section: BuilderSection; align?: 'left' | 'center' }) {
  const buttons = section.buttons ?? []
  if (!buttons.length) return null
  const solid = 'rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700'
  const ghost =
    'rounded-full border px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors ' +
    (section.bg === 'dark'
      ? 'border-white/30 text-white hover:border-brand-500 hover:text-brand-200'
      : 'border-ink-900/25 text-ink-900 hover:border-brand-600 hover:text-brand-600')
  return (
    <div className={`mt-8 flex flex-wrap gap-4 ${align === 'left' ? '' : 'justify-center'}`}>
      {buttons.map((b, i) => (
        <ResolveLink key={`${b.label}-${i}`} to={b.to} className={i === 0 ? solid : ghost}>
          {b.label}
        </ResolveLink>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------
type SectionComponent = (props: { section: BuilderSection }) => React.ReactElement | null

function HeroSection({ section }: { section: BuilderSection }) {
  const onDark = section.bg === 'dark'

  if (section.imageAsBackground) {
    return (
      <section className="relative overflow-hidden text-white">
        {section.imageUrl && <img src={section.imageUrl} alt={section.imageAlt ?? ''} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-ink-900/70" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          {section.eyebrow && <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">{section.eyebrow}</p>}
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">{section.title}</h1>
          {section.body && <p className="mt-4 max-w-xl text-white/70">{section.body}</p>}
          <ButtonGroup section={section} align="left" />
        </div>
      </section>
    )
  }

  return (
    <section className={onDark ? 'bg-ink-900 text-white' : 'bg-white text-ink-900'}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
        <div>
          {section.eyebrow && (
            <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${onDark ? 'text-brand-200' : 'text-brand-600'}`}>
              {section.eyebrow}
              <span className="h-px w-10 bg-brand-500/50" aria-hidden />
            </p>
          )}
          <h1 className={`mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl ${onDark ? 'text-white' : 'text-ink-900'}`}>
            {section.title}
          </h1>
          {section.body && <p className={`mt-5 max-w-md ${onDark ? 'text-white/70' : 'text-ink-700/80'}`}>{section.body}</p>}
          <div className="mt-8 flex flex-wrap gap-4">
            {(section.buttons ?? []).map((b, i) => (
              <ResolveLink
                key={`${b.label}-${i}`}
                to={b.to}
                className={
                  i === 0
                    ? 'inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700'
                    : `inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors ${
                        onDark ? 'border-white/30 text-white hover:border-brand-500 hover:text-brand-200' : 'border-ink-900/25 text-ink-900 hover:border-brand-600 hover:text-brand-600'
                      }`
                }
              >
                {b.label}
              </ResolveLink>
            ))}
          </div>
          {section.trustLine && section.trustLine.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              {section.trustLine.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <Icon name={item.icon} className={onDark ? 'shrink-0 text-brand-500' : 'shrink-0 text-brand-600'} />
                  <div className="leading-tight">
                    <p className={`text-xs font-semibold ${onDark ? 'text-white' : 'text-ink-900'}`}>{item.title}</p>
                    <p className={`text-[11px] ${onDark ? 'text-white/50' : 'text-ink-700/60'}`}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {section.imageUrl && (
          <div>
            <img fetchPriority="high" decoding="async" src={section.imageUrl} alt={section.imageAlt ?? ''} className="w-full rounded-2xl" />
          </div>
        )}
      </div>
    </section>
  )
}

function CategoriesSection({ section }: { section: BuilderSection }) {
  // useCategories already keeps itself fresh when categories change in admin.
  const { categories } = useCategories()

  const slugs = section.categorySlugs ?? []
  let list = slugs.length > 0 ? slugs.map((slug) => categories.find((c) => c.slug === slug)).filter(Boolean) as Category[] : categories
  if (list.length === 0) list = categories

  return (
    <Section section={section}>
      <HeadingBlock section={section} />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop/${cat.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-ink-900/5 bg-cream-50 shadow-sm transition-shadow hover:shadow-lg"
          >
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-white">
              <img
                src={cat.image_url ?? ''}
                alt={cat.name}
                loading="lazy"
                decoding="async"
                className="h-4/5 w-4/5 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-1 p-5">
              <h3 className="font-display text-lg font-bold text-ink-900">{cat.name}</h3>
              {cat.description && <p className="text-sm text-ink-700/70">{cat.description}</p>}
              <span className="mt-3 text-sm font-semibold uppercase tracking-wide text-brand-600">View Products →</span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  )
}

function FeaturedProductsSection({ section }: { section: BuilderSection }) {
  const { products } = useProducts({ featuredOnly: true })
  const limit = section.limit ?? 4
  const shown = (products as Product[]).slice(0, limit)
  return (
    <Section section={section}>
      <HeadingBlock section={section} />
      {shown.length > 0 ? (
        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className={`mt-12 text-center text-sm ${section.bg === 'dark' ? 'text-white/60' : 'text-ink-700'}`}>
          Mark products "Featured" in the admin panel to show them here.
        </p>
      )}
      {section.showViewAll && (
        <div className="mt-8 text-center">
          <Link to="/shop" className="text-sm font-semibold text-brand-600 hover:underline">
            View All Products →
          </Link>
        </div>
      )}
    </Section>
  )
}

function RecentWorkSection({ section }: { section: BuilderSection }) {
  const items = section.items ?? []
  return (
    <Section section={section}>
      <HeadingBlock section={section} />
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <div key={i} className="group overflow-hidden rounded-2xl border border-ink-900/10 bg-white">
            <div className="aspect-[4/3] overflow-hidden bg-ink-900/5">
              {item.image && (
                <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              )}
            </div>
            <div className="p-4">
              {item.category && (
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-600">{item.category}</p>
              )}
              <p className="mt-1 font-display font-semibold text-ink-900">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
      {section.showViewAll && (
        <div className="mt-8 text-center">
          <ResolveLink to={section.viewAllTo || '/portfolio'} className="text-sm font-semibold text-brand-600 hover:underline">
            View Full Portfolio →
          </ResolveLink>
        </div>
      )}
    </Section>
  )
}

function TestimonialsSection({ section }: { section: BuilderSection }) {
  // Same data as the <Testimonials /> component, so it also live-refreshes.
  const { testimonials: items } = useTestimonials()
  const shown = items.slice(0, section.limit ?? 3)
  if (!shown.length) return null
  return (
    <Section section={section}>
      <HeadingBlock section={section} />
      <div className="mt-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {shown.map((t) => (
            <blockquote key={t.id} className="rounded-2xl border border-ink-900/10 bg-white p-6">
              <p className="mb-1 text-amber-500" aria-hidden>
                {'★'.repeat(t.rating)}
                {'☆'.repeat(5 - t.rating)}
              </p>
              <p className="text-ink-700">“{t.quote}”</p>
              <footer className="mt-3 text-sm font-medium text-ink-900">{t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </Section>
  )
}

function TrustStrip({ section }: { section: BuilderSection }) {
  const items = section.strip ?? []
  if (!items.length) return null
  return (
    <div className="bg-ink-900">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 py-6 text-center text-xs font-semibold uppercase tracking-wide text-white/70 sm:px-6 lg:px-8">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="text-brand-200">|</span>}
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function TextImageSection({ section }: { section: BuilderSection }) {
  const imageSide = section.imageSide ?? 'right'
  const image =
    section.imageUrl ? (
      <img src={section.imageUrl} alt={section.imageAlt ?? ''} loading="lazy" decoding="async" className="w-full rounded-2xl" />
    ) : null

  const content = (
    <div
      className={
        section.dark
          ? 'rounded-2xl bg-ink-900 p-8 text-white sm:p-10'
          : undefined
      }
    >
      {section.eyebrow && (
        <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${section.dark ? 'text-brand-200' : 'text-brand-600'}`}>{section.eyebrow}</p>
      )}
      <h2 className={`mt-3 font-display text-3xl font-bold sm:text-4xl ${section.dark ? 'text-white' : 'text-ink-900'}`}>{section.title}</h2>
      {section.body && <p className={`mt-5 whitespace-pre-line ${section.dark ? 'text-white/70' : 'text-ink-700/80'}`}>{section.body}</p>}
      {section.body2 && <p className={`mt-4 whitespace-pre-line ${section.dark ? 'text-white/70' : 'text-ink-700/80'}`}>{section.body2}</p>}
      <ButtonGroup section={section} align="left" />
    </div>
  )

  return (
    <Section section={section}>
      <div className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${section.dark ? 'overflow-hidden rounded-2xl bg-transparent' : ''}`}>
        {imageSide === 'left' ? (
          <>
            <div>{image}</div>
            <div>{content}</div>
          </>
        ) : (
          <>
            <div>{content}</div>
            <div>{image}</div>
          </>
        )}
      </div>
    </Section>
  )
}

function IconCardsSection({ section }: { section: BuilderSection }) {
  const cards = section.cards ?? []
  const columns = section.columns ?? (cards.length === 2 ? 2 : 3)
  const colClass =
    columns <= 1 ? 'grid-cols-1' : columns === 2 ? 'sm:grid-cols-2' : columns === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'
  const onDark = section.bg === 'dark'
  return (
    <Section section={section}>
      <HeadingBlock section={section} />
      <div className={`mt-12 grid grid-cols-1 gap-6 ${colClass}`}>
        {cards.map((card, i) => (
          <div
            key={i}
            className={`rounded-2xl p-6 ${onDark ? 'border border-white/10 bg-white/5' : 'bg-cream-50'}`}
          >
            {onDark && card.icon && <span className="text-3xl" aria-hidden>{card.icon}</span>}
            {!onDark && card.icon && (
              <span className={`${EMOJI_ISH_BG} inline-flex h-12 w-12 items-center justify-center rounded-full text-lg text-white`}>
                <Icon name={card.icon} />
              </span>
            )}
            {card.title && <h3 className={`mt-3 font-display text-lg font-bold ${onDark ? 'text-white' : 'text-ink-900'}`}>{card.title}</h3>}
            {card.desc && <p className={`mt-2 text-sm ${onDark ? 'text-white/60' : 'text-ink-700/80'}`}>{card.desc}</p>}
          </div>
        ))}
      </div>
      {section.buttonLabel && (
        <div className="mt-10 text-center">
          <ResolveLink
            to={section.buttonTo || '/contact'}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
          >
            {section.buttonLabel}
          </ResolveLink>
        </div>
      )}
    </Section>
  )
}

function QuoteFormSection({ section }: { section: BuilderSection }) {
  const content = (
    <div>
      {section.eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{section.eyebrow}</p>
      )}
      <h2 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl">{section.title}</h2>
      {section.body && <p className="mt-5 whitespace-pre-line text-ink-700/80">{section.body}</p>}
      {section.body2 && <p className="mt-4 whitespace-pre-line text-ink-700/80">{section.body2}</p>}
      {section.buttonLabel && (
        <ResolveLink
          to={section.buttonTo || '/contact'}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
        >
          {section.buttonLabel}
        </ResolveLink>
      )}
    </div>
  )

  const showContent = section.title || section.body || section.body2 || section.buttonLabel
  return (
    <Section section={section}>
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        {showContent ? content : null}
        <div className={showContent ? '' : 'mx-auto w-full max-w-2xl'}>
          <QuoteForm />
        </div>
      </div>
    </Section>
  )
}

function ContactInfoSection({ section }: { section: BuilderSection }) {
  const { settings } = useSiteSettings()
  return (
    <Section section={section}>
      <div className="grid grid-cols-1 gap-6 text-sm text-ink-700 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-ink-900">Phone</p>
          {settings.contact_phone ? (
            <a href={`tel:${settings.contact_phone.replace(/[^+\d]/g, '')}`} className="hover:text-brand-600">
              {settings.contact_phone}
            </a>
          ) : null}
        </div>
        <div>
          <p className="font-semibold text-ink-900">Email</p>
          {settings.contact_email ? (
            <a href={`mailto:${settings.contact_email}`} className="hover:text-brand-600">
              {settings.contact_email}
            </a>
          ) : null}
        </div>
        <div>
          <p className="font-semibold text-ink-900">Follow Us</p>
          <div className="flex gap-3">
            {(settings.footer_socials ?? []).map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noreferrer" className="hover:text-brand-600">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

function CtaSection({ section }: { section: BuilderSection }) {
  const bg = section.bg ?? 'dark'
  return (
    <section className={`${bgClass(bg)} py-16 text-center`}>
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h2 className={`font-display text-2xl font-bold sm:text-3xl ${bg === 'dark' ? 'text-white' : 'text-ink-900'}`}>{section.title}</h2>
        {section.body && <p className={`mt-3 ${bg === 'dark' ? 'text-white/70' : 'text-ink-700/80'}`}>{section.body}</p>}
        {section.buttonLabel && (
          <ResolveLink
            to={section.buttonTo || '/contact'}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
          >
            {section.buttonLabel}
          </ResolveLink>
        )}
      </div>
    </section>
  )
}

function FaqSection({ section }: { section: BuilderSection }) {
  const items = section.faqs ?? []
  if (!items.length) return null
  return (
    <Section section={section}>
      <HeadingBlock section={section} />
      <div className="mx-auto mt-10 max-w-3xl">
        <FaqAccordion items={items} />
      </div>
    </Section>
  )
}

function RichTextSection({ section }: { section: BuilderSection }) {
  return (
    <section className={`${bgClass(section.bg)} py-16 lg:py-24`}>
      <div className={`mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 ${section.align === 'center' ? 'text-center' : ''}`}>
        {section.eyebrow && <Eyebrow>{section.eyebrow}</Eyebrow>}
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">{section.title}</h1>
        {section.body && <p className="mt-4 whitespace-pre-line text-ink-700">{section.body}</p>}
        {section.body2 && <p className="mt-4 whitespace-pre-line text-ink-700">{section.body2}</p>}
        <ButtonGroup section={section} align={section.align} />
      </div>
    </section>
  )
}

function SpacerSection({ section }: { section: BuilderSection }) {
  return <div style={{ height: section.height ?? 40 }} aria-hidden />
}

const RENDERERS: Record<BuilderSection['type'], SectionComponent> = {
  hero: HeroSection,
  categories: CategoriesSection,
  featured_products: FeaturedProductsSection,
  recent_work: RecentWorkSection,
  testimonials: TestimonialsSection,
  trust_strip: TrustStrip,
  text_image: TextImageSection,
  icon_cards: IconCardsSection,
  quote_form: QuoteFormSection,
  contact_info: ContactInfoSection,
  cta: CtaSection,
  rich_text: RichTextSection,
  faq: FaqSection,
  spacer: SpacerSection,
}

export function SectionRenderer({ section }: { section: BuilderSection }) {
  const Component = RENDERERS[section.type]
  if (!Component) return null
  return <Component section={section} />
}

export function SectionStack({ sections }: { sections: BuilderSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </>
  )
}