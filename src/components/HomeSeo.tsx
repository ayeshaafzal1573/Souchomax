import { Link } from 'react-router-dom'
import { FaqAccordion, type FaqItem } from '@/components/FaqAccordion'
import { Eyebrow } from '@/components/Eyebrow'
import { usePageMeta } from '@/hooks/usePageMeta'
import { GENERAL_FAQS } from '@/pages/Faqs'
import { SERVICE_AREA_CITIES } from '@/lib/config'
import { faqLd } from '@/lib/seo'

/** Keyword-rich homepage H1. The brand tagline stays on the line above it. */
export const HOME_TAGLINE = 'Print It. Brand It. Grow It.'
export const HOME_H1 = 'Custom Printing, Apparel & Promotional Products in Toronto'

const link = 'font-medium text-brand-600 hover:underline'

/** ~300-word intro that names the services, who we serve and where. Sits under the hero. */
export function HomeIntro() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Eyebrow>Toronto Custom Printing</Eyebrow>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
          One Toronto Team For Print, Apparel &amp; Branding
        </h2>
        <div className="mt-8 space-y-4 text-ink-700/90">
          <p>
            Sochmax Kreative is a Toronto custom printing and apparel shop that works with businesses, teams, schools,
            organizations and event organizers across Toronto and the GTA. Instead of juggling several suppliers, you
            can order everything from one team: custom{' '}
            <Link to="/shop/apparel" className={link}>t-shirts, hoodies, polos and caps</Link>,{' '}
            <Link to="/shop/embroidery" className={link}>embroidered uniforms</Link>,{' '}
            <Link to="/shop/business-printing" className={link}>business cards, flyers and brochures</Link>,{' '}
            <Link to="/shop/signs-banners" className={link}>roll-up banners, vinyl banners and lawn signs</Link>, and{' '}
            <Link to="/shop/promotional-products" className={link}>promotional products</Link> such as mugs, tote bags
            and pens.
          </p>
          <p>
            Our focus is business and bulk orders: staff uniforms, trade show and event materials, team apparel and
            corporate merchandise. Pricing improves at higher quantities, and you deal with one point of contact from
            quote to delivery. See our{' '}
            <Link to="/bulk-orders" className={link}>bulk and corporate orders</Link> page for how it works.
          </p>
          <p>
            Ordering is simple. Pick a product, upload your logo or artwork, preview a digital mockup and approve it,
            or send us a request through the{' '}
            <Link to="/contact" className={link}>quote form</Link>. We give every order a free basic file check, and if
            you do not have print-ready artwork yet, our in-house design team can create your logo and files through{' '}
            <Link to="/branding-design" className={link}>branding and design</Link>. Standard orders ship within 3–7
            business days after artwork approval, and local pickup is available.
          </p>
          <p>
            Your brand does not stop at print. We also build the websites and digital marketing that sit alongside your
            printed products, so your online presence matches what customers hold in their hands. Browse the{' '}
            <Link to="/shop" className={link}>full shop</Link> or tell us about your project and we will send options
            and pricing.
          </p>
        </div>
      </div>
    </section>
  )
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: 'What do you print and make?',
    a: 'Custom apparel (t-shirts, hoodies, polos, caps), embroidered uniforms, business cards, flyers and brochures, roll-up and vinyl banners, lawn signs, promotional products, plus logo and brand design and web design.',
  },
  ...GENERAL_FAQS,
  {
    q: 'Where do you serve?',
    a: 'We are based in Toronto and serve businesses, teams and events across the Greater Toronto Area, with local pickup available. We also ship orders; see our Shipping & Returns page for details.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Use the quote form on our Contact page and upload your artwork or describe your idea. Include your target quantity so we can send options and bulk pricing.',
  },
]

/** FAQ + service-area line for the homepage, with FAQPage structured data. */
export function HomeFaq() {
  usePageMeta(null, null, { jsonLd: faqLd(HOME_FAQS) })
  return (
    <section className="bg-cream-100 py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center font-display text-2xl font-bold text-ink-900 sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={HOME_FAQS} />
        <p className="mt-8 text-center text-sm text-ink-700">
          <strong className="font-semibold text-ink-900">Service area:</strong> Toronto and the Greater Toronto Area
          {SERVICE_AREA_CITIES.length > 0 && <> — including {SERVICE_AREA_CITIES.join(', ')}</>}.
        </p>
      </div>
    </section>
  )
}
