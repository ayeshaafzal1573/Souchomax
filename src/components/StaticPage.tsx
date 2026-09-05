import type { ReactNode } from 'react'

export function StaticPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ink-900">{title}</h1>
      <div className="prose prose-ink mt-6 max-w-none text-ink-700 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink-900 [&_p]:mb-4 [&_li]:mb-1">
        {children}
      </div>
    </div>
  )
}
