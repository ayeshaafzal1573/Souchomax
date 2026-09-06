import { SeoLandingPage } from '@/components/SeoLandingPage'

export default function SeoServicesToronto() {
  return (
    <SeoLandingPage
      metaTitle="SEO Services Toronto | Sochmax Kreative"
      metaDescription="SEO services for Toronto businesses — get found by local customers searching for what you do. Part of Sochmax Kreative's web and digital marketing services."
      eyebrow="SEO Services Toronto"
      heading="Get Found By Customers Searching For What You Do."
      intro="A great website doesn't help much if customers can't find it. Sochmax Kreative's SEO services help Toronto businesses show up when local customers search for their products and services — on-page optimization, listings, and ongoing tracking."
      image="/banner-2.png"
      benefits={[
        { title: 'Local Search Focus', desc: 'Optimized for the searches Toronto customers actually use to find businesses like yours.' },
        { title: 'On-Page Optimization', desc: 'Page titles, descriptions, and content structured the way search engines expect.' },
        { title: 'Ongoing Tracking', desc: "We monitor performance over time and adjust — SEO isn't a one-time setup." },
      ]}
      ctaLabel="See Web & Marketing Services"
      ctaTo="/web-marketing"
      ctaHeading="Want To Show Up In Local Search?"
      ctaText="Tell us about your business and we'll follow up with an SEO plan and pricing."
      faqs={[
        {
          q: 'How long does SEO take to show results?',
          a: "SEO is a gradual process — most businesses start seeing meaningful movement over a few months, not overnight.",
        },
        {
          q: 'Is SEO included with a new website?',
          a: 'Basic on-page SEO is part of every website we build; ongoing SEO services are available as an add-on for continued growth.',
        },
        {
          q: 'Do you work with businesses outside Toronto?',
          a: 'Toronto businesses are our focus, but we work with clients more broadly across Canada as well.',
        },
      ]}
    />
  )
}
