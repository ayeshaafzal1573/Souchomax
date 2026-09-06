import { SeoLandingPage } from '@/components/SeoLandingPage'

export default function CustomTShirtPrintingToronto() {
  return (
    <SeoLandingPage
      metaTitle="Custom T-Shirt Printing Toronto | Sochmax Kreative"
      metaDescription="Custom t-shirt printing in Toronto for businesses, teams, and events. Bulk pricing, fast turnaround, and an online design tool — order online or request a quote."
      eyebrow="Custom T-Shirt Printing Toronto"
      heading="Custom T-Shirts Printed Right Here In Toronto."
      intro="Whether you need a handful of shirts for a small team or a few hundred for a company event, Sochmax Kreative handles custom t-shirt printing in-house — from artwork upload to finished apparel, all produced locally in Toronto."
      image="/shirt.png"
      benefits={[
        { title: 'Bulk Pricing', desc: 'Pricing drops automatically as your quantity goes up — see it update live as you order.' },
        { title: 'Upload & Preview', desc: 'Upload your logo, position it on the shirt, and see a live preview before you order.' },
        { title: 'Fast Local Turnaround', desc: "Produced here in Toronto, so there's no cross-border shipping delay on your order." },
      ]}
      ctaLabel="Shop Custom T-Shirts"
      ctaTo="/shop/apparel"
      ctaHeading="Ready To Print Your Design?"
      ctaText="Upload your artwork and get a live preview, or tell us what you need and we'll quote it."
      faqs={[
        {
          q: 'What is the minimum order for custom t-shirts?',
          a: 'There is no strict minimum — order a single shirt or a bulk batch. Pricing per shirt drops at higher quantities.',
        },
        {
          q: 'Do you print in Toronto or ship in from elsewhere?',
          a: 'Printing is done locally, which keeps turnaround times short and avoids cross-border shipping delays.',
        },
        {
          q: 'Can I see what my design looks like before ordering?',
          a: "Yes — our online customizer lets you upload your artwork and position it on the shirt so you can preview it before adding to cart.",
        },
      ]}
    />
  )
}
