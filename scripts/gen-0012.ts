import fs from 'node:fs'
import { SUBCATEGORIES } from '../src/lib/subCategories.ts'

const links = Object.values(SUBCATEGORIES).map((sc) => ({ to: `/${sc.slug}`, label: sc.name }))
const half = Math.ceil(links.length / 2)

const col = (title: string, arr: typeof links) =>
  `    {"title": "${title}", "links": [` +
  arr.map((l) => `{"to": "${l.to}", "label": "${l.label}"}`).join(', ') +
  `]}`

const cols = [col('Products', links.slice(0, half)), col('More Products', links.slice(half))].join(',\n')

const sql = `-- Sochmax Kreative — sub-category landing pages (0012)
--
-- Adds a "Products" / "More Products" pair of footer columns that deep-link
-- every sub-category page, so the new pages are reachable from anywhere on
-- the site rather than only from their own category page.
--
-- Why this migration is needed: site_settings is a single row and the admin
-- panel (/admin/site) writes to it, so editing FALLBACK_SETTINGS in
-- src/lib/siteSettings.tsx alone has no effect once the row exists — the
-- stored DB value always wins. This keeps the stored row in step with the
-- registry in src/lib/subCategories.ts.
--
-- Existing Shop / Services / Company columns keep their order and any admin
-- edits to them are preserved: the two new columns are appended, and any
-- previous "Products" / "More Products" columns are replaced rather than
-- duplicated.
--
-- Idempotent: guarded on the "Products" column being absent. Safe to re-run.

update public.site_settings
set footer_columns = (
  select jsonb_agg(elem)
  from (
    -- Keep every existing column except the two this migration owns.
    select elem
    from jsonb_array_elements(footer_columns) as elem
    where elem->>'title' not in ('Products', 'More Products')

    union all

    -- jsonb_array_elements flattens the two new columns so they land as
    -- siblings of the existing ones, not as a nested array.
    select elem
    from jsonb_array_elements(
      '[
${cols}
      ]'::jsonb
    ) as elem
  ) s
)
where id = '00000000-0000-0000-0000-000000000001'
  and not exists (
    select 1
    from jsonb_array_elements(footer_columns) as c
    where c->>'title' = 'Products'
  );
`

fs.writeFileSync('supabase/migrations/0012_subcategory_pages.sql', sql)
console.log(`written: ${links.length} links across 2 columns (${half} + ${links.length - half})`)
