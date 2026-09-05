import { useEffect, useState, type FormEvent } from 'react'
import { AdminLayout } from '@/components/AdminLayout'
import { supabase } from '@/lib/supabaseClient'
import type { Category, Product } from '@/types/database'

const emptyForm = {
  id: '',
  name: '',
  slug: '',
  description: '',
  base_price: '',
  image_url: '',
  category_id: '',
  is_featured: false,
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function refresh() {
    const [{ data: p }, { data: c }] = await Promise.all([
      supabase.from('products').select('*, category:categories(*)').order('created_at', { ascending: false }),
      supabase.from('categories').select('*').order('name'),
    ])
    setProducts(p ?? [])
    setCategories(c ?? [])
  }

  useEffect(() => {
    refresh()
  }, [])

  function startEdit(product: Product) {
    setForm({
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description ?? '',
      base_price: String(product.base_price),
      image_url: product.image_url ?? '',
      category_id: product.category_id,
      is_featured: product.is_featured,
    })
    setEditing(true)
  }

  function resetForm() {
    setForm(emptyForm)
    setEditing(false)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const payload = {
      name: form.name,
      slug: form.slug,
      description: form.description || null,
      base_price: Number(form.base_price),
      image_url: form.image_url || null,
      category_id: form.category_id,
      is_featured: form.is_featured,
    }
    const { error } = form.id
      ? await supabase.from('products').update(payload).eq('id', form.id)
      : await supabase.from('products').insert(payload)
    setSaving(false)
    if (error) {
      setError(error.message)
      return
    }
    resetForm()
    refresh()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this product? This cannot be undone.')) return
    await supabase.from('products').delete().eq('id', id)
    refresh()
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Products</h1>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            + New Product
          </button>
        )}
      </div>

      {editing && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-ink-900/10 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <input
              placeholder="Slug (url-friendly)"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <select
              value={form.category_id}
              onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            >
              <option value="">Category…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              step="0.01"
              placeholder="Base price"
              value={form.base_price}
              onChange={(e) => setForm({ ...form, base_price: e.target.value })}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <input
              placeholder="Image URL"
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
            <label className="flex items-center gap-2 text-sm text-ink-900">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              />
              Featured on homepage
            </label>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-brand-600 px-5 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
            >
              {saving ? 'Saving…' : form.id ? 'Save Changes' : 'Create Product'}
            </button>
            <button type="button" onClick={resetForm} className="text-sm font-medium text-ink-700">
              Cancel
            </button>
          </div>
          <p className="text-xs text-ink-700">
            Manage size/color/material variants directly in the Supabase table editor
            (product_variants) for now.
          </p>
        </form>
      )}

      <div className="mt-6 divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-4 p-4">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-ink-900/5">
              {p.image_url && <img src={p.image_url} alt={p.name} className="h-full w-full object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-ink-900">{p.name}</p>
              <p className="text-sm text-ink-700">
                {p.category?.name} · ${p.base_price.toFixed(2)} {p.is_featured && '· Featured'}
              </p>
            </div>
            <button onClick={() => startEdit(p)} className="text-sm font-medium text-brand-600 hover:underline">
              Edit
            </button>
            <button onClick={() => handleDelete(p.id)} className="text-sm font-medium text-ink-700 hover:text-red-600">
              Delete
            </button>
          </div>
        ))}
        {products.length === 0 && <p className="p-4 text-sm text-ink-700">No products yet.</p>}
      </div>
    </AdminLayout>
  )
}
