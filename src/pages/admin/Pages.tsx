import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AdminLayout } from '@/components/AdminLayout'
import { Button, PageHeader, EmptyState, ConfirmDialog, Field, Badge } from '@/components/admin/ui'
import { Icon } from '@/components/admin/icons'
import { IconButton } from '@/components/admin/ui'
import { supabase } from '@/lib/supabaseClient'
import { newSectionId } from '@/types/builder'
import type { Page } from '@/types/builder'
import { notifyDataChanged } from '@/lib/liveData'

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function prettyDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
  } catch {
    return ''
  }
}

export default function AdminPages() {
  const navigate = useNavigate()
  const [pages, setPages] = useState<Page[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showNew, setShowNew] = useState(false)
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const [deleting, setDeleting] = useState<Page | null>(null)

  async function refresh() {
    setLoading(true)
    const { data } = await supabase.from('pages').select('*').order('created_at')
    setPages(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    refresh()
  }, [])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    setError(null)
    setBusy(true)
    const slug = slugify(trimmed)

    // Pre-check the address so the user gets a clear message instead of a raw
    // UNIQUE-constraint violation from Postgres.
    const { data: clash } = await supabase.from('pages').select('id,title').eq('slug', slug).maybeSingle()
    if (clash) {
      setBusy(false)
      setError(`/${slug} is already used by “${clash.title}”. Try a different title, e.g. “${slugify(trimmed)}-2026”.`)
      return
    }

    const { data, error } = await supabase
      .from('pages')
      .insert({ title: trimmed, slug, sections: [], published: false })
      .select('id')
      .single()
    setBusy(false)
    if (error) {
      setError(
        error.code === '23505'
          ? `/${slug} is already taken. Try a different title.`
          : `Could not create the page: ${error.message}`,
      )
      return
    }
    notifyDataChanged('pages')
    navigate(`/admin/pages/${data.id}`)
  }

  async function togglePublished(page: Page) {
    setPages((prev) => prev.map((p) => (p.id === page.id ? { ...p, published: !p.published } : p)))
    const { error } = await supabase.from('pages').update({ published: !page.published }).eq('id', page.id)
    if (error) {
      setError(`Could not update the page: ${error.message}`)
      refresh()
      return
    }
    notifyDataChanged('pages')
    refresh()
  }

  async function confirmDelete() {
    if (!deleting) return
    const { error } = await supabase.from('pages').delete().eq('id', deleting.id)
    if (error) {
      setError(`Could not delete the page: ${error.message}`)
      return
    }
    setDeleting(null)
    notifyDataChanged('pages')
    refresh()
  }

  async function duplicatePage(page: Page) {
    const { error } = await supabase.from('pages').insert({
      title: `${page.title} (copy)`,
      slug: `${slugify(page.title)}-copy-${newSectionId().slice(0, 6)}`,
      meta_description: page.meta_description,
      published: false,
      sections: page.sections,
    })
    if (error) return setError(error.message)
    notifyDataChanged('pages')
    refresh()
  }

  return (
    <AdminLayout>
      <PageHeader
        title="Pages"
        description="Build your website pages with blocks — drag to reorder, edit each block, and hit Publish when you're happy."
        onBack={undefined}
        actions={
          <Button icon="plus" onClick={() => setShowNew((v) => !v)}>
            New Page
          </Button>
        }
      />

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <Icon name="warning" className="h-4 w-4" />
          {error}
        </div>
      )}

      {showNew && (
        <form
          onSubmit={handleCreate}
          className="mb-6 rounded-xl border border-ink-900/10 bg-white p-5 shadow-sm"
        >
          <Field label="New page title" hint="We'll turn this into a web address automatically, e.g. “Summer Sale” → /summer-sale">
            <input
              autoFocus
              placeholder="e.g. Summer Sale"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
            />
          </Field>
          <div className="mt-4 flex gap-2">
            <Button type="submit" icon="plus" disabled={busy}>
              {busy ? 'Creating…' : 'Create page'}
            </Button>
            <Button variant="secondary" onClick={() => setShowNew(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="py-10 text-center text-sm text-ink-700/70">Loading your pages…</p>
      ) : pages.length === 0 ? (
        <EmptyState
          icon="pages"
          title="No pages yet"
          description="Pages like Home, About or Contact are the building blocks of your website. Create your first one to get started."
          action={
            <Button icon="plus" onClick={() => setShowNew(true)}>
              Create your first page
            </Button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-ink-900/10 bg-white shadow-sm">
          {/* Column headers (WordPress-style list table) */}
          <div className="hidden grid-cols-12 gap-4 border-b border-ink-900/10 bg-cream-50/70 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-widest text-ink-700/60 md:grid">
            <div className="col-span-4">Title</div>
            <div className="col-span-2">Blocks</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Last updated</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          <ul className="divide-y divide-ink-900/10">
            {pages.map((page) => (
              <li
                key={page.id}
                className="group grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-cream-50/40 md:grid-cols-12"
              >
                <div className="min-w-0 md:col-span-4">
                  <Link
                    to={`/admin/pages/${page.id}`}
                    className="block truncate font-medium text-ink-900 hover:text-brand-700"
                  >
                    {page.title}
                  </Link>
                  <a
                    href={`/${page.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 text-xs text-ink-700/60 hover:text-brand-600"
                  >
                    /{page.slug}
                    <Icon name="external" className="h-3 w-3" />
                  </a>
                </div>

                <div className="text-sm text-ink-700 md:col-span-2">
                  {page.sections?.length ?? 0} block{page.sections?.length === 1 ? '' : 's'}
                </div>

                <div className="md:col-span-2">
                  <button
                    onClick={() => togglePublished(page)}
                    title={page.published ? 'Click to unpublish' : 'Click to publish'}
                    className="inline-flex items-center gap-1.5 rounded-full transition-opacity hover:opacity-80"
                  >
                    <Badge tone={page.published ? 'green' : 'gray'}>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${page.published ? 'bg-green-500' : 'bg-ink-700/40'}`}
                      />
                      {page.published ? 'Published' : 'Draft'}
                    </Badge>
                  </button>
                  <p className="mt-0.5 text-[11px] text-ink-700/50">Click to change</p>
                </div>

                <div className="text-xs text-ink-700/60 md:col-span-2">
                  {page.updated_at ? prettyDate(page.updated_at) : '—'}
                </div>

                <div className="flex items-center gap-1 md:col-span-2 md:justify-end">
                  <Link
                    to={`/admin/pages/${page.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-700"
                  >
                    <Icon name="pencil" className="h-3.5 w-3.5" />
                    Edit
                  </Link>
                  <a
                    href={`/${page.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-1 hidden items-center gap-1 text-xs font-medium text-ink-700 hover:text-brand-600 lg:inline-flex"
                  >
                    <Icon name="eye" className="h-3.5 w-3.5" />
                    View
                  </a>
                  <IconButton label="Duplicate page" icon="copy" onClick={() => duplicatePage(page)} />
                  <IconButton label="Delete page" icon="trash" tone="danger" onClick={() => setDeleting(page)} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ConfirmDialog
        open={deleting !== null}
        title={deleting ? `Delete “${deleting.title}”?` : 'Delete page?'}
        message={
          deleting
            ? `This will remove the page and all of its blocks. You can always create a new page later — this one can't be brought back.`
            : ''
        }
        confirmLabel="Yes, delete it"
        cancelLabel="Keep it"
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </AdminLayout>
  )
}