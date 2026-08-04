/**
 * SB0Pay Integration
 * API Docs: https://pay-be.sb0.tech/docs
 * Payment Page: https://pay.sb0.tech
 */

const SB0PAY_API_URL = "https://pay-be.sb0.tech/api/v1";

// In production, this would come from environment variables / backend
// For the initial launch, we use a placeholder that will be replaced
const SB0PAY_API_KEY = process.env.NEXT_PUBLIC_SB0PAY_KEY || "";

export interface LineItem {
  name: string;
  price: number;
  quantity: number;
  includesVat?: boolean;
}

export interface CreatePaymentRequest {
  amount: number;
  currency?: string;
  language?: "he" | "en" | "ar" | "ru" | "auto";
  description?: string;
  lineItems?: LineItem[];
  customerEmail?: string;
  customerName?: string;
  customerPhone?: string;
  maxInstallments?: number;
  successUrl?: string;
  cancelUrl?: string;
  webhookUrl?: string;
  metadata?: Record<string, string>;
}

export interface PaymentResponse {
  id: string;
  amount: number;
  currency: string;
  status: "pending" | "completed" | "cancelled" | "refunded" | "failed";
  paymentUrl: string;
  qrCodeDataUrl?: string;
  description?: string;
  lineItems?: LineItem[];
  metadata?: Record<string, string>;
  createdAt: string;
}

export interface PaymentError {
  error: {
    code: string;
    message: string;
    type: string;
  };
}

/**
 * Create a payment via SB0Pay API
 * Returns a payment object with paymentUrl to redirect the customer
 */
export async function createPayment(
  request: CreatePaymentRequest
): Promise<PaymentResponse> {
  const response = await fetch(`${SB0PAY_API_URL}/payments`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${SB0PAY_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...request,
      currency: request.currency || "ILS",
      language: request.language || "he",
      successUrl: request.successUrl || `${window.location.origin}/book/success/`,
      cancelUrl: request.cancelUrl || `${window.location.origin}/book/cancel/`,
    }),
  });

  if (!response.ok) {
    const errorData: PaymentError = await response.json();
    throw new Error(errorData.error?.message || "Payment creation failed");
  }

  return response.json();
}

/**
 * Get payment status
 */
export async function getPayment(paymentId: string): Promise<PaymentResponse> {
  const response = await fetch(`${SB0PAY_API_URL}/payments/${paymentId}`, {
    headers: {
      Authorization: `Bearer ${SB0PAY_API_KEY}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorData: PaymentError = await response.json();
    throw new Error(errorData.error?.message || "Failed to fetch payment");
  }

  return response.json();
}

/**
 * Build line items from a booking
 */
export function buildLineItems(
  packageName: string,
  basePrice: number,
  additions: { name: string; price: number }[]
): LineItem[] {
  const items: LineItem[] = [
    {
      name: packageName,
      price: basePrice,
      quantity: 1,
      includesVat: true,
    },
  ];

  for (const addition of additions) {
    items.push({
      name: addition.name,
      price: addition.price,
      quantity: 1,
      includesVat: true,
    });
  }

  return items;
}
