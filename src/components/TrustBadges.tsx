const BADGES = [
  { icon: '🌍', label: 'International Shipment' },
  { icon: '🛡️', label: '30 Days Warranty' },
  { icon: '🔒', label: 'Secure Payment' },
]

export function TrustBadges() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {BADGES.map((b) => (
        <div
          key={b.label}
          className="flex items-center justify-center gap-3 rounded-2xl border border-ink-900/10 bg-white px-6 py-5"
        >
          <span className="text-2xl" aria-hidden>
            {b.icon}
          </span>
          <span className="font-medium text-ink-900">{b.label}</span>
        </div>
      ))}
    </div>
  )
}
