import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { createOrder } from '@/lib/db/orders-prisma'
import { reserveInventory } from '@/lib/db/inventory-prisma'
import { paystackService } from '@/lib/paystack'
import type { CheckoutFormData } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      customer_name,
      customer_email,
      customer_phone,
      delivery_address,
      items,
    } = body as CheckoutFormData & {
      items: Array<{
        product_id: string
        product_name: string
        unit_price: number
        quantity: number
      }>
    }

    // Validate input
    if (!customer_name || !customer_email || !customer_phone || !delivery_address) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      )
    }

    // Use default store ID
    const storeId = 'default-store'

    // Look up each product in the database to get authoritative prices.
    // Never trust frontend-submitted amounts for financial calculations.
    const lineItems = await Promise.all(
      items.map(async (item) => {
        const product = await prisma.product.findUnique({
          where: { id: item.product_id },
        })
        if (!product) {
          throw new Error(`Product not found: ${item.product_id}`)
        }
        if (product.status !== 'available') {
          throw new Error(`Product not available: ${product.name}`)
        }
        if (product.quantity < item.quantity) {
          throw new Error(`Insufficient stock for: ${product.name}`)
        }
        return {
          productId: product.id,
          productName: product.name,
          unitPrice: product.price, // trusted DB price, in kobo
          quantity: item.quantity,
        }
      })
    )

    // Calculate totals server-side from trusted DB prices
    const deliveryFee = 0
    const subtotal = lineItems.reduce((sum, li) => sum + li.unitPrice * li.quantity, 0)
    const total = subtotal + deliveryFee

    // Create order (map snake_case body fields to camelCase)
    const order = await createOrder(storeId, {
      customer_name,
      customer_email,
      customer_phone,
      delivery_address,
      items: lineItems,
      subtotal,
      deliveryFee,
      total,
    })

    // Reserve inventory for each item
    for (const item of lineItems) {
      await reserveInventory(order.id, item.productId, item.quantity)
    }

    // Initialize Paystack transaction
    // product.price is stored in NAIRA in the DB. Convert to KOBO for Paystack (₦1 = 100 kobo).
    const amountInKobo = Math.round(total * 100)

    const callbackUrl = `${process.env.NEXTAUTH_URL}/api/paystack/callback`

    const paystackResponse = await paystackService.initializeTransaction({
      email: customer_email,
      amount: amountInKobo,
      reference: order.orderNumber,
      callbackUrl,
      metadata: {
        order_id: order.id,
        order_number: order.orderNumber,
      },
    })

    return NextResponse.json({
      order_id: order.id,
      order_number: order.orderNumber,
      authorization_url: paystackResponse.data.authorization_url,
      reference: paystackResponse.data.reference,
    })
  } catch (error: any) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to process checkout' },
      { status: error.message ? 400 : 500 }
    )
  }
}
