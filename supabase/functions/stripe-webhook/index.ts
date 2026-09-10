// Verifies Stripe's webhook signature and, on checkout.session.completed,
// writes the order + order_items rows using the service role key (bypasses
// RLS, since the customer's own session may no longer be present).
//
// Set secrets:
//   supabase secrets set STRIPE_SECRET_KEY=sk_test_...
//   supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
//
// Register the endpoint in the Stripe dashboard (or `stripe listen` locally)
// pointing at: https://<project-ref>.supabase.co/functions/v1/stripe-webhook
import Stripe from 'npm:stripe@17'
import { createClient } from 'jsr:@supabase/supabase-js@2'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
  apiVersion: '2024-06-20',
})
const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET') ?? ''

const supabaseAdmin = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
)

Deno.serve(async (req) => {
  const signature = req.headers.get('stripe-signature')
  const body = await req.text()

  let event: Stripe.Event
  try {
    event = await stripe.webhooks.constructEventAsync(body, signature ?? '', webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed', err)
    return new Response('Invalid signature', { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session

    // The cart (with its full customization payloads) lives in
    // pending_checkouts, not Stripe metadata — see create-checkout-session.
    let cart: Array<{
      productId: string
      variantId: string | null
      quantity: number
      // Shape mirrors src/types/customization.ts OrderItemCustomization — kept
      // as unknown here since Deno functions don't share a module graph with
      // the frontend; it's only round-tripped into order_items, never read.
      customization: Record<string, unknown> | null
    }> = []
    const cartId = session.metadata?.cartId
    if (cartId) {
      const { data: pendingCheckout, error: pendingCheckoutError } = await supabaseAdmin
        .from('pending_checkouts')
        .select('cart')
        .eq('id', cartId)
        .single()
      if (pendingCheckoutError) {
        console.error('Failed to load pending checkout', pendingCheckoutError)
      } else {
        cart = pendingCheckout.cart
      }
    }

    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .insert({
        stripe_session_id: session.id,
        status: 'paid',
        total: (session.amount_total ?? 0) / 100,
        shipping_address: {
          ...(session.shipping_details ?? {}),
          shippingMethod: session.metadata?.shippingMethod || null,
          notes: session.metadata?.notes || null,
          company: session.metadata?.customerCompany || null,
        },
      })
      .select()
      .single()

    if (orderError) {
      console.error('Failed to create order', orderError)
      return new Response('Order insert failed', { status: 500 })
    }

    if (cart.length) {
      const productIds = [...new Set(cart.map((c) => c.productId))]
      const { data: products } = await supabaseAdmin
        .from('products')
        .select('id, base_price')
        .in('id', productIds)

      const variantIds = cart.map((c) => c.variantId).filter((id): id is string => !!id)
      const { data: variants } = variantIds.length
        ? await supabaseAdmin.from('product_variants').select('id, price_override').in('id', variantIds)
        : { data: [] }

      const orderItems = cart.map((line) => {
        const product = products?.find((p) => p.id === line.productId)
        const variant = variants?.find((v) => v.id === line.variantId)
        return {
          order_id: order.id,
          product_id: line.productId,
          variant_id: line.variantId,
          quantity: line.quantity,
          unit_price: variant?.price_override ?? product?.base_price ?? 0,
          customization: line.customization ?? null,
        }
      })

      const { error: itemsError } = await supabaseAdmin.from('order_items').insert(orderItems)
      if (itemsError) console.error('Failed to insert order_items', itemsError)
    }

    // Cart's been copied into order_items now — no reason to keep it around.
    if (cartId) {
      await supabaseAdmin.from('pending_checkouts').delete().eq('id', cartId)
    }
  }

  return new Response(JSON.stringify({ received: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
})
