import type { OrderItemCustomization } from '@/types/customization'

/** Production view of a customized order line: preview + full-res download + placement data. */
export function OrderItemCustomizationView({ customization }: { customization: OrderItemCustomization }) {
  return (
    <div className="mt-2 space-y-2 rounded-lg bg-ink-900/5 p-3">
      {customization.locations.map((loc) => (
        <div key={loc.printLocationId} className="flex items-center gap-3">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-white">
            <img src={loc.previewImageUrl} alt={loc.printLocationName} className="h-full w-full object-contain" />
          </div>
          <div className="text-xs text-ink-700">
            <p className="font-medium text-ink-900">
              {loc.printLocationName} · ${loc.fee.toFixed(2)}
            </p>
            <a href={loc.originalFileUrl} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">
              Download original ({loc.originalFileName})
            </a>
            <p>
              placement: x={loc.placement.x.toFixed(2)}, y={loc.placement.y.toFixed(2)}, scale=
              {loc.placement.scale.toFixed(2)}, rotation={loc.placement.rotationDeg.toFixed(0)}°
            </p>
            {loc.warnings.length > 0 && (
              <p className="text-amber-700">⚠ {loc.warnings.join(', ')}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
