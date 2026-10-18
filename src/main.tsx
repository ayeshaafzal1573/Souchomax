import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

const root = document.getElementById('root')!

if (!root.hasAttribute('data-prerendered')) {
  createRoot(root).render(app)
} else {
  // Static HTML from scripts/prerender.mjs. Serve the Supabase responses it
  // captured once each, build the live app off-screen, and swap it in when its
  // DOM settles so visitors never see a loading state or layout jump.
  const snapshot: Record<string, string> = (window as { __SNAPSHOT__?: Record<string, string> }).__SNAPSHOT__ ?? {}
  const realFetch = window.fetch.bind(window)
  window.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    const method = init?.method ?? (input instanceof Request ? input.method : 'GET')
    if (method === 'GET' && url in snapshot) {
      const body = snapshot[url]
      delete snapshot[url]
      return Promise.resolve(new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } }))
    }
    return realFetch(input, init)
  }

  // Page-level JSON-LD / robots tags are re-added by the app's hooks.
  document.head.querySelectorAll('[data-seo]').forEach((n) => n.remove())

  const live = document.createElement('div')
  live.style.cssText = 'position:absolute;left:-10000px;top:0;width:100%;visibility:hidden'
  root.after(live)
  createRoot(live).render(app)

  let timer = 0
  const swap = () => {
    observer.disconnect()
    clearTimeout(fallback)
    const y = window.scrollY
    root.remove()
    live.id = 'root'
    live.removeAttribute('style')
    window.scrollTo(0, y)
  }
  const observer = new MutationObserver(() => {
    clearTimeout(timer)
    timer = window.setTimeout(swap, 150)
  })
  observer.observe(live, { childList: true, subtree: true, characterData: true })
  const fallback = window.setTimeout(swap, 4000)
}
