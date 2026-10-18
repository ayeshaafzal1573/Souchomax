import { useEffect, useState } from 'react'
import { AdminLayout } from '@/components/AdminLayout'
import { Button, PageHeader, EmptyState, ConfirmDialog } from '@/components/admin/ui'
import { supabase } from '@/lib/supabaseClient'
import { notifyDataChanged } from '@/lib/liveData'

type Category = {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  default_customizable: boolean
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Category | null>(null)
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    image_url: '',
    default_customizable: false,
  })
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<Category | null>(null)
  const [slugTouched, setSlugTouched] = useState(false)
  const [uploading, setUploading] = useState(false)

  async function refresh() {
    setLoading(true)
    const { data } = await supabase.from('categories').select('*').order('created_at')
    setCategories(data ?? [])
    setLoading(false)
  }

  useEffect(() => { refresh() }, [])

  function startAdd() {
    setEditing(null)
    setSlugTouched(false)
    setForm({ name: '', slug: '', description: '', image_url: '', default_customizable: false })
    setShowForm(true)
    setError(null)
  }

  function startEdit(c: Category) {
    setEditing(c)
    setSlugTouched(true)
    setForm({
      name: c.name,
      slug: c.slug,
      description: c.description ?? '',
      image_url: c.image_url ?? '',
      default_customizable: c.default_customizable,
    })
    setShowForm(true)
    setError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim() || null,
      image_url: form.image_url.trim() || null,
      default_customizable: form.default_customizable,
    }
    if (editing) {
      const { error } = await supabase.from('categories').update(payload).eq('id', editing.id)
      if (error) setError(error.message)
      else { notifyDataChanged('categories'); setShowForm(false); refresh() }
    } else {
      const { error } = await supabase.from('categories').insert(payload).select('id').single()
      if (error) setError(error.message)
      else { notifyDataChanged('categories'); setShowForm(false); refresh() }
    }
    setSaving(false)
  }

  async function handleDelete() {
    if (!deleting) return
    const { error } = await supabase.from('categories').delete().eq('id', deleting.id)
    if (error) setError(error.message)
    else { notifyDataChanged('categories'); setDeleting(null); refresh() }
  }

  async function handleFile(file: File | undefined) {
    if (!file) return
    setUploading(true)
    const ext = file.name.split('.').pop() || 'jpg'
    const path = `categories/${crypto.randomUUID()}.${ext}`
    const { error } = await supabase.storage.from('site-assets').upload(path, file)
    if (error) { setError(error.message); setUploading(false); return }
    const { data } = supabase.storage.from('site-assets').getPublicUrl(path)
    setForm(f => ({ ...f, image_url: data.publicUrl }))
    setUploading(false)
  }

  return (
    <AdminLayout>
      <PageHeader title="Categories" actions={<Button onClick={startAdd}>+ Add Category</Button>} />
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      {loading ? (
        <p className="text-ink-700">Loading…</p>
      ) : categories.length === 0 ? (
        <EmptyState title="No categories" description="Add your first category" action={<Button onClick={startAdd}>+ Add Category</Button>} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-ink-900/10 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-900/10 bg-ink-900/5">
                <th className="px-4 py-2 text-left font-semibold">Name</th>
                <th className="px-4 py-2 text-left font-semibold">Slug</th>
                <th className="px-4 py-2 text-left font-semibold">Image</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {categories.map(c => (
                <tr key={c.id} className="border-b border-ink-900/10 last:border-b-0">
                  <td className="px-4 py-3">
                    <div className="font-medium">{c.name}</div>
                    {c.description && <div className="text-xs text-ink-700/70 line-clamp-1">{c.description}</div>}
                  </td>
                  <td className="px-4 py-3 text-ink-700">{c.slug}</td>
                  <td className="px-4 py-3">
                    {c.image_url && <img src={c.image_url} alt="" className="h-10 w-16 object-cover rounded" />}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-2 justify-end">
                      <Button variant="ghost" onClick={() => startEdit(c)}>Edit</Button>
                      <Button variant="danger" onClick={() => setDeleting(c)}>Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{editing ? 'Edit Category' : 'Add Category'}</h2>
              <button onClick={() => setShowForm(false)} className="text-ink-700">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-sm font-medium">Name</label>
                <input
                  className="w-full rounded-lg border border-ink-900/15 px-3 py-2"
                  value={form.name}
                  onChange={e => { const name=e.target.value; setForm(f=>({ ...f, name, slug: slugTouched?f.slug:slugify(name) })); }}
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Slug</label>
                <input
                  className="w-full rounded-lg border border-ink-900/15 px-3 py-2"
                  value={form.slug}
                  onChange={e => { setSlugTouched(true); setForm(f=>({ ...f, slug: e.target.value })); }}
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Description</label>
                <textarea
                  className="w-full rounded-lg border border-ink-900/15 px-3 py-2"
                  rows={3}
                  value={form.description}
                  onChange={e => setForm(f=>({ ...f, description: e.target.value }))}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Image</label>
                <div className="flex items-center gap-3">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded border border-ink-900/15 bg-ink-900/5">
                    {form.image_url && <img src={form.image_url} alt="" className="h-full w-full object-cover" />}
                  </div>
                  <input type="file" accept="image/*" onChange={e => handleFile(e.target.files?.[0])} disabled={uploading} className="flex-1 text-sm" />
                </div>
                {uploading && <p className="mt-1 text-xs text-ink-700">Uploading…</p>}
                <input
                  placeholder="Or paste image URL"
                  className="mt-2 w-full rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
                  value={form.image_url}
                  onChange={e => setForm(f=>({ ...f, image_url: e.target.value }))}
                />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.default_customizable} onChange={e => setForm(f=>({ ...f, default_customizable: e.target.checked }))} />
                Default customizable
              </label>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex gap-3 justify-end">
                <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleting}
        title="Delete category?"
        message="Are you sure you want to delete this category?"
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </AdminLayout>
  )
}
