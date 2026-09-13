import { Link } from 'react-router-dom'
import { QuoteForm } from '@/components/QuoteForm'
import { Eyebrow } from '@/components/Eyebrow'
import { ProductCard } from '@/components/ProductCard'
import { Testimonials } from '@/components/Testimonials'
import { useProducts } from '@/hooks/useProducts'

const TRUST_LINE = ['Serving Toronto & GTA', 'Bulk Pricing', 'Design Support', 'Custom Orders']

const CATEGORIES = [
  {
    name: 'Custom Apparel',
    desc: 'T-Shirts, Hoodies, Polos, Caps',
    image: '/shirt.png',
    to: '/shop/apparel',
    cta: 'View Products',
  },
  {
    name: 'Business Printing',
    desc: 'Business Cards, Flyers, Brochures, Certificates',
    image: '/business-card.png',
    to: '/shop/business-printing',
    cta: 'View Products',
  },
  {
    name: 'Promotional Products',
    desc: 'Mugs, Tumblers, Pens, Gifts',
    image: '/promp.png',
    to: '/shop/promotional-products',
    cta: 'View Products',
  },
  {
    name: 'Signs & Banners',
    desc: 'Roll-Up Banners, Vinyl Banners, Lawn Signs',
    image: '/signs-and-banner.png',
    to: '/shop/signs-banners',
    cta: 'View Products',
  },
  {
    name: 'Embroidery',
    desc: 'Caps, Towels, Uniforms, Polos',
    image: '/studio-cap.png',
    to: '/shop/embroidery',
    cta: 'View Products',
  },
  {
    name: 'Branding & Design',
    desc: 'Logos, Graphics, Brand Identity',
    image: '/brand-and-graphics.jpeg',
    to: '/branding-design',
    cta: 'Explore',
  },
]

const CUSTOM_STEPS = [
  { icon: '🛍️', title: 'Choose Your Product', desc: 'Select the item, colour, size and quantity.' },
  { icon: '📤', title: 'Upload Your Design', desc: 'Upload your logo, artwork or design.' },
  { icon: '👁️', title: 'Preview Your Product', desc: 'Position the design and view a digital mockup.' },
  { icon: '✅', title: 'Approve & Order', desc: 'Confirm the design, pricing and checkout.' },
]

const RECENT_WORK = [
  { image: '/banner-home.png', category: 'Apparel & Merch', title: 'Branded Merchandise Set' },
  { image: '/why-souchomax.png', category: 'Signage & Print', title: 'In-House Print Production' },
  { image: '/banner-2.png', category: 'Apparel & Accessories', title: 'Branded Apparel & Accessories' },
]

const TRUST_STRIP = [
  'Toronto & GTA Service',
  'Secure Payments',
  'Bulk Pricing',
  'Professional Design Support',
  'Local Pickup',
]

export default function Home() {
  const { products: featured } = useProducts({ featuredOnly: true })

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-ink-900">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-24">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Print It. Brand It. Grow It.
            </h1>
            <p className="mt-5 max-w-md text-white/70">
              Custom apparel, printing, promotional products, signage and branding solutions for businesses,
              organizations and events across Toronto and the GTA.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
              >
                Shop Products →
              </Link>
              <Link
                to="/shop?customizable=1"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-brand-500 hover:text-brand-200"
              >
                Upload Your Design
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-brand-500 hover:text-brand-200"
              >
                Request a Quote
              </Link>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-wide text-white/50">
              {TRUST_LINE.map((item, i) => (
                <span key={item} className="flex items-center gap-2.5">
                  {i > 0 && <span aria-hidden>•</span>}
                  {item}
                </span>
              ))}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-white p-6">
              <img src="/studio-black-tshirt.png" alt="Sochmax Kreative custom printed t-shirt" className="h-full w-full object-contain" />
            </div>
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-ink-900 ring-1 ring-white/10">
              <img src="/signs-and-banner.png" alt="Sochmax Kreative roll-up banner and sign" className="h-full w-full object-contain" />
            </div>
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-cream-100 p-5">
              <img src="/promp.png" alt="Sochmax Kreative branded mugs, tote and promotional products" className="h-full w-full object-contain" />
            </div>
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-white p-6">
              <img src="/premium-business-card.png" alt="Sochmax Kreative business cards" className="h-full w-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Six main categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Eyebrow>What We Do</Eyebrow>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-brand-600 sm:text-4xl">
          Everything Your Brand Needs
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={cat.to}
              className="group flex flex-col overflow-hidden rounded-2xl border border-ink-900/5 bg-cream-50 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-white">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-2/3 w-2/3 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1 p-5">
                <h3 className="font-display text-lg font-bold text-ink-900">{cat.name}</h3>
                <p className="text-sm text-ink-700/70">{cat.desc}</p>
                <span className="mt-3 text-sm font-semibold uppercase tracking-wide text-brand-600">
                  {cat.cta} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Create Your Custom Product */}
      <section className="bg-ink-900 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Custom Order Workflow</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold sm:text-4xl">
            Create Your Custom Product
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-white/60">
            From picking a product to holding the finished order, here's how easy it is to bring your design to
            life.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOM_STEPS.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-200">
                  Step {i + 1}
                </span>
                <span className="mt-3 block text-3xl" aria-hidden>
                  {step.icon}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-white/60">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/shop?customizable=1"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
            >
              Start Customizing →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products / Best Sellers */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Best Sellers</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            Featured Products
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-ink-700/80">
            Real products, starting prices — the items our customers order again and again.
          </p>
          {featured.length > 0 ? (
            <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {featured.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <p className="mt-12 text-center text-sm text-ink-700">
              Mark products "Featured" in the admin panel to show them here.
            </p>
          )}
          <div className="mt-8 text-center">
            <Link to="/shop" className="text-sm font-semibold text-brand-600 hover:underline">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Work */}
      <section className="bg-cream-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Recent Work</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            Real Projects, Real Results.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {RECENT_WORK.map((item) => (
              <div key={item.image} className="group overflow-hidden rounded-2xl border border-ink-900/10 bg-white">
                <div className="aspect-[4/3] overflow-hidden bg-ink-900/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-600">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display font-semibold text-ink-900">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/portfolio" className="text-sm font-semibold text-brand-600 hover:underline">
              View Full Portfolio →
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Customer Reviews</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            Trusted By Businesses Like Yours.
          </h2>
          <div className="mt-12">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="bg-ink-900">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 py-6 text-center text-xs font-semibold uppercase tracking-wide text-white/70 sm:px-6 lg:px-8">
          {TRUST_STRIP.map((item, i) => (
            <span key={item} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden className="text-brand-200">|</span>}
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* We build brand presence */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <img src="/banner-2.png" alt="Sochmax Kreative branded merchandise" className="w-full rounded-2xl" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">More Than Printing</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
              We Build Brand Presence.
            </h2>
            <p className="mt-5 text-ink-700/80">
              From custom apparel and business cards to signage, promotional products, and the website that
              represents you online, Sochmax Kreative helps businesses create a consistent, professional
              presence everywhere customers find them.
            </p>
            <p className="mt-4 text-ink-700/80">
              Whether you already have a finished design or need creative support, we make it simple to turn
              your ideas into high-quality printed products — and pair them with the web design and marketing
              that helps your brand grow.
            </p>
            <Link
              to="/branding-design"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
            >
              Explore Our Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Custom quote */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Custom Printing</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
              Have An Idea? Let&apos;s Bring It To Life.
            </h2>
            <p className="mt-5 text-ink-700/80">
              Upload your artwork or tell us what you need. From apparel and business cards to banners and
              promotional products, we&apos;ll help you find the right print solution.
            </p>
            <p className="mt-4 text-ink-700/80">
              Need help with the design too? Our creative team can take your idea from concept to print-ready
              artwork.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
            >
              Request A Quote →
            </Link>
          </div>
          <QuoteForm />
        </div>
      </section>
    </div>
  )
}
