-- Placeholder catalog data for Sochmax Kreative. Replace via the admin
-- dashboard once real product photography/copy/mockups are ready.

insert into public.categories (id, name, slug, description, image_url, default_customizable) values
  ('11111111-1111-1111-1111-111111111111', 'Apparel', 'apparel', 'Custom-printed t-shirts, hoodies, and team wear.', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', true),
  ('22222222-2222-2222-2222-222222222222', 'Promotional Products', 'promotional-products', 'Branded merchandise that keeps your name in hand.', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800', false),
  ('33333333-3333-3333-3333-333333333333', 'Business Printing', 'business-printing', 'Business cards, flyers, and brochures.', 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800', false),
  ('44444444-4444-4444-4444-444444444444', 'Signs & Banners', 'signs-banners', 'Retractable banners, yard signs, and large-format printing.', 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=800', false),
  ('55555555-5555-5555-5555-555555555555', 'Embroidery', 'embroidery', 'Embroidered caps, polos, and workwear.', 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800', true),
  ('66666666-6666-6666-6666-666666666666', 'Branding', 'branding', 'Logo design and full brand identity packages.', 'https://images.unsplash.com/photo-1493421419110-74f4e85ba126?w=800', false)
on conflict (id) do nothing;

insert into public.products (id, category_id, name, slug, description, base_price, image_url, is_featured, is_customizable) values
  ('a1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'Custom T-Shirts', 'custom-t-shirts', 'Soft-cotton tees, printed with your logo or design. Available in multiple sizes and colors.', 10.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', true, true),
  ('a1222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'Custom Hoodies', 'custom-hoodies', 'Heavyweight fleece hoodies, printed with your design front or back.', 28.00, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800', false, true),
  ('a2111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'Promotional Mugs', 'promotional-mugs', 'Ceramic mugs printed with your branding — a popular giveaway item.', 8.50, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800', true, false),
  ('a2222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 'Branded Tote Bags', 'branded-tote-bags', 'Durable canvas totes printed with your logo.', 9.00, 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800', false, false),
  ('a3111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'Premium Business Cards', 'premium-business-cards', 'Thick, premium-stock business cards with matte or gloss finish.', 55.00, 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800', true, false),
  ('a3222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', 'Flyers & Brochures', 'flyers-brochures', 'Full-color flyers and folded brochures for events and marketing.', 45.00, 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800', false, false),
  ('a4111111-1111-1111-1111-111111111111', '44444444-4444-4444-4444-444444444444', 'Retractable Banners', 'retractable-banners', 'Portable retractable banner stands for trade shows and storefronts.', 120.00, 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=800', true, false),
  ('a4222222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', 'Yard Signs', 'yard-signs', 'Weatherproof corrugated yard signs with H-stakes.', 18.00, 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800', false, false),
  ('a5111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555555', 'Embroidered Caps', 'embroidered-caps', 'Structured caps embroidered with your logo.', 16.00, 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800', true, true),
  ('a5222222-2222-2222-2222-222222222222', '55555555-5555-5555-5555-555555555555', 'Embroidered Polos', 'embroidered-polos', 'Business-casual polos embroidered with your logo.', 24.00, 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=800', false, true),
  ('a6111111-1111-1111-1111-111111111111', '66666666-6666-6666-6666-666666666666', 'Logo Design Package', 'logo-design-package', 'A custom logo designed from scratch, with revisions and full source files.', 250.00, 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800', true, false),
  ('a6222222-2222-2222-2222-222222222222', '66666666-6666-6666-6666-666666666666', 'Brand Identity Kit', 'brand-identity-kit', 'Logo, color palette, typography, and a style guide for consistent branding.', 650.00, 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800', false, false)
on conflict (id) do nothing;

insert into public.product_variants (product_id, size, color, material, price_override, sku, stock_qty) values
  ('a1111111-1111-1111-1111-111111111111', 'S', 'White', 'Cotton', null, 'TEE-S-WHT', 100),
  ('a1111111-1111-1111-1111-111111111111', 'M', 'White', 'Cotton', null, 'TEE-M-WHT', 100),
  ('a1111111-1111-1111-1111-111111111111', 'L', 'White', 'Cotton', null, 'TEE-L-WHT', 100),
  ('a1111111-1111-1111-1111-111111111111', 'M', 'Black', 'Cotton', null, 'TEE-M-BLK', 100),
  ('a1111111-1111-1111-1111-111111111111', 'L', 'Black', 'Cotton', null, 'TEE-L-BLK', 100),
  ('a1222222-2222-2222-2222-222222222222', 'M', 'Black', 'Fleece', null, 'HOOD-M-BLK', 60),
  ('a1222222-2222-2222-2222-222222222222', 'L', 'Black', 'Fleece', null, 'HOOD-L-BLK', 60),
  ('a1222222-2222-2222-2222-222222222222', 'L', 'Gray', 'Fleece', null, 'HOOD-L-GRY', 60),
  ('a5111111-1111-1111-1111-111111111111', null, 'Black', 'Cotton Twill', null, 'CAP-BLK', 80),
  ('a5111111-1111-1111-1111-111111111111', null, 'Gold', 'Cotton Twill', null, 'CAP-GLD', 80),
  ('a5222222-2222-2222-2222-222222222222', 'M', 'White', 'Pique Cotton', null, 'POLO-M-WHT', 60),
  ('a5222222-2222-2222-2222-222222222222', 'L', 'Black', 'Pique Cotton', null, 'POLO-L-BLK', 60)
on conflict do nothing;

-- Bulk pricing example on the flagship customizable product
insert into public.product_price_tiers (product_id, min_qty, unit_price) values
  ('a1111111-1111-1111-1111-111111111111', 25, 8.50),
  ('a1111111-1111-1111-1111-111111111111', 50, 7.25),
  ('a1111111-1111-1111-1111-111111111111', 100, 6.00)
on conflict do nothing;

-- Placeholder print locations for the two flagship customizable products.
-- mockup_image_url is a generic blank-garment placeholder until the admin
-- uploads real product photography (see admin/PrintLocations).
insert into public.print_locations (product_id, name, mockup_image_url, area_x, area_y, area_width, area_height, fee, sort_order) values
  ('a1111111-1111-1111-1111-111111111111', 'Front', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000', 0.32, 0.28, 0.36, 0.36, 0, 1),
  ('a1111111-1111-1111-1111-111111111111', 'Back', 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1000', 0.30, 0.20, 0.40, 0.40, 5, 2),
  ('a5111111-1111-1111-1111-111111111111', 'Front', 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=1000', 0.35, 0.35, 0.30, 0.20, 0, 1)
on conflict do nothing;

insert into public.testimonials (name, quote, rating) values
  ('Maria G.', 'Sochmax turned our event tees around in two days and the print quality was better than shops that quoted twice the price.', 5),
  ('Devon R.', 'Ordered business cards and a retractable banner for a trade show — both arrived early and looked exactly like the proof.', 5),
  ('Priya K.', 'Great communication throughout, and the design team helped us fix a logo file we didn''t even know was low-res.', 5)
on conflict do nothing;
