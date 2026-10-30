import { useTestimonials } from '@/hooks/useTestimonials'

export function Testimonials() {
  const { testimonials } = useTestimonials()

  if (!testimonials.length) return null

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {testimonials.map((t) => (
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
