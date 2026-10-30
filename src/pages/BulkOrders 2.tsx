import { Eyebrow } from '@/components/Eyebrow'
import { QuoteForm } from '@/components/QuoteForm'

const AUDIENCES = [
  { icon: '🏢', title: 'Businesses', desc: 'Uniforms, corporate gifts, and branded merchandise for your team or clients.' },
  { icon: '🏫', title: 'Schools', desc: 'Spirit wear, staff apparel, and event merchandise for the whole school.' },
  { icon: '🏛️', title: 'Organizations', desc: 'Consistent branded materials for chapters, teams, and member events.' },
  { icon: '🎉', title: 'Events', desc: 'Matching apparel and signage for conferences, fundraisers, and large gatherings.' },
]

const BENEFITS = [
  'Tiered pricing that drops as your quantity goes up',
  'One point of contact from quote to delivery',
  'Consistent quality and color-matching across every unit',
  'Support for mixed sizes, colors, and print locations in one order',
]

export default function BulkOrders() {
  return (
    <div>
      <section className="bg-cream-100">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
          <Eyebrow>Bulk & Corporate Orders</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink-900 sm:text-5xl">
            Big Orders, Handled Right.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-ink-700/80">
            Whether you're outfitting a whole company, a school, or a one-day event, we make it easy to get
            consistent, branded products at pricing that scales with your quantity.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a) => (
            <div key={a.title} className="rounded-2xl bg-cream-50 p-6 text-center">
              <span className="text-3xl" aria-hidden>{a.icon}</span>
              <h3 className="mt-3 font-display text-base font-bold text-ink-900">{a.title}</h3>
              <p className="mt-1 text-sm text-ink-700/80">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink-900 py-16 text-white lg:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Why Order In Bulk With Sochmax</h2>
            <ul className="mt-6 space-y-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-white/70">
                  <span className="mt-0.5 text-brand-200" aria-hidden>✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/60">
              Tell us your quantity, sizes, and timeline on the form — we'll follow up with pricing that
              reflects your order size.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <QuoteForm />
          </div>
        </div>
      </section>
    </div>
  )
}
