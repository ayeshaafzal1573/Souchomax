/**
 * Sub-category landing pages.
 *
 * The product catalogue has one flat level (Supabase `categories` table), so
 * sub-categories have no database representation. They live here instead, as a
 * static registry that `SubCategoryPage` renders. Each entry owns its own SEO
 * copy, image, live product grid, specs and FAQ, and cross-links to its
 * siblings and its parent category so the whole tree stays reachable.
 *
 * Adding a sub-category is a one-object change here — the route, sitemap entry
 * and footer links are all driven off this list.
 */

export interface SubCategoryProductHint {
  /** Product slug in the `products` table, when one already exists. */
  slug?: string
  /** Substring matched against product names, for products added later. */
  nameIncludes?: string
}

export interface SubCategory {
  /** URL segment — flat by design: `/roll-up-banners`, not nested. */
  slug: string
  name: string
  /** Short descriptor used in cards and breadcrumbs. */
  tagline: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  heading: string
  intro: string
  image: string
  /** `categories.slug` — drives the live product grid and the Shop link. */
  parentSlug: string
  parentName: string
  /** Human-readable parent link target. */
  parentPath: string
  ctaLabel: string
  benefits: { title: string; desc: string }[]
  specs: { label: string; value: string }[]
  faqs: { q: string; a: string }[]
  /** Sibling sub-categories, for the "Explore more" cross-link grid. */
  related: string[]
  products?: SubCategoryProductHint[]
}

export const SIGN_SUBCATEGORIES: SubCategory[] = [
  {
    slug: 'roll-up-banners',
    name: 'Roll-Up Banners',
    tagline: 'Retractable banners for trade shows, retail and events',
    metaTitle: 'Roll-Up Banners Toronto | Custom Retractable Banner Printing',
    metaDescription:
      'Custom roll-up and retractable banner printing in Toronto. Fast setup, portable aluminium and vinyl options, indoor and outdoor sizes — with a free file check on every order.',
    eyebrow: 'Roll-Up Banners',
    heading: 'Roll-Up Banners That Set Up In Under A Minute.',
    intro:
      'Roll-up banners are the workhorse of trade shows, retail floors and event spaces — they go up in seconds, pack into a carrying case, and give your brand a large, professional presence without a permanent install. We print them in-house on heavy-duty vinyl with crisp, colour-accurate output.',
    image: '/signs-and-banner.png',
    parentSlug: 'signs-banners',
    parentName: 'Signs & Banners',
    parentPath: '/shop/signs-banners',
    ctaLabel: 'Browse Signs & Banners',
    benefits: [
      { title: 'Seconds To Set Up', desc: 'Roll-and-lock mechanism with a weighted base — no tools, no assembly, no waiting on an installer.' },
      { title: 'Print-Ready Support', desc: 'Send vector artwork or a high-res image. We do a free check for resolution, bleed and colour mode first.' },
      { title: 'Built For Repeated Use', desc: 'Aluminium cassettes and matte-finish media that travel well between events instead of curling or scuffing.' },
    ],
    specs: [
      { label: 'Common sizes', value: '33"×80", 44"×80", 48"×80" (custom heights available)' },
      { label: 'Media options', value: '13oz matte vinyl (indoor), 16oz blockout (semi-lit), mesh (wind-resistant outdoor)' },
      { label: 'Print resolution', value: '720 × 720 dpi large-format, colour-matched' },
      { label: 'Included', value: 'Banner, aluminium cassette, carry bag, and a telescoping pole with adjustable height' },
      { label: 'Typical turnaround', value: '3–5 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What size roll-up banner do I need?', a: 'For most trade show booths and retail spots, 33"×80" or 44"×80" is the standard. A 48"×80" gives you a larger presence in open convention spaces. Tell us the booth dimensions or the wall you are working with and we will recommend a size.' },
      { q: 'Can roll-up banners be used outdoors?', a: 'Standard banners are indoor-focused. For outdoor or wind-exposed use we recommend mesh vinyl or a heavier 16oz blockout media, and securing the base with a weight or tie-down. Tell us it is going outside and we will specify the right material.' },
      { q: 'What resolution should my artwork be?', a: 'Aim for 150–300 dpi at the final printed size. Vector files (AI, EPS, PDF, SVG) print sharpest at any size and are ideal for logos and type. See our Artwork Guidelines for the full checklist.' },
      { q: 'Do you ship the carrying case too?', a: 'Yes — every roll-up banner order includes the aluminium cassette and a carry bag so you can move it between events without damage.' },
    ],
    related: ['vinyl-banners', 'yard-signs', 'foam-board-signs', 'backdrop-displays', 'window-graphics'],
    products: [{ slug: 'retractable-banners' }, { nameIncludes: 'retractable' }, { nameIncludes: 'roll-up' }],
  },
  {
    slug: 'vinyl-banners',
    name: 'Vinyl Banners',
    tagline: 'Large-format outdoor and event banners',
    metaTitle: 'Vinyl Banner Printing Toronto | Large-Format Custom Banners',
    metaDescription:
      'Custom vinyl banner printing in Toronto for events, storefronts and outdoor advertising. Heavy-duty 440gsm and mesh options, grommet or pole-pocket finishing, welded hems and fast turnaround.',
    eyebrow: 'Vinyl Banners',
    heading: 'Heavy-Duty Vinyl Banners Built To Survive The Outdoors.',
    intro:
      'When your banner has to handle wind, sun and foot traffic, it needs more than a large print. We use heavy-duty 440gsm vinyl with reinforced welded hems, double-stitched hems on the perimeter, and the right finishing for how you plan to mount it — grommets, pole pockets, or a rope-and-cable system.',
    image: '/banner-and-signs.jpeg',
    parentSlug: 'signs-banners',
    parentName: 'Signs & Banners',
    parentPath: '/shop/signs-banners',
    ctaLabel: 'Browse Signs & Banners',
    benefits: [
      { title: 'Reinforced Finishing', desc: 'Welded and double-stitched hems so the edges do not fray or whip in the wind — the usual failure point on cheap banners.' },
      { title: 'Indoor Or Outdoor', desc: '440gsm blockout vinyl for standard use, or mesh with higher airflow for exposed outdoor installations.' },
      { title: 'Mounted Your Way', desc: 'Grommets, pole pockets, rope and cable, or adhesive finishing — we match the hardware to the surface you are mounting on.' },
    ],
    specs: [
      { label: 'Common sizes', value: '3ft×6ft, 4ft×8ft, 5ft×10ft, 8ft×20ft and custom dimensions up to 20ft wide' },
      { label: 'Media options', value: '440gsm blockout vinyl, 16oz matte vinyl, 9oz mesh (wind-resistant)' },
      { label: 'Print resolution', value: '720 × 720 dpi large-format' },
      { label: 'Finishing', value: 'Grommets, pole pockets, rope & cable, adhesive, or raw hem for frame mounting' },
      { label: 'Typical turnaround', value: '3–5 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the maximum banner size you can print?', a: 'We print up to 20ft wide with no practical length limit, which covers building wraps, event backdrops and construction banners. For anything larger than 20ft wide we can produce it in panels that sew together invisibly.' },
      { q: 'Which vinyl should I choose for outdoor use?', a: 'For full-colour outdoor banners, 440gsm blockout vinyl is the best balance of weight and print quality. For large banners in windy, exposed locations, 9oz mesh is a better choice because air passes through it, reducing wind load significantly.' },
      { q: 'Can I get pole pockets or grommets?', a: 'Yes. Grommets, pole pockets, rope and cable, and adhesive finishing are all available. Tell us how the banner will be mounted and we will set it up accordingly.' },
      { q: 'How do I prepare artwork for a large banner?', a: 'Set the document to the final physical dimensions of the banner, not a scaled-down canvas. Use 150–300 dpi images, extend the background 0.125in past the trim line, and keep logos and text at least 0.25in inside the edge.' },
    ],
    related: ['roll-up-banners', 'yard-signs', 'window-graphics', 'posters-and-prints', 'backdrop-displays'],
    products: [{ nameIncludes: 'vinyl' }, { nameIncludes: 'banner' }],
  },
  {
    slug: 'yard-signs',
    name: 'Yard Signs',
    tagline: 'Coroplast lawn signs for real estate and events',
    metaTitle: 'Yard Signs Toronto | Custom Coroplast Lawn & Real Estate Signs',
    metaDescription:
      'Custom coroplast yard and lawn sign printing in Toronto for real estate, political campaigns, events and directionals. Waterproof 4mm coroplast, single or double-sided, stake-ready finishing and same-week turnaround.',
    eyebrow: 'Yard Signs',
    heading: 'Weatherproof Yard Signs That Go Up Fast And Get Noticed.',
    intro:
      'Yard signs are the highest-visibility print you can put on a property. We print on 4mm waterproof coroplast that resists rain, snow and UV fading, in single or double-sided layouts. Light enough for one person to place, rigid enough to stay standing through a Toronto winter.',
    image: '/signs-and-banner.png',
    parentSlug: 'signs-banners',
    parentName: 'Signs & Banners',
    parentPath: '/shop/signs-banners',
    ctaLabel: 'Browse Signs & Banners',
    benefits: [
      { title: 'Weatherproof Coroplast', desc: '4mm corrugated plastic that shrugs off rain, snow and sun without warping or delaminating.' },
      { title: 'Stakes Included', desc: 'Pre-drilled or grommeted panels with wire stakes so your crew can place them without tools.' },
      { title: 'Fast Placed Orders', desc: 'Same-week production on standard sizes so time-sensitive campaigns and listings do not slip.' },
    ],
    specs: [
      { label: 'Common sizes', value: '18"×24", 24"×18", 24"×36" (12"×18", 12"×12" and custom sizes available)' },
      { label: 'Material', value: '4mm corrugated coroplast, waterproof and UV-stable' },
      { label: 'Sides', value: 'Single-sided or double-sided (mirror the artwork for a two-sided panel)' },
      { label: 'Finishing', value: 'Grommets, pre-drilled stake holes, or cut-to-shape' },
      { label: 'Typical turnaround', value: 'Same week for standard sizes; 2–3 business days for custom' },
    ],
    faqs: [
      { q: 'What size yard sign is most popular?', a: '18"×24" is the most common standard size — large enough to read from across a street, small enough to place quickly. For high-traffic areas and directional signage, 24"×36" reads better. 12"×12" works well for dense lawn layouts like political campaigns.' },
      { q: 'Do coroplast yard signs last in winter?', a: 'Yes. Coroplast is a rigid, waterproof plastic that handles Canadian winter conditions without warping or delaminating. Print colours will also stay vibrant through snow and ice exposure.' },
      { q: 'Do I need a bleed on yard sign artwork?', a: 'Yes. Extend your background artwork 0.125in past the trim line on every side, since coroplast is cut to size and any white sliver will show. Keep text and logos at least 0.5in inside the edge for clean cutting.' },
      { q: 'Are stakes included with the order?', a: 'We can pre-drill stake holes or add grommets for wire stakes, and stakes can be included in the order. Just let us know how you plan to mount the signs.' },
    ],
    related: ['roll-up-banners', 'vinyl-banners', 'foam-board-signs', 'posters-and-prints', 'window-graphics'],
    products: [{ slug: 'yard-signs' }, { nameIncludes: 'yard' }, { nameIncludes: 'lawn' }],
  },
  {
    slug: 'foam-board-signs',
    name: 'Foamboard & Sandwich Signs',
    tagline: 'Rigid signage for interiors and storefronts',
    metaTitle: 'Foamboard Signs & Sandwich Boards Toronto | Rigid Signage Printing',
    metaDescription:
      'Custom foamboard, acrylic and sandwich board signs printed in Toronto. Rigid, lightweight panels for menus, real estate, lobby and window displays with fast turnaround and mounting options.',
    eyebrow: 'Foamboard & Sandwich Signs',
    heading: 'Rigid Signs That Look Permanent — Installed In Minutes.',
    intro:
      'Foamboard signs give you the polished look of a permanent install for a fraction of the cost and effort. We print directly onto rigid 3mm foam board, acrylic, and plastic panels that hold their shape, look professional in a lobby or storefront, and can be mounted with screws, adhesive, or easel stands.',
    image: '/signs-and-banner.png',
    parentSlug: 'signs-banners',
    parentName: 'Signs & Banners',
    parentPath: '/shop/signs-banners',
    ctaLabel: 'Browse Signs & Banners',
    benefits: [
      { title: 'Prints Sharp On Rigid Stock', desc: 'Direct-to-board UV printing keeps text edges crisp and colours saturated — no stretched wrap or soft corners.' },
      { title: 'Mounted Your Way', desc: 'Double-sided tape, Command strips, screws, or easel stands — we can finish panels ready to install.' },
      { title: 'Built To Be Handled', desc: 'Rigid panels that hold their shape when carried between locations, unlike rolled paper or fabric signage.' },
    ],
    specs: [
      { label: 'Common sizes', value: 'A2–A0, 12"×18", 18"×24", 24"×36" and custom sizes' },
      { label: 'Material options', value: '3mm foamboard, acrylic, PVC plastic, and 1/4" MDF' },
      { label: 'Thickness options', value: '3mm, 1/4", 1/2"' },
      { label: 'Finishing', value: 'Double-sided, easel stand backing, adhesive mounting, or drilled for screws' },
      { label: 'Typical turnaround', value: '2–3 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What material should I choose for a sign?', a: 'Foamboard is lightweight and the most economical for short-term indoor use. Acrylic is for premium, glossy, light-exposed signage. PVC plastic is waterproof and weather-resistant for exterior mounts. MDF gives a heavier, more premium feel for permanent lobby installations.' },
      { q: 'Are foam board signs weatherproof?', a: 'Foam board is for indoor use — it is not fully waterproof. For exterior signage, use PVC, acrylic, or coroplast instead. We can recommend the right material based on where the sign is going.' },
      { q: 'Can signs be mounted on glass windows?', a: 'Yes. Acrylic, PVC, and foam board can all be mounted on glass with double-sided tape or Command strips for removable installation, which is ideal for seasonal storefront signage.' },
      { q: 'Can I get double-sided signs?', a: 'Yes, all rigid sign materials can be printed on both sides. Provide two separate print files, or a single file with the front artwork on the first page and the mirrored back on the second.' },
    ],
    related: ['yard-signs', 'window-graphics', 'posters-and-prints', 'roll-up-banners', 'vinyl-banners'],
    products: [{ nameIncludes: 'foam' }, { nameIncludes: 'sandwich' }, { nameIncludes: 'rigid' }],
  },
  {
    slug: 'window-graphics',
    name: 'Window Graphics',
    tagline: 'Vinyl decals and lettering for storefronts',
    metaTitle: 'Window Graphics & Vinyl Decals Toronto | Custom Storefront Decals',
    metaDescription:
      'Custom window graphics and vinyl decals in Toronto for storefronts and offices. Cut vinyl, frosted and clear static-cling decals, custom lettering, hours and safety vinyl — installed without permanent adhesive.',
    eyebrow: 'Window Graphics',
    heading: 'Window Graphics That Work Harder Than A Lease Sign.',
    intro:
      'The windows are your most valuable advertising space. We produce cut vinyl lettering and graphics, frosted privacy films, and static-cling decals that turn blank storefront glass into a working part of your storefront. Most of our window vinyl is applied without permanent adhesive, so it removes cleanly when a lease ends.',
    image: '/banner-and-signs.jpeg',
    parentSlug: 'signs-banners',
    parentName: 'Signs & Banners',
    parentPath: '/shop/signs-banners',
    ctaLabel: 'Browse Signs & Banners',
    benefits: [
      { title: 'Removable Installation', desc: 'Static-cling and non-permanent vinyl apply without glue residue and peel off cleanly when a lease ends.' },
      { title: 'Precision Cut Vinyl', desc: 'Computer-cut letters and graphics with clean edges — no hand-trimming, no uneven curves.' },
      { title: 'Privacy & Safety Options', desc: 'Frosted films for meeting rooms, and the safety decals landlords often require on commercial glass.' },
    ],
    specs: [
      { label: 'Common applications', value: 'Storefront lettering, business hours, frosted privacy, safety decals, full graphics wraps' },
      { label: 'Material options', value: 'Cut vinyl, frosted vinyl, clear static-cling, perforated window film' },
      { label: 'Durability', value: '1–7 years depending on material and sun exposure' },
      { label: 'Finishing', value: 'Application tape supplied for precise, bubble-free installation' },
      { label: 'Typical turnaround', value: '2–4 business days after artwork approval' },
    ],
    faqs: [
      { q: 'Will window vinyl damage my glass?', a: 'No. Most of our window graphics use static cling or non-permanent adhesive vinyl, which leaves no residue and removes cleanly with heat and a scraper. Permanent adhesive options are available if you need a long-term install.' },
      { q: 'Can window graphics be removed for a landlord?', a: 'Yes. Static-cling and non-permanent vinyl peel off cleanly, which is exactly what most commercial landlords require at the end of a lease. We can advise on which removable type suits your install.' },
      { q: 'Do you offer frosted glass film for privacy?', a: 'Yes. Frosted vinyl gives a professional, permanent-looking privacy effect for offices, meeting rooms, and storefront displays without needing to alter the glass itself.' },
      { q: 'Can you match my brand colours exactly?', a: 'Yes. We use a calibrated large-format workflow and can match your brand Pantone references. Supply a brand guide or physical sample and we will colour-match to it.' },
    ],
    related: ['foam-board-signs', 'posters-and-prints', 'yard-signs', 'vinyl-banners', 'roll-up-banners'],
    products: [{ nameIncludes: 'window' }, { nameIncludes: 'vinyl' }, { nameIncludes: 'decal' }],
  },
  {
    slug: 'posters-and-prints',
    name: 'Posters & Large-Format Prints',
    tagline: 'Mounted and unmounted prints for display',
    metaTitle: 'Posters & Large Format Prints Toronto | Mounted Photo & Art Prints',
    metaDescription:
      'Custom poster and large-format print services in Toronto. Gallery-quality giclée, mounted prints, foam-board displays, and matte or gloss lamination for exhibitions, offices, and retail displays.',
    eyebrow: 'Posters & Large-Format Prints',
    heading: 'Posters And Prints That Look Hanging-Worthy The Moment They Arrive.',
    intro:
      'A poster is only as good as the paper and finish. We produce gallery-quality giclée prints, mounted posters on rigid backing, and fine-art prints on archival media — properly colour-managed from source file to final piece, whether it is going in a gallery, an office lobby, or a retail window.',
    image: '/banner-and-signs.jpeg',
    parentSlug: 'signs-banners',
    parentName: 'Signs & Banners',
    parentPath: '/shop/signs-banners',
    ctaLabel: 'Browse Signs & Banners',
    benefits: [
      { title: 'Archival Giclée Ink', desc: 'Pigment-based giclée printing rated for museum-grade longevity — your colours stay true for decades, not months.' },
      { title: 'Mounted Or Unmounted', desc: 'Choose unmounted rolls, or mounted on foam board and dibond for a ready-to-hang rigid piece.' },
      { title: 'Colour Managed', desc: 'Every print is colour-managed end-to-end so what you approved on screen is what arrives on the wall.' },
    ],
    specs: [
      { label: 'Common sizes', value: 'A5–A0, 18"×24", 24"×36", 30"×40" and custom dimensions' },
      { label: 'Media options', value: 'Matte, satin, gloss, canvas, and archival giclée fine-art papers' },
      { label: 'Mounting', value: 'Unmounted, foam board, or dibond (aluminium composite) for gallery stiffness' },
      { label: 'Finishing', value: 'Matte or gloss lamination, or protective glazing film' },
      { label: 'Typical turnaround', value: '2–4 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What resolution do I need for poster printing?', a: 'Aim for 150–300 dpi at the final print size. For a standard A3 poster that is roughly 3500 × 4960 pixels. If your image is smaller than that, it will still print, but it may look softer at close range.' },
      { q: 'What is the difference between mounted and unmounted prints?', a: 'An unmounted print comes as a flat or rolled piece of paper. A mounted print is adhered to a rigid backing like foam board or dibond, so it is ready to hang or frame without extra work. Dibond is the flattest, most gallery-like option.' },
      { q: 'Do you print on canvas?', a: 'Yes. Canvas is a great option for larger pieces and gives a more textured, artistic feel than a smooth photo paper. Let us know the intended display size so we can recommend a suitable canvas weight.' },
      { q: 'Can you print from a photo I took on my phone?', a: 'Yes. Modern phone cameras usually have enough resolution to print up to around 12"×18" at good quality. We will let you know if the file is too small for your intended print size and suggest alternatives.' },
    ],
    related: ['window-graphics', 'foam-board-signs', 'backdrop-displays', 'vinyl-banners', 'yard-signs'],
    products: [{ nameIncludes: 'poster' }, { nameIncludes: 'print' }],
  },
  {
    slug: 'backdrop-displays',
    name: 'Backdrops & Step & Repeat',
    tagline: 'Event backdrops, banners and photo walls',
    metaTitle: 'Event Backdrops & Step & Repeat Toronto | Custom Photo Wall Printing',
    metaDescription:
      'Custom event backdrops, step-and-repeat banners, and photo walls printed in Toronto. Fabric or vinyl media, size-matched to your venue, with pole or frame hardware for trade shows and events.',
    eyebrow: 'Backdrops & Step & Repeat',
    heading: 'Backdrops That Make Every Photo Look On-Brand.',
    intro:
      'The photo wall is the part of your event everyone ends up in. We print step-and-repeat backdrops, fabric and vinyl event backdrops, and press wall banners sized to your venue. Sized and weighted properly, they stay flat and stable through an entire event, and every photo taken in front of them is a branded asset you own.',
    image: '/signs-and-banner.png',
    parentSlug: 'signs-banners',
    parentName: 'Signs & Banners',
    parentPath: '/shop/signs-banners',
    ctaLabel: 'Browse Signs & Banners',
    benefits: [
      { title: 'Sized To Your Venue', desc: 'Matched to the actual wall, booth, or step-and-repeat stand so there is no slack or curling at the edges.' },
      { title: 'Fabric Or Vinyl', desc: 'Polyester fabric for a premium drape-free finish, or vinyl for maximum colour punch and durability.' },
      { title: 'Hardware Ready', desc: 'Supplied with pole pockets, eyelets, or frame hardware to suit your stand — no improvising on-site.' },
    ],
    specs: [
      { label: 'Common sizes', value: '6ft×8ft, 8ft×8ft, 8ft×10ft, 10ft×10ft, 3ft×8ft step-and-repeat' },
      { label: 'Media options', value: '13oz matte vinyl, blockout vinyl, or polyester fabric' },
      { label: 'Finishing', value: 'Pole pockets, grommets/eyelets, or hemmed edges for frame mounting' },
      { label: 'Installation', value: 'Supplied with hardware for frame, stand, or wall mounting' },
      { label: 'Typical turnaround', value: '3–5 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the difference between fabric and vinyl backdrops?', a: 'Vinyl gives you more saturated, punchy colour and is easier to wipe clean. Fabric polyester drapes more softly, shows less glare from flash photography, and has a more premium feel. For step-and-repeat photo walls specifically, fabric is often preferred because it reduces reflections in photos.' },
      { q: 'How big should a step-and-repeat banner be?', a: 'Most step-and-repeat banners are 8ft wide × 3ft tall for a single person, or 8ft × 8ft for groups. We size to your stand frame, so send us the dimensions and we will confirm the correct print size including the pole pockets.' },
      { q: 'Can I reuse a backdrop for multiple events?', a: 'Yes. Well-stored vinyl or fabric backdrops can be rolled and reused many times. We can also produce a new artwork print for a new event using the same hardware and size, which is usually far cheaper than replacing the whole unit.' },
      { q: 'Do I need to provide the artwork at the final size?', a: 'Yes, ideally set your file to the final physical dimensions of the backdrop with the background extended to the full bleed area. Send vector artwork where possible so it scales cleanly to the exact size you need.' },
    ],
    related: ['roll-up-banners', 'vinyl-banners', 'foam-board-signs', 'posters-and-prints', 'window-graphics'],
    products: [{ nameIncludes: 'backdrop' }, { nameIncludes: 'step' }, { nameIncludes: 'repeat' }],
  },
]

export const APPAREL_SUBCATEGORIES: SubCategory[] = [
  {
    slug: 'custom-t-shirts',
    name: 'Custom T-Shirts',
    tagline: 'Printed tees for teams, events and businesses',
    metaTitle: 'Custom T-Shirt Printing Toronto | Bulk & Single Printed Tees',
    metaDescription:
      'Custom t-shirt printing in Toronto for teams, events and businesses. Soft ring-spun cotton, screen print or DTF, bulk pricing, all sizes and colours, and an online customizer to preview your design before ordering.',
    eyebrow: 'Custom T-Shirts',
    heading: 'Soft Tees, Sharp Prints, And Pricing That Scales With You.',
    intro:
      'The t-shirt is the most-ordered product in custom printing for a reason — it works for everyone. We print on soft ring-spun cotton in a full range of sizes and colours, using screen print for volume and DTF for full-colour detail. Upload your design, preview it on the shirt, and order one or a hundred.',
    image: '/studio-black-tshirt.png',
    parentSlug: 'apparel',
    parentName: 'Apparel',
    parentPath: '/shop/apparel',
    ctaLabel: 'Shop Custom T-Shirts',
    benefits: [
      { title: 'Preview Before You Order', desc: 'Upload your artwork, position it on the shirt, and see a live mockup so you know exactly what you are getting.' },
      { title: 'Bulk Pricing Built In', desc: 'The per-shirt price drops as your quantity rises — visible live in the cart as you increase the order size.' },
      { title: 'Screen Print Or DTF', desc: 'Screen printing for volume runs and bold graphics, DTF for full-colour detail and photographic designs.' },
    ],
    specs: [
      { label: 'Material options', value: 'Ring-spun cotton, 100% combed cotton, cotton/poly blend, tri-blend' },
      { label: 'Sizes', value: 'XS to 3XL, unisex and women’s fitted cuts' },
      { label: 'Print methods', value: 'Screen print, DTF (direct-to-film), and embroidery' },
      { label: 'Print area', value: 'Front, back, sleeve, and chest-left options' },
      { label: 'Typical turnaround', value: '3–7 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the minimum order for custom t-shirts?', a: 'There is no strict minimum — you can order a single shirt or a bulk batch. Pricing per shirt drops meaningfully at higher quantities, so per-unit cost is lowest when you order in tens or more.' },
      { q: 'Should I choose screen print or DTF?', a: 'Screen print is more cost-effective at higher volumes and gives a slightly raised, durable ink layer — ideal for bold logos and text. DTF handles full-colour and photographic designs with no minimum quantity, making it the better choice for smaller or more complex runs.' },
      { q: 'How do I know what size to order?', a: 'Each product page lists the full size chart. If you are ordering for a group, we recommend ordering a mix of sizes based on the usual distribution and can advise if you are unsure. We can also source specific extended sizes if you need them.' },
      { q: 'Can I preview my design before ordering?', a: 'Yes. Our online customizer lets you upload your artwork, position and scale it on the shirt, and see a digital mockup before you add to cart. Our team also does a free basic file check before production to catch any issues.' },
    ],
    related: ['custom-hoodies', 'custom-polos', 'custom-caps', 'custom-uniforms'],
    products: [{ slug: 'custom-t-shirts' }, { nameIncludes: 't-shirt' }, { nameIncludes: 'tee' }],
  },
  {
    slug: 'custom-hoodies',
    name: 'Hoodies & Sweatshirts',
    tagline: 'Heavyweight hoodies, crewnecks and sweatshirts',
    metaTitle: 'Custom Hoodie Printing Toronto | Custom Sweatshirts & Crewnecks',
    metaDescription:
      'Custom hoodie and sweatshirt printing in Toronto. Heavyweight fleece hoodies, crewnecks and zip-ups in all sizes, embroidered or printed logos, and bulk pricing for teams, events and companies.',
    eyebrow: 'Hoodies & Sweatshirts',
    heading: 'Hoodies That Survive Canadian Winters — And Look Great Doing It.',
    intro:
      'A hoodie is the ultimate team uniform: warm enough for a Toronto winter, and heavyweight enough to survive being worn every weekend for years. We print and embroider on premium fleece hoodies, crewnecks, and zip-ups in a full size range, so everyone on the team gets a fit that actually suits them.',
    image: '/studio-hoodie.png',
    parentSlug: 'apparel',
    parentName: 'Apparel',
    parentPath: '/shop/apparel',
    ctaLabel: 'Shop Hoodies & Sweatshirts',
    benefits: [
      { title: 'Heavyweight Fleece', desc: 'Midweight to heavyweight fleece that holds warmth and keeps its shape through repeated washing.' },
      { title: 'Embroidered Or Printed', desc: 'Embroidered logos for a premium, durable finish, or screen printed and DTF for full-colour artwork.' },
      { title: 'Full Size Range', desc: 'Unisex and fitted cuts from XS to 3XL, so a full team can be outfitted in one order.' },
    ],
    specs: [
      { label: 'Styles', value: 'Pullover hoodie, full-zip hoodie, crewneck sweatshirt' },
      { label: 'Material options', value: 'Cotton/poly fleece, French terry, brushed fleece, heavyweight 400gsm+' },
      { label: 'Sizes', value: 'XS to 3XL' },
      { label: 'Branding options', value: 'Embroidered chest logo, printed front/back, sleeve, and hood print' },
      { label: 'Typical turnaround', value: '5–7 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What material should I choose for a hoodie?', a: 'For everyday wear and longevity, a cotton/poly fleece blend around 300–350gsm is the sweet spot — soft, warm, and durable. For a heavier premium feel, go 400gsm or higher. 100% cotton fleece is cozy but can shrink more in the wash if not pre-shrunk.' },
      { q: 'Is it better to print or embroider a hoodie?', a: 'Embroidered logos are more premium, hold up exceptionally well, and suit simple text or logo designs. Printing (screen print or DTF) is better for detailed, full-colour, or photographic designs and is more economical at higher quantities.' },
      { q: 'Can I get matching hoodies in different sizes and colours?', a: 'Yes. A single order can mix sizes, colours, and even print placements. This is standard for team and event orders and we handle it as one job with consistent branding across every piece.' },
      { q: 'Do hoodies shrink when washed?', a: 'Quality fleece is pre-shrunk, so shrinkage is minimal. To keep them looking their best, wash cold and tumble dry low, and avoid washing with harsh detergents that can degrade the fleece.' },
    ],
    related: ['custom-t-shirts', 'custom-polos', 'custom-uniforms', 'custom-caps'],
    products: [{ slug: 'custom-hoodies' }, { slug: 'sochmax-hoodies' }, { nameIncludes: 'hoodie' }, { nameIncludes: 'sweatshirt' }],
  },
  {
    slug: 'custom-polos',
    name: 'Polos & Poloshirts',
    tagline: 'Professional embroidered and printed polos',
    metaTitle: 'Custom Polo Shirt Printing Toronto | Embroidered Corporate Polos',
    metaDescription:
      'Custom polo shirt printing and embroidery in Toronto. Professional polos for corporate, hospitality, sales teams and events, with embroidered logos, breathable fabrics, and bulk pricing.',
    eyebrow: 'Polos & Poloshirts',
    heading: 'Polos That Look The Part — On The Job And Off It.',
    intro:
      'A well-made polo is the most versatile piece of workwear you can brand. We produce embroidered and printed polos in breathable, colourfast fabrics that hold their shape and their logo through industrial laundering. The standard choice for corporate, hospitality, and sales teams that need to look consistent without feeling like uniforms.',
    image: '/studio-black-tshirt.png',
    parentSlug: 'apparel',
    parentName: 'Apparel',
    parentPath: '/shop/apparel',
    ctaLabel: 'Shop Polos',
    benefits: [
      { title: 'Embroidered Logos', desc: 'Crisp, colourfast thread embroidery that looks professional and survives repeated industrial washing.' },
      { title: 'Breathable Fabrics', desc: 'Moisture-wicking piqué and performance blends that stay comfortable through a full shift.' },
      { title: 'Consistent Team Look', desc: 'Order one style across a whole team and everyone matches — the core of a professional uniform.' },
    ],
    specs: [
      { label: 'Styles', value: 'Classic fit, modern slim fit, performance/moisture-wicking' },
      { label: 'Material options', value: 'Cotton piqué, cotton/poly blend, 100% performance polyester' },
      { label: 'Sizes', value: 'XS to 4XL' },
      { label: 'Branding options', value: 'Embroidered left chest, full embroidery, or printed logos' },
      { label: 'Typical turnaround', value: '5–7 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the difference between a polo and a polo shirt?', a: 'They are the same thing — polo shirt is simply the more common way of referring to the collared knit shirt popular for workwear, golf, and team uniforms. Both terms refer to a collared shirt with a short sleeve and typically two or three buttons.' },
      { q: 'Can polo logos be embroidered?', a: 'Yes, and embroidery is the most popular option for polos because it gives a clean, professional look and is very durable. We can also print for designs with more colour or a photographic feel.' },
      { q: 'Are performance polos suitable for active work?', a: 'Yes. Performance polyester polos wick moisture and dry quickly, making them ideal for outdoor work, active roles, and events. Cotton polos are softer and more breathable for office and indoor roles.' },
      { q: 'Can I order polos in multiple colours and sizes?', a: 'Yes. A single order can mix colours and sizes while keeping the branding identical on every piece, which is standard for team and corporate uniform orders.' },
    ],
    related: ['custom-uniforms', 'custom-t-shirts', 'custom-hoodies', 'custom-caps'],
    products: [{ nameIncludes: 'polo' }],
  },
  {
    slug: 'custom-caps',
    name: 'Caps & Hats',
    tagline: 'Embroidered and printed caps for teams and brands',
    metaTitle: 'Custom Cap & Hat Printing Toronto | Embroidered Baseball Caps',
    metaDescription:
      'Custom cap and hat printing and embroidery in Toronto. Structured and unstructured baseball caps, snapbacks, and trucker hats with embroidered logos, fitted sizing, and bulk pricing for teams and brands.',
    eyebrow: 'Caps & Hats',
    heading: 'Caps And Hats That Turn Heads — And Fit Properly.',
    intro:
      'A good cap is one of the highest-impact, lowest-cost brand items you can hand out. We produce structured and unstructured baseball caps, snapbacks, and trucker hats with clean embroidered or printed logos, in fitted and adjustable sizes so everyone gets a cap that actually fits them.',
    image: '/studio-cap.png',
    parentSlug: 'apparel',
    parentName: 'Apparel',
    parentPath: '/shop/apparel',
    ctaLabel: 'Shop Caps & Hats',
    benefits: [
      { title: 'Proper Fit For Everyone', desc: 'Fitted and adjustable sizing, including kids sizes, so a cap actually stays on the head it is meant for.' },
      { title: 'Clean Embroidery', desc: 'Crisp embroidered logos and wordmarks with proper thread weight and stitching for a professional finish.' },
      { title: 'Bulk Friendly', desc: 'Ideal for teams, events, and giveaways — with pricing that improves as the quantity goes up.' },
    ],
    specs: [
      { label: 'Styles', value: 'Unstructured dad hat, structured 5-panel, snapback, trucker, beanie' },
      { label: 'Closure options', value: 'Adjustable strap, snapback, fitted, or elastic' },
      { label: 'Branding options', value: '3D puff embroidery, flat embroidery, or printed graphics' },
      { label: 'Sizes', value: 'Adult fitted, adjustable one-size, and kids sizes' },
      { label: 'Typical turnaround', value: '5–7 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the difference between a structured and unstructured cap?', a: 'A structured cap has a firm front panel that holds its shape and looks more formal and premium. An unstructured cap has a softer, lower-profile front and a relaxed, vintage feel. Structured suits corporate branding; unstructured suits casual streetwear and lifestyle brands.' },
      { q: 'How many colours can an embroidered cap logo have?', a: 'Thread embroidery supports up to about 6 to 8 thread colours depending on complexity. For more colours or a photographic look, we recommend printing the logo on an appliqué patch or using a woven patch instead.' },
      { q: 'Can I get an embroidered logo on a cap?', a: 'Yes, embroidery is the most common and premium method for caps. We can also do printed graphics, woven patches, and leather patches depending on the style you are after.' },
      { q: 'Are there kids sizes available?', a: 'Yes, we offer youth and kids sizing so the whole family or team can match. Let us know the age range and we will confirm the appropriate sizes.' },
    ],
    related: ['custom-t-shirts', 'custom-polos', 'custom-uniforms', 'custom-hoodies'],
    products: [{ slug: 'cap' }, { nameIncludes: 'cap' }, { nameIncludes: 'hat' }],
  },
  {
    slug: 'custom-uniforms',
    name: 'Uniforms & Workwear',
    tagline: 'Branded uniforms, aprons and workwear',
    metaTitle: 'Custom Uniforms & Workwear Toronto | Branded Team Uniform Printing',
    metaDescription:
      'Custom uniforms and branded workwear in Toronto. Embroidered and printed uniforms, aprons, chef coats, and staff workwear for restaurants, salons, and teams — with bulk pricing and size consistency.',
    eyebrow: 'Uniforms & Workwear',
    heading: 'Uniforms That Build A Brand And Hold Up To Real Work.',
    intro:
      'Uniforms take more abuse than any other printed garment — daily washing, stains, and constant wear. We build branded uniforms and workwear in durable, colourfast fabrics with embroidery and printing that survives industrial laundering, so your team looks consistent shift after shift without the logo cracking or fading.',
    image: '/studio-hoodie.png',
    parentSlug: 'apparel',
    parentName: 'Apparel',
    parentPath: '/shop/apparel',
    ctaLabel: 'Shop Uniforms & Workwear',
    benefits: [
      { title: 'Laundry-Durable Branding', desc: 'Embroidery and industrial printing that survive repeated hot washes without cracking, fading, or peeling.' },
      { title: 'Range Of Workwear', desc: 'Aprons, chef coats, polos, tees, and outerwear — the full range your team actually needs, branded consistently.' },
      { title: 'Consistent Sizing', desc: 'Coordinated sizing across the whole team, with replacements and additions easy to match later.' },
    ],
    specs: [
      { label: 'Product range', value: 'Aprons, chef coats, server shirts, salon tunics, polos, tees, outerwear' },
      { label: 'Material options', value: 'Poly-cotton twill, poly-canon, durable performance blends' },
      { label: 'Branding options', value: 'Embroidered logo, printed logo, woven patches' },
      { label: 'Sizes', value: 'XS to 5XL for full range coverage' },
      { label: 'Typical turnaround', value: '7–10 business days after artwork approval' },
    ],
    faqs: [
      { q: 'Will the logo survive industrial washing?', a: 'Yes. We use embroidery and industrial-grade printing methods designed to withstand commercial laundering, including hot washes and high heat. We will recommend the right method based on your washing process.' },
      { q: 'Can you match colours across different uniform items?', a: 'Yes. We colour-match logos and fabrics across every item in a uniform order so a polo, apron, and shirt from the same order look like a set.' },
      { q: 'Do you offer uniforms for restaurants specifically?', a: 'Yes. We produce aprons, chef coats, front-of-house shirts, and aprons with pockets for hospitality teams, all in food-service-appropriate durable fabrics.' },
      { q: 'How do I order uniforms for a whole team?', a: 'Send us your logo, the item types you need, and the size breakdown for your team. We will put together a quote with bulk pricing and confirm the timeline before production starts.' },
    ],
    related: ['custom-polos', 'custom-t-shirts', 'custom-hoodies', 'custom-caps'],
    products: [{ nameIncludes: 'uniform' }, { nameIncludes: 'apron' }, { nameIncludes: 'workwear' }],
  },
]

export const PROMO_SUBCATEGORIES: SubCategory[] = [
  {
    slug: 'custom-mugs',
    name: 'Custom Mugs',
    tagline: 'Printed mugs and coffee cups',
    metaTitle: 'Custom Mug Printing Toronto | Branded Coffee Mugs & Cups',
    metaDescription:
      'Custom mug printing in Toronto for branded coffee mugs, travel tumblers, and cups. Dishwasher-safe, vibrant wrap printing, bulk pricing, and gift-ready packaging for clients and team.',
    eyebrow: 'Custom Mugs',
    heading: 'Mugs And Cups That Keep Your Brand On The Desk Every Day.',
    intro:
      'There is no better daily reminder of your business than a mug sitting on a client\'s desk, full of coffee. We print vibrant, dishwasher-safe mugs and travel cups in ceramic, glass, and stainless steel, with full-wrap artwork that survives daily use and makes a genuinely popular client or team gift.',
    image: '/promo-mugs.jpeg',
    parentSlug: 'promotional-products',
    parentName: 'Promotional Products',
    parentPath: '/shop/promotional-products',
    ctaLabel: 'Shop Custom Mugs',
    benefits: [
      { title: 'Dishwasher & Microwave Safe', desc: 'Sublimation and durable coatings that stay vibrant through years of daily washing without fading or cracking.' },
      { title: 'Wrap-Around Printing', desc: 'Artwork wraps the full surface of the cup, so your design is visible from every angle as it is held.' },
      { title: 'Gift-Ready', desc: 'Professionally packaged and easy to bulk order as a client gift, team welcome gift, or event giveaway.' },
    ],
    specs: [
      { label: 'Styles', value: 'Classic ceramic mug, glass mug, travel tumbler, latte cup' },
      { label: 'Sizes', value: '11oz, 12oz, 15oz, and 16oz travel tumblers' },
      { label: 'Print method', value: 'Sublimation for photo-quality, durable full-wrap printing' },
      { label: 'Safe for', value: 'Dishwasher and microwave safe' },
      { label: 'Typical turnaround', value: '3–5 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the best artwork for a mug?', a: 'Photographic or detailed images work best on mugs, printed via sublimation at high quality. Send a high-resolution image (at least 300 DPI at print size, or 3000×3000 pixels) and we will handle the rest. Logos and text also print crisply.' },
      { q: 'Are printed mugs dishwasher safe?', a: 'Yes. Our printed mugs use durable sublimation coatings that are dishwasher and microwave safe, so they will not fade or crack from everyday washing.' },
      { q: 'What is a good minimum order for branded mugs?', a: 'Mugs are a great bulk giveaway item and are typically ordered in the dozens to hundreds. There is no strict minimum, but per-unit pricing drops meaningfully at higher quantities.' },
      { q: 'Can I print on both sides of a mug?', a: 'Yes, artwork can wrap the full surface of the mug so your design is visible from any angle it is held or viewed from.' },
    ],
    related: ['custom-tumblers', 'custom-tote-bags', 'custom-pens', 'custom-keychains'],
    products: [{ slug: 'promotional-mugs' }, { nameIncludes: 'mug' }, { nameIncludes: 'cup' }],
  },
  {
    slug: 'custom-tumblers',
    name: 'Tumblers & Bottles',
    tagline: 'Insulated drinkware and water bottles',
    metaTitle: 'Custom Tumbler & Water Bottle Printing Toronto | Branded Drinkware',
    metaDescription:
      'Custom tumbler and water bottle printing in Toronto. Insulated stainless steel tumblers, water bottles, and drinkware with durable laser engraving and vibrant printing — ideal bulk gifts for teams and clients.',
    eyebrow: 'Tumblers & Bottles',
    heading: 'Insulated Drinkware That Travels And Shows Your Brand.',
    intro:
      'Insulated tumblers and water bottles are among the most-used promotional items in existence — which is exactly why they work. We brand stainless steel and plastic drinkware with laser engraving and vibrant printing, producing items that keep drinks hot or cold and keep your logo in view every single day.',
    image: '/promp.png',
    parentSlug: 'promotional-products',
    parentName: 'Promotional Products',
    parentPath: '/shop/promotional-products',
    ctaLabel: 'Shop Tumblers & Bottles',
    benefits: [
      { title: 'Laser Engraved Options', desc: 'Permanent laser engraving on stainless steel that will never scratch, peel, or fade off.' },
      { title: 'Genuinely Insulated', desc: 'Double-wall vacuum insulation that keeps drinks hot or cold for hours, so the gift actually gets used.' },
      { title: 'Great Bulk Gift', desc: 'A popular, high-reuse giveaway for teams, conferences, and client appreciation that lasts for years.' },
    ],
    specs: [
      { label: 'Styles', value: 'Insulated tumbler, sports water bottle, classic water bottle, travel mug' },
      { label: 'Sizes', value: '17oz, 20oz, 25oz, 32oz, 40oz' },
      { label: 'Material options', value: 'Stainless steel (double-wall insulated), BPA-free plastic, glass' },
      { label: 'Branding methods', value: 'Laser engraving, UV printing, full-wrap print' },
      { label: 'Typical turnaround', value: '3–5 business days after artwork approval' },
    ],
    faqs: [
      { q: 'Laser engraving or printing for tumblers?', a: 'Laser engraving is permanent and ideal for stainless steel — it will never scratch or peel off, though it is typically a single colour. Full-colour printing is better for detailed, multi-colour logos and works on plastic tumblers.' },
      { q: 'Are the tumblers actually insulated?', a: 'Yes, our stainless steel options use double-wall vacuum insulation, keeping drinks hot for around 12 hours and cold for around 24 hours.' },
      { q: 'What size tumbler is most popular?', a: 'The 20oz and 25oz sizes are the most popular, as they fit standard car cup holders and are large enough for a full day of use without being bulky.' },
      { q: 'Can I order these in bulk for a team?', a: 'Absolutely. Tumblers and bottles are one of the most popular bulk gifts for teams and conference giveaways, and per-unit pricing drops as quantities increase.' },
    ],
    related: ['custom-mugs', 'custom-tote-bags', 'custom-keychains', 'custom-pens'],
    products: [{ nameIncludes: 'tumbler' }, { nameIncludes: 'bottle' }, { nameIncludes: 'drinkware' }],
  },
  {
    slug: 'custom-tote-bags',
    name: 'Tote Bags',
    tagline: 'Reusable canvas and non-woven totes',
    metaTitle: 'Custom Tote Bag Printing Toronto | Reusable Branded Tote Bags',
    metaDescription:
      'Custom tote bag printing in Toronto. Canvas, non-woven, and reusable tote bags for events, retail, and corporate giveaways — strong stitching, vibrant printing, and bulk pricing for eco-friendly branding.',
    eyebrow: 'Tote Bags',
    heading: 'Tote Bags Your Customers Actually Reuse.',
    intro:
      'Tote bags are the classic reusable promotional item — useful, visible, and increasingly expected as a greener alternative to single-use plastic. We produce canvas and non-woven totes with strong stitching and vibrant printing, a genuinely popular choice for event giveaways, retail shopping bags, and corporate gifts.',
    image: '/promo-mugs.jpeg',
    parentSlug: 'promotional-products',
    parentName: 'Promotional Products',
    parentPath: '/shop/promotional-products',
    ctaLabel: 'Shop Tote Bags',
    benefits: [
      { title: 'Reusable & Practical', desc: 'Sturdy, washable totes that customers use for shopping and errands long after the event ends.' },
      { title: 'Strong Stitched Seams', desc: 'Reinforced handles and seams that hold real weight, not just lightweight giveaways.' },
      { title: 'Eco-Friendly Option', desc: 'A reusable alternative to single-use plastic bags, which increasingly matters to customers.' },
    ],
    specs: [
      { label: 'Styles', value: 'Classic shopper, non-woven, zippered, gusset tote' },
      { label: 'Material options', value: 'Cotton canvas, poly canvas, non-woven polypropylene, recycled materials' },
      { label: 'Sizes', value: 'Standard tote, jumbo shopper, small gift tote' },
      { label: 'Branding methods', value: 'Screen print, embroidery, heat transfer, full-colour print' },
      { label: 'Typical turnaround', value: '5–7 business days after artwork approval' },
    ],
    faqs: [
      { q: 'Are tote bags good for eco-friendly branding?', a: 'Yes. Reusable tote bags are a practical alternative to single-use plastic bags, and customers increasingly appreciate and reuse them. We also offer recycled and organic material options for a stronger sustainability story.' },
      { q: 'How strong are the tote bag handles?', a: 'Our totes feature reinforced, double-stitched handles designed to carry typical shopping loads comfortably. We can specify heavier-gauge material if you need bags for bulk or industrial use.' },
      { q: 'Can I get tote bags in my brand colour?', a: 'Yes. We can produce totes in a range of natural and dyed fabric colours, and print your artwork in full colour, so the bag itself can match your brand palette.' },
      { q: 'What is a good quantity to order for an event?', a: 'For conferences and events, ordering one per attendee plus 10% extra is a common guideline. Per-unit pricing drops significantly at higher quantities, so it is worth ordering comfortably above your minimum.' },
    ],
    related: ['custom-mugs', 'custom-tumblers', 'custom-pens', 'custom-keychains'],
    products: [{ slug: 'branded-tote-bags' }, { nameIncludes: 'tote' }, { nameIncludes: 'bag' }],
  },
  {
    slug: 'custom-pens',
    name: 'Pens & Writing',
    tagline: 'Branded pens, notebooks and desk items',
    metaTitle: 'Custom Pen Printing Toronto | Branded Pens, Notebooks & Desk Items',
    metaDescription:
      'Custom pen and stationery printing in Toronto. Branded ballpoint pens, notebooks, and desk items with printed or engraved logos — reliable, cost-effective bulk gifts for clients, events, and teams.',
    eyebrow: 'Pens & Writing',
    heading: 'Small Gifts That Land Every Day — Pens And Desk Items.',
    intro:
      'Sometimes the most effective branded gift is the one a client uses every single day. Branded pens, notebooks, and desk accessories sit on desks and in pockets for years, giving your brand far more repeated exposure per dollar than almost any other promotional item. Ideal for client gifts, conferences, and onboarding packages.',
    image: '/promp.png',
    parentSlug: 'promotional-products',
    parentName: 'Promotional Products',
    parentPath: '/shop/promotional-products',
    ctaLabel: 'Shop Pens & Writing',
    benefits: [
      { title: 'Constant Daily Exposure', desc: 'A pen on a desk or in a pocket is one of the highest-frequency impressions you can buy.' },
      { title: 'Low Cost, High Reach', desc: 'One of the most cost-effective branded giveaways, making them perfect for large-volume events and onboarding packs.' },
      { title: 'Printed Or Engraved', desc: 'Screen printed for colour artwork, or laser engraved for a permanent premium metal finish.' },
    ],
    specs: [
      { label: 'Product range', value: 'Ballpoint pens, rollerball pens, mechanical pencils, notebooks, desk pads' },
      { label: 'Materials', value: 'Plastic, metal, recycled plastic, bamboo, and paper' },
      { label: 'Branding methods', value: 'Screen print, pad print, laser engraving' },
      { label: 'Notebook options', value: 'A5 and A4 hardbound and softcover notebooks' },
      { label: 'Typical turnaround', value: '3–7 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the best branded gift for a conference?', a: 'Pens and notebooks are consistently among the most appreciated conference giveaway items, because attendees actually use them for note-taking throughout the event. Pairing both together makes a practical, professional welcome kit.' },
      { q: 'Can pens be laser engraved?', a: 'Yes, metal pens can be laser engraved for a permanent, premium finish that will not wear off. Plastic pens are typically printed or pad printed.' },
      { q: 'What is the minimum order for branded pens?', a: 'Pens are one of the most economical branded items, so they can often be ordered in smaller runs than other products. Per-unit pricing drops further at higher quantities.' },
      { q: 'Do you offer eco-friendly pen options?', a: 'Yes, we offer recycled plastic, bamboo, and other sustainable pen materials for clients looking for greener promotional options.' },
    ],
    related: ['custom-mugs', 'custom-tote-bags', 'custom-keychains', 'custom-tumblers'],
    products: [{ nameIncludes: 'pen' }, { nameIncludes: 'notebook' }, { nameIncludes: 'writing' }],
  },
  {
    slug: 'custom-keychains',
    name: 'Keychains',
    tagline: 'Branded keychains and tags',
    metaTitle: 'Custom Keychain Printing Toronto | Branded Keychains & Key Tags',
    metaDescription:
      'Custom keychain printing in Toronto. Acrylic, leather, metal, and PVC keychains with your logo — popular bulk giveaways for events, hotels, and businesses.',
    eyebrow: 'Keychains',
    heading: 'Keychains That Travel Everywhere Your Brand Should Go.',
    intro:
      'Keychains are small, affordable, and genuinely useful — and they go everywhere their owner goes, turning every set of keys into a moving advertisement. We produce custom keychains in acrylic, leather, metal, and PVC, a popular giveaway for hotels, events, and businesses looking for a low-cost branded item with real reach.',
    image: '/promp.png',
    parentSlug: 'promotional-products',
    parentName: 'Promotional Products',
    parentPath: '/shop/promotional-products',
    ctaLabel: 'Shop Keychains',
    benefits: [
      { title: 'Everyday Visibility', desc: 'Keys go everywhere their owner goes, giving your brand repeated exposure daily at a low cost per unit.' },
      { title: 'Genuinely Useful', desc: 'A keychain is something people actually keep, so it is not immediately discarded like a cheap flyer.' },
      { title: 'Flexible Style', desc: 'Available in acrylic, leather, metal, and PVC, with custom shapes to suit your logo and budget.' },
    ],
    specs: [
      { label: 'Styles', value: 'Acrylic, leather, metal, PVC/rubber, epoxy dome' },
      { label: 'Shapes', value: 'Standard, custom die-cut to your logo' },
      { label: 'Branding methods', value: 'Full-colour print, embossing, engraving, domed epoxy' },
      { label: 'Attachments', value: 'Split ring, chain, lobster clasp, leather strap' },
      { label: 'Typical turnaround', value: '5–7 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the best material for a custom keychain?', a: 'Acrylic is the most popular for full-colour, detailed logos. Metal gives a premium, durable feel and suits engraved designs. Leather gives a classy, upscale look. PVC is the most economical option for simple designs and shapes.' },
      { q: 'Can keychains be cut into a custom shape?', a: 'Yes, we can die-cut keychains into a custom shape that follows the outline of your logo or brand mark, which gives a distinctive, memorable giveaway.' },
      { q: 'Are keychains a good giveaway item?', a: 'Yes, they are one of the most cost-effective branded giveaways while still being genuinely useful, which makes them far less likely to be thrown away than a paper item.' },
      { q: 'What is the minimum order for custom keychains?', a: 'Keychains can often be ordered in relatively small runs. Per-unit pricing drops as the quantity increases, so they are well suited to both small gifts and large event handouts.' },
    ],
    related: ['custom-mugs', 'custom-tote-bags', 'custom-pens', 'custom-tumblers'],
    products: [{ nameIncludes: 'keychain' }, { nameIncludes: 'keyring' }],
  },
]

export const PRINT_SUBCATEGORIES: SubCategory[] = [
  {
    slug: 'business-cards',
    name: 'Business Cards',
    tagline: 'Premium cards, thick stock and rounded corners',
    metaTitle: 'Custom Business Card Printing Toronto | Premium Business Cards',
    metaDescription:
      'Custom business card printing in Toronto. Premium and standard stocks, matte, gloss, soft-touch, and embossed finishes, rounded corners, and free file checks on every order.',
    eyebrow: 'Business Cards',
    heading: 'Business Cards People Actually Keep.',
    intro:
      'Your business card is often the only physical thing a new contact walks away with, so it needs to feel considered. We print on premium and standard stocks with a range of finishes — from soft-touch and embossed to modern ultra-thick — so your card matches the quality of your brand, not just the minimum spec.',
    image: '/premium-business-card.png',
    parentSlug: 'business-printing',
    parentName: 'Business Printing',
    parentPath: '/shop/business-printing',
    ctaLabel: 'Shop Business Cards',
    benefits: [
      { title: 'Premium Paper Stocks', desc: 'From standard 16pt to ultra-thick 32pt, plus textured, coloured, and metallic stocks for a premium feel.' },
      { title: 'Finishing That Feels Good', desc: 'Matte, gloss, soft-touch lamination, embossing, foil, and spot UV for a card that feels as good as it looks.' },
      { title: 'Free File Check', desc: 'Every order gets a free check for resolution, bleed, and colour mode before it prints, so no surprises.' },
    ],
    specs: [
      { label: 'Common sizes', value: '3.5"×2", 2"×3.5", 2.125"×3.5" and custom sizes' },
      { label: 'Paper stocks', value: '16pt, 18pt, 24pt, 32pt premium, plus textured, coloured, and metallic' },
      { label: 'Finishing', value: 'Matte, gloss, soft-touch, embossed, debossed, foil, spot UV' },
      { label: 'Corner options', value: 'Square, rounded, and die-cut custom shapes' },
      { label: 'Typical turnaround', value: '2–4 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What paper thickness should I choose for business cards?', a: 'For a standard professional card, 16pt is typical. For a premium, modern feel, 24pt or 32pt works well and feels noticeably more substantial. Anything above 24pt suits upscale brands best, and 32pt is our thickest option.' },
      { q: 'What is the difference between matte and gloss business cards?', a: 'Matte cards have a soft, non-glare finish and feel more premium and modern. Gloss cards are shiny and vibrant, making colours and photos pop, but they can create glare. Soft-touch lamination sits in between, feeling velvety and expensive.' },
      { q: 'Can you print foil or embossed business cards?', a: 'Yes. Foil stamping, embossing, debossing, and spot UV are all available for a premium finish. These are great for logos and wordmarks on upscale cards.' },
      { q: 'Do I need to provide print-ready artwork?', a: 'Ideally yes, but do not worry if you only have a logo or a Word document. We offer free file checks on every order and our design team can create print-ready artwork for you if needed.' },
    ],
    related: ['flyers-and-brochures', 'postcards-and-coupons', 'custom-folders', 'certificates-and-awards'],
    products: [{ slug: 'premium-business-cards' }, { nameIncludes: 'business card' }],
  },
  {
    slug: 'flyers-and-brochures',
    name: 'Flyers & Brochures',
    tagline: 'Marketing flyers, leaflets and trifolds',
    metaTitle: 'Flyer & Brochure Printing Toronto | Marketing Flyers and Brochures',
    metaDescription:
      'Flyer and brochure printing in Toronto. Marketing flyers, leaflets, trifolds, and bi-fold brochures on premium paper, with full-colour printing, folding, and free file checks on every order.',
    eyebrow: 'Flyers & Brochures',
    heading: 'Flyers And Brochures That Get Read, Not Recycled.',
    intro:
      'A flyer has one job — get attention and communicate a message fast. We produce full-colour flyers, leaflets, and folded brochures on premium stocks with proper folding and finishing, so your marketing material stands out in a stack of leaflets and survives long enough to do its job.',
    image: '/business-card.png',
    parentSlug: 'business-printing',
    parentName: 'Business Printing',
    parentPath: '/shop/business-printing',
    ctaLabel: 'Shop Flyers & Brochures',
    benefits: [
      { title: 'Premium Marketing Stocks', desc: 'A selection of premium and textured papers so your flyer feels more substantial than the standard cheap stock.' },
      { title: 'Folding & Finishing', desc: 'Trifold, bifold, gatefold, and saddle-stitched options to turn a flat sheet into a proper brochure.' },
      { title: 'Consistent Brand Colour', desc: 'Colour-managed full-colour printing that matches your brand across every piece of marketing material.' },
    ],
    specs: [
      { label: 'Common sizes', value: '8.5"×11", A4, 5"×7", 4"×6", 8.5"×14" legal and custom' },
      { label: 'Paper stocks', value: '80lb, 100lb, 130lb gloss or matte text, and premium textured stocks' },
      { label: 'Folding options', value: 'Flat, half-fold, trifold (letter fold), gatefold, roll fold' },
      { label: 'Branding options', value: 'Front, back, and inside cover printing' },
      { label: 'Typical turnaround', value: '2–4 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the difference between a flyer and a brochure?', a: 'A flyer is a single sheet, usually 8.5"×11" or A4, printed on one or both sides, typically to promote an event or offer. A brochure is a folded multi-page piece, usually tri-fold, designed to hold more detailed information about your business or services.' },
      { q: 'What paper should I use for flyers?', a: 'For a professional look, 100lb or 130lb gloss or matte text is ideal — heavier than standard copy paper but still light enough to fold. Gloss shows vibrant colour and images, while matte is more elegant and easier to read for text-heavy flyers.' },
      { q: 'Can you fold my brochures for me?', a: 'Yes, we offer half-fold, trifold, gatefold, and roll fold options on brochures and flyers, so you receive them print-ready rather than having to fold them by hand.' },
      { q: 'Should flyers be printed single or double-sided?', a: 'Double-sided printing is standard and more cost-effective per panel, letting you use the back for extra content, a map, or a QR code. Single-sided is only needed if the back must stay blank.' },
    ],
    related: ['business-cards', 'postcards-and-coupons', 'custom-folders', 'certificates-and-awards'],
    products: [{ slug: 'flyers-brochures' }, { nameIncludes: 'flyer' }, { nameIncludes: 'brochure' }, { nameIncludes: 'leaflet' }],
  },
  {
    slug: 'postcards-and-coupons',
    name: 'Postcards & Coupons',
    tagline: 'Direct mail postcards and coupon cards',
    metaTitle: 'Custom Postcard Printing Toronto | Direct Mail Postcards & Coupon Cards',
    metaDescription:
      'Custom postcard and coupon card printing in Toronto. Direct mail postcards, 6x9 mailers, and coupon cards on premium stock, ideal for local marketing and customer mailing campaigns.',
    eyebrow: 'Postcards & Coupons',
    heading: 'Postcards & Coupons That Work The Mailbox.',
    intro:
      'A well-designed postcard gets read — it is physical, tangible, and lands directly in a household mailbox. We print direct mail postcards and coupon cards on premium stock with vibrant colour, a proper finish, and postal-ready dimensions, ideal for local marketing, seasonal offers, and customer mailings.',
    image: '/business-card.png',
    parentSlug: 'business-printing',
    parentName: 'Business Printing',
    parentPath: '/shop/business-printing',
    ctaLabel: 'Shop Postcards & Coupons',
    benefits: [
      { title: 'Mailbox-Ready Sizes', desc: 'Standard postal dimensions, so your cards qualify for the lowest possible postage rates.' },
      { title: 'Premium Card Stock', desc: 'Printed on proper card stock, not paper, so your postcards feel substantial in the hand.' },
      { title: 'Strong Coupon Layouts', desc: 'Designed to hold a scannable coupon or QR code, with clear calls-to-action that convert.' },
    ],
    specs: [
      { label: 'Common sizes', value: '4"×6", 5"×7", 6"×9" (mailer), 8.5"×11" coupon cards' },
      { label: 'Paper stocks', value: '100lb, 130lb, 16pt, and premium textured card stocks' },
      { label: 'Finishing', value: 'Matte, gloss, soft-touch, rounded corners' },
      { label: 'Branding options', value: 'Full-colour front and back, tear-off coupon perforation' },
      { label: 'Typical turnaround', value: '2–4 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What size is best for a direct mail postcard?', a: 'The 4"×6" size is the most common for direct mail and qualifies for standard postcard postage. 5"×7" and 6"×9" are larger options that allow more space for detail, though they may require extra postage.' },
      { q: 'Can I put a coupon on a postcard?', a: 'Yes. We can print coupons on the card itself, or produce tear-off coupon cards with a perforation, and we can add a scannable QR code that links directly to your offer.' },
      { q: 'How many colours can a postcard have?', a: 'Postcards are printed in full colour on both sides, so you are not limited to a single ink colour the way you would be with vinyl signs. Photographs and gradients reproduce beautifully.' },
      { q: 'Are postcards good for local marketing?', a: 'Yes. Direct mail postcards are a proven local marketing tool, especially for restaurants, retailers, and service businesses reaching a defined geographic area. Combined with a trackable offer, they are easy to measure.' },
    ],
    related: ['business-cards', 'flyers-and-brochures', 'custom-folders', 'certificates-and-awards'],
    products: [{ nameIncludes: 'postcard' }, { nameIncludes: 'coupon' }, { nameIncludes: 'mailer' }],
  },
  {
    slug: 'custom-folders',
    name: 'Folders & Presentation',
    tagline: 'Presentation folders and document holders',
    metaTitle: 'Custom Presentation Folder Printing Toronto | Branded Document Folders',
    metaDescription:
      'Custom presentation folder and document holder printing in Toronto. Letter-size, legal-size, and pocket folders with your logo, perfect for proposals, pitch decks, and client presentations.',
    eyebrow: 'Folders & Presentation',
    heading: 'Presentation Folders That Make The Whole Package.',
    intro:
      'The folder is the first thing a client touches when they receive your proposal or pitch deck. We produce branded presentation folders in letter and legal sizes, with pockets, that turn a stack of loose pages into a polished, professional package — a small detail that noticeably elevates how your materials are received.',
    image: '/premium-business-card.png',
    parentSlug: 'business-printing',
    parentName: 'Business Printing',
    parentPath: '/shop/business-printing',
    ctaLabel: 'Shop Folders & Presentation',
    benefits: [
      { title: 'Polished Presentation', desc: 'Turns loose documents into a professional package that reflects care and attention to detail.' },
      { title: 'Custom Branding Inside And Out', desc: 'Logo printed on the cover, spine, and interior pocket for a fully branded piece.' },
      { title: 'Multiple Pocket Styles', desc: 'Choose from straight, curved, and die-cut pockets to hold documents neatly and securely.' },
    ],
    specs: [
      { label: 'Common sizes', value: 'Letter 9"×12", legal 9"×14", A4, and oversized custom' },
      { label: 'Paper stocks', value: 'Gloss, matte, textured, and premium cover weights' },
      { label: 'Pocket options', value: 'Straight-back, curved-back, and die-cut pockets' },
      { label: 'Branding options', value: 'Cover, spine, and interior pocket printing' },
      { label: 'Typical turnaround', value: '3–5 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What size presentation folder do I need?', a: 'Letter size (9"×12") fits standard 8.5"×11" documents and is the most common choice for North American proposals. Legal size (9"×14") fits legal documents, and A4 is used for most international clients.' },
      { q: 'Can I print my logo inside the folder too?', a: 'Yes, the interior pocket and back panel can both be branded in addition to the cover, for a fully branded piece that looks premium from every angle.' },
      { q: 'What paper is best for a presentation folder?', a: 'A heavier cover weight in the 130lb to 16pt range gives the folder a substantial, premium feel. Textured or soft-touch stocks work well for a more upscale, modern look.' },
      { q: 'Can these hold thick documents or bound reports?', a: 'Yes. Straight-back and curved-back pockets are available in different depths to accommodate standard documents as well as thicker bound reports and pitch decks.' },
    ],
    related: ['business-cards', 'flyers-and-brochures', 'certificates-and-awards', 'postcards-and-coupons'],
    products: [{ nameIncludes: 'folder' }, { nameIncludes: 'presentation' }],
  },
  {
    slug: 'certificates-and-awards',
    name: 'Certificates & Awards',
    tagline: 'Certificates, appreciation letters and awards',
    metaTitle: 'Custom Certificate Printing Toronto | Awards & Appreciation Certificates',
    metaDescription:
      'Custom certificate and award printing in Toronto. Certificates of appreciation, completion, and recognition on premium paper with elegant borders, embossing, and foil options.',
    eyebrow: 'Certificates & Awards',
    heading: 'Certificates & Awards That Feel Worth Framing.',
    intro:
      'A certificate is something people keep and display for years, so it deserves a finish that matches its significance. We print certificates of appreciation, completion, and recognition on premium paper with elegant borders, embossing, and foil accents — formal enough to frame and commemorate.',
    image: '/premium-business-card.png',
    parentSlug: 'business-printing',
    parentName: 'Business Printing',
    parentPath: '/shop/business-printing',
    ctaLabel: 'Shop Certificates & Awards',
    benefits: [
      { title: 'Framing-Ready Finish', desc: 'Premium paper and elegant borders that look polished under glass or in a frame.' },
      { title: 'Elegant Accents', desc: 'Embossing, foil, and decorative borders for a formal, commemorative look.' },
      { title: 'Bulk For Events', desc: 'Print in the quantity your event, class, or awards ceremony requires, with consistent quality throughout.' },
    ],
    specs: [
      { label: 'Common sizes', value: 'Letter 8.5"×11", A4, landscape 11"×8.5", and custom' },
      { label: 'Paper stocks', value: 'Premium textured, laid, and linen cover stocks' },
      { label: 'Finishing', value: 'Border printing, embossing, foil, and deckled edges' },
      { label: 'Orientation', value: 'Portrait or landscape' },
      { label: 'Typical turnaround', value: '3–5 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the difference between a certificate and an award?', a: 'A certificate typically recognises participation, completion, or appreciation and is less formal. An award recognises outstanding achievement and is usually more formal, often with embossing, foil, or a heavier premium stock. Both can be framed and displayed.' },
      { q: 'What size should a certificate be?', a: 'Letter size (8.5"×11") is the most common and frames perfectly in standard letter frames. Landscape orientation is often used for awards, while portrait suits formal certificates of appreciation.' },
      { q: 'Can certificates be embossed or foiled?', a: 'Yes, embossing, debossing, and foil stamping are all available, and add a formal, premium look that is appropriate for recognition and awards.' },
      { q: 'Can I order certificates in bulk for a class or event?', a: 'Yes, certificates are commonly ordered in bulk for classes, courses, and award ceremonies. Pricing improves at higher quantities, and we ensure consistent quality and colour across the entire run.' },
    ],
    related: ['business-cards', 'custom-folders', 'flyers-and-brochures', 'postcards-and-coupons'],
    products: [{ nameIncludes: 'certificate' }, { nameIncludes: 'award' }, { nameIncludes: 'appreciation' }],
  },
]

export const EMBROIDERY_SUBCATEGORIES: SubCategory[] = [
  {
    slug: 'embroidered-caps',
    name: 'Embroidered Caps',
    tagline: 'Precision embroidery on structured and unstructured caps',
    metaTitle: 'Embroidered Cap Printing Toronto | Custom Embroidered Hats',
    metaDescription:
      'Custom embroidered caps and hats in Toronto. Crisp thread embroidery on structured, unstructured, snapback, and trucker caps — perfect for teams, brands, and bulk orders.',
    eyebrow: 'Embroidered Caps',
    heading: 'Embroidered Caps With Stitching You Can Feel.',
    intro:
      'Embroidery is what separates a premium cap from a cheap printed one — the logo has real texture and dimension, and it will not crack or peel after a year of washing. We produce embroidered caps in structured, unstructured, snapback, and trucker styles with clean, precise stitching and proper thread colours.',
    image: '/studio-cap.png',
    parentSlug: 'embroidery',
    parentName: 'Embroidery',
    parentPath: '/shop/embroidery',
    ctaLabel: 'Shop Embroidered Caps',
    benefits: [
      { title: 'Real Texture & Dimension', desc: 'Thread embroidery gives the logo a raised, premium feel that printing cannot match.' },
      { title: 'Built To Outlast Printing', desc: 'Embroidery will not crack, peel, or fade the way printed logos do over time.' },
      { title: 'Clean Stitching', desc: 'Precise thread weight and stitch control for a professional, even finish every time.' },
    ],
    specs: [
      { label: 'Styles', value: 'Unstructured dad hat, structured 5-panel, snapback, trucker' },
      { label: 'Branding options', value: 'Flat embroidery, 3D puff embroidery, woven patches' },
      { label: 'Thread colours', value: 'Wide thread colour range, custom matched to your brand' },
      { label: 'Sizes', value: 'Adult fitted, adjustable one-size, and kids' },
      { label: 'Typical turnaround', value: '7–10 business days after artwork approval' },
    ],
    faqs: [
      { q: 'How does embroidery compare to printing on a cap?', a: 'Embroidery gives a raised, textured, premium finish that looks high-end and will never crack or peel off. Printing is cheaper and allows unlimited colours and photographic detail, but sits flatter on the fabric. Embroidery is the standard choice for quality caps.' },
      { q: 'What is 3D puff embroidery?', a: '3D puff embroidery places an extra layer of stitching underneath the main design to give it a raised, three-dimensional, almost puffy appearance. It is a premium detail often used for bold logos and wordmarks on caps.' },
      { q: 'How many colours can I embroider on a cap?', a: 'Standard embroidery supports around 6 to 8 thread colours. For more colours or photographic detail, a woven patch or printed cap is a better choice. We will advise on the best approach for your logo.' },
      { q: 'How long does embroidered cap production take?', a: 'Embroidered caps typically take 7 to 10 business days after artwork approval, which is longer than printed apparel because each cap is individually stitched.' },
    ],
    related: ['embroidered-polos', 'embroidered-towels', 'embroidered-uniforms', 'custom-caps'],
    products: [{ slug: 'embroidered-caps' }, { nameIncludes: 'cap' }, { nameIncludes: 'hat' }],
  },
  {
    slug: 'embroidered-polos',
    name: 'Embroidered Polos',
    tagline: 'Clean logo embroidery on professional polos',
    metaTitle: 'Embroidered Polo Printing Toronto | Custom Logo Polo Shirts',
    metaDescription:
      'Custom embroidered polo shirts in Toronto. Left-chest and full-back thread embroidery on professional polos for corporate, hospitality, and team uniforms — laundry-durable and colourfast.',
    eyebrow: 'Embroidered Polos',
    heading: 'Embroidered Polos That Survive The Wash Cycle.',
    intro:
      'The left-chest embroidered logo is the signature of a professional polo, and it is the reason polos and shirts are considered a serious uniform. We embroider polos with colourfast, laundry-durable thread that stays crisp through repeated industrial washing, so your team looks consistent shift after shift.',
    image: '/studio-black-tshirt.png',
    parentSlug: 'embroidery',
    parentName: 'Embroidery',
    parentPath: '/shop/embroidery',
    ctaLabel: 'Shop Embroidered Polos',
    benefits: [
      { title: 'Laundry-Durable Thread', desc: 'Industrial-grade thread and stitching that withstand repeated hot washes without distorting or fading.' },
      { title: 'Classic Left-Chest Logo', desc: 'The standard placement for a professional, uniform look across a whole team.' },
      { title: 'Full Custom Colour', desc: 'Thread colours matched to your brand for a polished, consistent corporate look.' },
    ],
    specs: [
      { label: 'Styles', value: 'Classic fit, slim fit, and performance moisture-wicking polos' },
      { label: 'Branding options', value: 'Left-chest logo, full front, sleeve, and large back embroidery' },
      { label: 'Thread colours', value: 'Wide range, custom matched to brand colours' },
      { label: 'Sizes', value: 'XS to 4XL' },
      { label: 'Typical turnaround', value: '7–10 business days after artwork approval' },
    ],
    faqs: [
      { q: 'Why is the left chest the standard logo placement on polos?', a: 'The left-chest placement is a long-established convention for professional and corporate polos. It is visible but not overpowering, works on both men\'s and women\'s fits, and is easy to identify across a team.' },
      { q: 'Will the embroidery survive industrial washing?', a: 'Yes. We use industrial-grade thread and stitching methods specifically chosen to withstand commercial laundering, including hot washes and high heat, without the logo distorting or fading.' },
      { q: 'Can I get a large back logo as well as a chest logo?', a: 'Yes, many customers order both a subtle left-chest logo and a larger back or sleeve logo. We can advise on placement and sizing so the two logos do not compete visually.' },
      { q: 'Can I order embroidered polos in multiple colours and sizes?', a: 'Yes, a single order can mix colours and sizes while keeping the embroidery identical on every piece, which is standard for team and corporate uniform orders.' },
    ],
    related: ['embroidered-caps', 'embroidered-towels', 'embroidered-uniforms', 'custom-polos'],
    products: [{ slug: 'embroidered-polos' }, { nameIncludes: 'polo' }],
  },
  {
    slug: 'embroidered-towels',
    name: 'Embroidered Towels',
    tagline: 'Branded towels for hospitality, gym and events',
    metaTitle: 'Custom Embroidered Towel Printing Toronto | Branded Towels & Robes',
    metaDescription:
      'Custom embroidered towel printing in Toronto. Branded towels, robes, and bath mats for hotels, gyms, salons, and events — plush, colourfast embroidery that lasts through repeated washing.',
    eyebrow: 'Embroidered Towels',
    heading: 'Embroidered Towels That Say Five-Star Before Anyone Speaks.',
    intro:
      'A hotel or gym with its logo embroidered on the towels communicates quality before a word is spoken. We produce plush, absorbent towels, robes, and bath mats with clean, colourfast embroidery that stays crisp through repeated commercial washing, turning a functional textile into a lasting brand touchpoint.',
    image: '/promo-mugs.jpeg',
    parentSlug: 'embroidery',
    parentName: 'Embroidery',
    parentPath: '/shop/embroidery',
    ctaLabel: 'Shop Embroidered Towels',
    benefits: [
      { title: 'Plush, Absorbent Quality', desc: 'Premium terry and plush fabrics that feel genuinely high-end and dry fast.' },
      { title: 'Commercial-Wash Durable', desc: 'Embroidery that holds up to repeated hot washing in hotel, gym, and salon settings.' },
      { title: 'Guest-Facing Branding', desc: 'Turns a functional towel into a lasting, visible reflection of your brand quality.' },
    ],
    specs: [
      { label: 'Product range', value: 'Bath towels, hand towels, bath mats, robes, golf towels' },
      { label: 'Material options', value: 'Cotton terry, cotton/poly terry, plush microfibre' },
      { label: 'Branding options', value: 'Flat embroidery, appliqué patches, and woven towels' },
      { label: 'Sizes', value: 'Hand, bath, bath sheet, and oversized spa sizes' },
      { label: 'Typical turnaround', value: '10–14 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is the best towel for embroidery?', a: 'Cotton terry and cotton/poly blends are the most common and take embroidery well with a clean finish. Plush microfibre also works and gives a softer, spa-like feel. We will recommend the best option based on your intended use.' },
      { q: 'Can embroidered towels be commercially laundered?', a: 'Yes, we use thread and stitching designed to withstand commercial laundering in hotel, gym, and salon settings, including hot washes and high heat.' },
      { q: 'What sizes of towels can you embroider?', a: 'We produce hand towels, bath towels, bath sheets, bath mats, robes, and golf towels in a range of standard sizes, with custom sizing available for hospitality use.' },
      { q: 'Are embroidered towels a good gift for a hotel or salon?', a: 'Yes, branded towels and robes are a classic premium gift and promotional item for hotels, spas, salons, and gyms, as they are used repeatedly and constantly reinforce your brand.' },
    ],
    related: ['embroidered-caps', 'embroidered-polos', 'embroidered-uniforms', 'custom-uniforms'],
    products: [{ nameIncludes: 'towel' }, { nameIncludes: 'robe' }, { nameIncludes: 'bath mat' }],
  },
  {
    slug: 'embroidered-uniforms',
    name: 'Embroidered Uniforms',
    tagline: 'Embroidered workwear for teams and staff',
    metaTitle: 'Embroidered Uniform Printing Toronto | Branded Workwear & Uniforms',
    metaDescription:
      'Custom embroidered uniforms and workwear in Toronto. Aprons, chef coats, and staff uniforms with durable embroidery for restaurants, salons, and teams — consistent branding that lasts.',
    eyebrow: 'Embroidered Uniforms',
    heading: 'Embroidered Uniforms For Teams Who Represent You.',
    intro:
      'When your staff wear your logo, they become your brand ambassadors. We embroider uniforms and workwear — aprons, chef coats, front-of-house shirts, and more — with durable thread that withstands the daily washing real workwear goes through, so your team looks professional and on-brand every single shift.',
    image: '/studio-hoodie.png',
    parentSlug: 'embroidery',
    parentName: 'Embroidery',
    parentPath: '/shop/embroidery',
    ctaLabel: 'Shop Embroidered Uniforms',
    benefits: [
      { title: 'Built For Real Work', desc: 'Durable fabrics and industrial-grade embroidery that handle the daily wear and washing of real uniforms.' },
      { title: 'Range Of Workwear', desc: 'Aprons, chef coats, shirts, and outerwear — the full range your team needs, branded consistently.' },
      { title: 'Consistency At Scale', desc: 'One order covers your whole team with matching branding, sizing, and colour across every piece.' },
    ],
    specs: [
      { label: 'Product range', value: 'Aprons, chef coats, front-of-house shirts, salon tunics, outerwear' },
      { label: 'Material options', value: 'Poly-cotton twill, poly-canon, performance blends' },
      { label: 'Branding options', value: 'Embroidered logo, chest and back, pockets, and sleeves' },
      { label: 'Sizes', value: 'XS to 5XL' },
      { label: 'Typical turnaround', value: '10–14 business days after artwork approval' },
    ],
    faqs: [
      { q: 'Can uniform embroidery survive commercial dishwashers and washing?', a: 'Yes. We use industrial-grade thread and stitching designed for commercial environments, which withstand hot washing, high heat, and frequent use without the logo fading or distorting.' },
      { q: 'What is the best placement for a uniform logo?', a: 'Common placements are the left chest, the front pocket of an apron, the back, and sleeves. We will recommend placement based on the garment and how your team wears it.' },
      { q: 'Do you provide matching uniforms in different sizes and colours?', a: 'Yes, a single order can mix sizes and colours while keeping the embroidery identical on every piece, which is standard for team uniform orders.' },
      { q: 'Can you embroider existing uniforms we already own?', a: 'If the garments are good quality and in clean condition, we can often embroider existing stock. Send us photos of what you have and we will advise on what is possible.' },
    ],
    related: ['embroidered-caps', 'embroidered-polos', 'embroidered-towels', 'custom-uniforms'],
    products: [{ nameIncludes: 'uniform' }, { nameIncludes: 'apron' }, { nameIncludes: 'chef' }, { nameIncludes: 'workwear' }],
  },
]

export const BRANDING_SUBCATEGORIES: SubCategory[] = [
  {
    slug: 'logo-design',
    name: 'Logo Design',
    tagline: 'Custom logo design from scratch or vectorized',
    metaTitle: 'Custom Logo Design Toronto | Professional Logo Design Services',
    metaDescription:
      'Custom logo design in Toronto for small businesses and brands. Logos designed from scratch or vectorized from an existing file, scalable to every use from a business card to a billboard.',
    eyebrow: 'Logo Design',
    heading: 'A Logo That Works At Every Size.',
    intro:
      'A logo is the hardest design problem there is — it has to be recognisable at the size of a favicon and still hold up on a billboard. We design and refine logos that scale cleanly, work in single colour for embroidery, and stay legible in print and digital. Whether you are starting fresh or cleaning up an existing mark, we can help.',
    image: '/branding-design.jpeg',
    parentSlug: 'branding',
    parentName: 'Branding & Design',
    parentPath: '/branding-design',
    ctaLabel: 'Explore Branding & Design',
    benefits: [
      { title: 'Scales To Every Use', desc: 'Designed to stay legible and balanced from a favicon to a storefront sign to merchandise.' },
      { title: 'Production-Ready Files', desc: 'Vector files that print sharp on everything, including embroidery where logos need to simplify.' },
      { title: 'Refinement Included', desc: 'We iterate on concepts until you are confident, not stopping at the first draft.' },
    ],
    specs: [
      { label: 'Services', value: 'New logo design, logo refinement, vectorization, logo redraw' },
      { label: 'Deliverables', value: 'Vector (AI, EPS, PDF, SVG) and raster (PNG, JPG) files' },
      { label: 'Variants', value: 'Full colour, single colour, and reversed versions for dark backgrounds' },
      { label: 'Best for', value: 'Small business, startup, rebranding, and entrepreneurs' },
      { label: 'Typical turnaround', value: '1–3 weeks depending on scope' },
    ],
    faqs: [
      { q: 'What files will I receive for my logo?', a: 'You receive vector files (AI, EPS, PDF, SVG) that scale to any size without losing quality, plus transparent PNG files for digital use. We also include single-colour and reversed versions so the logo works on any background.' },
      { q: 'Can you vectorize an existing logo I already have?', a: 'Yes, we can vectorize and clean up an existing raster logo so it becomes scalable and print-ready. This is often more affordable than a full redesign if your current logo fundamentally works for your brand.' },
      { q: 'How long does logo design take?', a: 'A focused logo design typically takes one to three weeks depending on scope, including time for concepts, refinement, and final file delivery. We will give you a clear timeline upfront.' },
      { q: 'Do I need a full brand identity or just a logo?', a: 'That depends on your business. Some businesses are well served by a strong logo alone, while others benefit from a full identity with colours, fonts, and usage guidelines. We can advise on what makes sense for your stage and budget.' },
    ],
    related: ['brand-identity', 'graphic-design', 'logo-design', 'business-cards'],
    products: [{ slug: 'logo-design-package' }, { nameIncludes: 'logo' }],
  },
  {
    slug: 'brand-identity',
    name: 'Brand Identity',
    tagline: 'Full brand systems with colours, fonts and guidelines',
    metaTitle: 'Brand Identity Design Toronto | Full Brand Guidelines & Identity Kits',
    metaDescription:
      'Brand identity design in Toronto. Full brand systems with colour palettes, typography, logo usage guidelines, and brand kits — so every product you order stays consistent and on-brand.',
    eyebrow: 'Brand Identity',
    heading: 'A Complete Brand Identity, Not Just A Logo.',
    intro:
      'A logo on its own is not a brand. A real identity is the system — colours, fonts, imagery, and the rules that hold it together — that keeps everything your business produces looking like it belongs together. We build complete brand identity systems with documented guidelines, so every vendor, product, and channel stays consistent with how you want to look.',
    image: '/brand-and-graphics.jpeg',
    parentSlug: 'branding',
    parentName: 'Branding & Design',
    parentPath: '/branding-design',
    ctaLabel: 'Explore Branding & Design',
    benefits: [
      { title: 'Everything Documented', desc: 'Colours, fonts, and usage guidelines in one place so nothing gets lost or reinvented.' },
      { title: 'Consistent Everywhere', desc: 'A defined system that keeps your apparel, print, signage, and digital presence looking like one brand.' },
      { title: 'Built To Hand Off', desc: 'Clear guidelines any designer, printer, or developer can follow to stay on-brand.' },
    ],
    specs: [
      { label: 'Deliverables', value: 'Logo suite, colour palette, typography, brand guidelines document' },
      { label: 'Includes', value: 'Usage rules, dos and don\'ts, and example applications' },
      { label: 'Best for', value: 'Growing businesses ready to professionalize their brand' },
      { label: 'Format', value: 'Digital guidelines PDF plus organized design source files' },
      { label: 'Typical turnaround', value: '2–4 weeks depending on scope' },
    ],
    faqs: [
      { q: 'What is included in a brand identity package?', a: 'A typical identity package includes a logo suite, a defined colour palette with print and digital values, a typography system, and a guidelines document explaining how to use everything correctly.' },
      { q: 'Do I need brand guidelines for a small business?', a: 'Even a small business benefits from a simple guidelines document. It prevents inconsistency as you work with different vendors, and it makes it far easier to stay on-brand as you grow and add new products and materials.' },
      { q: 'How long does a full brand identity take?', a: 'A full brand identity typically takes two to four weeks depending on scope, including strategy, design, refinement, and compiling the final guidelines document.' },
      { q: 'Can you apply my brand identity to my print and apparel?', a: 'Yes. Since your identity is defined with specific colours and assets, we can apply it directly to your business cards, apparel, signage, and promotional products so everything is perfectly on-brand.' },
    ],
    related: ['logo-design', 'graphic-design', 'business-cards', 'custom-t-shirts'],
    products: [{ slug: 'brand-identity-kit' }, { nameIncludes: 'identity' }, { nameIncludes: 'brand' }],
  },
  {
    slug: 'graphic-design',
    name: 'Graphic Design',
    tagline: 'Print, digital and marketing design support',
    metaTitle: 'Graphic Design Services Toronto | Print, Digital & Marketing Design',
    metaDescription:
      'Graphic design services in Toronto for print, packaging, social media, and marketing materials. Layouts, illustrations, and design support from the same team that produces the final print.',
    eyebrow: 'Graphic Design',
    heading: 'Design Support From The People Who Do The Printing.',
    intro:
      'Most print problems trace back to a design file that was not prepared correctly. Our design team creates layouts, illustrations, and marketing materials — and because we also do the printing, we build every file to be print-ready from the start. Whether you need packaging, social graphics, or a poster layout, we can help.',
    image: '/brand-and-graphics.jpeg',
    parentSlug: 'branding',
    parentName: 'Branding & Design',
    parentPath: '/branding-design',
    ctaLabel: 'Explore Branding & Design',
    benefits: [
      { title: 'Print-Ready By Default', desc: 'Because the same team produces the final print, every file is built to actually print correctly.' },
      { title: 'One Team End-To-End', desc: 'Design and production under one roof means nothing gets lost or mis-communicated between vendors.' },
      { title: 'Full Range Of Design', desc: 'Packaging, flyers, social graphics, and marketing materials — anything your business needs to look good.' },
    ],
    specs: [
      { label: 'Services', value: 'Layout design, packaging, social graphics, marketing materials, illustration' },
      { label: 'File formats', value: 'Print-ready PDF, AI, EPS, and layered source files' },
      { label: 'Best for', value: 'Businesses without an in-house designer' },
      { label: 'Print integration', value: 'Design built for the specific print process it will be produced with' },
      { label: 'Typical turnaround', value: '3–7 business days depending on scope' },
    ],
    faqs: [
      { q: 'Do I need design help if I already have a logo?', a: 'A logo is only one part of a design. Most print and marketing materials need a full layout — the right hierarchy, spacing, and imagery — which is what our design support covers.' },
      { q: 'Can you design packaging for my product?', a: 'Yes, we design product packaging and labels. Because we handle the printing too, we can design your packaging to work with the specific print process and materials we will produce it on.' },
      { q: 'Will I get the editable source files?', a: 'Yes, we deliver organized, editable source files alongside the final print-ready exports, so you can make future edits without starting over.' },
      { q: 'Do you do social media graphics too?', a: 'Yes, we design social graphics and digital marketing materials alongside print design, keeping your visual brand consistent across both.' },
    ],
    related: ['logo-design', 'brand-identity', 'flyers-and-brochures', 'business-cards'],
    products: [{ nameIncludes: 'design' }, { nameIncludes: 'graphic' }],
  },
]

export const BUNDLE_SUBCATEGORIES: SubCategory[] = [
  {
    slug: 'new-starter-bundles',
    name: 'New Starter Bundles',
    tagline: 'Branded welcome kits for new employees',
    metaTitle: 'New Employee Welcome Bundles Toronto | Branded Onboarding Kits',
    metaDescription:
      'Branded new starter welcome bundles in Toronto. Matching apparel, mugs, totes, and desk items in one order — onboarding kits that make new hires feel welcome from day one.',
    eyebrow: 'New Starter Bundles',
    heading: 'Welcome Kits That Make New Hires Feel Welcome From Day One.',
    intro:
      'The way a company welcomes a new hire shapes how they feel about it for years. We build branded new starter bundles — matching apparel, a mug, a tote, and desk items — in a single order, so onboarding is consistent, stress-free for HR, and makes a strong first impression.',
    image: '/studio-black-tshirt.png',
    parentSlug: 'bundles',
    parentName: 'Bundles & Packages',
    parentPath: '/shop/bundles',
    ctaLabel: 'Browse Bundles & Packages',
    benefits: [
      { title: 'One Order, One Invoice', desc: 'A complete welcome kit in a single order, simplifying procurement and onboarding logistics.' },
      { title: 'Consistent Branding', desc: 'Every item in the kit carries the same logo and colours, so the bundle looks like a considered gift.' },
      { title: 'Mix Sizes & Styles', desc: 'Kits can mix apparel sizes and styles so every new hire gets a kit that actually fits them.' },
    ],
    specs: [
      { label: 'Typical contents', value: 'T-shirt or hoodie, branded mug, tote bag, and a notebook or pen' },
      { label: 'Sizing', value: 'Mixed sizes and styles supported in one bundle' },
      { label: 'Personalisation', value: 'Optional name printing on apparel' },
      { label: 'Customisation', value: 'Bundle contents can be tailored to your company and role' },
      { label: 'Typical turnaround', value: '7–12 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is usually in a new starter bundle?', a: 'Most new starter bundles include a branded t-shirt or hoodie, a mug, a tote bag, and a notebook or pen — the practical items a new employee uses every day. Contents can be tailored to your company, industry, and budget.' },
      { q: 'Can I personalise the apparel with names?', a: 'Yes, we can add individual names to the apparel in each kit, which makes the welcome feel much more personal. Just provide the names and sizes when you place the order.' },
      { q: 'Can bundle contents mix sizes and styles?', a: 'Yes, a single bundle order can mix apparel sizes and styles so each new hire receives a kit that fits them properly, with consistent branding across every kit.' },
      { q: 'Is a welcome bundle a good onboarding investment?', a: 'Yes. A branded welcome kit is a small cost relative to the value of making a new hire feel valued from the start, and the branded items are used daily for years, giving ongoing brand exposure per new hire.' },
    ],
    related: ['team-uniform-bundles', 'event-merch-bundles', 'custom-mugs', 'custom-tote-bags'],
    products: [{ nameIncludes: 'new starter' }, { nameIncludes: 'welcome' }, { nameIncludes: 'onboarding' }],
  },
  {
    slug: 'team-uniform-bundles',
    name: 'Team Uniform Bundles',
    tagline: 'Matching workwear for the whole team',
    metaTitle: 'Team Uniform Bundles Toronto | Branded Workwear Packages',
    metaDescription:
      'Custom team uniform bundles in Toronto. Matching polos, tees, hoodies, and caps with embroidered logos — outfitted teams delivered as one coordinated order.',
    eyebrow: 'Team Uniform Bundles',
    heading: 'Get The Whole Team Matching In One Order.',
    intro:
      'Outfitting a team should not mean chasing individual items and hoping the colours match. We build team uniform bundles — polos, tees, hoodies, and caps with consistent embroidered or printed branding — delivered as a single coordinated order, so everyone looks like part of the same team from day one.',
    image: '/studio-hoodie.png',
    parentSlug: 'bundles',
    parentName: 'Bundles & Packages',
    parentPath: '/shop/bundles',
    ctaLabel: 'Browse Bundles & Packages',
    benefits: [
      { title: 'Perfectly Matched', desc: 'One coordinated order ensures every item, colour, and logo placement is consistent across the team.' },
      { title: 'Full Size Range', desc: 'XS to 5XL so the entire team can be outfitted in a single order without splitting it up.' },
      { title: 'Simplified Sourcing', desc: 'Apparel, embroidery, and printing handled as one order by one supplier — no coordination headache.' },
    ],
    specs: [
      { label: 'Typical contents', value: 'Matching polos, tees, hoodies, and caps' },
      { label: 'Branding options', value: 'Embroidered or printed logos, left chest, front, and back placements' },
      { label: 'Sizes', value: 'XS to 5XL, mixed across a single order' },
      { label: 'Industries', value: 'Corporate, hospitality, retail, events, sports, and construction' },
      { label: 'Typical turnaround', value: '10–15 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What is included in a team uniform bundle?', a: 'A team uniform bundle typically includes matching polos, t-shirts, and often outerwear or caps, all with the same branding. Contents can be tailored to your industry — for example, aprons and chef coats for restaurants, or polos and caps for retail.' },
      { q: 'Can everyone get a different size in one bundle?', a: 'Yes, a single bundle order can mix sizes from XS to 5XL while keeping the branding identical on every piece, so the whole team is outfitted in one order without any compromise on fit.' },
      { q: 'How do I know what sizes to order?', a: 'Use our standard size charts, or if you are unsure, we recommend ordering based on the usual distribution and we can advise. Many customers keep a small buffer of extra sizes for new hires joining later.' },
      { q: 'Can I reorder more later for new team members?', a: 'Yes, because your branding and colours are defined, reordering is straightforward and produces a consistent match to the original run. Keep your artwork files and we can reuse them exactly.' },
    ],
    related: ['new-starter-bundles', 'event-merch-bundles', 'custom-uniforms', 'custom-polos'],
    products: [{ nameIncludes: 'team' }, { nameIncludes: 'uniform bundle' }, { nameIncludes: 'workwear bundle' }],
  },
  {
    slug: 'event-merch-bundles',
    name: 'Event Merch Bundles',
    tagline: 'Branded giveaways and merch for events',
    metaTitle: 'Event Merchandise Bundles Toronto | Branded Event Giveaways',
    metaDescription:
      'Event merchandise bundles in Toronto. Branded t-shirts, totes, mugs, and giveaways packaged for conferences, festivals, trade shows, and corporate events.',
    eyebrow: 'Event Merch Bundles',
    heading: 'Event Merch Bundles Ready For Your Next Big Event.',
    intro:
      'Running a conference, festival, or trade show? We build event merchandise bundles — branded apparel, totes, mugs, and giveaways — packaged and ready to hand out. Mix and match products into a single swag bundle so you can hand out a great experience without juggling multiple suppliers.',
    image: '/promo-mugs.jpeg',
    parentSlug: 'bundles',
    parentName: 'Bundles & Packages',
    parentPath: '/shop/bundles',
    ctaLabel: 'Browse Bundles & Packages',
    benefits: [
      { title: 'Mix And Match', desc: 'Combine different products into one bundle so you can build a giveaway that suits your budget and event.' },
      { title: 'Event-Ready Packaging', desc: 'Items bundled and packaged for easy distribution at the venue.' },
      { title: 'Bulk Event Pricing', desc: 'Combined bundle pricing that improves as event quantities go up.' },
    ],
    specs: [
      { label: 'Typical contents', value: 'T-shirts, tote bags, mugs, lanyards, keychains, pens' },
      { label: 'Packaging', value: 'Individual poly bags or boxed bundles, ready to distribute' },
      { label: 'Event types', value: 'Conferences, trade shows, festivals, sports, and corporate events' },
      { label: 'Customisation', value: 'Event-specific artwork, dates, and branding' },
      { label: 'Typical turnaround', value: '7–12 business days after artwork approval' },
    ],
    faqs: [
      { q: 'What should I put in an event merch bundle?', a: 'Popular combinations include a branded t-shirt with a tote bag, or a tote with a mug and keychain. For corporate events, a lanyard and badge holder pair well with a notebook. We can build a bundle around your budget and audience.' },
      { q: 'How much should I budget for event giveaways?', a: 'A practical giveaway bundle can range from around $10 to $40 per person depending on the products and materials chosen. Totes and keychains are the most economical, while hoodies and tumblers sit at the higher end.' },
      { q: 'Can you print my event name and dates on the merch?', a: 'Yes, all items can be printed with event-specific artwork including the event name, dates, and location, so the merchandise is clearly tied to your event.' },
      { q: 'How far ahead of my event should I order?', a: 'Most event merch can be produced in 7 to 12 business days, but ordering 3 to 4 weeks ahead is recommended to allow time for artwork approval, production, and shipping to the venue.' },
    ],
    related: ['new-starter-bundles', 'team-uniform-bundles', 'custom-tote-bags', 'custom-mugs'],
    products: [{ nameIncludes: 'event' }, { nameIncludes: 'merch' }, { nameIncludes: 'swag' }, { nameIncludes: 'giveaway' }],
  },
]

/** Every sub-category, keyed by URL slug. */
export const SUBCATEGORIES: Record<string, SubCategory> = Object.fromEntries(
  [
    ...SIGN_SUBCATEGORIES,
    ...APPAREL_SUBCATEGORIES,
    ...PROMO_SUBCATEGORIES,
    ...PRINT_SUBCATEGORIES,
    ...EMBROIDERY_SUBCATEGORIES,
    ...BRANDING_SUBCATEGORIES,
    ...BUNDLE_SUBCATEGORIES,
  ].map((sc) => [sc.slug, sc]),
)

/** Groups of sub-categories, keyed by parent `categories.slug` — drives the
 *  "Explore more" grid and the footer link columns. */
export const SUBCATEGORY_GROUPS: { parentSlug: string; parentName: string; parentPath: string; items: SubCategory[] }[] = [
  {
    parentSlug: 'apparel',
    parentName: 'Apparel',
    parentPath: '/shop/apparel',
    items: APPAREL_SUBCATEGORIES,
  },
  {
    parentSlug: 'business-printing',
    parentName: 'Business Printing',
    parentPath: '/shop/business-printing',
    items: PRINT_SUBCATEGORIES,
  },
  {
    parentSlug: 'signs-banners',
    parentName: 'Signs & Banners',
    parentPath: '/shop/signs-banners',
    items: SIGN_SUBCATEGORIES,
  },
  {
    parentSlug: 'promotional-products',
    parentName: 'Promotional Products',
    parentPath: '/shop/promotional-products',
    items: PROMO_SUBCATEGORIES,
  },
  {
    parentSlug: 'embroidery',
    parentName: 'Embroidery',
    parentPath: '/shop/embroidery',
    items: EMBROIDERY_SUBCATEGORIES,
  },
  {
    parentSlug: 'branding',
    parentName: 'Branding & Design',
    parentPath: '/branding-design',
    items: BRANDING_SUBCATEGORIES,
  },
  {
    parentSlug: 'bundles',
    parentName: 'Bundles & Packages',
    parentPath: '/shop/bundles',
    items: BUNDLE_SUBCATEGORIES,
  },
]

export function getSubCategory(slug: string | undefined): SubCategory | undefined {
  return slug ? SUBCATEGORIES[slug] : undefined
}

/** Resolves a sub-category's `related` slugs, dropping any that no longer
 *  exist so a rename can never produce a dead internal link. */
export function getRelatedSubCategories(sub: SubCategory): SubCategory[] {
  return sub.related.map((slug) => SUBCATEGORIES[slug]).filter((sc): sc is SubCategory => Boolean(sc))
}
