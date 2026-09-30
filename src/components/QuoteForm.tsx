import { useState, type FormEvent } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { notifyDataChanged } from '@/lib/liveData'

const PRODUCT_TYPES = ['Apparel', 'Print', 'Signs & Banners', 'Promo Products', 'Other']

export function QuoteForm() {
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const form = new FormData(e.currentTarget)
    const name = String(form.get('name') ?? '')
    const email = String(form.get('email') ?? '')
    const phone = String(form.get('phone') ?? '')
    const businessName = String(form.get('businessName') ?? '')
    const productType = String(form.get('productType') ?? '')
    const quantity = form.get('quantity') ? Number(form.get('quantity')) : null
    const rawMessage = String(form.get('message') ?? '')
    const message = businessName ? `Business: ${businessName}\n${rawMessage}` : rawMessage

    try {
      let fileUrl: string | null = null
      if (file) {
        const path = `${crypto.randomUUID()}-${file.name}`
        const { error: uploadError } = await supabase.storage.from('quote-uploads').upload(path, file)
        if (uploadError) throw uploadError
        fileUrl = path
      }

      const { error: insertError } = await supabase.from('quote_requests').insert({
        name,
        email,
        phone,
        product_type: productType,
        quantity,
        message,
        file_url: fileUrl,
      })
      if (insertError) throw insertError

      // Let an open admin dashboard pick this up without a manual refresh.
      notifyDataChanged('quote_requests')
      setDone(true)
      e.currentTarget.reset()
      setFile(null)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 text-brand-700">
        Thanks! Your quote request has been sent — we'll get back to you shortly.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-ink-900/10 bg-cream-50 p-6 shadow-sm">
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink-900">Upload Artwork</span>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm"
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink-900">Product Type</span>
        <select name="productType" required className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2">
          <option value="">Select one…</option>
          {PRODUCT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink-900">Quantity</span>
        <input type="number" min={1} name="quantity" placeholder="e.g. 50" className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2" />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-900">Name</span>
          <input name="name" required className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-900">Email</span>
          <input type="email" name="email" required className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-900">Phone</span>
          <input name="phone" className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-900">Business Name</span>
          <input name="businessName" className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2" />
        </label>
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink-900">Message / Project Details</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us what you'd like to create…"
          className="w-full rounded-lg border border-ink-900/15 bg-white px-3 py-2"
        />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-brand-700 disabled:opacity-50"
      >
        {submitting ? 'Sending…' : 'Submit Quote Request →'}
      </button>
    </form>
  )
}
