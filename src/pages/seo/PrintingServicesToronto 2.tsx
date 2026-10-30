import { SeoLandingPage } from '@/components/SeoLandingPage'

export default function PrintingServicesToronto() {
  return (
    <SeoLandingPage
      metaTitle="Printing Services Toronto | Sochmax Kreative"
      metaDescription="Business cards, flyers, brochures, banners, and signage — printing services in Toronto with in-house production, bulk pricing, and design support."
      eyebrow="Printing Services Toronto"
      heading="One Toronto Print Shop For Everything Your Business Needs."
      intro="From business cards and flyers to large-format banners and signage, Sochmax Kreative is a Toronto-based print shop that handles your printing in-house — one vendor, consistent quality, and a real person to talk to about your order."
      image="/business-card.png"
      benefits={[
        { title: 'Everything Under One Roof', desc: 'Business printing, signage, apparel, and promo products — no juggling multiple vendors.' },
        { title: 'Free File Checks', desc: 'Every order gets a free basic check for resolution, bleed, and color mode before it prints.' },
        { title: 'Design Support Included', desc: "Don't have print-ready artwork? Our design team can build it for you." },
      ]}
      ctaLabel="Browse Business Printing"
      ctaTo="/shop/business-printing"
      ctaHeading="Have A Print Job In Mind?"
      ctaText="Tell us what you need — business cards, banners, or anything in between — and we'll quote it."
      faqs={[
        {
          q: 'What kinds of printing do you offer in Toronto?',
          a: 'Business cards, flyers, brochures, banners, signs, apparel, and promotional products — all produced in-house.',
        },
        {
          q: 'Can you help if I don’t have a design ready?',
          a: 'Yes. Our design team can build print-ready artwork from scratch, or clean up a logo you already have.',
        },
        {
          q: 'Do you offer bulk pricing for large print orders?',
          a: 'Yes — pricing improves at higher quantities. Add your target quantity to the quote form for an accurate estimate.',
        },
      ]}
    />
  )
}
