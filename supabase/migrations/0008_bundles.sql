-- Bundles/packages are modeled as a regular product row (own price, own
-- slug, goes through the same cart/checkout pipeline) plus a list of the
-- component products shown as "What's Included" on its product page.
alter table public.products
  add column if not exists is_bundle boolean not null default false;

create table if not exists public.bundle_items (
  id uuid primary key default gen_random_uuid(),
  bundle_product_id uuid not null references public.products (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  sort_order integer not null default 0
);

create index if not exists bundle_items_bundle_product_id_idx on public.bundle_items (bundle_product_id);

alter table public.bundle_items enable row level security;

drop policy if exists "bundle_items_public_read" on public.bundle_items;
create policy "bundle_items_public_read" on public.bundle_items
  for select using (true);

drop policy if exists "bundle_items_admin_write" on public.bundle_items;
create policy "bundle_items_admin_write" on public.bundle_items
  for all using (public.is_admin()) with check (public.is_admin());

-- A home for bundles in the category list/shop sidebar.
insert into public.categories (id, name, slug, description, default_customizable)
values ('77777777-7777-7777-7777-777777777777', 'Bundles & Packages', 'bundles',
        'Curated product packages for businesses, schools, and events.', false)
on conflict (id) do nothing;
