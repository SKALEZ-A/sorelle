interface PaystackTransactionInitResponse {
  status: boolean
  message: string
  data: {
    authorization_url: string
    access_code: string
    reference: string
  }
}

interface PaystackVerifyResponse {
  status: boolean
  message: string
  data: {
    id: number
    status: string
    reference: string
    amount: number
    currency: string
    paid_at: string | null
    created_at: string
    metadata: any
  }
}

export class PaystackService {
  private secretKey: string
  private publicKey: string

  constructor() {
    this.secretKey = process.env.PAYSTACK_SECRET_KEY || ''
    this.publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || ''

    if (!this.secretKey) {
      throw new Error('PAYSTACK_SECRET_KEY is not set')
    }
    if (
      !this.secretKey.startsWith('sk_test_') &&
      !this.secretKey.startsWith('sk_live_')
    ) {
      throw new Error(
        'PAYSTACK_SECRET_KEY has an invalid format (expected sk_test_... or sk_live_...)'
      )
    }
  }

  /**
   * Initialize a Paystack transaction
   */
  async initializeTransaction(params: {
    email: string
    amount: number // in kobo (₦1 = 100 kobo)
    reference: string
    metadata?: any
    callbackUrl?: string
  }): Promise<PaystackTransactionInitResponse> {
    if (!params.amount || params.amount <= 0) {
      throw new Error(
        `Invalid amount for Paystack: ${params.amount}. Amount must be greater than 0 kobo.`
      )
    }

    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: params.email,
        amount: Math.round(params.amount),
        currency: 'NGN',
        reference: params.reference,
        callback_url: params.callbackUrl,
        metadata: params.metadata,
      }),
    })

    const responseBody = await response.text()

    if (!response.ok) {
      throw new Error(`Paystack initialization failed: ${responseBody}`)
    }

    return JSON.parse(responseBody)
  }

  /**
   * Verify a Paystack transaction
   */
  async verifyTransaction(reference: string): Promise<PaystackVerifyResponse> {
    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${this.secretKey}`,
        },
      }
    )

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Paystack verification failed: ${error}`)
    }

    return response.json()
  }

  /**
   * Verify webhook signature
   */
  verifyWebhookSignature(rawBody: string, signature: string): boolean {
    const crypto = require('crypto')
    const hash = crypto
      .createHmac('sha512', this.secretKey)
      .update(rawBody)
      .digest('hex')

    return hash === signature
  }

  getPublicKey(): string {
    return this.publicKey
  }
}

export const paystackService = new Proxy({} as PaystackService, {
  get(_target, property) {
    const service = new PaystackService()
    const value = Reflect.get(service, property, service)
    return typeof value === 'function' ? value.bind(service) : value
  },
})
