'use server'

import { prisma } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

async function requireStore() {
  const session = await auth()
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.storeId as string
}

export async function createProduct(formData: FormData) {
  const storeId = await requireStore()
  const name = String(formData.get("name") ?? "").trim()
  const slug = String(formData.get("slug") ?? "").trim()
  const description = String(formData.get("description") ?? "").trim() || null
  const price = Number(formData.get("price")) || 0
  const quantity = Number(formData.get("quantity")) || 0
  const categoryId = String(formData.get("categoryId") ?? "") || null
  const status = (String(formData.get("status") ?? "available") as
    | "available"
    | "reserved"
    | "sold"
    | "archived") || "available"

  if (!name || !slug) throw new Error("Name and slug are required")

  await prisma.product.create({
    data: { storeId, name, slug, description, price, quantity, status, categoryId },
  })
  revalidatePath("/admin/products")
  return { success: true }
}

export async function deleteProduct(formData: FormData) {
  const storeId = await requireStore()
  const id = String(formData.get("id") ?? "")
  await prisma.product.delete({ where: { id, storeId } })
  revalidatePath("/admin/products")
  return { success: true }
}

export async function setProductStatus(formData: FormData) {
  const storeId = await requireStore()
  const id = String(formData.get("id") ?? "")
  const status = String(formData.get("status") ?? "")
  await prisma.product.update({ where: { id, storeId }, data: { status } })
  revalidatePath("/admin/products")
  return { success: true }
}

export async function addProductImage(formData: FormData) {
  const storeId = await requireStore()
  const productId = String(formData.get("productId") ?? "")
  const imageUrl = String(formData.get("imageUrl") ?? "")
  const storageKey = String(formData.get("storageKey") ?? "")
  const sortOrder = Number(formData.get("sortOrder")) || 0
  await prisma.productImage.create({ data: { productId, imageUrl, storageKey, sortOrder } })
  revalidatePath("/admin/products")
  return { success: true }
}

export async function updateOrderStatus(formData: FormData) {
  const storeId = await requireStore()
  const id = String(formData.get("id") ?? "")
  const orderStatus = String(formData.get("orderStatus") ?? "")

  // Fetch the order to check payment status before allowing transitions
  const order = await prisma.order.findUnique({
    where: { id, storeId },
    select: { id: true, orderNumber: true, paymentStatus: true, orderStatus: true },
  })
  if (!order) {
    throw new Error("Order not found")
  }

  // Prevent processing/dispatching unpaid orders
  const paidRequiredStatuses = ["processing", "shipped", "delivered"]
  if (paidRequiredStatuses.includes(orderStatus) && order.paymentStatus !== "paid") {
    throw new Error(`Cannot set order ${order.orderNumber} to "${orderStatus}" — payment not received`)
  }

  // Prevent regressing from delivered/shipped back to earlier stages
  const forwardOnly: Record<string, string[]> = {
    delivered: ["shipped"],
    shipped: ["processing", "delivered"],
    processing: ["pending", "shipped"],
  }
  const allowedNext = forwardOnly[order.orderStatus] ?? []
  if (allowedNext.length > 0 && !allowedNext.includes(orderStatus)) {
    throw new Error(`Cannot transition order ${order.orderNumber} from "${order.orderStatus}" to "${orderStatus}"`)
  }

  await prisma.order.update({ where: { id, storeId }, data: { orderStatus } })
  revalidatePath("/admin/orders")
  return { success: true }
}
