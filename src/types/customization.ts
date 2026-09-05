// Shapes for the product customizer, carried from the editor -> cart ->
// checkout -> order. See supabase/migrations/0002_customizer.sql and the
// "Product Customizer" section of the project plan for the full design.

export interface DesignPlacement {
  x: number // 0..1, relative to the print-area box (not the whole mockup)
  y: number
  scale: number
  rotationDeg: number
}

/**
 * What the client sends at checkout. Deliberately does NOT carry a trusted
 * fee or location name — the Edge Function looks those up server-side from
 * `print_locations` so a tampered client can't discount itself.
 */
export interface LocationCustomizationInput {
  printLocationId: string
  printLocationName: string
  originalFileUrl: string
  originalFileName: string
  previewImageUrl: string
  placement: DesignPlacement
  /** Display-only, client-side. Never trusted server-side. */
  feeSnapshot: number
}

export interface CartLineCustomizationInput {
  sessionId: string
  locations: LocationCustomizationInput[]
}

/** What gets persisted on order_items.customization, server-enriched. */
export interface LocationCustomization extends LocationCustomizationInput {
  fee: number
  warnings: string[]
}

export interface OrderItemCustomization {
  sessionId: string
  locations: LocationCustomization[]
}
