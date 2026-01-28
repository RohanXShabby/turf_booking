import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api';
import RazorpayCheckout from 'react-native-razorpay';
import { CreatePaymentOrderData, VerifyPaymentData } from '../types/payment.types';

export const paymentService = {
  async createOrder(data: CreatePaymentOrderData): Promise<any> {
    return apiService.post(API_ENDPOINTS.PAYMENTS.CREATE_ORDER, data);
  },

  async verifyPayment(data: VerifyPaymentData): Promise<any> {
    return apiService.post(API_ENDPOINTS.PAYMENTS.VERIFY, data);
  },

  async initiateRazorpayPayment(orderData: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const options = {
        description: orderData.description || 'Turf Booking Payment',
        image: orderData.image,
        currency: orderData.currency || 'INR',
        key: orderData.key, // Razorpay key from backend
        amount: orderData.amount,
        name: orderData.name || 'Turf Booking',
        order_id: orderData.order_id,
        prefill: {
          email: orderData.email,
          contact: orderData.contact,
          name: orderData.customerName,
        },
        theme: { color: '#3399cc' },
      };

      RazorpayCheckout.open(options)
        .then((data: any) => {
          resolve(data);
        })
        .catch((error: any) => {
          reject(error);
        });
    });
  },

  async getPaymentById(id: string): Promise<any> {
    return apiService.get(API_ENDPOINTS.PAYMENTS.DETAIL(id));
  },
};
