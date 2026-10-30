export interface FaqItem {
  q: string
  a: string
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-ink-900/10 rounded-2xl border border-ink-900/10 bg-white">
      {items.map((item) => (
        <details key={item.q} className="group p-4">
          <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-ink-900">
            {item.q}
            <span className="ml-3 shrink-0 text-brand-600 transition-transform group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <p className="mt-2 text-sm text-ink-700">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
