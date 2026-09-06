import { Link } from 'react-router-dom'
import { Eyebrow } from '@/components/Eyebrow'
import { ServiceCta } from '@/components/ServiceCta'

const PROMISES = [
  { icon: '⚡', title: 'Fast Turnaround', desc: 'Quick production without cutting corners — most orders move fast from proof to delivery.' },
  { icon: '🤝', title: 'Real People', desc: 'A real person to talk to about your order — no ticket queues, no chatbots.' },
  { icon: '📈', title: 'Bulk Pricing', desc: 'Pricing that scales with your business, from a single sample to a full corporate order.' },
]

const PILLARS = [
  { icon: '🛒', title: 'Shop', desc: 'Browse and order custom apparel, print, signage, and promo products online.' },
  { icon: '🎨', title: 'Create', desc: 'Upload your own design, or work with our team to build one from scratch.' },
  { icon: '📊', title: 'Grow', desc: 'Branding, web design, and marketing to help your business grow beyond print.' },
]

export default function About() {
  return (
    <div>
      {/* Hero banner */}
      <section className="relative overflow-hidden text-white">
        <img
          src="/why-souchomax.png"
          alt="Sochmax Kreative production floor and branded merchandise"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-900/70" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">Home / About Us</p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">About Us</h1>
        </div>
      </section>

      {/* Our story: image + dark card */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl sm:grid-cols-2">
          <img src="/banner-2.png" alt="Sochmax Kreative branded apparel and accessories" className="h-full w-full object-cover" />
          <div className="bg-ink-900 p-8 text-white sm:p-10">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Our Story</h2>
            <p className="mt-4 text-sm text-white/70">
              Sochmax Kreative started with a simple idea: businesses shouldn't need five different vendors
              for apparel, print, signage, and branding. We brought it all in-house — one team, one point of
              contact, consistent quality across every product you order.
            </p>
            <p className="mt-4 text-sm text-white/70">
              Today that means custom apparel, business printing, promotional products, and signage — plus
              the branding and web support to help you use them well.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating: text + image with CTA */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Why Sochmax</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
              Built For Businesses That Want It Done Right.
            </h2>
            <p className="mt-4 text-ink-700/80">
              From a first batch of t-shirts to a full corporate rebrand, we build products around your
              business — not the other way around.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-brand-700"
            >
              Shop Products →
            </Link>
          </div>
          <img src="/shirt.png" alt="Custom printed apparel" className="mx-auto w-full max-w-xs" />
        </div>
      </section>

      {/* Our promise */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Eyebrow>Our Promise</Eyebrow>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
          What You Can Count On.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {PROMISES.map((p) => (
            <div key={p.title} className="rounded-2xl bg-cream-50 p-6 text-center">
              <span className="text-3xl" aria-hidden>
                {p.icon}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-700/80">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our approach: image + overlapping quote card */}
      <section className="bg-cream-100 py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <img src="/business-card.png" alt="Sochmax Kreative branded business cards" className="ml-auto w-3/4 rounded-2xl sm:w-2/3" />
            <div className="relative mt-[-3rem] w-11/12 rounded-2xl bg-ink-900 p-6 text-white sm:absolute sm:bottom-6 sm:left-0 sm:mt-0 sm:w-1/2 sm:p-8">
              <h3 className="font-display text-lg font-bold text-brand-200">Our Approach</h3>
              <p className="mt-3 text-sm text-white/70">
                "Every order gets treated like it's the only one — checked for quality before it ships, not
                after a complaint comes in."
              </p>
              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-white/50">Sochmax Kreative Team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="bg-ink-900 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-brand-200">
            How We're Built
          </p>
          <h2 className="mt-3 text-center font-display text-3xl font-bold sm:text-4xl">
            Shop. Create. Grow.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.title} className="text-center">
                <span className="text-3xl" aria-hidden>
                  {p.icon}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-white/60">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceCta
        heading="Ready To Work Together?"
        text="Tell us about your business and what you need — we'll follow up with pricing and next steps."
      />
    </div>
  )
}
