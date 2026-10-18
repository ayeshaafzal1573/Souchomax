import { SITE_NAME, SITE_URL } from './config'

export interface MetaEntry {
  title: string
  description: string
}

/** Absolute URL for a site path. */
export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

export function breadcrumbLd(crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/**
 * Titles (≈60 chars) and descriptions (≈155 chars) from the SEO audit, keyed by
 * the fixed page slug used in DynamicOrLegacy. 'home' is the homepage.
 * These win over the admin-entered meta description for the same page so the
 * audited copy actually ships; remove an entry to hand control back to the CMS.
 */
export const PAGE_META: Record<string, MetaEntry> = {
  home: {
    title: `Custom Printing & Apparel in Toronto | ${SITE_NAME}`,
    description:
      'Custom t-shirts, hoodies, business cards, banners and promo products for Toronto and GTA businesses. Bulk pricing and free design help. Get a quote.',
  },
  'branding-design': {
    title: `Logo & Branding Design Toronto | ${SITE_NAME}`,
    description:
      'Logo design, brand identity and graphics that stay consistent across your apparel, print and signage. Ask for design help.',
  },
  'web-marketing': {
    title: `Web Design & Digital Marketing Toronto | ${SITE_NAME}`,
    description:
      'Websites, local SEO and social media that match your printed brand. Build your online presence with the team that prints it.',
  },
  portfolio: {
    title: `Our Work: Custom Apparel & Print Projects | ${SITE_NAME}`,
    description: 'See branded apparel, signage and print projects we produced for Toronto businesses and events.',
  },
  contact: {
    title: `Request a Quote: Custom Printing Toronto | ${SITE_NAME}`,
    description:
      'Upload your artwork and tell us what you need. We reply with options and bulk pricing for apparel, printing and signs.',
  },
  'bulk-orders': {
    title: `Bulk Custom Apparel & Corporate Orders | ${SITE_NAME}`,
    description:
      'Bulk custom apparel, uniforms and corporate merchandise for Toronto businesses, teams and events. Tiered pricing and one point of contact. Request a quote.',
  },
  about: {
    title: `About ${SITE_NAME} | Toronto Custom Printing & Branding`,
    description:
      'Meet the Toronto team behind Sochmax Kreative: custom apparel, printing, signage, promotional products and branding for businesses and events.',
  },
  faqs: {
    title: `Printing & Apparel FAQs | ${SITE_NAME}`,
    description:
      'Answers on artwork file formats, production time, bulk discounts and design help for custom printing and apparel orders in Toronto.',
  },
  'artwork-guidelines': {
    title: `Artwork Guidelines for Print | ${SITE_NAME}`,
    description:
      'How to prepare print-ready artwork: accepted file types, resolution and colour tips so your custom order prints cleanly.',
  },
  terms: { title: `Terms & Conditions | ${SITE_NAME}`, description: 'Terms and conditions for orders placed with Sochmax Kreative.' },
  privacy: { title: `Privacy Policy | ${SITE_NAME}`, description: 'How Sochmax Kreative collects, uses and protects your personal information.' },
  'shipping-returns': {
    title: `Shipping & Returns | ${SITE_NAME}`,
    description: 'Production times, shipping and returns information for Sochmax Kreative orders.',
  },
}

/** Shop category pages, keyed by `categories.slug`. */
export const SHOP_META: { index: MetaEntry; categories: Record<string, MetaEntry> } = {
  index: {
    title: `Shop Custom Apparel & Print Products | ${SITE_NAME}`,
    description:
      'Browse custom hoodies, tees, caps, business cards, banners and more. Bulk pricing for Toronto and GTA businesses. Upload your design and order online.',
  },
  categories: {
    'business-printing': {
      title: 'Business Printing Toronto: Cards, Flyers, Brochures',
      description:
        'Business cards, flyers, brochures, postcards and certificates printed in Toronto. Free file check and design help. Request a quote today.',
    },
    'signs-banners': {
      title: 'Signs & Banners Toronto: Lawn Signs, Roll-Up Banners',
      description:
        'Lawn signs, retractable banners and vinyl banners for events, trade shows and storefronts across Toronto and the GTA. Fast quotes.',
    },
    apparel: {
      title: `Custom T-Shirts & Hoodies Toronto | ${SITE_NAME}`,
      description:
        'Custom t-shirts, hoodies, polos and caps for teams, staff and events in Toronto and the GTA. Bulk pricing and free design help. Get a quote.',
    },
    embroidery: {
      title: `Custom Embroidery Toronto | Polos, Hats, Uniforms`,
      description:
        'Embroidered polos, caps, towels and uniforms with your logo for Toronto and GTA businesses. Bulk pricing and free file checks. Request a quote.',
    },
    'promotional-products': {
      title: `Promotional Products Toronto | Custom Branded Swag`,
      description:
        'Custom mugs, tumblers, tote bags, pens and branded merchandise for Toronto and GTA businesses and events. Bulk pricing. Request a quote.',
    },
  },
}

/** `{Product} Toronto | Custom {Product} | Sochmax Kreative`, trimmed to ≈60 chars. */
export function productTitle(name: string) {
  const full = `${name} Toronto | Custom ${name} | ${SITE_NAME}`
  if (full.length <= 62) return full
  const short = `${name} Toronto | ${SITE_NAME}`
  return short.length <= 62 ? short : `${name} | ${SITE_NAME}`
}

/** First ~155 characters of copy, cut at a word boundary. */
export function clip(text: string, max = 155) {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  return `${t.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}
