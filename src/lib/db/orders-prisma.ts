import { prisma } from '@/lib/db'
import type { CheckoutFormData } from '@/types'

export async function createOrder(
  storeId: string,
  orderData: CheckoutFormData & {
    items: Array<{
      productId: string
      productName: string
      unitPrice: number
      quantity: number
    }>
    subtotal: number
    deliveryFee: number
    total: number
  }
) {
  // Generate order number
  const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`

  // Create order and items in a transaction
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        storeId,
        orderNumber,
        customerName: orderData.customer_name,
        customerEmail: orderData.customer_email,
        customerPhone: orderData.customer_phone,
        deliveryAddress: orderData.delivery_address,
        subtotal: orderData.subtotal,
        deliveryFee: orderData.deliveryFee,
        total: orderData.total,
        paymentStatus: 'pending',
        orderStatus: 'pending',
      },
    })

    // Create order items
    await tx.orderItem.createMany({
      data: orderData.items.map((item) => ({
        orderId: order.id,
        productId: item.productId,
        productName: item.productName,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
      })),
    })

    return order
  })
}

export async function getOrder(orderId: string) {
  return prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: true,
      payments: true,
      delivery: true,
    },
  })
}

export async function getOrderByNumber(orderNumber: string) {
  return prisma.order.findUnique({
    where: { orderNumber },
    include: {
      items: true,
      payments: true,
      delivery: true,
    },
  })
}

export async function getStoreOrders(storeId: string) {
  return prisma.order.findMany({
    where: { storeId },
    include: {
      items: true,
      payments: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function updateOrderStatus(
  orderId: string,
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
) {
  return prisma.order.update({
    where: { id: orderId },
    data: { orderStatus },
  })
}

export async function updatePaymentStatus(
  orderId: string,
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
) {
  return prisma.order.update({
    where: { id: orderId },
    data: { paymentStatus },
  })
}

export async function createDelivery(
  orderId: string,
  deliveryData: {
    deliveryMethod?: string
    deliveryProvider?: string
    trackingNumber?: string
    notes?: string
  }
) {
  return prisma.delivery.create({
    data: {
      orderId,
      ...deliveryData,
      status: 'pending',
    },
  })
}

export async function updateDeliveryStatus(
  deliveryId: string,
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
) {
  return prisma.delivery.update({
    where: { id: deliveryId },
    data: { status },
  })
}
