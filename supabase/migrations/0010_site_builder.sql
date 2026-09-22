-- Sochmax Kreative — WordPress-style site builder
-- Adds admin-controlled site settings (nav, footer, contact, branding colours)
-- and a page/section builder so content pages can be edited & reordered
-- from the admin panel instead of hard-coded JSX.

-- ---------------------------------------------------------------------------
-- site_settings (a single row of sitewide configuration)
-- ---------------------------------------------------------------------------
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  site_name text not null default 'Sochmax Kreative',
  announcement_text text,
  logo_url text default '/logo.png',
  nav_links jsonb not null default '[]',
  quote_button_label text not null default 'Request A Quote',
  quote_button_to text not null default '/contact',
  footer_blurb text,
  footer_columns jsonb not null default '[]',
  footer_socials jsonb not null default '[]',
  footer_popular jsonb not null default '[]',
  contact_email text,
  contact_phone text,
  contact_whatsapp text default '',
  contact_address text,
  colors jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- pages (each row is an editable page; content lives in the sections jsonb)
-- ---------------------------------------------------------------------------
create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  meta_description text,
  published boolean not null default true,
  sections jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;
alter table public.pages enable row level security;

create policy "site_settings_public_read" on public.site_settings
  for select using (true);
create policy "site_settings_admin_write" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

create policy "pages_public_read" on public.pages
  for select using (true);
create policy "pages_admin_write" on public.pages
  for all using (public.is_admin()) with check (public.is_admin());

create index if not exists pages_slug_idx on public.pages (slug);

-- ---------------------------------------------------------------------------
-- Admin asset uploads (logo, section images)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;

drop policy if exists "site_assets_public_read" on storage.objects;
create policy "site_assets_public_read" on storage.objects
  for select using (bucket_id = 'site-assets');
drop policy if exists "site_assets_admin_write" on storage.objects;
create policy "site_assets_admin_write" on storage.objects
  for insert with check (bucket_id = 'site-assets' and public.is_admin());
drop policy if exists "site_assets_admin_update" on storage.objects;
create policy "site_assets_admin_update" on storage.objects
  for update using (bucket_id = 'site-assets' and public.is_admin());
drop policy if exists "site_assets_admin_delete" on storage.objects;
create policy "site_assets_admin_delete" on storage.objects
  for delete using (bucket_id = 'site-assets' and public.is_admin());

-- ---------------------------------------------------------------------------
-- Seed: sitewide settings (mirrors the previously hard-coded defaults)
-- ---------------------------------------------------------------------------
insert into public.site_settings (
  id, site_name, announcement_text, logo_url, nav_links, quote_button_label, quote_button_to,
  footer_blurb, footer_columns, footer_socials, footer_popular,
  contact_email, contact_phone, contact_whatsapp, contact_address, colors
)
values (
  '00000000-0000-0000-0000-000000000001',
  'Sochmax Kreative',
  'Custom Printing • Apparel • Signs • Promotional Products • Web & Marketing',
  '/logo.png',
  '[
    {"to": "/", "label": "Home", "end": true},
    {"to": "/shop", "label": "Shop"},
    {"to": "/shop/business-printing", "label": "Printing"},
    {"to": "/shop/signs-banners", "label": "Signs & Banners"},
    {"to": "/branding-design", "label": "Branding & Design"},
    {"to": "/web-marketing", "label": "Web & Marketing"},
    {"to": "/portfolio", "label": "Portfolio"},
    {"to": "/about", "label": "About"},
    {"to": "/contact", "label": "Contact"}
  ]'::jsonb,
  'Request A Quote',
  '/contact',
  'Custom apparel, printing, promotional products, signage and branding for businesses across Toronto and the GTA.',
  '[
    {"title": "Shop", "links": [
      {"to": "/shop/apparel", "label": "Custom Apparel"},
      {"to": "/shop/business-printing", "label": "Business Printing"},
      {"to": "/shop/promotional-products", "label": "Promotional Products"},
      {"to": "/shop/signs-banners", "label": "Signs & Banners"},
      {"to": "/shop/embroidery", "label": "Embroidery"}
    ]},
    {"title": "Services", "links": [
      {"to": "/branding-design", "label": "Branding & Design"},
      {"to": "/web-marketing", "label": "Web & Digital Marketing"},
      {"to": "/portfolio", "label": "Portfolio"},
      {"to": "/bulk-orders", "label": "Bulk & Corporate Orders"},
      {"to": "/shop/bundles", "label": "Bundles & Packages"},
      {"to": "/compare", "label": "Compare Products"},
      {"to": "/contact", "label": "Request a Quote"}
    ]},
    {"title": "Company", "links": [
      {"to": "/about", "label": "About Sochmax"},
      {"to": "/faqs", "label": "FAQs"},
      {"to": "/artwork-guidelines", "label": "Artwork Guidelines"},
      {"to": "/terms", "label": "Terms & Conditions"},
      {"to": "/privacy", "label": "Privacy Policy"},
      {"to": "/shipping-returns", "label": "Shipping & Returns"}
    ]}
  ]'::jsonb,
  '[
    {"label": "Facebook", "href": "https://www.facebook.com/share/1DJSJfdaEp/?mibextid=wwXIfr"},
    {"label": "Instagram", "href": "https://www.instagram.com/sochmaxkreative?igsi=cnIwOWVqZG04NWEy&utm_source=qr"}
  ]'::jsonb,
  '[
    {"to": "/custom-t-shirt-printing-toronto", "label": "Custom T-Shirt Printing Toronto"},
    {"to": "/printing-services-toronto", "label": "Printing Services Toronto"},
    {"to": "/promotional-products-toronto", "label": "Promotional Products Toronto"},
    {"to": "/web-design-toronto", "label": "Web Design Toronto"},
    {"to": "/seo-services-toronto", "label": "SEO Services Toronto"}
  ]'::jsonb,
  'info@sochmaxkreative.com',
  '(647) 241-6156',
  '',
  'Toronto, Ontario, Canada',
  '{"primary": "#b8860b"}'
)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Seed: builder pages (content sections mirroring the existing static pages)
-- ---------------------------------------------------------------------------
insert into public.pages (id, slug, title, meta_description, sections) values
('aaaaaaaa-0000-0000-0000-000000000001', 'home', 'Home', 'Custom apparel, printing, branding',
'[
  {"id": "home-hero", "type": "hero",
   "eyebrow": "Custom Solutions For A Brighter Tomorrow",
   "title": "Print It. Brand It. Grow It.",
   "body": "Custom apparel, printing, promotional products, signage and branding solutions for businesses, organizations and events across Toronto and the GTA.",
   "imageUrl": "/banner-hero.jpeg",
   "imageAlt": "Sochmax Kreative branded apparel, mugs, business cards and roll-up banner",
   "bg": "dark",
   "buttons": [
     {"label": "Shop Products", "to": "/shop"},
     {"label": "Upload Your Design", "to": "/shop?customizable=1"},
     {"label": "Request a Quote", "to": "/contact"}
   ],
   "trustLine": [
     {"icon": "map", "title": "Serving Toronto", "desc": "& the GTA"},
     {"icon": "cart", "title": "Custom Orders", "desc": "Big or Small"},
     {"icon": "users", "title": "Bulk Pricing", "desc": "for Businesses"},
     {"icon": "chat", "title": "Design Support", "desc": "We''re Here to Help"}
   ]},
  {"id": "home-categories", "type": "categories",
   "eyebrow": "What We Do",
   "title": "Everything Your Brand Needs",
   "categorySlugs": ["apparel", "business-printing", "promotional-products", "signs-banners", "embroidery", "branding"]},
  {"id": "home-steps", "type": "icon_cards",
   "eyebrow": "Custom Order Workflow",
   "title": "Create Your Custom Product",
   "subtitle": "From picking a product to holding the finished order, here''s how easy it is to bring your design to life.",
   "bg": "dark",
   "columns": 4,
   "cards": [
     {"icon": "🛍️", "title": "Choose Your Product", "desc": "Select the item, colour, size and quantity."},
     {"icon": "📤", "title": "Upload Your Design", "desc": "Upload your logo, artwork or design."},
     {"icon": "👁️", "title": "Preview Your Product", "desc": "Position the design and view a digital mockup."},
     {"icon": "✅", "title": "Approve & Order", "desc": "Confirm the design, pricing and checkout."}
   ],
   "buttonLabel": "Start Customizing →",
   "buttonTo": "/shop?customizable=1"},
  {"id": "home-featured", "type": "featured_products",
   "eyebrow": "Best Sellers",
   "title": "Featured Products",
   "subtitle": "Real products, starting prices — the items our customers order again and again.",
   "limit": 4,
   "showViewAll": true},
  {"id": "home-recent-work", "type": "recent_work",
   "eyebrow": "Recent Work",
   "title": "Real Projects, Real Results.",
   "showViewAll": true,
   "viewAllTo": "/portfolio",
   "items": [
     {"image": "/banner-home.png", "category": "Apparel & Merch", "title": "Branded Merchandise Set"},
     {"image": "/why-souchomax.png", "category": "Signage & Print", "title": "In-House Print Production"},
     {"image": "/banner-2.png", "category": "Apparel & Accessories", "title": "Branded Apparel & Accessories"}
   ]},
  {"id": "home-reviews", "type": "testimonials",
   "eyebrow": "Customer Reviews",
   "title": "Trusted By Businesses Like Yours.",
   "limit": 3},
  {"id": "home-trust-strip", "type": "trust_strip",
   "strip": ["Toronto & GTA Service", "Secure Payments", "Bulk Pricing", "Professional Design Support", "Local Pickup"]},
  {"id": "home-presence", "type": "text_image",
   "eyebrow": "More Than Printing",
   "title": "We Build Brand Presence.",
   "body": "From custom apparel and business cards to signage, promotional products, and the website that represents you online, Sochmax Kreative helps businesses create a consistent, professional presence everywhere customers find them.",
   "body2": "Whether you already have a finished design or need creative support, we make it simple to turn your ideas into high-quality printed products — and pair them with the web design and marketing that helps your brand grow.",
   "imageUrl": "/banner-2.png",
   "imageAlt": "Sochmax Kreative branded merchandise",
   "imageSide": "left",
   "bg": "cream",
   "buttons": [{"label": "Explore Our Services →", "to": "/branding-design"}]},
  {"id": "home-quote", "type": "quote_form",
   "eyebrow": "Custom Printing",
   "title": "Have An Idea? Let''s Bring It To Life.",
   "body": "Upload your artwork or tell us what you need. From apparel and business cards to banners and promotional products, we''ll help you find the right print solution.",
   "body2": "Need help with the design too? Our creative team can take your idea from concept to print-ready artwork.",
   "buttonLabel": "Request A Quote →",
   "buttonTo": "/contact"}
]'::jsonb),

('aaaaaaaa-0000-0000-0000-000000000002', 'about', 'About Us', 'Who we are and how Sochmax Kreative works',
'[
  {"id": "about-hero", "type": "hero",
   "eyebrow": "Home / About Us",
   "title": "About Us",
   "imageUrl": "/why-souchomax.png",
   "imageAlt": "Sochmax Kreative production floor and branded merchandise",
   "imageAsBackground": true,
   "bg": "dark"},
  {"id": "about-story", "type": "text_image",
   "title": "Our Story",
   "body": "Sochmax Kreative started with a simple idea: businesses shouldn''t need five different vendors for apparel, print, signage, and branding. We brought it all in-house — one team, one point of contact, consistent quality across every product you order.",
   "body2": "Today that means custom apparel, business printing, promotional products, and signage — plus the branding and web support to help you use them well.",
   "imageUrl": "/banner-2.png",
   "imageAlt": "Sochmax Kreative branded apparel and accessories",
   "imageSide": "left",
   "dark": true},
  {"id": "about-why", "type": "text_image",
   "eyebrow": "Why Sochmax",
   "title": "Built For Businesses That Want It Done Right.",
   "body": "From a first batch of t-shirts to a full corporate rebrand, we build products around your business — not the other way around.",
   "imageUrl": "/shirt.png",
   "imageAlt": "Custom printed apparel",
   "imageSide": "right",
   "bg": "cream",
   "buttons": [{"label": "Shop Products →", "to": "/shop"}]},
  {"id": "about-promise", "type": "icon_cards",
   "eyebrow": "Our Promise",
   "title": "What You Can Count On.",
   "columns": 3,
   "cards": [
     {"icon": "⚡", "title": "Fast Turnaround", "desc": "Quick production without cutting corners — most orders move fast from proof to delivery."},
     {"icon": "🤝", "title": "Real People", "desc": "A real person to talk to about your order — no ticket queues, no chatbots."},
     {"icon": "📈", "title": "Bulk Pricing", "desc": "Pricing that scales with your business, from a single sample to a full corporate order."}
   ]},
  {"id": "about-approach", "type": "text_image",
   "title": "Every Order Gets Treated Like It''s The Only One. Checked for quality before it ships, not after a complaint comes in.",
   "body": "— Sochmax Kreative Team",
   "imageUrl": "/business-card.png",
   "imageAlt": "Sochmax Kreative branded business cards",
   "imageSide": "right",
   "bg": "cream",
   "dark": true},
  {"id": "about-pillars", "type": "icon_cards",
   "eyebrow": "How We''re Built",
   "title": "Shop. Create. Grow.",
   "bg": "dark",
   "columns": 3,
   "cards": [
     {"icon": "🛒", "title": "Shop", "desc": "Browse and order custom apparel, print, signage, and promo products online."},
     {"icon": "🎨", "title": "Create", "desc": "Upload your own design, or work with our team to build one from scratch."},
     {"icon": "📊", "title": "Grow", "desc": "Branding, web design, and marketing to help your business grow beyond print."}
   ]},
  {"id": "about-cta", "type": "cta",
   "title": "Ready To Work Together?",
   "body": "Tell us about your business and what you need — we''ll follow up with pricing and next steps.",
   "buttonLabel": "Request A Quote →",
   "buttonTo": "/contact",
   "bg": "dark"}
]'::jsonb),

('aaaaaaaa-0000-0000-0000-000000000003', 'contact', 'Contact', 'Request a quote from Sochmax Kreative',
'[
  {"id": "contact-heading", "type": "rich_text",
   "title": "Request a Quote",
   "body": "Tell us about your project — apparel, embroidery, print, signage, or branding — and we''ll follow up with pricing and next steps.",
   "align": "center"},
  {"id": "contact-form", "type": "quote_form"},
  {"id": "contact-info", "type": "contact_info"}
]'::jsonb)
on conflict (slug) do nothing;