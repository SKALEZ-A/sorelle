import type { Metadata } from 'next'
import { auth } from '@/auth'
import { getOrderByNumber } from '@/lib/db/orders-prisma'

export const metadata: Metadata = { title: 'Order Confirmed' }

export default async function CheckoutSuccessPage() {
  const session = await auth()
  const reference = typeof window !== 'undefined'
    ? new URL(window.location.href).searchParams.get('reference')
    : ''

  let order = null
  if (reference) {
    order = await getOrderByNumber(reference)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-24 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been confirmed.
        </p>
        {order && (
          <div className="mb-6 text-left bg-gray-50 rounded-lg p-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">Order Details</p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Order Number:</span> {order.orderNumber}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Total:</span> ₦{order.total.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 mb-0">
              <span className="font-medium">Status:</span> {order.orderStatus}
            </p>
          </div>
        )}
        <div className="flex gap-3 justify-center">
          <a
            href="/shop"
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
          >
            Continue Shopping
          </a>
          {session?.user && (
            <a
              href="/account"
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm font-medium"
            >
              My Orders
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
