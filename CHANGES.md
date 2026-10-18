# SEO audit changes

## Done in code
- Titles/descriptions from section 5 of the audit (src/lib/seo.ts): home, shop + 5 categories, branding, web, portfolio, contact, bulk orders, about, FAQs, legal, product pages (`{Product} Toronto | Custom {Product} | Sochmax Kreative`, trimmed to ~60 chars).
- Homepage: keyword H1 with tagline as eyebrow, ~300-word intro under the hero, 7-question FAQ with FAQPage schema, service-area line (src/components/HomeSeo.tsx). Fill `SERVICE_AREA_CITIES` in src/lib/config.ts with real cities.
- Category pages: unique intro copy (src/lib/categoryContent.ts) + BreadcrumbList schema.
- Product pages: Product schema (CAD, availability), BreadcrumbList, alt text on gallery thumbnails. No review schema.
- New page /trade-show-banners-toronto.
- Canonical + og:url per route (www), noindex on cart/checkout/account/login/compare/admin/customizer/search & upload-filter URLs/404s.
- Layout shift: loading states and <main> reserve a full screen so the footer cannot jump above content; hero images use fetchpriority=high; below-fold images lazy + async decoding.
- One phone number (src/lib/config.ts) used by footer default and contact page.
- index.html: new title/description, OG tags, LocalBusiness + Organization JSON-LD (no street address), noscript content/links.
- public/robots.txt, sitemap generator (runs on `npm run build`), deploy/ host configs.

- Pre-rendering (scripts/prerender.mjs, runs at the end of `npm run build`): every sitemap URL is rendered in headless Chrome and saved as dist/<route>.html with its content, title, canonical and JSON-LD. Captured Supabase data is embedded so the browser builds the live app off-screen and swaps it in with no loading state (src/main.tsx). Other routes fall back to dist/app.html. Needs Chrome at build time (puppeteer); if it can't start, the build still succeeds as a plain SPA. Pages reflect data at build time, so redeploy after admin edits for crawlers to see them (visitors always get live data).

## Not done (needs you / real info)
- Google Business Profile, citations, reviews, social bio alignment, link building (sections 11, 13, 18).
- Real case studies, unique 150-300 word product descriptions, and the 12 articles (need your real facts/photos).
- Images in public/ resized in place (JPEG max 1600px q78, PNG max 1200px; 64 MB -> 43 MB). PNG product mockups are still ~1.5 MB each: convert them to WebP (e.g. squoosh.app) and update the image URLs in the database.
- `faith-turns-lemons-into-lemonade-tee` is a real seeded product (supabase/master.sql) and stays in the sitemap. If it's a leftover, delete it in admin and it drops out of the sitemap on the next build.
- Gold-on-white contrast check (brand colours).
