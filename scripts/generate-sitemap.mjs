// Generates public/sitemap.xml before every build (npm "prebuild").
//  - Static pages and every sub-category slug are read from the source.
//  - Categories, products and published CMS pages are added from Supabase when
//    VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are set (shell env or .env).
//    If Supabase is unreachable the sitemap is still written with static URLs.
// Cart, checkout, account, login and admin URLs are intentionally excluded.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'

const SITE = 'https://www.sochmaxkreative.com'

const STATIC = [
  '/', '/shop', '/contact', '/branding-design', '/web-marketing', '/portfolio', '/bulk-orders',
  '/about', '/faqs', '/artwork-guidelines', '/shipping-returns', '/terms', '/privacy',
  '/custom-t-shirt-printing-toronto', '/printing-services-toronto', '/promotional-products-toronto',
  '/web-design-toronto', '/seo-services-toronto', '/trade-show-banners-toronto',
  '/shop/apparel', '/shop/embroidery', '/shop/business-printing', '/shop/signs-banners', '/shop/promotional-products',
]

function loadEnv() {
  const env = { ...process.env }
  if (existsSync('.env')) {
    for (const line of readFileSync('.env', 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
      if (m && !(m[1] in env)) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
    }
  }
  return env
}

const env = loadEnv()
const urls = new Map() // path -> lastmod (ISO date) | null
for (const p of STATIC) urls.set(p, null)

// Sub-category landing pages: top-level `slug: '…'` entries (4-space indent).
const sub = readFileSync('src/lib/subCategories.ts', 'utf8')
for (const m of sub.matchAll(/^ {4}slug: '([^']+)'/gm)) urls.set(`/${m[1]}`, null)

async function rest(table, select) {
  const base = env.VITE_SUPABASE_URL
  const key = env.VITE_SUPABASE_ANON_KEY
  const res = await fetch(`${base}/rest/v1/${table}?select=${select}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  })
  if (!res.ok) throw new Error(`${table}: HTTP ${res.status}`)
  return res.json()
}

if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) {
  try {
    for (const c of await rest('categories', 'slug')) urls.set(`/shop/${c.slug}`, null)
    for (const p of await rest('products', 'slug,created_at')) urls.set(`/product/${p.slug}`, p.created_at?.slice(0, 10) ?? null)
    for (const pg of await rest('pages', 'slug,updated_at,published')) {
      if (pg.published && pg.slug !== 'home') urls.set(`/${pg.slug}`, pg.updated_at?.slice(0, 10) ?? null)
    }
  } catch (e) {
    console.warn(`[sitemap] Supabase fetch failed (${e.message}); writing static URLs only.`)
  }
} else {
  console.warn('[sitemap] Supabase env vars not set; writing static URLs only (no products/categories).')
}

const body = [...urls]
  .map(([path, lastmod]) => `  <url><loc>${SITE}${path === '/' ? '/' : path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
  .join('\n')
writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
)
console.log(`[sitemap] wrote public/sitemap.xml with ${urls.size} URLs`)
