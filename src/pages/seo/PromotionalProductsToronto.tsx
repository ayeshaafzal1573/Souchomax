import { SeoLandingPage } from '@/components/SeoLandingPage'

export default function PromotionalProductsToronto() {
  return (
    <SeoLandingPage
      metaTitle="Promotional Products Toronto | Sochmax Kreative"
      metaDescription="Branded mugs, tote bags, pens, and corporate gifts — promotional products in Toronto with your logo, bulk pricing, and fast turnaround."
      eyebrow="Promotional Products Toronto"
      heading="Branded Merchandise That Keeps Your Name In Hand."
      intro="Mugs, tote bags, pens, and corporate gifts printed with your logo — Sochmax Kreative supplies Toronto businesses with promotional products for trade shows, client gifts, and everyday brand visibility."
      image="/promp.png"
      benefits={[
        { title: 'Corporate Gift Ready', desc: 'Client gifts, staff appreciation, and trade show giveaways that look professional, not generic.' },
        { title: 'Bulk Order Discounts', desc: 'The more you order, the lower your per-unit cost — see pricing update as you increase quantity.' },
        { title: 'Local Turnaround', desc: 'Produced and shipped from Toronto, so you avoid long cross-border delivery times.' },
      ]}
      ctaLabel="Shop Promotional Products"
      ctaTo="/shop/promotional-products"
      ctaHeading="Need Branded Merchandise?"
      ctaText="Tell us what you're planning — a trade show, a client gift, or a company giveaway — and we'll help you pick the right product."
      faqs={[
        {
          q: 'What promotional products can you print?',
          a: 'Mugs, tumblers, bottles, pens, tote bags, and other corporate gift items — all printed or embroidered with your logo.',
        },
        {
          q: 'Is there a minimum order quantity?',
          a: 'No strict minimum, though pricing improves significantly at bulk quantities — useful for trade shows and giveaways.',
        },
        {
          q: 'How fast can I get promotional products for an event?',
          a: 'Turnaround depends on the product and quantity — each product page shows a typical turnaround, and rush options are available on request.',
        },
      ]}
    />
  )
}
