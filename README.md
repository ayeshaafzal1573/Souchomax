# Sochmax Kreative

A React + Vite + Supabase rebuild of the Sochmax Kreative ecommerce site
(custom apparel, print, signage, and promo products), built after the
original site's source code was lost. This is a fresh implementation, not a
copy of the old code — see the plan/notes for what it replicates structurally
vs. what's placeholder.

## Stack

- **Frontend:** React 19 + TypeScript, Vite, React Router, Tailwind CSS v4, Zustand (cart state)
- **Backend:** Supabase — Postgres (with Row Level Security), Auth, Storage, Edge Functions
- **Payments:** Stripe Checkout (hosted redirect)

## 1. Install dependencies

```bash
npm install
```

## 2. Set up Supabase

### Option A — local dev (recommended while building)

Requires [Docker](https://www.docker.com/) and the Supabase CLI:

```bash
npm install -g supabase
supabase start        # spins up local Postgres/Auth/Storage/Studio
supabase db reset     # applies supabase/migrations + supabase/seed.sql
```

`supabase start` prints your local API URL and anon key — copy `.env.example`
to `.env` and paste them in (they default to the standard local values
already in `.env.example`).

Local Studio (table editor, auth users, etc.) is at http://127.0.0.1:54323.

### Option B — hosted Supabase project

1. Create a free project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run `supabase/migrations/0001_init_schema.sql`, then
   `supabase/seed.sql` (optional, for placeholder catalog data).
3. Project Settings → API — copy the Project URL and `anon` public key into
   `.env` as `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`.
4. Link the CLI to deploy the Edge Functions: `supabase link --project-ref <ref>`.

## 3. Set up Stripe

1. Get your test keys from https://dashboard.stripe.com/test/apikeys.
2. Put the publishable key in `.env` as `VITE_STRIPE_PUBLISHABLE_KEY`.
3. Set the secret key and (once you've registered a webhook) the webhook
   signing secret as Edge Function secrets — **never** put these in `.env`,
   they must stay server-side:
   ```bash
   supabase secrets set STRIPE_SECRET_KEY=sk_test_...
   supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
   ```
4. Deploy the functions:
   ```bash
   supabase functions deploy create-checkout-session
   supabase functions deploy stripe-webhook
   ```
5. Register the webhook in Stripe (or test locally with the Stripe CLI):
   ```bash
   stripe listen --forward-to http://127.0.0.1:54321/functions/v1/stripe-webhook
   ```
   For a hosted project, add
   `https://<project-ref>.supabase.co/functions/v1/stripe-webhook` as an
   endpoint in the Stripe Dashboard listening for `checkout.session.completed`.

## 4. Run the app

```bash
npm run dev
```

Visit http://localhost:5173.

## 5. Create your admin account

There's no separate admin signup — any user can be promoted:

1. Sign up normally at `/signup` (or via the local Studio → Authentication).
2. In the Supabase table editor (local Studio or hosted dashboard), open
   `profiles`, find your row, and change `role` from `customer` to `admin`.
3. Sign in at `/admin/login`.

## Project structure

```
supabase/
  migrations/       SQL schema + Row Level Security policies
  seed.sql          Placeholder catalog (categories, products, testimonials)
  functions/        Edge Functions (Stripe checkout + webhook)
src/
  lib/              Supabase client
  store/            Cart state (Zustand, persisted to localStorage)
  hooks/            Data-fetching hooks (products, categories, auth, orders…)
  components/       Shared UI (Header, Footer, ProductCard, admin layout…)
  pages/            Route components, including pages/admin/*
  types/            Hand-written types mirroring the DB schema
```

## Replacing placeholder content

Everything under `supabase/seed.sql` is placeholder catalog data. Once
you're happy with the site, either:
- Edit products/categories directly via `/admin` once logged in as an admin, or
- Edit `supabase/seed.sql` and re-run `supabase db reset` (local dev only —
  this wipes and reseeds the local DB).

Real product photos, logo, brand colors, and copy should replace the
Unsplash placeholder images and generic text in `src/pages/*` and
`src/components/*`.

## Deploying

The frontend is a static Vite build (`npm run build` → `dist/`) — deployable
to Vercel, Netlify, or any static host. Point it at your **hosted** Supabase
project (not local) and set the same env vars in your host's dashboard.
Remember to switch Stripe from test to live keys before accepting real
payments.
