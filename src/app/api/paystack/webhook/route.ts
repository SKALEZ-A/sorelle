import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { paystackService } from '@/lib/paystack'
import { confirmReservation, releaseReservation } from '@/lib/db/inventory-prisma'
import { updatePaymentStatus, updateOrderStatus, createDelivery } from '@/lib/db/orders-prisma'

const resendApiKey = process.env.RESEND_API_KEY
let resend: any = null
if (resendApiKey && resendApiKey.startsWith('re_')) {
  const { Resend } = require('resend')
  resend = new Resend(resendApiKey)
}

async function sendOrderConfirmationEmail(order: any) {
  if (!resend) {
    console.log('Resend not configured — skipping order confirmation email')
    return
  }
  try {
    await resend.emails.send({
      from: 'Sorelle <orders@sorelle.tech>',
      to: order.customerEmail,
      subject: `Order Confirmation — ${order.orderNumber}`,
      html: `
        <h1>Thank you for your order!</h1>
        <p>Your order <strong>${order.orderNumber}</strong> has been confirmed.</p>
        <p><strong>Total:</strong> ₦${order.total.toLocaleString()}</p>
        <p><strong>Status:</strong> ${order.orderStatus}</p>
        <p>We’ll notify you when your order ships.</p>
      `,
    })
    console.log('Order confirmation email sent to', order.customerEmail)
  } catch (emailError) {
    console.error('Failed to send order confirmation email:', emailError)
  }
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text()
    const signature = request.headers.get('x-paystack-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 400 }
      )
    }

    // Verify webhook signature
    const isValid = paystackService.verifyWebhookSignature(rawBody, signature)
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      )
    }

    const event = JSON.parse(rawBody)
    const { event: eventType, data } = event

    // Check for idempotency
    const existingEvent = await prisma.webhookEvent.findUnique({
      where: {
        provider_eventId: {
          provider: 'paystack',
          eventId: data.reference,
        },
      },
    })

    if (existingEvent) {
      return NextResponse.json({ message: 'Event already processed' })
    }

    // Log the webhook event
    await prisma.webhookEvent.create({
      data: {
        provider: 'paystack',
        eventId: data.reference,
        eventType,
        processed: false,
      },
    })

    // Handle different event types
    if (eventType === 'charge.success') {
      await handleSuccessfulCharge(data)
    } else if (eventType === 'charge.failed') {
      await handleFailedCharge(data)
    }

    // Mark event as processed
    await prisma.webhookEvent.update({
      where: {
        provider_eventId: {
          provider: 'paystack',
          eventId: data.reference,
        },
      },
      data: { processed: true },
    })

    return NextResponse.json({ message: 'Webhook processed successfully' })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Failed to process webhook' },
      { status: 500 }
    )
  }
}

async function handleSuccessfulCharge(data: any) {
  // Verify transaction with Paystack
  const verification = await paystackService.verifyTransaction(data.reference)

  if (!verification.status || verification.data.status !== 'success') {
    throw new Error('Transaction verification failed')
  }

  // Find order by reference
  const order = await prisma.order.findUnique({
    where: { orderNumber: data.reference },
    include: {
      reservations: true,
    },
  })

  if (!order) {
    throw new Error('Order not found')
  }

  // Check amount matches
  if (verification.data.amount !== order.total) {
    throw new Error('Amount mismatch')
  }

  // Update payment status
  await updatePaymentStatus(order.id, 'paid')
  await updateOrderStatus(order.id, 'processing')

  // Confirm inventory reservations
  if (order.reservations) {
    for (const reservation of order.reservations) {
      await confirmReservation(reservation.id)
    }
  }

  // Create payment record
  await prisma.payment.create({
    data: {
      orderId: order.id,
      provider: 'paystack',
      reference: data.reference,
      amount: verification.data.amount,
      currency: verification.data.currency,
      status: 'success',
      paidAt: verification.data.paid_at ? new Date(verification.data.paid_at) : null,
    },
  })

  // Create delivery record
  await createDelivery(order.id, {})

  // Send order confirmation email (only after verified successful payment)
  await sendOrderConfirmationEmail(order)
}

async function handleFailedCharge(data: any) {
  // Find order by reference
  const order = await prisma.order.findUnique({
    where: { orderNumber: data.reference },
    include: {
      reservations: true,
    },
  })

  if (!order) {
    throw new Error('Order not found')
  }

  // Update payment status
  await updatePaymentStatus(order.id, 'failed')

  // Release inventory reservations
  if (order.reservations) {
    for (const reservation of order.reservations) {
      await releaseReservation(reservation.id)
    }
  }

  // Create payment record
  await prisma.payment.create({
    data: {
      orderId: order.id,
      provider: 'paystack',
      reference: data.reference,
      amount: data.amount,
      currency: data.currency,
      status: 'failed',
    },
  })
}
