import { SeoLandingPage } from '@/components/SeoLandingPage'

export default function TradeShowBannersToronto() {
  return (
    <SeoLandingPage
      metaTitle="Trade Show Banners & Displays Toronto | Sochmax Kreative"
      metaDescription="Roll-up banners, vinyl banners, backdrops, flyers and branded apparel for Toronto trade shows and events. One team, bulk pricing, free file check. Get a quote."
      eyebrow="Trade Show Packages"
      heading="Trade Show Banners, Displays & Branded Gear In Toronto."
      intro="Walking into a trade show with banners from one supplier, flyers from another and staff shirts from a third is how deadlines slip. Sochmax Kreative produces your roll-up and vinyl banners, backdrops, printed handouts and branded apparel together, so everything arrives matching and ready for your booth."
      image="/signs-and-banner.png"
      benefits={[
        { title: 'Displays That Set Up Fast', desc: 'Roll-up banners and backdrops for booths, retail floors and event spaces — portable and quick to put up.' },
        { title: 'Matching Print And Apparel', desc: 'Flyers, brochures, business cards, staff shirts and giveaways produced together so your brand looks consistent.' },
        { title: 'Free File Check + Design Help', desc: 'Every order gets a free basic file check, and our design team can build print-ready artwork if you need it.' },
      ]}
      ctaLabel="Browse Signs & Banners"
      ctaTo="/shop/signs-banners"
      ctaHeading="Planning A Booth Or Event?"
      ctaText="Tell us the event, your quantities and your deadline, and we'll send options and bulk pricing."
      faqs={[
        {
          q: 'What can I order for a trade show?',
          a: 'Roll-up banners, vinyl banners, backdrops, posters, flyers and brochures, business cards, branded staff apparel and promotional giveaways — all from one team.',
        },
        {
          q: 'Can you design my banner artwork?',
          a: 'Yes. Our in-house design team can create print-ready artwork from your logo or idea, and every order gets a free basic file check.',
        },
        {
          q: 'Do you offer bulk pricing for event orders?',
          a: 'Yes — pricing improves at higher quantities. Include your event date and target quantities in the quote form for an accurate estimate.',
        },
      ]}
    />
  )
}
