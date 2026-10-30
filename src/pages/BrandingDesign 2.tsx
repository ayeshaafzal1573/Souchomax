import { Link } from 'react-router-dom'
import { Eyebrow } from '@/components/Eyebrow'
import { ServiceCta } from '@/components/ServiceCta'

const OFFERINGS = [
  {
    icon: '🎯',
    title: 'Logo Design',
    desc: 'A custom logo designed from scratch — or vectorized and cleaned up from an existing file — so it prints sharp on everything from a shirt to a sign.',
  },
  {
    icon: '🎨',
    title: 'Graphic Design',
    desc: 'Layouts for print, apparel, and digital use — flyers, brochures, social graphics, packaging, and anything else that needs to look like it belongs to your brand.',
  },
  {
    icon: '📐',
    title: 'Brand Identity',
    desc: 'Colors, fonts, and usage guidelines documented in one place, so every product you order — and everyone who designs for you — stays consistent.',
  },
]

export default function BrandingDesign() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Branding & Design</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-ink-900 sm:text-5xl">
              Build A Brand People Remember.
            </h1>
            <p className="mt-5 max-w-lg text-ink-700/80">
              A strong brand needs more than a logo. Our in-house design team builds the identity that shows
              up consistently across your apparel, print materials, signage, and promotional products — from
              a first logo to a full brand refresh.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
            >
              Request Design Help →
            </Link>
          </div>
          <img src="/banner-2.png" alt="Sochmax Kreative branded merchandise" className="w-full rounded-2xl" />
        </div>
      </section>

      {/* What we offer */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Eyebrow>What We Offer</Eyebrow>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
          From First Sketch To Final Files.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {OFFERINGS.map((o) => (
            <div key={o.title} className="rounded-2xl bg-cream-50 p-6">
              <span className="text-3xl" aria-hidden>
                {o.icon}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{o.title}</h3>
              <p className="mt-2 text-sm text-ink-700/80">{o.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Already have artwork */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <img src="/business-card.png" alt="Sochmax Kreative branded business cards" className="w-full rounded-2xl" />
          <div>
            <h2 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">Already Have Artwork?</h2>
            <p className="mt-3 text-ink-700/80">
              Every print order gets a free basic file check — resolution, bleed, and color mode — so there
              are no surprises once it's in production. Don't have print-ready files yet? We can create them
              for you.
            </p>
            <Link to="/contact" className="mt-5 inline-block font-medium text-brand-600 hover:underline">
              Upload your design or describe what you need →
            </Link>
          </div>
        </div>
      </section>

      <ServiceCta
        heading="Ready To Build Your Brand?"
        text="Tell us where you're starting from — a blank page or an existing logo — and we'll put together options and pricing."
      />
    </div>
  )
}
