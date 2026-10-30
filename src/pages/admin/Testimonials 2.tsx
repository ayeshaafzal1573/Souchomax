import { useEffect, useState } from 'react'
import { AdminLayout } from '@/components/AdminLayout'
import { supabase } from '@/lib/supabaseClient'
import type { Testimonial } from '@/types/database'
import { notifyDataChanged } from '@/lib/liveData'

const emptyForm = { id: '', name: '', quote: '', rating: '5' }

export default function AdminTestimonials() {
  const [items, setItems] = useState<Testimonial[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  async function refresh() {
    setLoading(true)
    const { data, error } = await supabase.from('testimonials').select('*').order('name')
    if (!error) setItems(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    refresh()
  }, [])

  function startEdit(t: Testimonial) {
    setForm({ id: t.id, name: t.name, quote: t.quote, rating: String(t.rating) })
    setEditing(true)
  }

  function resetForm() {
    setForm(emptyForm)
    setEditing(false)
    setError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const payload = {
      name: form.name.trim(),
      quote: form.quote.trim(),
      rating: Number(form.rating),
    }
    const { error } = form.id
      ? await supabase.from('testimonials').update(payload).eq('id', form.id)
      : await supabase.from('testimonials').insert(payload)
    setSaving(false)
    if (error) return setError(error.message)
    notifyDataChanged('testimonials')
    resetForm()
    refresh()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this review? This cannot be undone.')) return
    const { error } = await supabase.from('testimonials').delete().eq('id', id)
    if (error) return setError(error.message)
    notifyDataChanged('testimonials')
    refresh()
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Customer Reviews</h1>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            + New Review
          </button>
        )}
      </div>
      <p className="mt-1 text-sm text-ink-700">
        These show in the "Customer Reviews" section on the homepage. Only add real, genuine customer
        feedback here — with the customer's permission to use their name and quote.
      </p>

      {editing && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-ink-900/10 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
            <input
              placeholder="Customer name (e.g. Maria G.)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            />
            <select
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
              className="rounded-lg border border-ink-900/15 px-3 py-2"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} star{n === 1 ? '' : 's'}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Their quote"
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              required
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
              {saving ? 'Saving…' : form.id ? 'Save Changes' : 'Add Review'}
            </button>
            <button type="button" onClick={resetForm} className="text-sm font-medium text-ink-700">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-6 divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
        {loading ? (
          <p className="p-4 text-sm text-ink-700">Loading…</p>
        ) : items.length === 0 ? (
          <p className="p-4 text-sm text-ink-700">No reviews yet — add the first one above.</p>
        ) : (
          items.map((t) => (
            <div key={t.id} className="flex items-start gap-4 p-4">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 font-medium text-ink-900">
                  {t.name}
                  <span className="text-amber-500" aria-hidden>
                    {'★'.repeat(t.rating)}
                    {'☆'.repeat(5 - t.rating)}
                  </span>
                </p>
                <p className="mt-1 text-sm text-ink-700">"{t.quote}"</p>
              </div>
              <button onClick={() => startEdit(t)} className="shrink-0 text-sm font-medium text-brand-600 hover:underline">
                Edit
              </button>
              <button onClick={() => handleDelete(t.id)} className="shrink-0 text-sm font-medium text-ink-700 hover:text-red-600">
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  )
}
