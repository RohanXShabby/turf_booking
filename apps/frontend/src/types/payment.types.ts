export type PaymentStatus = 'pending' | 'success' | 'failed' | 'refunded';

export interface Payment {
  _id: string;
  booking: string;
  user: string;
  amount: number;
  currency: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  status: PaymentStatus;
  paymentMethod?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePaymentOrderData {
  bookingId: string;
  amount: number;
  currency?: string;
}

export interface VerifyPaymentData {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  bookingId: string;
}
