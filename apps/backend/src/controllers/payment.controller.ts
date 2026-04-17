import { Response } from 'express';
import { AuthRequest, ApiResponse } from '@/types';
import razorpay from '@config/razorpay';
import crypto from 'crypto';
import Payment from '@models/Payment.model';
import logger from '@utils/logger';
import { PaymentStatus } from '@/types';

export const createPaymentOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { amount, currency = 'INR', bookingId } = req.body;

    if (!amount || !bookingId) {
      res.status(400).json({ success: false, message: 'Amount and bookingId are required' } as ApiResponse);
      return;
    }

    const options = {
      amount: amount * 100, // amount in smallest currency unit (paise)
      currency,
      receipt: `receipt_order_${Date.now()}_${bookingId}`,
      payment_capture: 1
    };

    const order = await razorpay.orders.create(options);

    if (!order) {
      res.status(500).json({ success: false, message: 'Failed to create Razorpay order' } as ApiResponse);
      return;
    }

    // Save payment intent
    const payment = await Payment.create({
      booking: bookingId,
      user: req.user?.id,
      amount,
      currency,
      razorpayOrderId: order.id,
      status: PaymentStatus.PENDING
    });

    res.status(201).json({
      success: true,
      message: 'Payment order created successfully',
      data: {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        paymentId: payment._id
      }
    } as ApiResponse);
  } catch (error: any) {
    logger.error(`Create Order Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Server Error during payment order creation' } as ApiResponse);
  }
};

export const verifyPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;

    const secret = process.env.RAZORPAY_KEY_SECRET as string;

    const expectedSignature = crypto.createHmac('sha256', secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest('hex');

    const payment = await Payment.findById(paymentId);

    if (!payment) {
      res.status(404).json({ success: false, message: 'Payment record not found' } as ApiResponse);
      return;
    }

    if (expectedSignature === razorpay_signature) {
      // Payment matches
      payment.status = PaymentStatus.SUCCESS;
      payment.razorpayPaymentId = razorpay_payment_id;
      payment.razorpaySignature = razorpay_signature;
      await payment.save();

      res.status(200).json({ success: true, message: 'Payment verified successfully' } as ApiResponse);
    } else {
      payment.status = PaymentStatus.FAILED;
      await payment.save();
      res.status(400).json({ success: false, message: 'Invalid payment signature' } as ApiResponse);
    }
  } catch (error: any) {
    logger.error(`Verify Payment Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Server Error during payment verification' } as ApiResponse);
  }
};

export const getPaymentById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const payment = await Payment.findById(req.params.id).populate('booking', 'venue date timeSlot');
    if (!payment) {
      res.status(404).json({ success: false, message: 'Payment not found' } as ApiResponse);
      return;
    }
    res.status(200).json({ success: true, data: payment } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Server Error fetching payment' } as ApiResponse);
  }
};

export const getAllPayments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // You could add pagination and role-based filtering (Owner vs Admin objects)
    const payments = await Payment.find()
      .populate('user', 'name email')
      .populate('booking', 'venue date timeSlot')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: payments } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Server Error fetching payments' } as ApiResponse);
  }
};

export const initiateRefund = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Initiate refund endpoint' } as ApiResponse);
};
