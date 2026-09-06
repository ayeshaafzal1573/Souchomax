import { Link } from 'react-router-dom'
import { CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL } from '@/lib/config'

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { to: '/shop/apparel', label: 'Custom Apparel' },
      { to: '/shop/business-printing', label: 'Business Printing' },
      { to: '/shop/promotional-products', label: 'Promotional Products' },
      { to: '/shop/signs-banners', label: 'Signs & Banners' },
      { to: '/shop/embroidery', label: 'Embroidery' },
    ],
  },
  {
    title: 'Services',
    links: [
      { to: '/branding-design', label: 'Branding & Design' },
      { to: '/web-marketing', label: 'Web & Digital Marketing' },
      { to: '/portfolio', label: 'Portfolio' },
      { to: '/bulk-orders', label: 'Bulk & Corporate Orders' },
      { to: '/shop/bundles', label: 'Bundles & Packages' },
      { to: '/compare', label: 'Compare Products' },
      { to: '/contact', label: 'Request a Quote' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About Sochmax' },
      { to: '/faqs', label: 'FAQs' },
      { to: '/artwork-guidelines', label: 'Artwork Guidelines' },
      { to: '/terms', label: 'Terms & Conditions' },
      { to: '/privacy', label: 'Privacy Policy' },
      { to: '/shipping-returns', label: 'Shipping & Returns' },
    ],
  },
]

const POPULAR_PAGES = [
  { to: '/custom-t-shirt-printing-toronto', label: 'Custom T-Shirt Printing Toronto' },
  { to: '/printing-services-toronto', label: 'Printing Services Toronto' },
  { to: '/promotional-products-toronto', label: 'Promotional Products Toronto' },
  { to: '/web-design-toronto', label: 'Web Design Toronto' },
  { to: '/seo-services-toronto', label: 'SEO Services Toronto' },
]

const SOCIALS = [
  {
    label: 'Facebook',
    href: FACEBOOK_URL,
    path: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12',
  },
  {
    label: 'X',
    href: 'https://x.com',
    path: 'M18.9 3H21l-6.55 7.49L22.2 21h-6.4l-5-6.53L4.9 21H2.8l7.01-8.01L2 3h6.56l4.53 5.98zm-1.12 16.17h1.16L7.28 4.75H6.03z',
  },
  {
    label: 'Instagram',
    href: INSTAGRAM_URL,
    path: 'M12 2.2c3.2 0 3.6 0 4.85.07 3.25.15 4.77 1.7 4.92 4.92.06 1.25.07 1.62.07 4.81 0 3.2 0 3.56-.07 4.81-.15 3.2-1.66 4.77-4.92 4.92-1.25.06-1.6.07-4.85.07-3.2 0-3.6 0-4.85-.07-3.26-.15-4.77-1.72-4.92-4.92C2.14 15.6 2.13 15.2 2.13 12c0-3.2 0-3.56.07-4.81C2.35 4 3.87 2.42 7.13 2.27 8.38 2.2 8.78 2.2 12 2.2M12 0C8.74 0 8.33 0 7.05.07c-4.35.2-6.78 2.62-6.98 6.98C0 8.33 0 8.74 0 12s0 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 24 8.74 24 12 24s3.67 0 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.07-1.28.07-1.69.07-4.95s0-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67 0 15.26 0 12 0m0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84m0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4m6.4-10.4a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44',
  },
]

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 pt-14 text-center sm:px-6 lg:px-8">
        <img src="/logo.png" alt="Sochmax Kreative" className="h-24 w-auto rounded-2xl bg-white p-2" />
        <div className="flex gap-3">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-brand-500 hover:text-brand-200"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d={s.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-200">{col.title}</h3>
            <ul className="space-y-2">
              {col.links.map((link, i) => (
                <li key={`${link.to}-${i}`}>
                  <Link to={link.to} className="text-sm hover:text-brand-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-200">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="tel:+16472416156" className="hover:text-brand-200">
                (647) 241-6156
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-200">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>Toronto, Ontario, Canada</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-4 text-xs text-white/50 sm:px-6 lg:px-8">
          <span className="font-medium uppercase tracking-wide text-white/40">Popular:</span>
          {POPULAR_PAGES.map((p) => (
            <Link key={p.to} to={p.to} className="hover:text-brand-200">
              {p.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Sochmax Kreative. All rights reserved.</p>
          <div className="flex items-center gap-3 text-white/50">
            <span className="rounded border border-white/20 px-2 py-1 text-[10px] font-semibold tracking-wide">VISA</span>
            <span className="rounded border border-white/20 px-2 py-1 text-[10px] font-semibold tracking-wide">MASTERCARD</span>
            <span className="rounded border border-white/20 px-2 py-1 text-[10px] font-semibold tracking-wide">AMEX</span>
            <span className="rounded border border-white/20 px-2 py-1 text-[10px] font-semibold tracking-wide">PAYPAL</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
