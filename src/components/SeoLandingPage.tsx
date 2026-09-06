import { Link } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta'
import { Eyebrow } from '@/components/Eyebrow'
import { FaqAccordion, type FaqItem } from '@/components/FaqAccordion'
import { ServiceCta } from '@/components/ServiceCta'

export interface SeoLandingPageProps {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  heading: string
  intro: string
  image: string
  benefits: { title: string; desc: string }[]
  ctaLabel: string
  ctaTo: string
  faqs: FaqItem[]
  ctaHeading: string
  ctaText: string
}

export function SeoLandingPage({
  metaTitle,
  metaDescription,
  eyebrow,
  heading,
  intro,
  image,
  benefits,
  ctaLabel,
  ctaTo,
  faqs,
  ctaHeading,
  ctaText,
}: SeoLandingPageProps) {
  usePageMeta(metaTitle, metaDescription)

  return (
    <div>
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-ink-900 sm:text-5xl">{heading}</h1>
            <p className="mt-5 max-w-lg text-ink-700/80">{intro}</p>
            <Link
              to={ctaTo}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
            >
              {ctaLabel} →
            </Link>
          </div>
          <img src={image} alt={heading} className="w-full rounded-2xl" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Eyebrow>Why Sochmax</Eyebrow>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
          Local, Reliable, Toronto-Based.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl bg-cream-50 p-6">
              <h3 className="font-display text-lg font-bold text-ink-900">{b.title}</h3>
              <p className="mt-2 text-sm text-ink-700/80">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream-100 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-center font-display text-2xl font-bold text-ink-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <ServiceCta heading={ctaHeading} text={ctaText} />
    </div>
  )
}
