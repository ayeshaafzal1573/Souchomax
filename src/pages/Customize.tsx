import { useEffect, useRef, useState } from 'react'
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom'
import { useProduct } from '@/hooks/useProducts'
import { useCartStore } from '@/store/cartStore'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabaseClient'
import { resolveUnitPrice, nextTierMessage } from '@/lib/pricing'
import type { DesignPlacement, LocationCustomizationInput } from '@/types/customization'

interface LocationEdit {
  fileUrl: string | null
  fileName: string | null
  uploading: boolean
  error: string | null
  placement: DesignPlacement
}

const CENTERED: DesignPlacement = { x: 0.5, y: 0.5, scale: 1, rotationDeg: 0 }

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Could not load image: ${src}`))
    img.src = src
  })
}

/**
 * Renders the uploaded design onto the product mockup at its chosen spot, so
 * the cart/order thumbnail actually shows the shirt with the design on it —
 * not just a blank product photo or the raw artwork file. Mirrors the same
 * "60% of the print area, centered, scaled/rotated" math as the live preview
 * canvas below. Falls back to null (caller uses the plain product photo)
 * if the mockup or artwork can't be loaded/composited (e.g. a CORS block).
 */
async function generateCompositePreview(
  mockupUrl: string,
  designUrl: string,
  area: { area_x: number; area_y: number; area_width: number; area_height: number },
  placement: DesignPlacement,
): Promise<string | null> {
  try {
    const [mockup, design] = await Promise.all([loadImage(mockupUrl), loadImage(designUrl)])
    const canvas = document.createElement('canvas')
    canvas.width = mockup.naturalWidth
    canvas.height = mockup.naturalHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    ctx.drawImage(mockup, 0, 0, canvas.width, canvas.height)

    const areaX = area.area_x * canvas.width
    const areaY = area.area_y * canvas.height
    const areaW = area.area_width * canvas.width
    const areaH = area.area_height * canvas.height

    const designWidth = areaW * 0.6 * placement.scale
    const designHeight = designWidth * (design.naturalHeight / design.naturalWidth)
    const centerX = areaX + placement.x * areaW
    const centerY = areaY + placement.y * areaH

    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.rotate((placement.rotationDeg * Math.PI) / 180)
    ctx.drawImage(design, -designWidth / 2, -designHeight / 2, designWidth, designHeight)
    ctx.restore()

    return canvas.toDataURL('image/jpeg', 0.85)
  } catch {
    return null
  }
}

export default function Customize() {
  const { slug } = useParams()
  const routerLocation = useLocation()
  const navigate = useNavigate()
  const { product, loading, error } = useProduct(slug)
  const addCustomizedItem = useCartStore((s) => s.addCustomizedItem)
  const { user } = useAuth()

  const passedState =
    (routerLocation.state as { variantId?: string | null; quantity?: number; savedDesignId?: string } | null) ?? null
  const [quantity, setQuantity] = useState(passedState?.quantity ?? 1)
  const [activeLocationId, setActiveLocationId] = useState<string | null>(null)
  const [edits, setEdits] = useState<Record<string, LocationEdit>>({})
  const [added, setAdded] = useState(false)
  const [compositing, setCompositing] = useState(false)
  const [savingDesign, setSavingDesign] = useState(false)
  const [designSaved, setDesignSaved] = useState(false)
  const areaRef = useRef<HTMLDivElement>(null)

  const printLocations = product?.print_locations?.filter((l) => l.is_active) ?? []
  const activeLocation = printLocations.find((l) => l.id === activeLocationId) ?? printLocations[0]
  const variant = product?.variants?.find((v) => v.id === passedState?.variantId) ?? null

  useEffect(() => {
    if (!printLocations.length) return
    if (!activeLocationId) setActiveLocationId(printLocations[0].id)
    setEdits((prev) => {
      const next = { ...prev }
      for (const loc of printLocations) {
        if (!next[loc.id]) {
          next[loc.id] = { fileUrl: null, fileName: null, uploading: false, error: null, placement: { ...CENTERED } }
        }
      }
      return next
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id])

  // Resume a previously-saved in-progress design, if we arrived here from
  // the "Resume" link on the account page.
  useEffect(() => {
    if (!passedState?.savedDesignId || !printLocations.length) return
    supabase
      .from('saved_designs')
      .select('*')
      .eq('id', passedState.savedDesignId)
      .single()
      .then(({ data }) => {
        if (!data) return
        setQuantity(data.quantity)
        setEdits((prev) => {
          const next = { ...prev }
          for (const loc of data.customization.locations) {
            if (next[loc.printLocationId]) {
              next[loc.printLocationId] = {
                fileUrl: loc.originalFileUrl,
                fileName: loc.originalFileName,
                uploading: false,
                error: null,
                placement: loc.placement,
              }
            }
          }
          return next
        })
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passedState?.savedDesignId, printLocations.length])

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-16 text-ink-700">Loading…</div>

  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-ink-700">Product not found.</p>
        <Link to="/shop" className="text-brand-600 hover:underline">
          Back to shop
        </Link>
      </div>
    )
  }

  if (product.variants?.length && !variant) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Choose Your Options First</h1>
        <p className="mt-2 text-ink-700">Pick a size/color on the product page before customizing.</p>
        <Link
          to={`/product/${product.slug}`}
          className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 text-sm font-medium text-white hover:bg-brand-700"
        >
          ← Back to {product.name}
        </Link>
      </div>
    )
  }

  if (!printLocations.length) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink-900">Customization Coming Soon</h1>
        <p className="mt-2 text-ink-700">This product isn't set up for design uploads yet.</p>
        <Link to={`/product/${product.slug}`} className="mt-6 inline-block text-brand-600 hover:underline">
          ← Back to {product.name}
        </Link>
      </div>
    )
  }

  const edit = activeLocation ? edits[activeLocation.id] : undefined

  function updateEdit(locationId: string, patch: Partial<LocationEdit>) {
    setEdits((prev) => ({ ...prev, [locationId]: { ...prev[locationId], ...patch } }))
  }

  function updatePlacement(locationId: string, patch: Partial<DesignPlacement>) {
    setEdits((prev) => ({
      ...prev,
      [locationId]: { ...prev[locationId], placement: { ...prev[locationId].placement, ...patch } },
    }))
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!activeLocation) return
    const file = e.target.files?.[0]
    if (!file) return
    updateEdit(activeLocation.id, { uploading: true, error: null })
    try {
      const path = `${crypto.randomUUID()}-${file.name}`
      const { error: uploadError } = await supabase.storage.from('design-uploads').upload(path, file)
      if (uploadError) throw uploadError
      const { data } = supabase.storage.from('design-uploads').getPublicUrl(path)
      updateEdit(activeLocation.id, {
        fileUrl: data.publicUrl,
        fileName: file.name,
        uploading: false,
        placement: { ...CENTERED },
      })
    } catch (err) {
      updateEdit(activeLocation.id, { uploading: false, error: (err as Error).message })
    }
  }

  function handleDragStart(e: React.PointerEvent<HTMLImageElement>) {
    if (!activeLocation) return
    e.preventDefault()
    const rect = areaRef.current?.getBoundingClientRect()
    if (!rect) return
    const locationId = activeLocation.id

    function onMove(ev: PointerEvent) {
      const x = clamp((ev.clientX - rect!.left) / rect!.width, 0, 1)
      const y = clamp((ev.clientY - rect!.top) / rect!.height, 0, 1)
      updatePlacement(locationId, { x, y })
    }
    function onUp() {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const baseUnitPrice = variant?.price_override ?? product.base_price
  const tiers = product.price_tiers ?? []
  const unitPrice = resolveUnitPrice(baseUnitPrice, tiers, quantity)
  const tierMessage = nextTierMessage(tiers, quantity)
  const usedLocations = printLocations.filter((l) => edits[l.id]?.fileUrl)
  const feesTotal = usedLocations.reduce((sum, l) => sum + l.fee, 0)
  const total = (unitPrice + feesTotal) * quantity

  async function handleSaveForLater() {
    if (!usedLocations.length || !user) return
    setSavingDesign(true)
    const locations: LocationCustomizationInput[] = usedLocations.map((loc) => {
      const e = edits[loc.id]
      return {
        printLocationId: loc.id,
        printLocationName: loc.name,
        originalFileUrl: e.fileUrl!,
        originalFileName: e.fileName ?? 'artwork',
        previewImageUrl: e.fileUrl!,
        placement: e.placement,
        feeSnapshot: loc.fee,
      }
    })
    await supabase.from('saved_designs').insert({
      user_id: user.id,
      product_id: product!.id,
      variant_id: variant?.id ?? null,
      quantity,
      customization: { sessionId: crypto.randomUUID(), locations },
    })
    setSavingDesign(false)
    setDesignSaved(true)
    setTimeout(() => setDesignSaved(false), 2500)
  }

  async function handleAddToCart() {
    if (!usedLocations.length) return
    setCompositing(true)
    const locations: LocationCustomizationInput[] = await Promise.all(
      usedLocations.map(async (loc) => {
        const e = edits[loc.id]
        // Render the design onto the mockup so the cart/order thumbnail
        // shows the actual shirt-with-design, not just a blank product
        // photo or the raw uploaded artwork. originalFileUrl below still
        // carries the artwork itself for admins to download.
        const composite = loc.mockup_image_url
          ? await generateCompositePreview(loc.mockup_image_url, e.fileUrl!, loc, e.placement)
          : null
        return {
          printLocationId: loc.id,
          printLocationName: loc.name,
          originalFileUrl: e.fileUrl!,
          originalFileName: e.fileName ?? 'artwork',
          previewImageUrl: composite ?? product!.image_url ?? e.fileUrl!,
          placement: e.placement,
          feeSnapshot: loc.fee,
        }
      }),
    )
    setCompositing(false)
    addCustomizedItem(product!, variant, quantity, unitPrice, {
      sessionId: crypto.randomUUID(),
      locations,
    })
    setAdded(true)
    setTimeout(() => navigate('/cart'), 800)
  }

  const step = !usedLocations.length && !edit?.fileUrl ? 2 : !usedLocations.length ? 3 : 4
  const STEPS = ['Choose Location', 'Upload Artwork', 'Position & Preview', 'Add to Cart']

  return (
    <div className="bg-cream-50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link to={`/product/${product.slug}`} className="text-sm font-medium text-brand-600 hover:underline">
          ← Back to {product.name}
        </Link>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink-900">Design Your {product.name}</h1>
        <p className="mt-1 text-sm text-ink-700">Upload your artwork, position it, and preview it before you order.</p>

        {/* Step progress */}
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 ${
                  i + 1 <= step ? 'bg-brand-600 text-white' : 'bg-ink-900/5 text-ink-700/60'
                }`}
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[10px]">
                  {i + 1}
                </span>
                {label}
              </span>
              {i < STEPS.length - 1 && <span className="text-ink-900/20" aria-hidden>→</span>}
            </div>
          ))}
        </div>

      {/* Print location tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {printLocations.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setActiveLocationId(loc.id)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${
              activeLocation?.id === loc.id
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-ink-900/15 text-ink-900 hover:border-brand-500'
            }`}
          >
            {loc.name}
            {edits[loc.id]?.fileUrl && <span aria-hidden>✓</span>}
            {loc.fee > 0 && <span className="text-xs opacity-70">+${loc.fee.toFixed(2)}</span>}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Mockup + drag canvas */}
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-ink-900/5">
            {activeLocation?.mockup_image_url && (
              <img
                src={activeLocation.mockup_image_url}
                alt={activeLocation.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            {activeLocation && (
              <div
                ref={areaRef}
                className="absolute overflow-visible border-2 border-dashed border-brand-500/60"
                style={{
                  left: `${activeLocation.area_x * 100}%`,
                  top: `${activeLocation.area_y * 100}%`,
                  width: `${activeLocation.area_width * 100}%`,
                  height: `${activeLocation.area_height * 100}%`,
                }}
              >
                {edit?.fileUrl && (
                  <img
                    src={edit.fileUrl}
                    alt="Your design"
                    onPointerDown={handleDragStart}
                    draggable={false}
                    className="absolute max-w-none touch-none select-none"
                    style={{
                      width: '60%',
                      left: `${edit.placement.x * 100}%`,
                      top: `${edit.placement.y * 100}%`,
                      transform: `translate(-50%, -50%) scale(${edit.placement.scale}) rotate(${edit.placement.rotationDeg}deg)`,
                      cursor: 'grab',
                    }}
                  />
                )}
              </div>
            )}
          </div>
          <p className="mt-2 text-center text-xs text-ink-700/60">
            {edit?.fileUrl ? 'Drag your design to reposition it.' : `Upload artwork for ${activeLocation?.name} below.`}
          </p>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          {activeLocation && (
            <div>
              <span className="mb-1 block text-sm font-medium text-ink-900">
                Upload artwork — {activeLocation.name}
                {activeLocation.fee > 0 && ` (+$${activeLocation.fee.toFixed(2)})`}
              </span>
              <input
                type="file"
                accept="image/*,.pdf,.ai,.eps"
                onChange={handleFileChange}
                className="w-full rounded-lg border border-ink-900/15 px-3 py-2 text-sm"
              />
              {edit?.uploading && <p className="mt-1 text-xs text-ink-700">Uploading…</p>}
              {edit?.error && <p className="mt-1 text-xs text-red-600">{edit.error}</p>}
              {edit?.fileUrl && (
                <button
                  type="button"
                  onClick={() => updateEdit(activeLocation.id, { fileUrl: null, fileName: null })}
                  className="mt-2 text-xs font-medium text-ink-700 hover:text-red-600"
                >
                  Remove design from {activeLocation.name}
                </button>
              )}
            </div>
          )}

          {edit?.fileUrl && (
            <div className="space-y-4 rounded-2xl border border-ink-900/10 p-4">
              <div>
                <span className="mb-1 flex justify-between text-sm font-medium text-ink-900">
                  <span>Size</span>
                  <span>{Math.round(edit.placement.scale * 100)}%</span>
                </span>
                <input
                  type="range"
                  min={0.3}
                  max={2}
                  step={0.05}
                  value={edit.placement.scale}
                  onChange={(e) => activeLocation && updatePlacement(activeLocation.id, { scale: Number(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <span className="mb-1 flex justify-between text-sm font-medium text-ink-900">
                  <span>Rotation</span>
                  <span>{edit.placement.rotationDeg}°</span>
                </span>
                <input
                  type="range"
                  min={-45}
                  max={45}
                  step={1}
                  value={edit.placement.rotationDeg}
                  onChange={(e) =>
                    activeLocation && updatePlacement(activeLocation.id, { rotationDeg: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>
              <button
                type="button"
                onClick={() => activeLocation && updatePlacement(activeLocation.id, { ...CENTERED })}
                className="text-xs font-medium text-brand-600 hover:underline"
              >
                Reset position
              </button>
            </div>
          )}

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-ink-900">Qty</span>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="w-20 rounded-lg border border-ink-900/15 px-3 py-1.5"
            />
          </div>

          <div className="rounded-2xl bg-cream-100 p-4">
            <div className="flex justify-between text-sm text-ink-700">
              <span>Unit price</span>
              <span>${unitPrice.toFixed(2)}</span>
            </div>
            {usedLocations.map((loc) => (
              <div key={loc.id} className="flex justify-between text-sm text-ink-700">
                <span>{loc.name} print fee</span>
                <span>${loc.fee.toFixed(2)}</span>
              </div>
            ))}
            {tierMessage && <p className="mt-1 text-xs text-brand-700">{tierMessage}</p>}
            <div className="mt-2 flex justify-between border-t border-ink-900/10 pt-2 text-base font-semibold text-ink-900">
              <span>Total ({quantity})</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!usedLocations.length || compositing}
            className={`w-full rounded-full px-6 py-3 font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              added ? 'animate-bump bg-green-600' : 'bg-brand-600 hover:bg-brand-700'
            }`}
          >
            {compositing ? 'Preparing preview…' : added ? 'Added ✓' : 'Add to Cart'}
          </button>

          {user ? (
            usedLocations.length > 0 && (
              <button
                onClick={handleSaveForLater}
                disabled={savingDesign}
                className="w-full text-center text-sm font-medium text-brand-600 hover:underline disabled:opacity-50"
              >
                {savingDesign ? 'Saving…' : designSaved ? 'Saved to your account ✓' : 'Save For Later'}
              </button>
            )
          ) : (
            <p className="text-center text-xs text-ink-700/60">
              <Link to="/login" className="text-brand-600 hover:underline">
                Sign in
              </Link>{' '}
              to save this design and finish it later.
            </p>
          )}

          {!usedLocations.length && (
            <p className="text-center text-xs text-ink-700/60">Upload at least one design to continue.</p>
          )}
        </div>
      </div>
      </div>
    </div>
  )
}
