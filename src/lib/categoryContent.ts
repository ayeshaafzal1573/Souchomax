/**
 * Unique intro copy (≈150–250 words) for each shop category page, keyed by
 * `categories.slug`. Written only from facts already stated on the site
 * (bulk tiers, free file check, in-house design team, 3–7 business day
 * production after artwork approval). Edit freely — add any real minimums or
 * turnaround you want to promise.
 */
export interface CategoryIntro {
  heading: string
  paragraphs: string[]
}

export const CATEGORY_INTROS: Record<string, CategoryIntro> = {
  apparel: {
    heading: 'Custom Apparel For Toronto Teams, Staff & Events',
    paragraphs: [
      'Our custom apparel range covers t-shirts, hoodies, polos, caps and uniforms for businesses, schools, sports teams, clubs and events across Toronto and the GTA. Choose a product, upload your logo or artwork, preview a digital mockup and approve it before anything is printed.',
      'Apparel is where bulk pricing matters most: the unit price drops as your quantity goes up, and you can mix sizes and colours in a single order. Browse the product pages below for the options on each item, or use the quote form for larger or more complex orders.',
      'Every order gets a free basic file check for resolution, bleed and colour mode. If you do not have print-ready artwork yet, our in-house design team can build it. Standard orders ship within 3–7 business days after artwork approval, and local pickup is available. Looking for stitched logos instead of print? See our embroidery range.',
    ],
  },
  embroidery: {
    heading: 'Custom Embroidery For Uniforms, Caps & Polos',
    paragraphs: [
      'Embroidery gives your logo a durable, professional finish on polos, caps, towels and uniforms. It is a popular choice for staff uniforms and corporate apparel across Toronto and the GTA, where the garment needs to look sharp and last through repeated washing.',
      'Send us your logo and we will check the file for free before production. If your artwork is not ready for stitching, our in-house design team can prepare it. Pricing improves as quantities increase, so ordering for the whole team in one go is usually the best value.',
      'Browse the embroidered products below, or request a quote with your quantities, garment types and logo for a clear estimate. Standard orders ship within 3–7 business days after artwork approval. If you would rather have a printed design, see our custom apparel range.',
    ],
  },
  'business-printing': {
    heading: 'Business Printing In Toronto',
    paragraphs: [
      'Business cards, flyers, brochures, postcards, folders and certificates, printed in-house for Toronto and GTA businesses. Whether you are handing out cards at a networking event or stocking a reception desk with brochures, one supplier keeps your materials consistent.',
      'Every file gets a free basic check for resolution, bleed and colour mode before it prints, which catches the most common problems early. If you need artwork, our design team can create print-ready files and match them to your brand.',
      'Pick a product below to see the available options and pricing, or request a quote for a larger run. Printing pairs well with our signs and banners and branded apparel when you are preparing for an event or launch. Standard orders ship within 3–7 business days after artwork approval.',
    ],
  },
  'signs-banners': {
    heading: 'Signs & Banners For Events, Trade Shows & Storefronts',
    paragraphs: [
      'From roll-up banners and vinyl banners to yard signs, foam board signs, window graphics and backdrops, we produce signage that gets your message seen at events, trade shows, storefronts and campaigns across Toronto and the GTA.',
      'Roll-up banners are portable and quick to set up for booths and retail spaces, vinyl banners suit larger indoor and outdoor displays, and yard and foam board signs cover promotions and events. Our free file check helps make sure large-format artwork is the right resolution before it prints.',
      'Explore the product pages below, or request a quote with your sizes, quantities and deadline. Planning a booth? Our trade show page covers displays, print and branded apparel together. If you are placing signs on public property, check the City of Toronto sign rules first.',
    ],
  },
  'promotional-products': {
    heading: 'Promotional Products & Branded Merchandise In Toronto',
    paragraphs: [
      'Mugs, tumblers, tote bags, pens, keychains and other branded merchandise for giveaways, client gifts, onboarding kits and events. Promotional products keep your logo in front of customers and staff long after the event is over.',
      'Pricing improves as quantities increase, so ordering for a whole event or team at once is usually the best value. Upload your logo and preview a digital mockup, or send us your idea and our design team can create print-ready artwork.',
      'Browse the product pages below to compare options, or request a quote for a custom quantity or a mixed order. Combine merchandise with branded apparel and printed materials so everything matches. Standard orders ship within 3–7 business days after artwork approval, and local pickup is available.',
    ],
  },
}
