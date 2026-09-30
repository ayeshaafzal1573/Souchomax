-- Sochmax Kreative — sub-category landing pages (0012)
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
    {"title": "Products", "links": [{"to": "/roll-up-banners", "label": "Roll-Up Banners"}, {"to": "/vinyl-banners", "label": "Vinyl Banners"}, {"to": "/yard-signs", "label": "Yard Signs"}, {"to": "/foam-board-signs", "label": "Foamboard & Sandwich Signs"}, {"to": "/window-graphics", "label": "Window Graphics"}, {"to": "/posters-and-prints", "label": "Posters & Large-Format Prints"}, {"to": "/backdrop-displays", "label": "Backdrops & Step & Repeat"}, {"to": "/custom-t-shirts", "label": "Custom T-Shirts"}, {"to": "/custom-hoodies", "label": "Hoodies & Sweatshirts"}, {"to": "/custom-polos", "label": "Polos & Poloshirts"}, {"to": "/custom-caps", "label": "Caps & Hats"}, {"to": "/custom-uniforms", "label": "Uniforms & Workwear"}, {"to": "/custom-mugs", "label": "Custom Mugs"}, {"to": "/custom-tumblers", "label": "Tumblers & Bottles"}, {"to": "/custom-tote-bags", "label": "Tote Bags"}, {"to": "/custom-pens", "label": "Pens & Writing"}]},
    {"title": "More Products", "links": [{"to": "/custom-keychains", "label": "Keychains"}, {"to": "/business-cards", "label": "Business Cards"}, {"to": "/flyers-and-brochures", "label": "Flyers & Brochures"}, {"to": "/postcards-and-coupons", "label": "Postcards & Coupons"}, {"to": "/custom-folders", "label": "Folders & Presentation"}, {"to": "/certificates-and-awards", "label": "Certificates & Awards"}, {"to": "/embroidered-caps", "label": "Embroidered Caps"}, {"to": "/embroidered-polos", "label": "Embroidered Polos"}, {"to": "/embroidered-towels", "label": "Embroidered Towels"}, {"to": "/embroidered-uniforms", "label": "Embroidered Uniforms"}, {"to": "/logo-design", "label": "Logo Design"}, {"to": "/brand-identity", "label": "Brand Identity"}, {"to": "/graphic-design", "label": "Graphic Design"}, {"to": "/new-starter-bundles", "label": "New Starter Bundles"}, {"to": "/team-uniform-bundles", "label": "Team Uniform Bundles"}, {"to": "/event-merch-bundles", "label": "Event Merch Bundles"}]}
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
