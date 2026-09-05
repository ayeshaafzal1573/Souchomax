import { Link } from 'react-router-dom'
import { StaticPage } from '@/components/StaticPage'

export default function DesignServices() {
  return (
    <StaticPage title="Design Services">
      <p>
        Don't have print-ready artwork? Our in-house design team can create it for you — from logo
        touch-ups to full layouts for apparel, business cards, banners, and promo items.
      </p>
      <h2>What's included</h2>
      <ul>
        <li>Free basic file checks (resolution, bleed, color mode) on every order</li>
        <li>Custom logo vectorization</li>
        <li>Full layout design for print and apparel</li>
        <li>Unlimited revisions on paid design packages</li>
      </ul>
      <h2>Get started</h2>
      <p>
        Upload your design (or describe what you need) on the quote form and our team will follow up
        with options and pricing.
      </p>
      <Link to="/contact" className="font-medium text-brand-600 hover:underline">
        Request Design Help →
      </Link>
    </StaticPage>
  )
}
