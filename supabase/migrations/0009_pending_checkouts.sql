-- Stripe metadata values are capped at 500 characters, but a customized
-- cart's design URLs/placements easily blow past that (see create-checkout-
-- session and stripe-webhook). Instead of cramming the cart into Stripe
-- metadata, stash it here and put only the row id in metadata; the webhook
-- looks it back up once the payment completes.
create table if not exists public.pending_checkouts (
  id uuid primary key default gen_random_uuid(),
  cart jsonb not null,
  created_at timestamptz not null default now()
);

-- Only the Edge Functions (service role, bypasses RLS) ever read or write
-- this table — no policies means no client access at all.
alter table public.pending_checkouts enable row level security;
