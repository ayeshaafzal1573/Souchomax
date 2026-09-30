import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AdminLayout } from '@/components/AdminLayout'
import { Button, Card, Field, Toggle, EmptyState } from '@/components/admin/ui'
import { Icon, SECTION_BLOCK_ICONS } from '@/components/admin/icons'
import { IconButton } from '@/components/admin/ui'
import { SortableList } from '@/components/admin/SortableList'
import { SectionRenderer } from '@/components/builder/SectionRenderer'
import { SectionEditor } from '@/components/builder/SectionEditor'
import { SECTION_META } from '@/components/builder/sectionMeta'
import { supabase } from '@/lib/supabaseClient'
import { newSectionId } from '@/types/builder'
import type { BuilderSection, SectionType } from '@/types/builder'
import { notifyDataChanged } from '@/lib/liveData'

const inputClass =
  'w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15'

type ViewMode = 'blocks' | 'preview'

export default function AdminPageBuilder() {
  const { id } = useParams()
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [meta, setMeta] = useState('')
  const [published, setPublished] = useState(true)
  const [sections, setSections] = useState<BuilderSection[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [slugError, setSlugError] = useState<string | null>(null)
  const [mode, setMode] = useState<ViewMode>('blocks')
  const [libraryOpen, setLibraryOpen] = useState(false)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    supabase
      .from('pages')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled || !data) return
        setTitle(data.title)
        setSlug(data.slug)
        setMeta(data.meta_description ?? '')
        setPublished(data.published)
        setSections(Array.isArray(data.sections) ? data.sections : [])
        setSelectedId(Array.isArray(data.sections) && data.sections.length > 0 ? data.sections[0].id : null)
        if (data.updated_at) setSavedAt(new Date(data.updated_at))
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [id])

  const selected = useMemo(() => sections.find((s) => s.id === selectedId) ?? null, [sections, selectedId])

  function markDirty() {
    setDirty(true)
  }

  function patchSelected(patch: Partial<BuilderSection>) {
    if (!selectedId) return
    setSections((prev) => prev.map((s) => (s.id === selectedId ? { ...s, ...patch } : s)))
    markDirty()
  }

  function reorder(from: number, to: number) {
    setSections((prev) => {
      const next = [...prev]
      const [item] = next.splice(from, 1)
      next.splice(to, 0, item)
      return next
    })
    markDirty()
  }

  function insertSection(type: SectionType) {
    const section: BuilderSection = { id: newSectionId(), type }
    // Insert right after whichever block is currently selected, or at the end.
    setSections((prev) => {
      const idx = selectedId ? prev.findIndex((s) => s.id === selectedId) : -1
      const next = [...prev]
      next.splice(idx >= 0 ? idx + 1 : next.length, 0, section)
      return next
    })
    setSelectedId(section.id)
    setLibraryOpen(false)
    setDirty(true)
  }

  function removeSection(sectionId: string) {
    setSections((prev) => prev.filter((s) => s.id !== sectionId))
    setSelectedId((sel) => (sel === sectionId ? null : sel))
    setDirty(true)
  }

  function duplicateSection(sectionId: string) {
    setSections((prev) => {
      const i = prev.findIndex((s) => s.id === sectionId)
      if (i < 0) return prev
      const copy = { ...prev[i], id: newSectionId() }
      return [...prev.slice(0, i + 1), copy, ...prev.slice(i + 1)]
    })
    setDirty(true)
  }

  function moveSection(sectionId: string, delta: number) {
    const i = sections.findIndex((s) => s.id === sectionId)
    if (i < 0) return
    reorder(i, i + delta)
  }

  async function save() {
    setError(null)
    setSlugError(null)

    // Normalise the slug the same way the create form does, so what is typed is
    // what gets saved. A slug with spaces or uppercase is a broken URL.
    const rawSlug = slug.trim().toLowerCase()
    const cleanSlug = rawSlug
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')

    if (!cleanSlug) {
      setSlugError('The page address cannot be empty. Use letters, numbers and dashes, e.g. “summer-sale”.')
      return
    }
    const normalised = cleanSlug !== slug.trim()
    if (normalised) {
      setSlug(`/${cleanSlug}`.slice(1))
    }

    setSaving(true)
    const payload: Record<string, unknown> = {
      title: title.trim() || 'Untitled page',
      slug: cleanSlug,
      meta_description: meta,
      published,
      sections,
      updated_at: new Date().toISOString(),
    }
    const { error: err } = await supabase.from('pages').update(payload).eq('id', id)
    setSaving(false)
    if (err) {
      // Postgres reports 23505 for a unique violation — `slug` is UNIQUE, so a
      // clash means another page already owns that address. Surface that in
      // plain language instead of a raw constraint name.
      if (err.code === '23505') {
        setSlugError(`Another page already uses /${cleanSlug}. Pick a different address.`)
        setError(null)
      } else {
        setError(err.message)
      }
      return
    }
    setSlugError(normalised ? `Saved as “${cleanSlug}”.` : null)
    setDirty(false)
    setSavedAt(new Date())
    notifyDataChanged('pages')
  }

  // Guard against losing unsaved work on tab close / reload.
  useEffect(() => {
    if (!dirty) return
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [dirty])

  if (loading) {
    return (
      <AdminLayout>
        <p className="py-10 text-center text-sm text-ink-700/70">Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      {/* Sticky editor toolbar */}
      <div className="sticky top-0 z-30 -mx-4 mb-5 border-b border-ink-900/10 bg-[#f0f0f1]/95 px-4 py-3 backdrop-blur sm:px-6 lg:mx-0 lg:px-0">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/pages"
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-700 hover:text-brand-600"
          >
            <Icon name="arrowLeft" className="h-4 w-4" />
            All pages
          </Link>
          <div className="h-5 w-px bg-ink-900/15" />
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              markDirty()
            }}
            placeholder="Page title"
            aria-label="Page title"
            className={`${inputClass} max-w-[240px] font-medium`}
          />
          <BadgePill published={published} />
          {dirty ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600">
              <Icon name="warning" className="h-3.5 w-3.5" />
              Unsaved changes
            </span>
          ) : savedAt ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600">
              <Icon name="check" className="h-3.5 w-3.5" />
              All changes saved
            </span>
          ) : null}
          <span className="ml-auto flex flex-wrap items-center gap-2">
            <a
              href={`/${slug}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink-900/15 bg-white px-3.5 py-2 text-sm font-medium text-ink-900 hover:bg-cream-50"
            >
              <Icon name="eye" className="h-4 w-4" />
              Preview page
            </a>
            <Button icon="save" onClick={save} disabled={saving}>
              {saving ? 'Saving…' : 'Save'}
            </Button>
          </span>
        </div>
        {error && (
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            <Icon name="warning" className="h-4 w-4" />
            {error}
          </div>
        )}
      </div>

      {/* Blocks / preview switch */}
      <div className="mb-5 inline-flex rounded-lg border border-ink-900/10 bg-white p-0.5 shadow-sm">
        <TabButton active={mode === 'blocks'} onClick={() => setMode('blocks')} icon="layout">
          Blocks
        </TabButton>
        <TabButton active={mode === 'preview'} onClick={() => setMode('preview')} icon="eye">
          Page preview
        </TabButton>
      </div>

      {mode === 'preview' ? (
        <div className="overflow-hidden rounded-xl border border-ink-900/10 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-ink-900/10 px-5 py-3">
            <p className="text-sm font-semibold text-ink-900">{title || 'Untitled page'}</p>
            <a
              href={`/${slug}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:underline"
            >
              Open on the live site <Icon name="external" className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="max-h-[70vh] overflow-y-auto">
            {sections.length === 0 ? (
              <p className="p-10 text-center text-sm text-ink-700/70">Nothing to preview yet — add a block first.</p>
            ) : (
              sections.map((section) => <SectionRenderer key={section.id} section={section} />)
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          {/* Canvas */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-ink-700/60">
                Page content — {sections.length} block{sections.length === 1 ? '' : 's'}
              </span>
              <Button variant="subtle" icon="plus" className="ml-auto !py-1.5" onClick={() => setLibraryOpen(true)}>
                Add Block
              </Button>
            </div>

            {sections.length === 0 ? (
              <EmptyState
                icon="sparkles"
                title="This page is empty"
                description="Add your first block to start building the page. Pick from banners, text, images, products and more."
                action={
                  <Button icon="plus" onClick={() => setLibraryOpen(true)}>
                    Add your first block
                  </Button>
                }
              />
            ) : (
              <SortableList
                items={sections}
                getKey={(s) => s.id}
                onReorder={reorder}
                gripNode={<></>}
                itemClassName=""
                render={(section, i) => (
                  <BlockRow
                    key={section.id}
                    section={section}
                    index={i}
                    total={sections.length}
                    isSelected={section.id === selectedId}
                    onSelect={() => setSelectedId(section.id)}
                    onMoveUp={() => moveSection(section.id, -1)}
                    onMoveDown={() => moveSection(section.id, 1)}
                    onDuplicate={() => duplicateSection(section.id)}
                    onRemove={() => removeSection(section.id)}
                  />
                )}
              />
            )}

            {sections.length > 0 && (
              <button
                onClick={() => setLibraryOpen(true)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-900/20 px-4 py-3 text-sm font-medium text-ink-700 transition-colors hover:border-brand-600/50 hover:bg-brand-50/40 hover:text-brand-700"
              >
                <Icon name="plus" className="h-4 w-4" />
                Insert a block at the end
              </button>
            )}
          </div>

          {/* Inspector */}
          <div className="space-y-5 xl:sticky xl:top-24">
            {/* Page settings is ALWAYS rendered. It used to be an either/or
                with the block settings, which made the Published toggle and the
                slug field unreachable as soon as any block was selected — and
                the first block is auto-selected on load, so a new page could
                never be published from the builder. */}
            <Card title="Page settings" description="How this page appears on your site." icon="globe">
              <div className="space-y-4">
                <Field label="Page address (URL)" hint="Like /about. Letters, numbers and dashes only.">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-ink-700/50">/</span>
                    <input
                      value={slug}
                      onChange={(e) => {
                        setSlug(e.target.value)
                        markDirty()
                      }}
                      className={inputClass}
                    />
                  </div>
                </Field>
                {slugError && (
                  <p className="-mt-2 flex items-center gap-1.5 text-xs text-red-600">
                    <Icon name="warning" className="h-3.5 w-3.5" />
                    {slugError}
                  </p>
                )}
                <Field
                  label="Short description"
                  hint="One sentence shown by Google when people search. Optional, but recommended.">
                  <textarea
                    value={meta}
                    onChange={(e) => {
                      setMeta(e.target.value)
                      markDirty()
                    }}
                    rows={2}
                    className={inputClass}
                  />
                </Field>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-ink-900">
                    Published
                    <span className="block text-xs text-ink-700/70">Visitors can see this page.</span>
                  </span>
                  <Toggle checked={published} onChange={(v) => { setPublished(v); markDirty() }} />
                </div>
                {!published && (
                  <p className="flex items-start gap-1.5 rounded-lg bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-800">
                    <Icon name="warning" className="mt-px h-3.5 w-3.5 shrink-0" />
                    <span>
                      This page is a <strong>draft</strong>. It is hidden from visitors and returns “page not found”
                      at <span className="font-mono">/{slug || '…'}</span> until you turn this on and hit Save.
                    </span>
                  </p>
                )}
                {published && (
                  <p className="rounded-lg bg-brand-50 px-3 py-2.5 text-xs leading-relaxed text-brand-700">
                    Live at <span className="font-mono font-semibold">/{slug || '…'}</span> — hit Save to publish your
                    latest changes.
                  </p>
                )}
              </div>
            </Card>

            {selected && (
              <Card
                icon={SECTION_BLOCK_ICONS[selected.type]}
                title={`${SECTION_META[selected.type]?.label ?? 'Block'} settings`}
                description={SECTION_META[selected.type]?.description}
              >
                <div className="mb-4 flex items-center justify-between rounded-lg bg-cream-50 px-3 py-2">
                  <p className="text-xs text-ink-700">
                    Editing block <span className="font-semibold text-ink-900">{iOf(sections, selected.id) + 1}</span> of{' '}
                    {sections.length}
                  </p>
                  <span className="text-[10px] font-medium uppercase tracking-wide text-ink-700/50">
                    {selected.type}
                  </span>
                </div>
                <SectionEditor section={selected} onChange={patchSelected} />
                <div className="mt-5 flex items-center gap-2 border-t border-ink-900/10 pt-4">
                  <Button variant="secondary" icon="copy" onClick={() => duplicateSection(selected.id)}>
                    Duplicate
                  </Button>
                  <Button variant="ghost" icon="trash" onClick={() => removeSection(selected.id)}>
                    Remove block
                  </Button>
                </div>
              </Card>
            )}

            {sections.length === 0 && (
              <Card title="Getting started" description="Build your page in a few steps." icon="sparkles">
                <ul className="space-y-2 text-sm text-ink-700">
                  <li>1. Add a block with the <strong>Add Block</strong> button.</li>
                  <li>2. Click a block to edit its text, image, and buttons.</li>
                  <li>3. Use <strong>Page settings</strong> above to set the URL and turn on Published.</li>
                  <li>4. Hit <strong>Save</strong> to push it to the live site.</li>
                </ul>
              </Card>
            )}
          </div>
        </div>
      )}

      {libraryOpen && <BlockLibrary onPick={insertSection} onClose={() => setLibraryOpen(false)} />}
    </AdminLayout>
  )
}

function iOf(list: BuilderSection[], id: string) {
  return Math.max(0, list.findIndex((s) => s.id === id))
}

function BadgePill({ published }: { published: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        published ? 'bg-green-100 text-green-800' : 'bg-ink-900/5 text-ink-700'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${published ? 'bg-green-500' : 'bg-ink-700/40'}`} />
      {published ? 'Published' : 'Draft'}
    </span>
  )
}

function TabButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean
  onClick: () => void
  icon: React.ComponentProps<typeof Icon>['name']
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
        active ? 'bg-brand-600 text-white shadow-sm' : 'text-ink-700 hover:bg-ink-900/5'
      }`}
    >
      <Icon name={icon} className="h-4 w-4" />
      {children}
    </button>
  )
}

function BlockRow({
  section,
  index,
  total,
  isSelected,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onRemove,
}: {
  section: BuilderSection
  index: number
  total: number
  isSelected: boolean
  onSelect: () => void
  onMoveUp: () => void
  onMoveDown: () => void
  onDuplicate: () => void
  onRemove: () => void
}) {
  const meta = SECTION_META[section.type]
  const preview =
    section.title || section.eyebrow || section.subtitle || (section.body ? section.body.slice(0, 70) : '') || 'No text yet'
  return (
    <div
      onClick={onSelect}
      className={`group flex cursor-grab items-stretch overflow-hidden rounded-lg border transition-colors active:cursor-grabbing ${
        isSelected
          ? 'border-brand-600 bg-white shadow-sm ring-2 ring-brand-600/15'
          : 'border-ink-900/10 bg-white hover:border-ink-900/25'
      }`}
    >
      {/* Drag handle */}
      <div className="flex w-7 shrink-0 items-center justify-center border-r border-ink-900/5 bg-cream-50/70 text-ink-700/35 transition-colors group-hover:text-ink-700/60">
        <Icon name="grip" className="h-4 w-4" />
      </div>

      {/* Icon strip */}
      <div
        className={`flex w-11 shrink-0 items-center justify-center border-r ${
          isSelected ? 'border-brand-600/20 bg-brand-50 text-brand-600' : 'border-ink-900/5 bg-cream-50 text-ink-700/60'
        }`}
      >
        <span className={`flex h-7 w-7 items-center justify-center rounded-md ${isSelected ? 'bg-brand-100' : 'bg-white shadow-sm'}`}>
          <Icon name={SECTION_BLOCK_ICONS[section.type]} className="h-4 w-4" />
        </span>
      </div>

      {/* Content */}
      <div className="relative flex min-w-0 flex-1 items-center gap-3 p-2.5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className={`text-sm font-semibold ${isSelected ? 'text-brand-700' : 'text-ink-900'}`}>
              {meta?.label ?? section.type}
            </p>
            <span className="text-[10px] font-medium uppercase tracking-wide text-ink-700/40">
              Block {index + 1}
            </span>
          </div>
          <p className="mt-0.5 truncate text-xs text-ink-700/60">{preview}</p>
        </div>
      </div>

      {/* Toolbar */}
      <div
        className="flex shrink-0 items-center gap-0.5 border-l border-ink-900/5 bg-cream-50/60 px-1.5"
        onClick={(e) => e.stopPropagation()}
      >
        <IconButton label="Move block up" icon="chevronUp" disabled={index === 0} onClick={onMoveUp} />
        <IconButton label="Move block down" icon="chevronDown" disabled={index === total - 1} onClick={onMoveDown} />
        <div className="mx-0.5 h-5 w-px bg-ink-900/10" />
        <IconButton label="Duplicate block" icon="copy" onClick={onDuplicate} />
        <IconButton label="Delete block" icon="trash" tone="danger" onClick={onRemove} />
      </div>
    </div>
  )
}

function BlockLibrary({ onPick, onClose }: { onPick: (type: SectionType) => void; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const list = useMemo(() => {
    const entries = Object.values(SECTION_META)
    if (!query.trim()) return entries
    const q = query.toLowerCase()
    return entries.filter(
      (m) => m.label.toLowerCase().includes(q) || m.description.toLowerCase().includes(q) || m.type.includes(q),
    )
  }, [query])

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4">
      <div className="fixed inset-0 bg-ink-900/50" onClick={onClose} />
      <div className="animate-pop-in relative my-4 w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-ink-900/10 px-6 py-4">
          <div>
            <h3 className="font-display text-lg font-bold text-ink-900">Add a block</h3>
            <p className="text-sm text-ink-700/70">Choose what you'd like to add — it appears below the block you're editing.</p>
          </div>
          <IconButton label="Close" icon="x" onClick={onClose} />
        </header>

        <div className="px-6 py-4">
          <div className="relative">
            <Icon name="search" className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-700/50" />
            <input
              autoFocus
              placeholder="Search blocks…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-lg border border-ink-900/15 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15"
            />
          </div>
        </div>

        <div className="max-h-[50vh] overflow-y-auto px-6 pb-6">
          {list.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink-700/70">No blocks match “{query}”.</p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {list.map((meta) => (
                <button
                  key={meta.type}
                  onClick={() => onPick(meta.type)}
                  className="group flex items-start gap-3 rounded-lg border border-ink-900/10 p-3 text-left transition-colors hover:border-brand-600/50 hover:bg-brand-50/40"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-100">
                    <Icon name={SECTION_BLOCK_ICONS[meta.type]} className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink-900 group-hover:text-brand-700">
                      {meta.label}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-ink-700/70">{meta.description}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}