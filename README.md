# Deploy notes (SEO)

Hosting-level items the app code cannot do. Pick the file that matches your host:

- **Vercel**: merge `vercel.json` into your own (www redirect, long cache for `/assets`, SPA rewrite).
- **Netlify**: copy `_headers` to `public/_headers`; merge `_redirects` into `public/_redirects`.

1. **Redirect non-www to www (301).** Canonical tags, schema and sitemap all use `https://www.sochmaxkreative.com`.
2. **Cache static files.** Hashed files in `/assets` can be cached for a year (`immutable`). Images in `public/` use a shorter cache because their filenames are not hashed.
3. **Sitemap.** `npm run build` regenerates `public/sitemap.xml` (needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the build environment to include products/categories/CMS pages). Submit `https://www.sochmaxkreative.com/sitemap.xml` in Search Console.
4. **Real 404 status.** A client-rendered SPA cannot return HTTP 404; unknown URLs get a `noindex` tag instead.
