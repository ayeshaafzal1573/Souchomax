-- Lets a signed-in customer save an in-progress customization and resume it
-- later from their account, instead of losing it if they leave the page.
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

alter table public.saved_designs enable row level security;

drop policy if exists "saved_designs_own" on public.saved_designs;
create policy "saved_designs_own" on public.saved_designs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
