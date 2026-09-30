import { useEffect, useState, type FormEvent } from 'react'
import { AdminLayout } from '@/components/AdminLayout'
import { supabase } from '@/lib/supabaseClient'
import type { Category, PrintLocation, Product, ProductImage } from '@/types/database'
import { notifyDataChanged } from '@/lib/liveData'

const emptyForm = {
  id: '',
  name: '',
  slug: '',
  description: '',
  base_price: '',
  compare_at_price: '',
  turnaround: '',
  image_url: '',
  category_id: '',
  is_featured: false,
  is_customizable: false,
}

const emptyNewLocation = { name: '', mockup_image_url: '', fee: '0' }

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [printLocations, setPrintLocations] = useState<PrintLocation[]>([])
  const [newLocation, setNewLocation] = useState(emptyNewLocation)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [images, setImages] = useState<ProductImage[]>([])
  const [uploadingImages, setUploadingImages] = useState(false)
  const [imageError, setImageError] = useState<string | null>(null)
  const [uploadingCover, setUploadingCover] = useState(false)
  const [coverError, setCoverError] = useState<string | null>(null)
  const [slugTouched, setSlugTouched] = useState(false)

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

  async function startEdit(product: Product) {
    setForm({
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description ?? '',
      base_price: String(product.base_price),
      compare_at_price: product.compare_at_price != null ? String(product.compare_at_price) : '',
      turnaround: product.turnaround ?? '',
      image_url: product.image_url ?? '',
      category_id: product.category_id,
      is_featured: product.is_featured,
      is_customizable: product.is_customizable,
    })
    setEditing(true)
    setSlugTouched(true)
    setNewLocation(emptyNewLocation)
    setLocationError(null)
    setImageError(null)
    const [{ data: locations }, { data: imgs }] = await Promise.all([
      supabase.from('print_locations').select('*').eq('product_id', product.id).order('sort_order'),
      supabase.from('product_images').select('*').eq('product_id', product.id).order('sort_order'),
    ])
    setPrintLocations(locations ?? [])
    setImages(imgs ?? [])
  }

  function resetForm() {
    setForm(emptyForm)
    setEditing(false)
    setSlugTouched(false)
    setPrintLocations([])
    setImages([])
  }

  async function handleImageFiles(files: FileList | null) {
    if (!files?.length || !form.id) return
    setUploadingImages(true)
    setImageError(null)
    const uploaded: ProductImage[] = []
    let sortOrder = images.length
    for (const file of Array.from(files)) {
      const path = `${form.id}/${crypto.randomUUID()}-${file.name}`
      const { error: uploadError } = await supabase.storage.from('product-images').upload(path, file)
      if (uploadError) {
        setImageError(uploadError.message)
        continue
      }
      const { data: pub } = supabase.storage.from('product-images').getPublicUrl(path)
      const { data: row, error: insertError } = await supabase
        .from('product_images')
        .insert({ product_id: form.id, url: pub.publicUrl, sort_order: sortOrder })
        .select()
        .single()
      if (insertError) {
        setImageError(insertError.message)
        continue
      }
      uploaded.push(row)
      sortOrder += 1
    }
    setImages((prev) => [...prev, ...uploaded])
    setUploadingImages(false)
    if (uploaded.length) notifyDataChanged('products', 'product_images')
  }

  async function deleteImage(id: string) {
    const { error } = await supabase.from('product_images').delete().eq('id', id)
    if (error) return setImageError(error.message)
    notifyDataChanged('products', 'product_images')
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  async function handleCoverFileChange(file: File | undefined) {
    if (!file) return
    setUploadingCover(true)
    setCoverError(null)
    const path = `covers/${crypto.randomUUID()}-${file.name}`
    const { error: uploadError } = await supabase.storage.from('product-images').upload(path, file)
    if (uploadError) {
      setCoverError(uploadError.message)
      setUploadingCover(false)
      return
    }
    const { data: pub } = supabase.storage.from('product-images').getPublicUrl(path)
    setForm((prev) => ({ ...prev, image_url: pub.publicUrl }))
    setUploadingCover(false)
  }

  async function addPrintLocation() {
    if (!form.id) return
    setLocationError(null)
    if (!newLocation.name.trim()) {
      setLocationError('Name is required.')
      return
    }
    const { data, error } = await supabase
      .from('print_locations')
      .insert({
        product_id: form.id,
        name: newLocation.name,
        mockup_image_url: newLocation.mockup_image_url || null,
        fee: Number(newLocation.fee) || 0,
        sort_order: printLocations.length + 1,
      })
      .select()
      .single()
    if (error) {
      setLocationError(error.message)
      return
    }
    notifyDataChanged('products', 'print_locations')
    setPrintLocations((prev) => [...prev, data])
    setNewLocation(emptyNewLocation)
  }

  async function deletePrintLocation(id: string) {
    const { error } = await supabase.from('print_locations').delete().eq('id', id)
    if (error) return setLocationError(error.message)
    notifyDataChanged('products', 'print_locations')
    setPrintLocations((prev) => prev.filter((l) => l.id !== id))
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
      compare_at_price: form.compare_at_price ? Number(form.compare_at_price) : null,
      turnaround: form.turnaround || null,
      image_url: form.image_url || null,
      category_id: form.category_id,
      is_featured: form.is_featured,
      is_customizable: form.is_customizable,
    }
    if (form.id) {
      const { error } = await supabase.from('products').update(payload).eq('id', form.id)
      setSaving(false)
      if (error) {
        setError(error.message)
        return
      }
      notifyDataChanged('products')
      refresh()
      return
    }
    const { data, error } = await supabase.from('products').insert(payload).select().single()
    setSaving(false)
    if (error) {
      setError(error.message)
      return
    }
    notifyDataChanged('products')
    refresh()
    if (data) startEdit(data)
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this product? This cannot be undone.')) return
    const { error } = await supabase.from('products').delete().eq('id', id)
    if (error) return setError(error.message)
    notifyDataChanged('products')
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
              onChange={(e) => {
                const name = e.target.value
                setForm((prev) => ({ ...prev, name, slug: slugTouched ? prev.slug : slugify(name) }))
              }}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <input
              placeholder="Slug (auto-filled from name — url-friendly)"
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true)
                setForm({ ...form, slug: e.target.value })
              }}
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
              type="number"
              step="0.01"
              placeholder="Compare-at price (optional — shows as a strikethrough 'was' price)"
              value={form.compare_at_price}
              onChange={(e) => setForm({ ...form, compare_at_price: e.target.value })}
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <input
              placeholder="Turnaround (e.g. 3-5 business days)"
              value={form.turnaround}
              onChange={(e) => setForm({ ...form, turnaround: e.target.value })}
              className="rounded-lg border border-ink-900/15 px-3 py-2 sm:col-span-2"
            />
            <div className="sm:col-span-2">
              <span className="mb-1 block text-sm font-medium text-ink-900">Main Photo</span>
              <div className="flex items-center gap-3">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-ink-900/15 bg-ink-900/5">
                  {form.image_url && (
                    <img src={form.image_url} alt="" className="h-full w-full object-cover" />
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleCoverFileChange(e.target.files?.[0])}
                  disabled={uploadingCover}
                  className="flex-1 rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
                />
              </div>
              {uploadingCover && <p className="mt-1 text-xs text-ink-700">Uploading…</p>}
              {coverError && <p className="mt-1 text-sm text-red-600">{coverError}</p>}
            </div>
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
            <label className="flex items-center gap-2 text-sm text-ink-900">
              <input
                type="checkbox"
                checked={form.is_customizable}
                onChange={(e) => setForm({ ...form, is_customizable: e.target.checked })}
              />
              Customizable (shows "Customize This Product" + design uploader)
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

          {form.id && form.is_customizable && (
            <div className="border-t border-ink-900/10 pt-4">
              <h3 className="mb-2 text-sm font-semibold text-ink-900">Print Locations</h3>
              <p className="mb-3 text-xs text-ink-700">
                Each location is a spot customers can print their design (e.g. Front, Back, Left Chest,
                Sleeve). Add a mockup photo URL so customers see it in the customizer.
              </p>
              <div className="space-y-2">
                {printLocations.map((loc) => (
                  <div key={loc.id} className="flex items-center gap-3 rounded-lg border border-ink-900/10 p-2 text-sm">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded bg-ink-900/5">
                      {loc.mockup_image_url && (
                        <img src={loc.mockup_image_url} alt={loc.name} className="h-full w-full object-cover" />
                      )}
                    </div>
                    <span className="flex-1 font-medium text-ink-900">{loc.name}</span>
                    <span className="text-ink-700">+${loc.fee.toFixed(2)}</span>
                    <button
                      type="button"
                      onClick={() => deletePrintLocation(loc.id)}
                      className="text-ink-700 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                {printLocations.length === 0 && (
                  <p className="text-xs text-ink-700">No print locations yet — add one below.</p>
                )}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_2fr_100px_auto]">
                <input
                  placeholder="Name (e.g. Front)"
                  value={newLocation.name}
                  onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
                  className="rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Mockup image URL"
                  value={newLocation.mockup_image_url}
                  onChange={(e) => setNewLocation({ ...newLocation, mockup_image_url: e.target.value })}
                  className="rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Fee"
                  value={newLocation.fee}
                  onChange={(e) => setNewLocation({ ...newLocation, fee: e.target.value })}
                  className="rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={addPrintLocation}
                  className="rounded-full bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
                >
                  + Add
                </button>
              </div>
              {locationError && <p className="mt-2 text-sm text-red-600">{locationError}</p>}
            </div>
          )}

          {form.id && (
            <div className="border-t border-ink-900/10 pt-4">
              <h3 className="mb-2 text-sm font-semibold text-ink-900">Product Images</h3>
              <p className="mb-3 text-xs text-ink-700">
                The "Image URL" field above is the main/cover photo. Add extra photos here for a gallery on
                the product page — select multiple files at once.
              </p>
              {images.length > 0 && (
                <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {images.map((img) => (
                    <div key={img.id} className="group relative aspect-square overflow-hidden rounded-lg border border-ink-900/10">
                      <img src={img.url} alt="" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => deleteImage(img.id)}
                        className="absolute inset-0 flex items-center justify-center bg-ink-900/60 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleImageFiles(e.target.files)}
                disabled={uploadingImages}
                className="w-full rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
              />
              {uploadingImages && <p className="mt-2 text-xs text-ink-700">Uploading…</p>}
              {imageError && <p className="mt-2 text-sm text-red-600">{imageError}</p>}
            </div>
          )}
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
