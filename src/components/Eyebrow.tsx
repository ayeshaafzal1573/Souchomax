export function Eyebrow({ children }: { children: string }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-8 bg-brand-500/50" aria-hidden />
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">{children}</span>
      <span className="h-px w-8 bg-brand-500/50" aria-hidden />
    </div>
  )
}
