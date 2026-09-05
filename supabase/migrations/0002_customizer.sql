-- Phase 2: customizable products, print locations, bulk pricing tiers,
-- order tracking, and the design-uploads storage bucket.

-- ---------------------------------------------------------------------------
-- Customizable products
-- ---------------------------------------------------------------------------
alter table public.categories
  add column if not exists default_customizable boolean not null default false;

alter table public.products
  add column if not exists is_customizable boolean not null default false;

create table if not exists public.print_locations (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  name text not null,                          -- e.g. "Front", "Back", "Left Sleeve"
  mockup_image_url text,                        -- placeholder until admin uploads a real photo
  -- bounding box as fractions (0..1) of the mockup image's width/height, so
  -- it stays valid if the mockup photo is later swapped for a different resolution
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

alter table public.print_locations enable row level security;

create policy "print_locations_public_read" on public.print_locations
  for select using (is_active = true or public.is_admin());
create policy "print_locations_admin_write" on public.print_locations
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Bulk / tiered pricing
-- ---------------------------------------------------------------------------
create table if not exists public.product_price_tiers (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  min_qty integer not null check (min_qty > 0),
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  unique (product_id, min_qty)
);

create index if not exists product_price_tiers_product_id_idx on public.product_price_tiers (product_id);

alter table public.product_price_tiers enable row level security;

create policy "product_price_tiers_public_read" on public.product_price_tiers
  for select using (true);
create policy "product_price_tiers_admin_write" on public.product_price_tiers
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Customization data carried on an order line, and order tracking
-- ---------------------------------------------------------------------------
alter table public.order_items
  add column if not exists customization jsonb;

alter table public.orders
  add column if not exists tracking_number text,
  add column if not exists tracking_url text;

-- ---------------------------------------------------------------------------
-- Storage: customer-uploaded artwork + exported preview mockups
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('design-uploads', 'design-uploads', true)
on conflict (id) do nothing;

create policy "design_uploads_public_read" on storage.objects
  for select using (bucket_id = 'design-uploads');
create policy "design_uploads_insert_any" on storage.objects
  for insert with check (bucket_id = 'design-uploads');
