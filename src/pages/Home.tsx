import { Link } from 'react-router-dom'
import { QuoteForm } from '@/components/QuoteForm'
import { Eyebrow } from '@/components/Eyebrow'

const FEATURES = [
  { icon: '🏅', title: 'Premium Quality', desc: 'Professional print results' },
  { icon: '✏️', title: 'Easy Customization', desc: 'Upload your artwork' },
  { icon: '📦', title: 'Bulk Order Savings', desc: 'Made for growing businesses' },
  { icon: '🎨', title: 'Design Support', desc: 'Help when you need it' },
]

const SHOP_CATEGORIES = [
  { eyebrow: 'Shop', name: 'Custom Apparel', image: '/shirt.png', to: '/shop/apparel' },
  { eyebrow: 'Shop', name: 'Business Printing', image: '/business-card.png', to: '/shop/business-printing' },
  { eyebrow: 'Shop', name: 'Promotional Products', image: '/promp.png', to: '/shop/promotional-products' },
  { eyebrow: 'Shop', name: 'Signs & Banners', image: '/signs-and-banner.png', to: '/shop/signs-banners' },
]

const SERVICE_CATEGORIES = [
  {
    icon: '💻',
    name: 'Web & Digital Marketing',
    desc: 'Websites, SEO, and marketing support',
    to: '/web-marketing',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
  },
  {
    icon: '🎨',
    name: 'Branding & Graphic Design',
    desc: 'Logo design, graphic design, brand identity',
    to: '/branding-design',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800',
  },
]

const WHY_SOCHMAX = [
  { title: 'Premium Print Quality', desc: 'Sharp details, vibrant finishes and consistent quality across every order.' },
  { title: 'Built For Your Brand', desc: 'Choose the products, materials and finishes that match your business.' },
  { title: 'Made Your Way', desc: 'Upload your design, choose your options and create products around your brand.' },
]

const POPULAR_PRODUCTS = [
  { name: 'Custom T-Shirts', price: 10, image: '/custom-apperal.png', to: '/shop/apparel', cta: 'select' as const },
  { name: 'Premium Business Cards', price: 500, image: '/premium-business-card.png', to: '/shop/business-printing', cta: 'cart' as const },
  { name: 'Retractable Banners', price: 550, image: '/rectangle.png', to: '/shop/signs-banners', cta: 'cart' as const },
  { name: 'Promotional Mugs', price: 550, image: '/mugs.png', to: '/shop/promotional-products', cta: 'cart' as const },
]

const WHY_CHOOSE_US = [
  {
    title: 'Made to your specs',
    desc: 'Choose your products, sizes, finishes and quantities to match your exact needs.',
  },
  {
    title: 'Scales with your business',
    desc: 'From startup essentials to bulk promotional orders, we make branding simple.',
  },
  {
    title: 'Proofs before print',
    desc: 'Fast turnaround with online proofs before anything ever goes to production.',
  },
  {
    title: 'Consistent quality',
    desc: 'Professional materials, sharp finishes, and consistent results across every order.',
  },
]

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-6 lg:px-8 lg:py-24">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-bold leading-tight text-ink-900 sm:text-5xl">
              Print It. Brand It. Grow It.
            </h1>
            <p className="mt-5 max-w-md text-ink-700/80">
              Custom printing, branded apparel, signage, promotional products, web design and marketing — all
              in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
              >
                Shop Products →
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-ink-900 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-600"
              >
                Get A Quote
              </Link>
            </div>
          </div>
          <div>
            <img src="/banner-home.png" alt="Sochmax Kreative branded apparel and promo products" className="w-full rounded-2xl" />
          </div>
        </div>

        {/* Feature strip */}
        <div className="bg-ink-900">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 md:grid-cols-4 lg:px-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex items-center gap-3">
                <span className="text-xl" aria-hidden>
                  {f.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-200">{f.title}</p>
                  <p className="text-xs text-white/60">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main service categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Eyebrow>What We Do</Eyebrow>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-brand-600 sm:text-4xl">
          Everything Your Brand Needs
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SHOP_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={cat.to}
              className="group flex flex-col overflow-hidden rounded-2xl bg-cream-50 transition-shadow hover:shadow-lg"
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-white">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-2/3 w-2/3 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-3 p-5">
                <h3 className="font-display text-lg font-bold text-ink-900">{cat.name}</h3>
                <span className="text-sm font-semibold uppercase tracking-wide text-brand-600">Shop →</span>
              </div>
            </Link>
          ))}
          {SERVICE_CATEGORIES.map((svc) => (
            <Link
              key={svc.name}
              to={svc.to}
              className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl p-6 text-white transition-transform hover:-translate-y-1"
            >
              <img
                src={svc.image}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink-900/75" />
              <span className="relative text-3xl" aria-hidden>
                {svc.icon}
              </span>
              <div className="relative">
                <h3 className="font-display text-lg font-bold">{svc.name}</h3>
                <p className="mt-1 text-sm text-white/60">{svc.desc}</p>
                <span className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-brand-200">
                  Learn More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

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

      {/* Print. Design. Brand. Grow. */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Eyebrow>Why Sochmax</Eyebrow>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
          Print. Design. Brand. Grow.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-ink-700/80">
          From everyday print essentials to custom apparel and branded merchandise, we help businesses create a
          consistent, professional presence with quality they can rely on.
        </p>
        <img
          src="/why-souchomax.png"
          alt="Sochmax Kreative branded apparel, signage and print production"
          className="mt-10 w-full rounded-2xl"
        />
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {WHY_SOCHMAX.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-lg font-bold text-ink-900">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-700/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular products */}
      <section className="bg-cream-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Popular Products</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            Made To Put Your Brand Everywhere.
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {POPULAR_PRODUCTS.map((p) => (
              <div key={p.name} className="flex flex-col overflow-hidden rounded-2xl bg-white p-5 shadow-sm">
                <Link to={p.to} className="block aspect-square overflow-hidden rounded-xl bg-cream-50">
                  <img src={p.image} alt={p.name} className="h-full w-full object-contain p-4" />
                </Link>
                <Link to={p.to} className="mt-4 font-medium text-ink-900 hover:text-brand-600">
                  {p.name}
                </Link>
                <p className="mt-1 text-sm font-semibold text-brand-600">${p.price.toFixed(2)}</p>
                <div className="mt-4">
                  {p.cta === 'select' ? (
                    <Link
                      to={p.to}
                      className="block w-full rounded-full bg-ink-900 px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wide text-white hover:bg-brand-600"
                    >
                      Select Options
                    </Link>
                  ) : (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        defaultValue={1}
                        aria-label={`Quantity for ${p.name}`}
                        className="w-14 rounded-full border border-ink-900/15 px-2 py-2 text-center text-sm"
                      />
                      <Link
                        to={p.to}
                        className="flex-1 rounded-full bg-brand-600 px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wide text-white hover:bg-brand-700"
                      >
                        Add To Cart
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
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

      {/* Why choose us */}
      <section className="bg-cream-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Why Choose Us</Eyebrow>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-ink-900 sm:text-4xl">
            Made For Brands That Want To Stand Out.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-ink-700/80">
            Quality printing, creative support and branded products built around your business.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-display text-base font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-700/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
