import { Link } from 'react-router-dom'
import { Eyebrow } from '@/components/Eyebrow'
import { ServiceCta } from '@/components/ServiceCta'

const SERVICES = [
  { icon: '💻', title: 'Website Design', desc: 'A fast, mobile-friendly website that matches your printed brand — built to actually bring in customers.' },
  { icon: '🔍', title: 'SEO', desc: 'Show up when local customers search for what you do — on-page optimization, listings, and ongoing tracking.' },
  { icon: '📱', title: 'Social & Digital Marketing', desc: 'Content and campaigns across social media that keep your brand visible between orders.' },
  { icon: '🔧', title: 'Ongoing Maintenance', desc: 'Updates, fixes, and small changes handled for you, so your site stays current without the back-and-forth.' },
]

const STEPS = [
  { step: '01', title: 'Discuss Goals', desc: 'We start with a conversation about your business, timeline, and budget.' },
  { step: '02', title: 'Plan & Design', desc: 'You get a clear plan and pricing before any work starts — no surprises.' },
  { step: '03', title: 'Launch & Grow', desc: 'We build it, launch it, and stay on to help it grow.' },
]

export default function WebMarketing() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Web & Digital Marketing</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-ink-900 sm:text-5xl">
              Your Brand, Online Too.
            </h1>
            <p className="mt-5 max-w-lg text-ink-700/80">
              Your brand doesn't stop at print. We build and support the websites and digital presence that
              back up everything we produce in-house — so your online identity matches your printed one.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
            >
              Request a Quote →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {SERVICES.map((s) => (
              <div key={s.title} className="rounded-2xl bg-ink-900 p-5 text-white">
                <span className="text-2xl" aria-hidden>
                  {s.icon}
                </span>
                <p className="mt-3 text-sm font-semibold">{s.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services detail */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Eyebrow>Services</Eyebrow>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
          Everything Your Online Presence Needs.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl bg-cream-50 p-6">
              <span className="text-3xl" aria-hidden>
                {s.icon}
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-ink-900">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-700/80">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream-100 py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>How It Works</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            Simple, Transparent Process.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.step} className="text-center">
                <span className="font-display text-3xl font-bold text-brand-500/40">{s.step}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-ink-900">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-700/80">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceCta
        heading="Ready To Take Your Brand Online?"
        text="Tell us about your business and goals, and we'll follow up with a plan and pricing."
      />
    </div>
  )
}
