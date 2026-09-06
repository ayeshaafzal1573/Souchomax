import { StaticPage } from '@/components/StaticPage'
import { FaqAccordion, type FaqItem } from '@/components/FaqAccordion'

export const GENERAL_FAQS: FaqItem[] = [
  {
    q: 'What file formats do you accept for artwork?',
    a: 'Vector files (AI, EPS, PDF, SVG) print best. High-resolution PNG/JPG (300 DPI at print size) also work — see our Artwork Guidelines page for details.',
  },
  {
    q: 'How long does production take?',
    a: 'Most orders ship within 3–7 business days after artwork approval. Rush options are available on request, and each product page shows its typical turnaround.',
  },
  {
    q: "What if I don't have a design ready?",
    a: 'Our design team can build one for you — see the Branding & Design page or mention it on the quote form.',
  },
  {
    q: 'Do you offer bulk discounts?',
    a: 'Yes, pricing improves at higher quantities. Add your target quantity to the quote form for an accurate estimate, or see our Bulk & Corporate Orders page.',
  },
]

export default function Faqs() {
  return (
    <StaticPage title="Frequently Asked Questions">
      <FaqAccordion items={GENERAL_FAQS} />
    </StaticPage>
  )
}
