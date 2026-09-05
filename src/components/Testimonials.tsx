import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import type { Testimonial } from '@/types/database'

export function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([])

  useEffect(() => {
    supabase
      .from('testimonials')
      .select('*')
      .then(({ data }) => setItems(data ?? []))
  }, [])

  if (!items.length) return null

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {items.map((t) => (
        <blockquote key={t.id} className="rounded-2xl border border-ink-900/10 bg-white p-6">
          <p className="mb-1 text-amber-500" aria-hidden>
            {'★'.repeat(t.rating)}
            {'☆'.repeat(5 - t.rating)}
          </p>
          <p className="text-ink-700">“{t.quote}”</p>
          <footer className="mt-3 text-sm font-medium text-ink-900">{t.name}</footer>
        </blockquote>
      ))}
    </div>
  )
}
