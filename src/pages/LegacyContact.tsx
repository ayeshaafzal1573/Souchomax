import { QuoteForm } from '@/components/QuoteForm'
import { CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_E164 } from '@/lib/config'

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ink-900">Request a Quote</h1>
      <p className="mt-2 text-ink-700">
        Tell us about your project — apparel, embroidery, print, signage, or branding — and we'll follow
        up with pricing and next steps.
      </p>
      <div className="mt-8">
        <QuoteForm />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 text-sm text-ink-700 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-ink-900">Phone</p>
          <a href={`tel:${PHONE_E164}`} className="hover:text-brand-600">
            {PHONE_DISPLAY}
          </a>
        </div>
        <div>
          <p className="font-semibold text-ink-900">Email</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-600">
            {CONTACT_EMAIL}
          </a>
        </div>
        <div>
          <p className="font-semibold text-ink-900">Follow Us</p>
          <div className="flex gap-3">
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="hover:text-brand-600">
              Facebook
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-brand-600">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
