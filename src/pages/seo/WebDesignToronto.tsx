import { SeoLandingPage } from '@/components/SeoLandingPage'

export default function WebDesignToronto() {
  return (
    <SeoLandingPage
      metaTitle="Web Design Toronto | Sochmax Kreative"
      metaDescription="Web design for Toronto businesses that matches your printed brand — fast, mobile-friendly websites built and supported by Sochmax Kreative."
      eyebrow="Web Design Toronto"
      heading="A Website That Matches The Rest Of Your Brand."
      intro="Your printed materials say a lot about your business — your website should say the same thing. Sochmax Kreative designs and builds websites for Toronto businesses that carry the same branding as your apparel, cards, and signage."
      image="/why-souchomax.png"
      benefits={[
        { title: 'Built To Match Your Brand', desc: "Your website reflects the same identity as your printed materials — not a disconnected template." },
        { title: 'Mobile-Friendly By Default', desc: 'Every site is built to work well on phones, where most local customers will find you first.' },
        { title: 'Ongoing Support', desc: "Updates and small changes handled for you after launch — no need to learn a website builder." },
      ]}
      ctaLabel="See Web & Marketing Services"
      ctaTo="/web-marketing"
      ctaHeading="Ready For A Website That Matches Your Brand?"
      ctaText="Tell us about your business and goals, and we'll follow up with a plan and pricing."
      faqs={[
        {
          q: 'Do you only build websites for Toronto businesses?',
          a: 'Toronto businesses are our focus, but we work with clients more broadly across Canada as well.',
        },
        {
          q: 'Can you match my existing branding?',
          a: 'Yes — if you already have a logo and brand colors from your print materials, we build your site around them for consistency.',
        },
        {
          q: 'Do you offer ongoing website maintenance?',
          a: 'Yes, ongoing updates and small changes are available as part of our web and digital marketing services.',
        },
      ]}
    />
  )
}
