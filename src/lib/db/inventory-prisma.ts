import { prisma as db } from '@/lib/db'

export async function reserveInventory(
  orderId: string,
  productId: string,
  quantity: number,
  reservationMinutes: number = 10
) {
  const expiresAt = new Date(Date.now() + reservationMinutes * 60 * 1000)

  // Use a transaction to ensure atomicity
  return db.$transaction(async (tx) => {
    // Lock the product row
    const product = await tx.product.findUnique({
      where: { id: productId },
    })

    if (!product) {
      throw new Error('Product not found')
    }

    if (product.status !== 'available') {
      throw new Error('Product is not available')
    }

    if (product.quantity < quantity) {
      throw new Error('Insufficient stock')
    }

    // Create reservation
    const reservation = await tx.inventoryReservation.create({
      data: {
        orderId,
        productId,
        quantity,
        expiresAt,
        status: 'active',
      },
    })

    // Update product quantity (reserved state)
    const newQuantity = product.quantity - quantity
    await tx.product.update({
      where: { id: productId },
      data: {
        quantity: newQuantity,
        status: newQuantity === 0 ? 'reserved' : 'available',
      },
    })

    return reservation
  })
}

export async function confirmReservation(reservationId: string) {
  return db.$transaction(async (tx) => {
    const reservation = await tx.inventoryReservation.findUnique({
      where: { id: reservationId },
    })

    if (!reservation) {
      throw new Error('Reservation not found')
    }

    if (reservation.status === 'confirmed') {
      return reservation // Already confirmed
    }

    // Mark reservation as confirmed
    await tx.inventoryReservation.update({
      where: { id: reservationId },
      data: { status: 'confirmed' },
    })

    // Update product status to sold if quantity is 0
    const product = await tx.product.findUnique({
      where: { id: reservation.productId },
    })

    if (product && product.quantity === 0) {
      await tx.product.update({
        where: { id: reservation.productId },
        data: { status: 'sold' },
      })
    }

    return reservation
  })
}

export async function releaseReservation(reservationId: string) {
  return db.$transaction(async (tx) => {
    const reservation = await tx.inventoryReservation.findUnique({
      where: { id: reservationId },
    })

    if (!reservation) {
      throw new Error('Reservation not found')
    }

    if (reservation.status === 'released') {
      return reservation // Already released
    }

    // Mark reservation as released
    await tx.inventoryReservation.update({
      where: { id: reservationId },
      data: { status: 'released' },
    })

    // Restore product quantity
    const product = await tx.product.findUnique({
      where: { id: reservation.productId },
    })

    if (product) {
      await tx.product.update({
        where: { id: reservation.productId },
        data: {
          quantity: product.quantity + reservation.quantity,
          status: 'available',
        },
      })
    }

    return reservation
  })
}

export async function releaseExpiredReservations() {
  const expiredReservations = await db.inventoryReservation.findMany({
    where: {
      status: 'active',
      expiresAt: {
        lt: new Date(),
      },
    },
  })

  if (!expiredReservations || expiredReservations.length === 0) {
    return []
  }

  const released = []
  for (const reservation of expiredReservations) {
    try {
      const result = await releaseReservation(reservation.id)
      released.push(result)
    } catch (err) {
      console.error(`Failed to release reservation ${reservation.id}:`, err)
    }
  }

  return released
}
