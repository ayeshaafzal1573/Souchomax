import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { useAuth } from '@/hooks/useAuth'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/shop/business-printing', label: 'Printing' },
  { to: '/shop/signs-banners', label: 'Signs & Banners' },
  { to: '/branding-design', label: 'Branding & Design' },
  { to: '/web-marketing', label: 'Web & Marketing' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const totalItems = useCartStore((s) => s.totalItems())
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [bump, setBump] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    setBump(true)
    const t = setTimeout(() => setBump(false), 400)
    return () => clearTimeout(t)
  }, [totalItems])

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus()
  }, [searchOpen])

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const term = String(new FormData(e.currentTarget).get('q') ?? '').trim()
    setSearchOpen(false)
    navigate(term ? `/shop?search=${encodeURIComponent(term)}` : '/shop')
  }

  return (
    <header className="sticky top-0 z-40 bg-white">
      {/* Announcement bar */}
      <div className="bg-ink-900 py-2 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-white">
        Custom Printing • Apparel • Signs • Promotional Products • Web & Marketing
      </div>

      <div className="border-b border-ink-900/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center">
            <img src="/logo.png" alt="Sochmax Kreative" className="h-16 w-auto object-contain" />
          </Link>

          <nav className="hidden items-center gap-5 xl:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `whitespace-nowrap text-xs font-semibold uppercase tracking-wide transition-colors hover:text-brand-600 ${
                    isActive ? 'text-brand-600' : 'text-ink-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden whitespace-nowrap rounded-full bg-brand-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700 md:inline-block"
            >
              Request A Quote
            </Link>
            <div className="relative">
              <button
                type="button"
                aria-label="Search"
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen((v) => !v)}
                className="text-ink-900 hover:text-brand-600"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>
              {searchOpen && (
                <form
                  onSubmit={handleSearchSubmit}
                  className="animate-pop-in absolute right-0 top-full mt-3 flex w-64 overflow-hidden rounded-full border border-ink-900/15 bg-white shadow-lg"
                >
                  <input
                    ref={searchInputRef}
                    name="q"
                    type="search"
                    placeholder="Search products…"
                    className="w-full px-4 py-2 text-sm outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Submit search"
                    className="flex items-center justify-center bg-brand-600 px-3 text-white hover:bg-brand-700"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </button>
                </form>
              )}
            </div>
            <Link
              to={user ? '/account' : '/login'}
              aria-label={user ? 'My account' : 'Sign in'}
              className="hidden text-ink-900 hover:text-brand-600 sm:block"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21a8 8 0 0 0-16 0" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative text-ink-900 hover:text-brand-600">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {totalItems > 0 && (
                <span
                  className={`absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-semibold text-white ${
                    bump ? 'animate-bump' : ''
                  }`}
                >
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="text-ink-900 xl:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="flex flex-col gap-1 border-t border-ink-900/10 px-4 py-3 xl:hidden">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold uppercase tracking-wide ${
                    isActive ? 'text-brand-600' : 'text-ink-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold uppercase tracking-wide text-white"
            >
              Request A Quote
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
