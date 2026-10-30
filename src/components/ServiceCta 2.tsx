import { Link } from 'react-router-dom'

export function ServiceCta({
  heading,
  text,
  buttonLabel = 'Request A Quote →',
}: {
  heading: string
  text: string
  buttonLabel?: string
}) {
  return (
    <section className="bg-ink-900 py-16 text-center text-white">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">{heading}</h2>
        <p className="mt-3 text-white/70">{text}</p>
        <Link
          to="/contact"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-700"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  )
}
