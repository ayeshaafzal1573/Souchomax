import { useEffect, useState } from 'react'
import { AdminLayout } from '@/components/AdminLayout'
import { supabase } from '@/lib/supabaseClient'
import { notifyDataChanged } from '@/lib/liveData'
import type { BundleItem, Product } from '@/types/database'

const BUNDLES_CATEGORY_ID = '77777777-7777-7777-7777-777777777777'

const emptyForm = { id: '', name: '', slug: '', description: '', base_price: '', image_url: '' }

function slugify(text: string) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

export default function AdminBundles() {
  const [bundles, setBundles] = useState<Product[]>([])
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(false)
  const [slugTouched, setSlugTouched] = useState(false)
  const [items, setItems] = useState<BundleItem[]>([])
  const [newItemProductId, setNewItemProductId] = useState('')
  const [newItemQty, setNewItemQty] = useState('1')
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function refresh() {
    const [{ data: b }, { data: p }] = await Promise.all([
      supabase.from('products').select('*').eq('is_bundle', true).order('created_at', { ascending: false }),
      supabase.from('products').select('*').eq('is_bundle', false).order('name'),
    ])
    setBundles(b ?? [])
    setAllProducts(p ?? [])
  }

  useEffect(() => {
    refresh()
  }, [])

  async function startEdit(bundle: Product) {
    setForm({
      id: bundle.id,
      name: bundle.name,
      slug: bundle.slug,
      description: bundle.description ?? '',
      base_price: String(bundle.base_price),
      image_url: bundle.image_url ?? '',
    })
    setEditing(true)
    setSlugTouched(true)
    const { data } = await supabase
      .from('bundle_items')
      .select('*, product:products!bundle_items_product_id_fkey(*)')
      .eq('bundle_product_id', bundle.id)
      .order('sort_order')
    setItems(data ?? [])
  }

  function resetForm() {
    setForm(emptyForm)
    setEditing(false)
    setSlugTouched(false)
    setItems([])
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const payload = {
      name: form.name,
      slug: form.slug,
      description: form.description || null,
      base_price: Number(form.base_price),
      image_url: form.image_url || null,
      category_id: BUNDLES_CATEGORY_ID,
      is_bundle: true,
    }
    if (form.id) {
      const { error } = await supabase.from('products').update(payload).eq('id', form.id)
      setSaving(false)
      if (error) return setError(error.message)
      notifyDataChanged('products')
      refresh()
      return
    }
    const { data, error } = await supabase.from('products').insert(payload).select().single()
    setSaving(false)
    if (error) return setError(error.message)
    notifyDataChanged('products')
    refresh()
    if (data) startEdit(data)
  }

  async function addItem() {
    if (!form.id || !newItemProductId) return
    const { data, error } = await supabase
      .from('bundle_items')
      .insert({
        bundle_product_id: form.id,
        product_id: newItemProductId,
        quantity: Number(newItemQty) || 1,
        sort_order: items.length,
      })
      .select('*, product:products!bundle_items_product_id_fkey(*)')
      .single()
    if (error) return setError(error.message)
    notifyDataChanged('bundle_items')
    setItems((prev) => [...prev, data])
    setNewItemProductId('')
    setNewItemQty('1')
  }

  async function removeItem(id: string) {
    const { error } = await supabase.from('bundle_items').delete().eq('id', id)
    if (error) return setError(error.message)
    notifyDataChanged('bundle_items')
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this bundle? This cannot be undone.')) return
    const { error } = await supabase.from('products').delete().eq('id', id)
    if (error) return setError(error.message)
    notifyDataChanged('products')
    refresh()
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Bundles & Packages</h1>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            + New Bundle
          </button>
        )}
      </div>
      <p className="mt-1 text-sm text-ink-700">
        A bundle is a single purchasable product with one flat price — pick which products it "includes" to
        show shoppers what they're getting.
      </p>

      {editing && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-ink-900/10 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Bundle name (e.g. Startup Launch Pack)"
              value={form.name}
              onChange={(e) => {
                const name = e.target.value
                setForm((prev) => ({ ...prev, name, slug: slugTouched ? prev.slug : slugify(name) }))
              }}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <input
              placeholder="Slug"
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true)
                setForm({ ...form, slug: e.target.value })
              }}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <input
              type="number"
              step="0.01"
              placeholder="Bundle price"
              value={form.base_price}
              onChange={(e) => setForm({ ...form, base_price: e.target.value })}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <input
              placeholder="Cover image URL"
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-brand-600 px-5 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
            >
              {saving ? 'Saving…' : form.id ? 'Save Changes' : 'Create Bundle'}
            </button>
            <button type="button" onClick={resetForm} className="text-sm font-medium text-ink-700">
              Cancel
            </button>
          </div>

          {form.id && (
            <div className="border-t border-ink-900/10 pt-4">
              <h3 className="mb-2 text-sm font-semibold text-ink-900">What's Included</h3>
              <div className="space-y-2">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 rounded-lg border border-ink-900/10 p-2 text-sm">
                    <span className="flex-1 text-ink-900">{item.product?.name ?? 'Unknown product'}</span>
                    <span className="text-ink-700">× {item.quantity}</span>
                    <button type="button" onClick={() => removeItem(item.id)} className="text-ink-700 hover:text-red-600">
                      Remove
                    </button>
                  </div>
                ))}
                {items.length === 0 && <p className="text-xs text-ink-700">No items yet — add one below.</p>}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_100px_auto]">
                <select
                  value={newItemProductId}
                  onChange={(e) => setNewItemProductId(e.target.value)}
                  className="rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
                >
                  <option value="">Choose a product…</option>
                  {allProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  value={newItemQty}
                  onChange={(e) => setNewItemQty(e.target.value)}
                  className="rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={addItem}
                  className="rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
                >
                  + Add
                </button>
              </div>
            </div>
          )}
        </form>
      )}

      <div className="mt-6 divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
        {bundles.map((b) => (
          <div key={b.id} className="flex items-center gap-4 p-4">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-ink-900/5">
              {b.image_url && <img src={b.image_url} alt={b.name} className="h-full w-full object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-ink-900">{b.name}</p>
              <p className="text-sm text-ink-700">${b.base_price.toFixed(2)}</p>
            </div>
            <button onClick={() => startEdit(b)} className="text-sm font-medium text-brand-600 hover:underline">
              Edit
            </button>
            <button onClick={() => handleDelete(b.id)} className="text-sm font-medium text-ink-700 hover:text-red-600">
              Delete
            </button>
          </div>
        ))}
        {bundles.length === 0 && <p className="p-4 text-sm text-ink-700">No bundles yet.</p>}
      </div>
    </AdminLayout>
  )
}
