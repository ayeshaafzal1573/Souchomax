// Builds a Stripe Checkout Session from the client's cart and returns the
// redirect URL. The Stripe secret key never reaches the browser — it's read
// here from an Edge Function secret.
//
// Set the secret once (per Supabase project):
//   supabase secrets set STRIPE_SECRET_KEY=sk_test_...
//
// Deploy:
//   supabase functions deploy create-checkout-session
import Stripe from 'npm:stripe@17'
import { createClient } from 'jsr:@supabase/supabase-js@2'
import { corsHeaders } from '../_shared/cors.ts'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
  apiVersion: '2024-06-20',
})

const supabaseAdmin = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
)

interface CartLine {
  productId: string
  variantId: string | null
  quantity: number
}

interface CustomerInfo {
  name?: string
  email?: string
  phone?: string
  company?: string
  address?: {
    line1?: string
    line2?: string
    city?: string
    province?: string
    postalCode?: string
    country?: string
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { items, successUrl, cancelUrl, customer, shippingFee, shippingMethod, notes } = (await req.json()) as {
      items: CartLine[]
      successUrl: string
      cancelUrl: string
      customer?: CustomerInfo
      shippingFee?: number
      shippingMethod?: string
      notes?: string
    }

    if (!items?.length) {
      return new Response(JSON.stringify({ error: 'Cart is empty' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Re-price every line server-side from the DB — never trust client prices.
    const productIds = [...new Set(items.map((i) => i.productId))]
    const { data: products, error: productsError } = await supabaseAdmin
      .from('products')
      .select('id, name, base_price, image_url')
      .in('id', productIds)
    if (productsError) throw productsError

    const variantIds = items.map((i) => i.variantId).filter((id): id is string => !!id)
    const { data: variants, error: variantsError } = variantIds.length
      ? await supabaseAdmin.from('product_variants').select('id, price_override').in('id', variantIds)
      : { data: [], error: null }
    if (variantsError) throw variantsError

    const lineItems = items.map((item) => {
      const product = products!.find((p) => p.id === item.productId)
      if (!product) throw new Error(`Unknown product ${item.productId}`)
      const variant = variants?.find((v) => v.id === item.variantId)
      const unitPrice = variant?.price_override ?? product.base_price
      return {
        price_data: {
          currency: 'usd',
          product_data: { name: product.name, images: product.image_url ? [product.image_url] : [] },
          unit_amount: Math.round(Number(unitPrice) * 100),
        },
        quantity: item.quantity,
      }
    })

    if (shippingFee && shippingFee > 0) {
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: { name: `Shipping${shippingMethod ? ` (${shippingMethod})` : ''}` },
          unit_amount: Math.round(shippingFee * 100),
        },
        quantity: 1,
      })
    }

    // Stripe metadata values top out at 500 characters, and a customized
    // cart's design URLs/placements blow well past that. Park the cart in
    // its own row instead and hand the webhook just the id to look it up.
    const { data: pendingCheckout, error: pendingCheckoutError } = await supabaseAdmin
      .from('pending_checkouts')
      .insert({ cart: items })
      .select('id')
      .single()
    if (pendingCheckoutError) throw pendingCheckoutError

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: customer?.email,
      phone_number_collection: { enabled: true },
      shipping_address_collection: { allowed_countries: ['US', 'CA'] },
      metadata: {
        cartId: pendingCheckout.id,
        customerName: customer?.name ?? '',
        customerCompany: customer?.company ?? '',
        shippingMethod: shippingMethod ?? '',
        notes: (notes ?? '').slice(0, 450),
      },
    })

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error(err)
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
