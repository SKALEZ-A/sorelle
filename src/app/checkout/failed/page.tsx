import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Payment Failed' }

export default function CheckoutFailedPage() {
  const reference = typeof window !== 'undefined'
    ? new URL(window.location.href).searchParams.get('reference')
    : ''

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-24 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h1>
        <p className="text-gray-600 mb-6">
          Your payment could not be completed. Please try again or contact support.
        </p>
        {reference && (
          <p className="text-xs text-gray-400 mb-6">
            Reference: {reference}
          </p>
        )}
        <div className="flex gap-3 justify-center">
          <a
            href="/checkout"
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
          >
            Try Again
          </a>
          <a
            href="/shop"
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm font-medium"
          >
            Continue Shopping
          </a>
        </div>
      </div>
    </div>
  )
}
