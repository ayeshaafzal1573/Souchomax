import { useEffect, useRef, useState } from 'react'
import { AdminLayout } from '@/components/AdminLayout'
import { Button, Card, Field, PageHeader } from '@/components/admin/ui'
import { Icon } from '@/components/admin/icons'
import { SortableList, RowButtons } from '@/components/admin/SortableList'
import { uploadToStorage } from '@/lib/storage'
import { supabase, supabaseConfigured } from '@/lib/supabaseClient'
import { useSiteSettings, DEFAULT_PRIMARY, paletteFromPrimary, isValidHex, normalizeHex } from '@/lib/siteSettings'
import type { FooterColumn, FooterLink, SiteSettings } from '@/types/builder'
import { notifyDataChanged } from '@/lib/liveData'

// Single fixed row id for the site-wide settings.
const SETTINGS_ID = '00000000-0000-0000-0000-000000000001'

const inputClass =
  'w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15'

const SECTIONS = [
  { id: 'branding', label: 'Branding', icon: 'palette' as const },
  { id: 'navigation', label: 'Navigation & Menu', icon: 'layout' as const },
  { id: 'contact', label: 'Contact Details', icon: 'phone' as const },
  { id: 'colors', label: 'Brand Colours', icon: 'star' as const },
  { id: 'footer', label: 'Footer', icon: 'columns' as const },
]

function Row({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return <Field label={label} hint={hint}>{children}</Field>
}

function LinkRowEditor({
  items,
  onChange,
  valueField = 'to',
  valuePlaceholder,
}: {
  items: { label: string; to: string }[]
  onChange: (v: { label: string; to: string }[]) => void
  valueField?: 'to' | 'href'
  valuePlaceholder?: string
}) {
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            value={item.label}
            placeholder="Label, e.g. About Us"
            onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
            className={`${inputClass} w-44`}
          />
          <input
            value={item.to}
            placeholder={valuePlaceholder ?? (valueField === 'href' ? 'https://social-page.com' : '/page-url')}
            onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, [valueField]: e.target.value } : x)))}
            className={inputClass}
          />
          <RowButtons
            onUp={() => onChange([...items.slice(0, i - 1), items[i], ...items.slice(i - 1, i), ...items.slice(i + 1)].filter(Boolean))}
            onDown={() => onChange([...items.slice(0, i), items[i + 1], items[i], ...items.slice(i + 2)].filter(Boolean))}
            onRemove={() => onChange(items.filter((_, j) => j !== i))}
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, { label: '', to: '' }])}
        className="rounded-lg border border-brand-600 px-3 py-1.5 text-xs font-medium text-brand-600 hover:bg-brand-50"
      >
        + Add row
      </button>
    </div>
  )
}

export default function AdminSiteSettings() {
  const { settings: loaded } = useSiteSettings()
  const [form, setForm] = useState<SiteSettings | null>(null)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [activeSection, setActiveSection] = useState('branding')
  const logoRef = useRef<HTMLInputElement>(null)
  const sectionEls = useRef(new Map<string, HTMLElement>())

  useEffect(() => {
    if (loaded && loaded.id !== 'fallback') {
      setForm({
        ...loaded,
        nav_links: [...(loaded.nav_links ?? [])],
        footer_columns: (loaded.footer_columns ?? []).map((c) => ({ ...c, links: [...(c.links ?? [])] })),
        footer_socials: [...(loaded.footer_socials ?? [])],
        footer_popular: [...(loaded.footer_popular ?? [])],
        colors: { ...(loaded.colors ?? { primary: DEFAULT_PRIMARY }) },
      })
    }
  }, [loaded])

  // Simple scroll spy so the sidebar highlights whichever section is in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 },
    )
    sectionEls.current.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [form])

  function patch<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setForm((f) => (f ? { ...f, [key]: value } : f))
  }

  async function handleLogo(file: File | undefined) {
    if (!file) return
    try {
      const url = await uploadToStorage('site-assets', file, 'brand')
      patch('logo_url', url)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Logo upload failed')
    }
  }

  function reorderNav(from: number, to: number) {
    if (!form) return
    const next = [...form.nav_links]
    const [item] = next.splice(from, 1)
    next.splice(to, 0, item)
    patch('nav_links', next)
  }

  function reorderColumns(from: number, to: number) {
    if (!form) return
    const next = [...form.footer_columns]
    const [item] = next.splice(from, 1)
    next.splice(to, 0, item)
    patch('footer_columns', next)
  }

  function updateColumnCol(i: number, col: FooterColumn) {
    if (!form) return
    patch('footer_columns', form.footer_columns.map((c, j) => (j === i ? col : c)))
  }

  async function handleSave() {
    if (!form) return
    setSaving(true)
    setSaved(false)
    setError(null)

    const { id: _ignoredId, ...settingsFields } = form
    const payload = {
      id: SETTINGS_ID,
      ...settingsFields,
      updated_at: new Date().toISOString(),
    }

    const { error: err } = await supabase.from('site_settings').upsert(payload).eq('id', SETTINGS_ID)

    setSaving(false)
    if (err) return setError(err.message)
    notifyDataChanged('site_settings')
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const primary = form?.colors?.primary || DEFAULT_PRIMARY
  const palette = paletteFromPrimary(isValidHex(primary) ? normalizeHex(primary) : DEFAULT_PRIMARY)

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <AdminLayout>
      <PageHeader
        title="Site Settings"
        description="How your whole website looks and works — the menu, logo, colours, contact details and footer. Changes apply everywhere immediately."
        actions={
          <div className="flex items-center gap-3">
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-600">
                <Icon name="check" className="h-4 w-4" />
                Saved
              </span>
            )}
            {error && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600">
                <Icon name="warning" className="h-4 w-4" />
                {error}
              </span>
            )}
            <Button icon="save" onClick={handleSave} disabled={!form || saving}>
              {saving ? 'Saving…' : 'Save Changes'}
            </Button>
          </div>
        }
      />
      {!supabaseConfigured && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <Icon name="warning" className="h-4 w-4" />
          This project isn't connected to a database, so changes won't be saved yet.
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[220px_minmax(0,1fr)]">
        {/* Sub-navigation (WordPress-style settings menu) */}
        <aside className="xl:sticky xl:top-6">
          <nav className="flex flex-row flex-wrap gap-1 overflow-x-auto rounded-xl border border-ink-900/10 bg-white p-2 shadow-sm xl:flex-col">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  activeSection === s.id
                    ? 'bg-brand-50 text-brand-700 ring-1 ring-brand-600/20'
                    : 'text-ink-700 hover:bg-ink-900/5'
                }`}
              >
                <Icon name={s.icon} className="h-4 w-4" />
                {s.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Settings cards */}
        <div className="space-y-6">
          <div ref={(el) => { if (el) sectionEls.current.set('branding', el) }} className="scroll-mt-6" id="branding">
            <Card
              title="1 · Branding"
              description="The logo and name that appear in the top-left corner, plus the announcement bar across the very top of every page."
              icon="palette"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 sm:col-span-2">
                  {form?.logo_url && (
                    <img
                      src={form.logo_url}
                      alt="Logo"
                      className="h-14 w-auto rounded-lg border border-ink-900/10 bg-white p-1 object-contain"
                    />
                  )}
                  <Button variant="secondary" onClick={() => logoRef.current?.click()}>
                    Upload logo…
                  </Button>
                  <input
                    ref={logoRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleLogo(e.target.files?.[0])}
                  />
                </div>
                <Row label="Site name">
                  <input value={form?.site_name ?? ''} onChange={(e) => patch('site_name', e.target.value)} className={inputClass} />
                </Row>
                <Row label="Announcement bar" hint="The thin message above the menu. Leave empty to hide it.">
                  <input
                    value={form?.announcement_text ?? ''}
                    onChange={(e) => patch('announcement_text', e.target.value)}
                    className={inputClass}
                  />
                </Row>
              </div>
            </Card>
          </div>

          <div ref={(el) => { if (el) sectionEls.current.set('navigation', el) }} className="scroll-mt-6" id="navigation">
            <Card
              title="2 · Navigation & Menu"
              description="The buttons in the top menu. Drag a row to reorder it. “Exact match” is only needed for the Home link so it doesn't stay highlighted on other pages."
              icon="layout"
            >
              {form && (
                <SortableList
                  items={form.nav_links}
                  getKey={(l, i) => `${l.to}-${i}`}
                  onReorder={reorderNav}
                  render={(link, i) => (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        value={link.label}
                        onChange={(e) => patch('nav_links', form.nav_links.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                        placeholder="Label, e.g. About Us"
                        className={`${inputClass} w-44`}
                      />
                      <input
                        value={link.to}
                        onChange={(e) => patch('nav_links', form.nav_links.map((x, j) => (j === i ? { ...x, to: e.target.value } : x)))}
                        placeholder="/page-url"
                        className={inputClass}
                      />
                      <label className="flex shrink-0 items-center gap-1.5 text-xs text-ink-700">
                        <input
                          type="checkbox"
                          checked={Boolean(link.end)}
                          onChange={(e) => patch('nav_links', form.nav_links.map((x, j) => (j === i ? { ...x, end: e.target.checked } : x)))}
                          className="h-3.5 w-3.5 accent-brand-600"
                        />
                        Exact match
                      </label>
                      <RowButtons
                        onUp={() => reorderNav(i, i - 1)}
                        onDown={() => reorderNav(i, i + 1)}
                        onRemove={() => patch('nav_links', form.nav_links.filter((_, j) => j !== i))}
                      />
                    </div>
                  )}
                />
              )}
              <button
                type="button"
                onClick={() => form && patch('nav_links', [...form.nav_links, { to: '/', label: '' }])}
                className="mt-3 rounded-lg border border-brand-600 px-3.5 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50"
              >
                + Add a menu item
              </button>
              <div className="mt-5 grid gap-4 border-t border-ink-900/10 pt-5 sm:grid-cols-2">
                <Row label="Header button label">
                  <input value={form?.quote_button_label ?? ''} onChange={(e) => patch('quote_button_label', e.target.value)} className={inputClass} />
                </Row>
                <Row label="Header button link">
                  <input value={form?.quote_button_to ?? ''} onChange={(e) => patch('quote_button_to', e.target.value)} className={inputClass} />
                </Row>
              </div>
            </Card>
          </div>

          <div ref={(el) => { if (el) sectionEls.current.set('contact', el) }} className="scroll-mt-6" id="contact">
            <Card
              title="3 · Contact Details"
              description="The details customers see on the Contact page and in the footer."
              icon="phone"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Row label="Email">
                  <input value={form?.contact_email ?? ''} onChange={(e) => patch('contact_email', e.target.value)} className={inputClass} />
                </Row>
                <Row label="Phone">
                  <input value={form?.contact_phone ?? ''} onChange={(e) => patch('contact_phone', e.target.value)} className={inputClass} />
                </Row>
                <Row label="WhatsApp number" hint="Just numbers with the country code, e.g. 14165551234. Leave empty to hide the WhatsApp button.">
                  <input value={form?.contact_whatsapp ?? ''} onChange={(e) => patch('contact_whatsapp', e.target.value)} className={inputClass} />
                </Row>
                <Row label="Address">
                  <input value={form?.contact_address ?? ''} onChange={(e) => patch('contact_address', e.target.value)} className={inputClass} />
                </Row>
              </div>
            </Card>
          </div>

          <div ref={(el) => { if (el) sectionEls.current.set('colors', el) }} className="scroll-mt-6" id="colors">
            <Card
              title="4 · Brand Colours"
              description="The accent colour used for buttons and highlights. Pick any colour and the site will generate matching shades."
              icon="star"
            >
              <div className="flex flex-wrap items-center gap-4">
                <input
                  type="color"
                  value={normalizeHex(primary)}
                  onChange={(e) => patch('colors', { ...form!.colors, primary: e.target.value })}
                  className="h-10 w-14 cursor-pointer rounded-lg border border-ink-900/15"
                  aria-label="Brand colour"
                />
                <input
                  value={primary}
                  onChange={(e) => patch('colors', { ...form!.colors, primary: e.target.value })}
                  className={`${inputClass} max-w-[140px] ${isValidHex(primary) ? '' : 'border-red-300'}`}
                />
                <button
                  type="button"
                  onClick={() => patch('colors', { ...form!.colors, primary: DEFAULT_PRIMARY })}
                  className="text-sm text-ink-700 underline hover:text-brand-600"
                >
                  Reset to default
                </button>
                <div className="flex items-center gap-1.5">
                  {(['500', '600', '700'] as const).map((shade) => (
                    <span
                      key={shade}
                      style={{ backgroundColor: palette[shade] }}
                      className="h-7 w-7 rounded-lg border border-ink-900/10"
                      title={`Shade ${shade}`}
                    />
                  ))}
                </div>
              </div>
              {!isValidHex(primary) && (
                <p className="mt-2 text-xs text-red-500">
                  That doesn't look like a colour — we'll use the default until you fix it.
                </p>
              )}
            </Card>
          </div>

          <div ref={(el) => { if (el) sectionEls.current.set('footer', el) }} className="scroll-mt-6" id="footer">
            <Card
              title="5 · Footer"
              description="The bottom of every page: an intro line, link columns, social links and the “popular” links strip."
              icon="columns"
            >
              <div className="space-y-6">
                <Row label="Footer intro">
                  <textarea value={form?.footer_blurb ?? ''} onChange={(e) => patch('footer_blurb', e.target.value)} rows={2} className={inputClass} />
                </Row>

                <div>
                  <p className="mb-2 text-sm font-medium text-ink-900">Link columns</p>
                  {form && (
                    <SortableList
                      items={form.footer_columns}
                      getKey={(c, i) => `${c.title}-${i}`}
                      onReorder={reorderColumns}
                      render={(col, i) => (
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <input
                              value={col.title}
                              placeholder="Column title, e.g. Shop"
                              onChange={(e) => updateColumnCol(i, { ...col, title: e.target.value })}
                              className={`${inputClass} w-64`}
                            />
                            <RowButtons
                              onUp={() => reorderColumns(i, i - 1)}
                              onDown={() => reorderColumns(i, i + 1)}
                              onRemove={() => patch('footer_columns', form.footer_columns.filter((_, j) => j !== i))}
                            />
                          </div>
                          <LinkRowEditor items={col.links} onChange={(links) => updateColumnCol(i, { ...col, links })} />
                        </div>
                      )}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => form && patch('footer_columns', [...form.footer_columns, { title: '', links: [] }])}
                    className="mt-3 rounded-lg border border-brand-600 px-3.5 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50"
                  >
                    + Add a column
                  </button>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium text-ink-900">Social links</p>
                  {form && (
                    <LinkRowEditor
                      items={form.footer_socials.map((s) => ({ label: s.label, to: s.href }))}
                      valueField="href"
                      valuePlaceholder="https://facebook.com/your-page"
                      onChange={(items) =>
                        patch(
                          'footer_socials',
                          items.map((i) => ({ label: i.label, href: i.to })),
                        )
                      }
                    />
                  )}
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium text-ink-900">Popular pages {`(the text link strip across the footer)`}</p>
                  {form && (
                    <LinkRowEditor
                      items={(form.footer_popular as FooterLink[]).map((s) => ({ label: s.label, to: s.to }))}
                      onChange={(items) => patch('footer_popular', items as FooterLink[])}
                    />
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}