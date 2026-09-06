import { Eyebrow } from '@/components/Eyebrow'
import { ServiceCta } from '@/components/ServiceCta'

const WORK = [
  { image: '/banner-home.png', category: 'Apparel & Merch', title: 'Branded Merchandise Set' },
  { image: '/why-souchomax.png', category: 'Signage & Print', title: 'In-House Print Production' },
  { image: '/banner-2.png', category: 'Apparel & Accessories', title: 'Branded Apparel & Accessories' },
]

export default function Portfolio() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-cream-100">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
          <Eyebrow>Our Work</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink-900 sm:text-5xl">Portfolio</h1>
          <p className="mx-auto mt-5 max-w-xl text-ink-700/80">
            A look at the kind of branded apparel, print, and promotional work we produce. We're building
            out real client case studies here — in the meantime, tell us about your project and we'll show
            you examples relevant to it.
          </p>
        </div>
      </section>

      {/* Work grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {WORK.map((item) => (
            <div key={item.image} className="group overflow-hidden rounded-2xl border border-ink-900/10">
              <div className="aspect-[4/3] overflow-hidden bg-ink-900/5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-600">{item.category}</p>
                <p className="mt-1 font-display font-semibold text-ink-900">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServiceCta
        heading="Have A Project In Mind?"
        text="Tell us what you're working on and we'll put together options based on similar work."
      />
    </div>
  )
}
