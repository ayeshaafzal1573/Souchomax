import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { supabase, supabaseConfigured } from './supabaseClient'
import { useLiveRefresh } from './liveData'
import type { FooterColumn, NavLinkItem, SiteSettings } from '@/types/builder'
import { WHATSAPP_NUMBER, CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL, PHONE_DISPLAY } from './config'
import { SUBCATEGORIES } from './subCategories'

/**
 * Sub-category deep-links, generated from the registry rather than hand-listed
 * so a new sub-category can never exist without a matching footer link.
 * Split across two columns to keep the footer from becoming one tall list.
 */
const SUB_CATEGORY_LINKS: { to: string; label: string }[] = Object.values(SUBCATEGORIES).map((sc) => ({
  to: `/${sc.slug}`,
  label: sc.name,
}))
const SUB_LINKS_HALF = Math.ceil(SUB_CATEGORY_LINKS.length / 2)

// Fallbacks exactly matching the pre-builder hard-coded values, so the site
// still looks right before the migration is applied or if Supabase is down.
const FALLBACK_SETTINGS: SiteSettings = {
  id: 'fallback',
  site_name: 'Sochmax Kreative',
  announcement_text: 'Custom Printing • Apparel • Signs • Promotional Products • Web & Marketing',
  logo_url: '/logo.png',
  nav_links: [
    { to: '/', label: 'Home', end: true },
    { to: '/shop', label: 'Shop' },
    { to: '/shop/business-printing', label: 'Printing' },
    { to: '/shop/signs-banners', label: 'Signs & Banners' },
    { to: '/branding-design', label: 'Branding & Design' },
    { to: '/web-marketing', label: 'Web & Marketing' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ],
  quote_button_label: 'Request A Quote',
  quote_button_to: '/contact',
  footer_blurb:
    'Custom apparel, printing, promotional products, signage and branding for businesses across Toronto and the GTA.',
  footer_columns: [
    {
      title: 'Shop',
      links: [
        { to: '/shop/apparel', label: 'Custom Apparel' },
        { to: '/shop/business-printing', label: 'Business Printing' },
        { to: '/shop/promotional-products', label: 'Promotional Products' },
        { to: '/shop/signs-banners', label: 'Signs & Banners' },
        { to: '/shop/embroidery', label: 'Embroidery' },
      ],
    },
    {
      title: 'Products',
      links: SUB_CATEGORY_LINKS.slice(0, SUB_LINKS_HALF),
    },
    {
      title: 'More Products',
      links: SUB_CATEGORY_LINKS.slice(SUB_LINKS_HALF),
    },
    {
      title: 'Services',
      links: [
        { to: '/branding-design', label: 'Branding & Design' },
        { to: '/web-marketing', label: 'Web & Digital Marketing' },
        { to: '/portfolio', label: 'Portfolio' },
        { to: '/bulk-orders', label: 'Bulk & Corporate Orders' },
        { to: '/shop/bundles', label: 'Bundles & Packages' },
        { to: '/compare', label: 'Compare Products' },
        { to: '/contact', label: 'Request a Quote' },
      ],
    },
    {
      title: 'Company',
      links: [
        { to: '/about', label: 'About Sochmax' },
        { to: '/faqs', label: 'FAQs' },
        { to: '/artwork-guidelines', label: 'Artwork Guidelines' },
        { to: '/terms', label: 'Terms & Conditions' },
        { to: '/privacy', label: 'Privacy Policy' },
        { to: '/shipping-returns', label: 'Shipping & Returns' },
      ],
    },
  ] as FooterColumn[],
  footer_socials: [
    { label: 'Facebook', href: FACEBOOK_URL },
    { label: 'Instagram', href: INSTAGRAM_URL },
  ],
  footer_popular: [
    { to: '/custom-t-shirt-printing-toronto', label: 'Custom T-Shirt Printing Toronto' },
    { to: '/printing-services-toronto', label: 'Printing Services Toronto' },
    { to: '/promotional-products-toronto', label: 'Promotional Products Toronto' },
    { to: '/web-design-toronto', label: 'Web Design Toronto' },
    { to: '/seo-services-toronto', label: 'SEO Services Toronto' },
  ],
  contact_email: CONTACT_EMAIL,
  contact_phone: PHONE_DISPLAY,
  contact_whatsapp: WHATSAPP_NUMBER,
  contact_address: 'Toronto, Ontario, Canada',
  colors: { primary: '#b8860b' },
  updated_at: '',
}

export const DEFAULT_PRIMARY = '#b8860b'

const SiteSettingsContext = createContext<{ settings: SiteSettings; loading: boolean }>({
  settings: FALLBACK_SETTINGS,
  loading: true,
})

export function useSiteSettings() {
  return useContext(SiteSettingsContext)
}

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(FALLBACK_SETTINGS)
  const [loading, setLoading] = useState(true)

  const fetchSettings = useCallback(async (signal?: { cancelled: boolean }) => {
    if (!supabaseConfigured) {
      setLoading(false)
      return
    }
    const { data, error } = await supabase.from('site_settings').select('*').limit(1).maybeSingle()
    if (signal?.cancelled) return
    if (!error && data) setSettings({ ...FALLBACK_SETTINGS, ...(data as Partial<SiteSettings>) })
    setLoading(false)
  }, [])

  useEffect(() => {
    const state = { cancelled: false }
    void fetchSettings(state)
    return () => {
      state.cancelled = true
    }
  }, [fetchSettings])

  // Brand colours, contact details and nav links edited in the admin panel must
  // repaint immediately, without forcing the visitor to reload.
  useLiveRefresh(() => void fetchSettings(), ['site_settings'])

  // Apply admin-chosen brand colours to the Tailwind v4 theme variables.
  useEffect(() => {
    const { colors } = settings
    const primary = colors?.primary || DEFAULT_PRIMARY
    const root = document.documentElement.style
    const palette = paletteFromPrimary(primary)
    for (const [shade, color] of Object.entries(palette)) {
      root.setProperty(`--color-brand-${shade}`, color)
    }
    return () => {
      for (const shade of Object.keys(palette)) root.removeProperty(`--color-brand-${shade}`)
    }
  }, [settings])

  return <SiteSettingsContext.Provider value={{ settings, loading }}>{children}</SiteSettingsContext.Provider>
}

// ---------------------------------------------------------------------------
// Colour helpers
// ---------------------------------------------------------------------------
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return null
  const n = parseInt(m[1], 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)))
  return '#' + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('')
}

/** Mixes a colour towards white (amount>0) or black (amount<0). */
export function mixColor(hex: string, amount: number): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return hex
  const target = amount >= 0 ? 255 : 0
  const a = Math.abs(amount)
  return rgbToHex(rgb.r + (target - rgb.r) * a, rgb.g + (target - rgb.g) * a, rgb.b + (target - rgb.b) * a)
}

/** Builds the full brand-50..700 ramp from a single primary hex. */
export function paletteFromPrimary(hex: string): Record<string, string> {
  return {
    '50': mixColor(hex, 0.94),
    '100': mixColor(hex, 0.88),
    '200': mixColor(hex, 0.74),
    '500': mixColor(hex, -0.2),
    '600': hex,
    '700': mixColor(hex, -0.28),
  }
}

/** Parses a hex input; returns true when it's a valid 3 or 6 digit hex colour. */
export function isValidHex(value: string): boolean {
  return /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value.trim())
}

export function normalizeHex(value: string): string {
  const v = value.trim()
  if (/^#?([0-9a-f]{6})$/i.test(v)) return (v.startsWith('#') ? '' : '#') + v
  if (/^#?([0-9a-f]{3})$/i.test(v)) {
    const s = (v.startsWith('#') ? '' : '#') + v
    return '#' + [...s.slice(1)].map((c) => c + c).join('')
  }
  return v
}

// Helper for ui convenience
export function asNavLinks(data: unknown): NavLinkItem[] {
  return Array.isArray(data) ? (data as NavLinkItem[]) : []
}