export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'refunded';

export interface Booking {
  _id: string;
  user: string;
  venue: string;
  date: string;
  startTime: string;
  endTime: string;
  totalAmount: number;
  status: BookingStatus;
  payment?: string;
  groupMatch?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingData {
  venue: string;
  date: string; // ISO date string
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  notes?: string;
}
