import type { PriceTier } from '@/types/database'

/**
 * Resolves the per-unit price for a given quantity against a product's bulk
 * price tiers, falling back to the base/variant price if no tier applies.
 * Mirrored server-side in supabase/functions/create-checkout-session — never
 * trust a client-computed total.
 */
export function resolveUnitPrice(baseUnitPrice: number, tiers: PriceTier[], quantity: number): number {
  const applicable = tiers
    .filter((t) => quantity >= t.min_qty)
    .sort((a, b) => b.min_qty - a.min_qty)
  return applicable[0]?.unit_price ?? baseUnitPrice
}

export function calculateLineTotal(params: {
  unitPrice: number
  quantity: number
  locationFees?: number[]
}): number {
  const feesPerUnit = (params.locationFees ?? []).reduce((sum, fee) => sum + fee, 0)
  return (params.unitPrice + feesPerUnit) * params.quantity
}

/** Human-readable "Buy N+ and save" line for the lowest qualifying tier above the current quantity. */
export function nextTierMessage(tiers: PriceTier[], quantity: number): string | null {
  const next = tiers
    .filter((t) => t.min_qty > quantity)
    .sort((a, b) => a.min_qty - b.min_qty)[0]
  if (!next) return null
  return `Buy ${next.min_qty}+ and pay $${next.unit_price.toFixed(2)} each`
}
