import { StaticPage } from '@/components/StaticPage'

const FAQS = [
  {
    q: 'What file formats do you accept for artwork?',
    a: 'Vector files (AI, EPS, PDF, SVG) print best. High-resolution PNG/JPG (300 DPI at print size) also work.',
  },
  {
    q: 'How long does production take?',
    a: 'Most orders ship within 3–7 business days after artwork approval. Rush options are available on request.',
  },
  {
    q: "What if I don't have a design ready?",
    a: 'Our design team can build one for you — see the Design Services page or mention it on the quote form.',
  },
  {
    q: 'Do you offer bulk discounts?',
    a: 'Yes, pricing improves at higher quantities. Add your target quantity to the quote form for an accurate estimate.',
  },
]

export default function Faqs() {
  return (
    <StaticPage title="Frequently Asked Questions">
      {FAQS.map((item) => (
        <div key={item.q}>
          <h2>{item.q}</h2>
          <p>{item.a}</p>
        </div>
      ))}
    </StaticPage>
  )
}
