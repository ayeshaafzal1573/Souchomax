-- Sochmax Kreative — seed every content page into the site-builder `pages`
-- table so they can be edited & reordered from the admin panel (not just
-- Home / About / Contact). Each page mirrors the content of its current
-- static component; the app falls back to the static page whenever a row is
-- missing or unpublished, so nothing renders empty.
--
-- Idempotent: on conflict (slug) do nothing. Safe to re-run.

insert into public.pages (id, slug, title, meta_description, sections) values

-- ---------------------------------------------------------------------------
-- Branding & Design
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000004', 'branding-design', 'Branding & Design',
 'Logo, graphic design and brand identity services from Sochmax Kreative',
 '[
  {"id": "branding-hero", "type": "hero",
   "eyebrow": "Branding & Design",
   "title": "Build A Brand People Remember.",
   "body": "A strong brand needs more than a logo. Our in-house design team builds the identity that shows up consistently across your apparel, print materials, signage, and promotional products — from a first logo to a full brand refresh.",
   "imageUrl": "/banner-2.png",
   "imageAlt": "Sochmax Kreative branded merchandise",
   "bg": "cream",
   "buttons": [{"label": "Request Design Help", "to": "/contact"}]},
  {"id": "branding-offerings", "type": "icon_cards",
   "eyebrow": "What We Offer",
   "title": "From First Sketch To Final Files.",
   "columns": 3,
   "cards": [
     {"icon": "🎯", "title": "Logo Design", "desc": "A custom logo designed from scratch — or vectorized and cleaned up from an existing file — so it prints sharp on everything from a shirt to a sign."},
     {"icon": "🎨", "title": "Graphic Design", "desc": "Layouts for print, apparel, and digital use — flyers, brochures, social graphics, packaging, and anything else that needs to look like it belongs to your brand."},
     {"icon": "📐", "title": "Brand Identity", "desc": "Colors, fonts, and usage guidelines documented in one place, so every product you order — and everyone who designs for you — stays consistent."}]},
  {"id": "branding-artwork", "type": "text_image",
   "title": "Already Have Artwork?",
   "body": "Every print order gets a free basic file check — resolution, bleed, and color mode — so there are no surprises once it is in production. Do not have print-ready files yet? We can create them for you.",
   "imageUrl": "/business-card.png",
   "imageAlt": "Sochmax Kreative branded business cards",
   "imageSide": "left",
   "bg": "cream",
   "buttons": [{"label": "Upload your design or describe what you need", "to": "/contact"}]},
  {"id": "branding-cta", "type": "cta",
   "title": "Ready To Build Your Brand?",
   "body": "Tell us where you are starting from — a blank page or an existing logo — and we will put together options and pricing.",
   "buttonLabel": "Request A Quote",
   "buttonTo": "/contact",
   "bg": "dark"}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- Web & Digital Marketing
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000005', 'web-marketing', 'Web & Digital Marketing',
 'Web design, SEO and digital marketing services for Toronto businesses',
 '[
  {"id": "wm-hero", "type": "hero",
   "eyebrow": "Web & Digital Marketing",
   "title": "Your Brand, Online Too.",
   "body": "Your brand does not stop at print. We build and support the websites and digital presence that back up everything we produce in-house — so your online identity matches your printed one.",
   "bg": "cream",
   "buttons": [{"label": "Request a Quote", "to": "/contact"}]},
  {"id": "wm-services", "type": "icon_cards",
   "eyebrow": "Services",
   "title": "Everything Your Online Presence Needs.",
   "columns": 4,
   "cards": [
     {"icon": "💻", "title": "Website Design", "desc": "A fast, mobile-friendly website that matches your printed brand — built to actually bring in customers."},
     {"icon": "🔍", "title": "SEO", "desc": "Show up when local customers search for what you do — on-page optimization, listings, and ongoing tracking."},
     {"icon": "📱", "title": "Social & Digital Marketing", "desc": "Content and campaigns across social media that keep your brand visible between orders."},
     {"icon": "🔧", "title": "Ongoing Maintenance", "desc": "Updates, fixes, and small changes handled for you, so your site stays current without the back-and-forth."}]},
  {"id": "wm-steps", "type": "icon_cards",
   "eyebrow": "How It Works",
   "title": "Simple, Transparent Process.",
   "bg": "cream",
   "columns": 3,
   "cards": [
     {"icon": "🎯", "title": "01. Discuss Goals", "desc": "We start with a conversation about your business, timeline, and budget."},
     {"icon": "🗺️", "title": "02. Plan & Design", "desc": "You get a clear plan and pricing before any work starts — no surprises."},
     {"icon": "🚀", "title": "03. Launch & Grow", "desc": "We build it, launch it, and stay on to help it grow."}]},
  {"id": "wm-cta", "type": "cta",
   "title": "Ready To Take Your Brand Online?",
   "body": "Tell us about your business and goals, and we will follow up with a plan and pricing.",
   "buttonLabel": "Request A Quote",
   "buttonTo": "/contact",
   "bg": "dark"}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- Portfolio
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000006', 'portfolio', 'Portfolio',
 'Recent branded apparel, print and promotional work from Sochmax Kreative',
 '[
  {"id": "portfolio-heading", "type": "rich_text",
   "title": "Portfolio",
   "body": "A look at the kind of branded apparel, print, and promotional work we produce. We are building out real client case studies here — in the meantime, tell us about your project and we will show you examples relevant to it.",
   "align": "center",
   "bg": "cream"},
  {"id": "portfolio-grid", "type": "recent_work",
   "eyebrow": "Our Work",
   "title": "Recent Projects",
   "items": [
     {"image": "/banner-home.png", "category": "Apparel & Merch", "title": "Branded Merchandise Set"},
     {"image": "/why-souchomax.png", "category": "Signage & Print", "title": "In-House Print Production"},
     {"image": "/banner-2.png", "category": "Apparel & Accessories", "title": "Branded Apparel & Accessories"}]},
  {"id": "portfolio-cta", "type": "cta",
   "title": "Have A Project In Mind?",
   "body": "Tell us what you are working on and we will put together options based on similar work.",
   "buttonLabel": "Request A Quote",
   "buttonTo": "/contact",
   "bg": "dark"}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- Bulk & Corporate Orders
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000007', 'bulk-orders', 'Bulk & Corporate Orders',
 'Bulk and corporate apparel, print and merchandise orders from Sochmax Kreative',
 '[
  {"id": "bulk-heading", "type": "rich_text",
   "eyebrow": "Bulk & Corporate Orders",
   "title": "Big Orders, Handled Right.",
   "body": "Whether you are outfitting a whole company, a school, or a one-day event, we make it easy to get consistent, branded products at pricing that scales with your quantity.",
   "align": "center",
   "bg": "cream"},
  {"id": "bulk-audiences", "type": "icon_cards",
   "columns": 4,
   "cards": [
     {"icon": "🏢", "title": "Businesses", "desc": "Uniforms, corporate gifts, and branded merchandise for your team or clients."},
     {"icon": "🏫", "title": "Schools", "desc": "Spirit wear, staff apparel, and event merchandise for the whole school."},
     {"icon": "🏛️", "title": "Organizations", "desc": "Consistent branded materials for chapters, teams, and member events."},
     {"icon": "🎉", "title": "Events", "desc": "Matching apparel and signage for conferences, fundraisers, and large gatherings."}]},
  {"id": "bulk-form", "type": "quote_form",
   "title": "Why Order In Bulk With Sochmax",
   "body": "✓ Tiered pricing that drops as your quantity goes up\n✓ One point of contact from quote to delivery\n✓ Consistent quality and color-matching across every unit\n✓ Support for mixed sizes, colors, and print locations in one order",
   "body2": "Tell us your quantity, sizes, and timeline on the form — we will follow up with pricing that reflects your order size."}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- FAQs
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000008', 'faqs', 'FAQs',
 'Frequently asked questions about Sochmax Kreative custom printing',
 '[
  {"id": "faqs-heading", "type": "faq",
   "eyebrow": "Got Questions?",
   "title": "Frequently Asked Questions",
   "faqs": [
     {"q": "What file formats do you accept for artwork?", "a": "Vector files (AI, EPS, PDF, SVG) print best. High-resolution PNG/JPG (300 DPI at print size) also work — see our Artwork Guidelines page for details."},
     {"q": "How long does production take?", "a": "Most orders ship within 3–7 business days after artwork approval. Rush options are available on request, and each product page shows its typical turnaround."},
     {"q": "What if I don''t have a design ready?", "a": "Our design team can build one for you — see the Branding & Design page or mention it on the quote form."},
     {"q": "Do you offer bulk discounts?", "a": "Yes, pricing improves at higher quantities. Add your target quantity to the quote form for an accurate estimate, or see our Bulk & Corporate Orders page."}]}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- Artwork Guidelines
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000009', 'artwork-guidelines', 'Artwork Guidelines',
 'File formats, resolution, colour mode and bleed requirements for print',
 '[
  {"id": "artwork-1", "type": "rich_text",
   "title": "Artwork Guidelines",
   "body": "Good source files make for a clean, accurate print. Here is what we look for when you upload your design — for print orders and for the product customizer.\n\nFILE FORMATS\n• Best: Vector files — AI, EPS, or PDF with outlined text/paths.\n• Good: High-resolution PNG or JPG (see resolution below).\n• PNG with a transparent background is best for logos and designs on apparel.\n\nRESOLUTION\nFor anything printed at its final size, aim for 300 DPI (dots per inch). A design that looks sharp on a phone screen can still look blurry once it is printed several inches wide — if you are not sure, send us the file and we will do a free check before production.\n\nCOLOUR MODE\nPrint uses CMYK, not the RGB colours your screen displays. Bright screen colours (neon greens, bright blues) may shift slightly once printed — we will flag anything that might look noticeably different and suggest a fix."},
  {"id": "artwork-2", "type": "rich_text",
   "title": "Bleed & Safe Area",
   "body": "For products that print edge-to-edge (business cards, banners, stickers), extend your background artwork 0.125 inches past the trim line on every side, and keep important text/logos at least 0.25 inches inside the trim line so nothing gets cut off.\n\nFOR THE PRODUCT CUSTOMIZER\nWhen uploading artwork directly on a product page, we accept image files (PNG, JPG) as well as PDF, AI, and EPS. You can position, scale, and rotate your design on the mockup before adding it to your cart — our team double-checks resolution and placement before anything goes to print.\n\nNOT SURE YOUR FILE IS READY?\nUpload it anyway. Every order gets a free basic file check — if something needs fixing, we will reach out before production starts, not after.",
   "buttons": [{"label": "Need design help instead?", "to": "/branding-design"}]}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- Terms & Conditions
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000010', 'terms', 'Terms & Conditions',
 'Terms and conditions for Sochmax Kreative orders',
 '[
  {"id": "terms-1", "type": "rich_text",
   "title": "Terms & Conditions",
   "body": "Placeholder terms — replace with your business''s actual terms before launch.\n\nORDERS\nAll orders are subject to artwork approval before production begins.\n\nPAYMENT\nPayment is due in full at checkout for standard orders processed through our online store.\n\nLIABILITY\nSochmax Kreative is not liable for delays caused by incorrect or late artwork submission."}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- Privacy Policy
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000011', 'privacy', 'Privacy Policy',
 'Privacy policy for the Sochmax Kreative website',
 '[
  {"id": "privacy-1", "type": "rich_text",
   "title": "Privacy Policy",
   "body": "Placeholder policy — replace with your business''s actual privacy policy before launch.\n\nWHAT WE COLLECT\nName, email, phone, shipping address, and any files you upload for quote requests or orders.\n\nHOW WE USE IT\nSolely to process orders, quotes, and communicate with you about your project.\n\nPAYMENT DATA\nCard details are handled entirely by Stripe — we never see or store full card numbers."}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- Shipping & Returns
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000012', 'shipping-returns', 'Shipping & Returns',
 'Shipping times and return policy for Sochmax Kreative orders',
 '[
  {"id": "shipping-1", "type": "rich_text",
   "title": "Shipping & Returns",
   "body": "SHIPPING\nWe ship internationally. Standard orders ship within 3–7 business days after artwork approval.\n\nRETURNS\nBecause most items are custom-printed to order, we only accept returns for defective items or production errors on our part. Contact us within 30 days of delivery."}
]'::jsonb),

-- ---------------------------------------------------------------------------
-- SEO landing pages (mirror the SeoLandingPage content)
-- ---------------------------------------------------------------------------
('aaaaaaaa-0000-0000-0000-000000000013', 'printing-services-toronto', 'Printing Services Toronto',
 'Business cards, flyers, brochures, banners, and signage — printing services in Toronto with in-house production, bulk pricing, and design support.',
 '[
  {"id": "ps-hero", "type": "hero",
   "eyebrow": "Printing Services Toronto",
   "title": "One Toronto Print Shop For Everything Your Business Needs.",
   "body": "From business cards and flyers to large-format banners and signage, Sochmax Kreative is a Toronto-based print shop that handles your printing in-house — one vendor, consistent quality, and a real person to talk to about your order.",
   "imageUrl": "/business-card.png",
   "imageAlt": "Sochmax Kreative branded business cards",
   "bg": "cream",
   "buttons": [{"label": "Browse Business Printing", "to": "/shop/business-printing"}]},
  {"id": "ps-benefits", "type": "icon_cards",
   "eyebrow": "Why Sochmax",
   "title": "Local, Reliable, Toronto-Based.",
   "columns": 3,
   "cards": [
     {"icon": "🏢", "title": "Everything Under One Roof", "desc": "Business printing, signage, apparel, and promo products — no juggling multiple vendors."},
     {"icon": "✅", "title": "Free File Checks", "desc": "Every order gets a free basic check for resolution, bleed, and color mode before it prints."},
     {"icon": "🎨", "title": "Design Support Included", "desc": "Don''t have print-ready artwork? Our design team can build it for you."}]},
  {"id": "ps-faqs", "type": "faq",
   "title": "Frequently Asked Questions",
   "faqs": [
     {"q": "What kinds of printing do you offer in Toronto?", "a": "Business cards, flyers, brochures, banners, signs, apparel, and promotional products — all produced in-house."},
     {"q": "Can you help if I don''t have a design ready?", "a": "Yes. Our design team can build print-ready artwork from scratch, or clean up a logo you already have."},
     {"q": "Do you offer bulk pricing for large print orders?", "a": "Yes — pricing improves at higher quantities. Add your target quantity to the quote form for an accurate estimate."}]},
  {"id": "ps-cta", "type": "cta",
   "title": "Have A Print Job In Mind?",
   "body": "Tell us what you need — business cards, banners, or anything in between — and we will quote it.",
   "buttonLabel": "Request A Quote",
   "buttonTo": "/contact",
   "bg": "dark"}
]'::jsonb),

('aaaaaaaa-0000-0000-0000-000000000014', 'custom-t-shirt-printing-toronto', 'Custom T-Shirt Printing Toronto',
 'Custom t-shirt printing in Toronto for businesses, teams, and events. Bulk pricing, fast turnaround, and an online design tool — order online or request a quote.',
 '[
  {"id": "ct-hero", "type": "hero",
   "eyebrow": "Custom T-Shirt Printing Toronto",
   "title": "Custom T-Shirts Printed Right Here In Toronto.",
   "body": "Whether you need a handful of shirts for a small team or a few hundred for a company event, Sochmax Kreative handles custom t-shirt printing in-house — from artwork upload to finished apparel, all produced locally in Toronto.",
   "imageUrl": "/shirt.png",
   "imageAlt": "Custom printed t-shirt",
   "bg": "cream",
   "buttons": [{"label": "Shop Custom T-Shirts", "to": "/shop/apparel"}]},
  {"id": "ct-benefits", "type": "icon_cards",
   "eyebrow": "Why Sochmax",
   "title": "Local, Reliable, Toronto-Based.",
   "columns": 3,
   "cards": [
     {"icon": "📈", "title": "Bulk Pricing", "desc": "Pricing drops automatically as your quantity goes up — see it update live as you order."},
     {"icon": "📤", "title": "Upload & Preview", "desc": "Upload your logo, position it on the shirt, and see a live preview before you order."},
     {"icon": "⚡", "title": "Fast Local Turnaround", "desc": "Produced here in Toronto, so there is no cross-border shipping delay on your order."}]},
  {"id": "ct-faqs", "type": "faq",
   "title": "Frequently Asked Questions",
   "faqs": [
     {"q": "What is the minimum order for custom t-shirts?", "a": "There is no strict minimum — order a single shirt or a bulk batch. Pricing per shirt drops at higher quantities."},
     {"q": "Do you print in Toronto or ship in from elsewhere?", "a": "Printing is done locally, which keeps turnaround times short and avoids cross-border shipping delays."},
     {"q": "Can I see what my design looks like before ordering?", "a": "Yes — our online customizer lets you upload your artwork and position it on the shirt so you can preview it before adding to cart."}]},
  {"id": "ct-cta", "type": "cta",
   "title": "Ready To Print Your Design?",
   "body": "Upload your artwork and get a live preview, or tell us what you need and we will quote it.",
   "buttonLabel": "Shop Custom T-Shirts",
   "buttonTo": "/shop/apparel",
   "bg": "dark"}
]'::jsonb),

('aaaaaaaa-0000-0000-0000-000000000015', 'promotional-products-toronto', 'Promotional Products Toronto',
 'Branded mugs, tote bags, pens, and corporate gifts — promotional products in Toronto with your logo, bulk pricing, and fast turnaround.',
 '[
  {"id": "pp-hero", "type": "hero",
   "eyebrow": "Promotional Products Toronto",
   "title": "Branded Merchandise That Keeps Your Name In Hand.",
   "body": "Mugs, tote bags, pens, and corporate gifts printed with your logo — Sochmax Kreative supplies Toronto businesses with promotional products for trade shows, client gifts, and everyday brand visibility.",
   "imageUrl": "/promp.png",
   "imageAlt": "Branded promotional products",
   "bg": "cream",
   "buttons": [{"label": "Shop Promotional Products", "to": "/shop/promotional-products"}]},
  {"id": "pp-benefits", "type": "icon_cards",
   "eyebrow": "Why Sochmax",
   "title": "Local, Reliable, Toronto-Based.",
   "columns": 3,
   "cards": [
     {"icon": "🎁", "title": "Corporate Gift Ready", "desc": "Client gifts, staff appreciation, and trade show giveaways that look professional, not generic."},
     {"icon": "📈", "title": "Bulk Order Discounts", "desc": "The more you order, the lower your per-unit cost — see pricing update as you increase quantity."},
     {"icon": "⚡", "title": "Local Turnaround", "desc": "Produced and shipped from Toronto, so you avoid long cross-border delivery times."}]},
  {"id": "pp-faqs", "type": "faq",
   "title": "Frequently Asked Questions",
   "faqs": [
     {"q": "What promotional products can you print?", "a": "Mugs, tumblers, bottles, pens, tote bags, and other corporate gift items — all printed or embroidered with your logo."},
     {"q": "Is there a minimum order quantity?", "a": "No strict minimum, though pricing improves significantly at bulk quantities — useful for trade shows and giveaways."},
     {"q": "How fast can I get promotional products for an event?", "a": "Turnaround depends on the product and quantity — each product page shows a typical turnaround, and rush options are available on request."}]},
  {"id": "pp-cta", "type": "cta",
   "title": "Need Branded Merchandise?",
   "body": "Tell us what you are planning — a trade show, a client gift, or a company giveaway — and we will help you pick the right product.",
   "buttonLabel": "Shop Promotional Products",
   "buttonTo": "/shop/promotional-products",
   "bg": "dark"}
]'::jsonb),

('aaaaaaaa-0000-0000-0000-000000000016', 'web-design-toronto', 'Web Design Toronto',
 'Web design for Toronto businesses that matches your printed brand — fast, mobile-friendly websites built and supported by Sochmax Kreative.',
 '[
  {"id": "wd-hero", "type": "hero",
   "eyebrow": "Web Design Toronto",
   "title": "A Website That Matches The Rest Of Your Brand.",
   "body": "Your printed materials say a lot about your business — your website should say the same thing. Sochmax Kreative designs and builds websites for Toronto businesses that carry the same branding as your apparel, cards, and signage.",
   "imageUrl": "/why-souchomax.png",
   "imageAlt": "Sochmax Kreative branded merch and website work",
   "bg": "cream",
   "buttons": [{"label": "See Web & Marketing Services", "to": "/web-marketing"}]},
  {"id": "wd-benefits", "type": "icon_cards",
   "eyebrow": "Why Sochmax",
   "title": "Local, Reliable, Toronto-Based.",
   "columns": 3,
   "cards": [
     {"icon": "🎨", "title": "Built To Match Your Brand", "desc": "Your website reflects the same identity as your printed materials — not a disconnected template."},
     {"icon": "📱", "title": "Mobile-Friendly By Default", "desc": "Every site is built to work well on phones, where most local customers will find you first."},
     {"icon": "🔧", "title": "Ongoing Support", "desc": "Updates and small changes handled for you after launch — no need to learn a website builder."}]},
  {"id": "wd-faqs", "type": "faq",
   "title": "Frequently Asked Questions",
   "faqs": [
     {"q": "Do you only build websites for Toronto businesses?", "a": "Toronto businesses are our focus, but we work with clients more broadly across Canada as well."},
     {"q": "Can you match my existing branding?", "a": "Yes — if you already have a logo and brand colors from your print materials, we build your site around them for consistency."},
     {"q": "Do you offer ongoing website maintenance?", "a": "Yes, ongoing updates and small changes are available as part of our web and digital marketing services."}]},
  {"id": "wd-cta", "type": "cta",
   "title": "Ready For A Website That Matches Your Brand?",
   "body": "Tell us about your business and goals, and we will follow up with a plan and pricing.",
   "buttonLabel": "See Web & Marketing Services",
   "buttonTo": "/web-marketing",
   "bg": "dark"}
]'::jsonb),

('aaaaaaaa-0000-0000-0000-000000000017', 'seo-services-toronto', 'SEO Services Toronto',
 'SEO services for Toronto businesses — get found by local customers searching for what you do. Part of Sochmax Kreative web and digital marketing services.',
 '[
  {"id": "seo-hero", "type": "hero",
   "eyebrow": "SEO Services Toronto",
   "title": "Get Found By Customers Searching For What You Do.",
   "body": "A great website does not help much if customers cannot find it. Sochmax Kreative SEO services help Toronto businesses show up when local customers search for their products and services — on-page optimization, listings, and ongoing tracking.",
   "imageUrl": "/banner-2.png",
   "imageAlt": "Sochmax Kreative branded merchandise",
   "bg": "cream",
   "buttons": [{"label": "See Web & Marketing Services", "to": "/web-marketing"}]},
  {"id": "seo-benefits", "type": "icon_cards",
   "eyebrow": "Why Sochmax",
   "title": "Local, Reliable, Toronto-Based.",
   "columns": 3,
   "cards": [
     {"icon": "🔍", "title": "Local Search Focus", "desc": "Optimized for the searches Toronto customers actually use to find businesses like yours."},
     {"icon": "📄", "title": "On-Page Optimization", "desc": "Page titles, descriptions, and content structured the way search engines expect."},
     {"icon": "📈", "title": "Ongoing Tracking", "desc": "We monitor performance over time and adjust — SEO is not a one-time setup."}]},
  {"id": "seo-faqs", "type": "faq",
   "title": "Frequently Asked Questions",
   "faqs": [
     {"q": "How long does SEO take to show results?", "a": "SEO is a gradual process — most businesses start seeing meaningful movement over a few months, not overnight."},
     {"q": "Is SEO included with a new website?", "a": "Basic on-page SEO is part of every website we build; ongoing SEO services are available as an add-on for continued growth."},
     {"q": "Do you work with businesses outside Toronto?", "a": "Toronto businesses are our focus, but we work with clients more broadly across Canada as well."}]},
  {"id": "seo-cta", "type": "cta",
   "title": "Want To Show Up In Local Search?",
   "body": "Tell us about your business and we will follow up with an SEO plan and pricing.",
   "buttonLabel": "See Web & Marketing Services",
   "buttonTo": "/web-marketing",
   "bg": "dark"}
]'::jsonb)
on conflict (slug) do nothing;