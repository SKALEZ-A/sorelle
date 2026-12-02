import { NextRequest, NextResponse } from 'next/server'
import { paystackService } from '@/lib/paystack'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const reference = searchParams.get('reference') || searchParams.get('trxref')

  if (!reference) {
    return NextResponse.redirect(new URL('/checkout?error=missing_reference', request.url))
  }

  try {
    // Verify the transaction with Paystack (read-only — webhook handles DB updates)
    const verification = await paystackService.verifyTransaction(reference)

    const success =
      verification.status && verification.data.status === 'success'

    const baseUrl = process.env.NEXTAUTH_URL || ''
    const destination = success
      ? `/checkout/success?reference=${reference}`
      : `/checkout/failed?reference=${reference}`

    return NextResponse.redirect(new URL(destination, baseUrl))
  } catch (error) {
    console.error('Paystack callback verification error:', error)
    const baseUrl = process.env.NEXTAUTH_URL || ''
    return NextResponse.redirect(
      new URL(`/checkout/failed?reference=${reference}`, baseUrl)
    )
  }
}
