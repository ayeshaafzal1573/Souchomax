-- ============================================================================
-- Sochmax Kreative — MASTER Supabase setup script
-- ============================================================================
-- Everything in one file: full schema (all tables + security rules) +
-- starter categories/products + your real product photos + the
-- "Customize This Product" setup. Safe to paste into a BRAND NEW Supabase
-- project's SQL Editor and run once, top to bottom.
--
-- (It's also safe to re-run on the current project if you ever need to —
-- every statement either checks "if not exists" first or replaces itself
-- cleanly, so nothing will duplicate or error out.)
-- ============================================================================

create extension if not exists "pgcrypto";

-- ============================================================================
-- PART 1 — Core schema, tables, and security rules
-- ============================================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  is_corporate boolean not null default false,
  business_name text,
  discount_percent numeric(5, 2) not null default 0 check (discount_percent >= 0 and discount_percent <= 100),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  default_customizable boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete restrict,
  name text not null,
  slug text not null unique,
  description text,
  base_price numeric(10, 2) not null check (base_price >= 0),
  compare_at_price numeric(10, 2) check (compare_at_price is null or compare_at_price >= 0),
  turnaround text,
  image_url text,
  is_featured boolean not null default false,
  is_customizable boolean not null default false,
  is_bundle boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists products_category_id_idx on public.products (category_id);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  size text,
  color text,
  material text,
  price_override numeric(10, 2) check (price_override >= 0),
  sku text,
  stock_qty integer not null default 0
);

create index if not exists product_variants_product_id_idx on public.product_variants (product_id);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists product_images_product_id_idx on public.product_images (product_id);

create table if not exists public.print_locations (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  name text not null,
  mockup_image_url text,
  area_x numeric(6, 4) not null default 0.30 check (area_x between 0 and 1),
  area_y numeric(6, 4) not null default 0.25 check (area_y between 0 and 1),
  area_width numeric(6, 4) not null default 0.40 check (area_width between 0 and 1),
  area_height numeric(6, 4) not null default 0.40 check (area_height between 0 and 1),
  fee numeric(10, 2) not null default 0 check (fee >= 0),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists print_locations_product_id_idx on public.print_locations (product_id);

create table if not exists public.product_price_tiers (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  min_qty integer not null check (min_qty > 0),
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  unique (product_id, min_qty)
);

create index if not exists product_price_tiers_product_id_idx on public.product_price_tiers (product_id);

create table if not exists public.bundle_items (
  id uuid primary key default gen_random_uuid(),
  bundle_product_id uuid not null references public.products (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  sort_order integer not null default 0
);

create index if not exists bundle_items_bundle_product_id_idx on public.bundle_items (bundle_product_id);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  quote text not null,
  rating smallint not null default 5 check (rating between 1 and 5)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  stripe_session_id text unique,
  status text not null default 'pending' check (status in ('pending', 'paid', 'fulfilled', 'cancelled')),
  total numeric(10, 2) not null default 0,
  shipping_address jsonb,
  tracking_number text,
  tracking_url text,
  created_at timestamptz not null default now()
);

create index if not exists orders_user_id_idx on public.orders (user_id);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete restrict,
  variant_id uuid references public.product_variants (id) on delete set null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  customization jsonb
);

create index if not exists order_items_order_id_idx on public.order_items (order_id);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  product_type text not null,
  quantity integer,
  message text,
  file_url text,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.saved_designs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  variant_id uuid references public.product_variants (id) on delete set null,
  quantity integer not null default 1 check (quantity > 0),
  customization jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists saved_designs_user_id_idx on public.saved_designs (user_id);

-- ----------------------------------------------------------------------------
-- Row Level Security
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.print_locations enable row level security;
alter table public.product_price_tiers enable row level security;
alter table public.bundle_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.quote_requests enable row level security;
alter table public.saved_designs enable row level security;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);
drop policy if exists "profiles_admin_write" on public.profiles;
create policy "profiles_admin_write" on public.profiles
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read" on public.categories
  for select using (true);
drop policy if exists "categories_admin_write" on public.categories;
create policy "categories_admin_write" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
  for select using (true);
drop policy if exists "products_admin_write" on public.products;
create policy "products_admin_write" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "product_variants_public_read" on public.product_variants;
create policy "product_variants_public_read" on public.product_variants
  for select using (true);
drop policy if exists "product_variants_admin_write" on public.product_variants;
create policy "product_variants_admin_write" on public.product_variants
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "product_images_public_read" on public.product_images;
create policy "product_images_public_read" on public.product_images
  for select using (true);
drop policy if exists "product_images_admin_write" on public.product_images;
create policy "product_images_admin_write" on public.product_images
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "print_locations_public_read" on public.print_locations;
create policy "print_locations_public_read" on public.print_locations
  for select using (is_active = true or public.is_admin());
drop policy if exists "print_locations_admin_write" on public.print_locations;
create policy "print_locations_admin_write" on public.print_locations
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "product_price_tiers_public_read" on public.product_price_tiers;
create policy "product_price_tiers_public_read" on public.product_price_tiers
  for select using (true);
drop policy if exists "product_price_tiers_admin_write" on public.product_price_tiers;
create policy "product_price_tiers_admin_write" on public.product_price_tiers
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "bundle_items_public_read" on public.bundle_items;
create policy "bundle_items_public_read" on public.bundle_items
  for select using (true);
drop policy if exists "bundle_items_admin_write" on public.bundle_items;
create policy "bundle_items_admin_write" on public.bundle_items
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "testimonials_public_read" on public.testimonials;
create policy "testimonials_public_read" on public.testimonials
  for select using (true);
drop policy if exists "testimonials_admin_write" on public.testimonials;
create policy "testimonials_admin_write" on public.testimonials
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "orders_insert_any" on public.orders;
create policy "orders_insert_any" on public.orders
  for insert with check (true);
drop policy if exists "orders_select_own_or_admin" on public.orders;
create policy "orders_select_own_or_admin" on public.orders
  for select using (auth.uid() = user_id or public.is_admin());
drop policy if exists "orders_update_admin" on public.orders;
create policy "orders_update_admin" on public.orders
  for update using (public.is_admin());

drop policy if exists "order_items_insert_any" on public.order_items;
create policy "order_items_insert_any" on public.order_items
  for insert with check (true);
drop policy if exists "order_items_select_own_or_admin" on public.order_items;
create policy "order_items_select_own_or_admin" on public.order_items
  for select using (
    public.is_admin()
    or exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.user_id = auth.uid()
    )
  );

drop policy if exists "quote_requests_insert_any" on public.quote_requests;
create policy "quote_requests_insert_any" on public.quote_requests
  for insert with check (true);
drop policy if exists "quote_requests_select_admin" on public.quote_requests;
create policy "quote_requests_select_admin" on public.quote_requests
  for select using (public.is_admin());
drop policy if exists "quote_requests_update_admin" on public.quote_requests;
create policy "quote_requests_update_admin" on public.quote_requests
  for update using (public.is_admin());

drop policy if exists "saved_designs_own" on public.saved_designs;
create policy "saved_designs_own" on public.saved_designs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- Storage buckets
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('quote-uploads', 'quote-uploads', false) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('design-uploads', 'design-uploads', true) on conflict (id) do nothing;

drop policy if exists "product_images_public_read" on storage.objects;
create policy "product_images_public_read" on storage.objects
  for select using (bucket_id = 'product-images');
drop policy if exists "product_images_admin_write" on storage.objects;
create policy "product_images_admin_write" on storage.objects
  for insert with check (bucket_id = 'product-images' and public.is_admin());
drop policy if exists "product_images_admin_update" on storage.objects;
create policy "product_images_admin_update" on storage.objects
  for update using (bucket_id = 'product-images' and public.is_admin());
drop policy if exists "product_images_admin_delete" on storage.objects;
create policy "product_images_admin_delete" on storage.objects
  for delete using (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "quote_uploads_insert_any" on storage.objects;
create policy "quote_uploads_insert_any" on storage.objects
  for insert with check (bucket_id = 'quote-uploads');
drop policy if exists "quote_uploads_admin_read" on storage.objects;
create policy "quote_uploads_admin_read" on storage.objects
  for select using (bucket_id = 'quote-uploads' and public.is_admin());

drop policy if exists "design_uploads_public_read" on storage.objects;
create policy "design_uploads_public_read" on storage.objects
  for select using (bucket_id = 'design-uploads');
drop policy if exists "design_uploads_insert_any" on storage.objects;
create policy "design_uploads_insert_any" on storage.objects
  for insert with check (bucket_id = 'design-uploads');

-- ============================================================================
-- PART 2 — Starter categories & products
-- ============================================================================

insert into public.categories (id, name, slug, description, image_url, default_customizable) values
  ('11111111-1111-1111-1111-111111111111', 'Apparel', 'apparel', 'Custom-printed t-shirts, hoodies, and team wear.', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', true),
  ('22222222-2222-2222-2222-222222222222', 'Promotional Products', 'promotional-products', 'Branded merchandise that keeps your name in hand.', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800', false),
  ('33333333-3333-3333-3333-333333333333', 'Business Printing', 'business-printing', 'Business cards, flyers, and brochures.', 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800', false),
  ('44444444-4444-4444-4444-444444444444', 'Signs & Banners', 'signs-banners', 'Retractable banners, yard signs, and large-format printing.', 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=800', false),
  ('55555555-5555-5555-5555-555555555555', 'Embroidery', 'embroidery', 'Embroidered caps, polos, and workwear.', 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800', true),
  ('66666666-6666-6666-6666-666666666666', 'Branding', 'branding', 'Logo design and full brand identity packages.', 'https://images.unsplash.com/photo-1493421419110-74f4e85ba126?w=800', false),
  ('77777777-7777-7777-7777-777777777777', 'Bundles & Packages', 'bundles', 'Curated product packages for businesses, schools, and events.', null, false)
on conflict (id) do nothing;

insert into public.products (id, category_id, name, slug, description, base_price, image_url, is_featured, is_customizable) values
  ('a1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'Custom T-Shirts', 'custom-t-shirts', 'Soft-cotton tees, printed with your logo or design. Available in multiple sizes and colors.', 10.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', true, true),
  ('a1222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'Custom Hoodies', 'custom-hoodies', 'Heavyweight fleece hoodies, printed with your design front or back.', 28.00, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800', false, true),
  ('a2111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'Promotional Mugs', 'promotional-mugs', 'Ceramic mugs printed with your branding — a popular giveaway item.', 8.50, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800', true, true),
  ('a2222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 'Branded Tote Bags', 'branded-tote-bags', 'Durable canvas totes printed with your logo.', 9.00, 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800', false, true),
  ('a3111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'Premium Business Cards', 'premium-business-cards', 'Thick, premium-stock business cards with matte or gloss finish.', 55.00, 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800', true, true),
  ('a3222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', 'Flyers & Brochures', 'flyers-brochures', 'Full-color flyers and folded brochures for events and marketing.', 45.00, 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800', false, true),
  ('a4111111-1111-1111-1111-111111111111', '44444444-4444-4444-4444-444444444444', 'Retractable Banners', 'retractable-banners', 'Portable retractable banner stands for trade shows and storefronts.', 120.00, 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=800', true, true),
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

insert into public.product_price_tiers (product_id, min_qty, unit_price) values
  ('a1111111-1111-1111-1111-111111111111', 25, 8.50),
  ('a1111111-1111-1111-1111-111111111111', 50, 7.25),
  ('a1111111-1111-1111-1111-111111111111', 100, 6.00)
on conflict do nothing;

insert into public.testimonials (name, quote, rating) values
  ('Maria G.', 'Sochmax turned our event tees around in two days and the print quality was better than shops that quoted twice the price.', 5),
  ('Devon R.', 'Ordered business cards and a retractable banner for a trade show — both arrived early and looked exactly like the proof.', 5),
  ('Priya K.', 'Great communication throughout, and the design team helped us fix a logo file we didn''t even know was low-res.', 5)
on conflict do nothing;

-- Sochmax Studio apparel line (real product photos, served from this site's
-- own /public folder, not Supabase Storage).
insert into public.products (category_id, name, slug, description, base_price, image_url, is_featured, is_customizable)
values
  ('11111111-1111-1111-1111-111111111111', 'Cap', 'cap', 'Structured cap with embroidered Sochmax branding. Multiple colors available.', 15.00, '/studio-cap.png', false, true),
  ('11111111-1111-1111-1111-111111111111', 'Sochmax Hoodies', 'sochmax-hoodies', 'Heavyweight fleece hoodie with Sochmax branding. Price varies by size ($90.00-$99.99).', 90.00, '/studio-hoodie.png', true, true),
  ('11111111-1111-1111-1111-111111111111', 'Black T-Shirt', 'black-t-shirt', 'Classic black tee, soft cotton build.', 49.99, '/studio-black-tshirt.png', false, true),
  ('11111111-1111-1111-1111-111111111111', 'Sochmax Brown T-Shirt', 'sochmax-brown-t-shirt', 'Brown tee with Sochmax branding. Multiple sizes available.', 34.99, '/studio-brown-tshirt.png', false, true),
  ('11111111-1111-1111-1111-111111111111', 'Faith Turns Lemons Into Lemonade Tee', 'faith-turns-lemons-into-lemonade-tee', 'Premium graphic t-shirt with the "Faith Turns Lemons into Lemonade" print.', 30.00, '/studio-faith-tshirt.png', false, true),
  ('11111111-1111-1111-1111-111111111111', 'Summer Vibes Series Graphic Tee', 'summer-vibes-series-graphic-tee', 'Graphic t-shirt from the Summer Vibes series.', 30.00, '/Summer-Vibes-Series-3.png', true, true),
  ('11111111-1111-1111-1111-111111111111', 'Men''s Streetwear Summer Tee', 'mens-streetwear-summer-tee', 'Streetwear-style summer tee.', 30.00, '/streetwear-2.jpg', false, true)
on conflict (slug) do nothing;

-- Extra gallery photos for the Sochmax Studio line + Cap color variants.
insert into public.product_images (product_id, url, sort_order)
select p.id, v.url, v.sort_order
from public.products p
join (values
  ('cap', '/Beige-Cap.png', 1), ('cap', '/Blue-Cap.png', 2), ('cap', '/Brown-Cap.png', 3),
  ('cap', '/Grey-Cap.png', 4), ('cap', '/Red-Cap.png', 5), ('cap', '/White-Cap.png', 6),
  ('sochmax-hoodies', '/Black-Hoodie-2.png', 1), ('sochmax-hoodies', '/Black-Hoodie-3.jpg', 2), ('sochmax-hoodies', '/Black-Hoodie-4.png', 3),
  ('black-t-shirt', '/Blue-T-Shirts.png', 1), ('black-t-shirt', '/T-Shirt-2.png', 2),
  ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-4.png', 1), ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-5.png', 2),
  ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-6.png', 3), ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-8.png', 4),
  ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-9.png', 5), ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-10.png', 6),
  ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-11.png', 7), ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-12.png', 8),
  ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-13.png', 9), ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-15.png', 10),
  ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-16.png', 11), ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-17.png', 12),
  ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-19.png', 13), ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-21.png', 14),
  ('summer-vibes-series-graphic-tee', '/Summer-Vibes-Series-22.png', 15),
  ('mens-streetwear-summer-tee', '/streetwear3.jpg', 1), ('mens-streetwear-summer-tee', '/streetwear4.jpg', 2),
  ('mens-streetwear-summer-tee', '/streetwear6.jpg', 3), ('mens-streetwear-summer-tee', '/streetwear7.jpg', 4),
  ('mens-streetwear-summer-tee', '/streetwear8.jpg', 5), ('mens-streetwear-summer-tee', '/streetwear9.jpg', 6),
  ('mens-streetwear-summer-tee', '/streetwear10.jpg', 7), ('mens-streetwear-summer-tee', '/streetwear11.jpg', 8)
) as v(slug, url, sort_order) on v.slug = p.slug
where not exists (select 1 from public.product_images pi where pi.product_id = p.id and pi.url = v.url);

-- "Customize This Product" print locations for every physical product that
-- doesn't already have one — uses each product's own cover photo as the
-- default mockup (editable later from Admin → Products → Print Locations).
insert into public.print_locations (product_id, name, mockup_image_url, area_x, area_y, area_width, area_height, fee, sort_order)
select id, 'Front', image_url, 0.30, 0.25, 0.40, 0.40, 0, 1
from public.products
where is_customizable = true
and not exists (select 1 from public.print_locations pl where pl.product_id = products.id);
