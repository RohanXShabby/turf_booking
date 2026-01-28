import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api';
import { Booking, CreateBookingData } from '../types/booking.types';

export const bookingService = {
  async createBooking(data: CreateBookingData): Promise<Booking> {
    return apiService.post<Booking>(API_ENDPOINTS.BOOKINGS.CREATE, data);
  },

  async getBookingById(id: string): Promise<Booking> {
    return apiService.get<Booking>(API_ENDPOINTS.BOOKINGS.DETAIL(id));
  },

  async getMyBookings(params?: { status?: string }): Promise<any> {
    return apiService.get(API_ENDPOINTS.BOOKINGS.MY_BOOKINGS, { params });
  },

  async cancelBooking(id: string): Promise<Booking> {
    return apiService.put<Booking>(API_ENDPOINTS.BOOKINGS.CANCEL(id));
  },
};
