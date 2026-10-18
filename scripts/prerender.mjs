// Pre-renders every sitemap URL into static HTML after `vite build`.
//  - dist/app.html is the untouched SPA shell; hosts fall back to it for routes
//    that are not pre-rendered (cart, account, new products, ...).
//  - Each sitemap route is loaded in headless Chrome and saved as
//    dist/<route>.html with its content, title, canonical and JSON-LD.
//  - Supabase GET responses seen while rendering are embedded as
//    window.__SNAPSHOT__ so the client can build the live app without waiting
//    on the network (see src/main.tsx).
// If Chrome cannot start (e.g. a build image without its libraries) the build
// still succeeds and the site behaves as a plain SPA.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { preview } from 'vite'

const DIST = 'dist'
const SITE = 'https://www.sochmaxkreative.com'
const CONCURRENCY = 4

copyFileSync(join(DIST, 'index.html'), join(DIST, 'app.html'))

const routes = [...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(SITE, '') || '/')

let puppeteer
try {
  puppeteer = (await import('puppeteer')).default
} catch {
  console.warn('[prerender] puppeteer not installed; skipping.')
  process.exit(0)
}

const server = await preview({ preview: { port: 4179, strictPort: false, open: false }, logLevel: 'silent' })
const base = server.resolvedUrls.local[0].replace(/\/$/, '')

let browser
try {
  browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] })
} catch (e) {
  console.warn(`[prerender] Chrome failed to start, skipping: ${e.message}`)
  await server.close()
  process.exit(0)
}

const out = new Map()
let failed = 0

async function render(route) {
  const page = await browser.newPage()
  const snapshot = {}
  page.on('response', async (res) => {
    const req = res.request()
    if (req.method() !== 'GET' || !res.url().includes('/rest/v1/') || res.status() !== 200) return
    try {
      snapshot[res.url()] = await res.text()
    } catch { /* body unavailable (redirect etc.) */ }
  })
  try {
    await page.goto(base + route, { waitUntil: 'networkidle0', timeout: 30000 })
    await new Promise((r) => setTimeout(r, 300))
    const noindex = await page.$('meta[name="robots"][content*="noindex"]')
    if (noindex) {
      console.warn(`[prerender] ${route}: noindex (not found?), skipped`)
      return
    }
    await page.evaluate((snap) => {
      document.getElementById('root').setAttribute('data-prerendered', '')
      const s = document.createElement('script')
      s.textContent = `window.__SNAPSHOT__=${JSON.stringify(snap).replace(/</g, '\\u003c')}`
      document.head.prepend(s)
    }, snapshot)
    out.set(route, '<!doctype html>\n' + (await page.evaluate(() => document.documentElement.outerHTML)))
  } catch (e) {
    failed++
    console.warn(`[prerender] ${route}: ${e.message}`)
  } finally {
    await page.close()
  }
}

const queue = [...routes]
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) await render(queue.shift())
}))
await browser.close()
await server.close()

for (const [route, html] of out) {
  const file = route === '/' ? join(DIST, 'index.html') : join(DIST, route + '.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}
console.log(`[prerender] ${out.size}/${routes.length} routes written${failed ? `, ${failed} failed` : ''}`)
