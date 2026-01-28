// App Constants
export const APP_CONFIG = {
  NAME: 'Turf Booking',
  VERSION: '1.0.0',
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 20,
    MAX_LIMIT: 100,
  },
  MAP: {
    DEFAULT_ZOOM: 14,
    DEFAULT_LATITUDE: 28.7041, // Delhi
    DEFAULT_LONGITUDE: 77.1025,
    SEARCH_RADIUS: 10, // kilometers
  },
  BOOKING: {
    ADVANCE_BOOKING_DAYS: 30,
    CANCELLATION_HOURS: 24,
  },
  PAYMENT: {
    CURRENCY: 'INR',
    TIMEOUT: 900000, // 15 minutes
  },
  STORAGE_KEYS: {
    AUTH_TOKEN: '@turf_booking:auth_token',
    REFRESH_TOKEN: '@turf_booking:refresh_token',
    USER_DATA: '@turf_booking:user_data',
    ONBOARDING: '@turf_booking:onboarding_completed',
  },
};

// User Roles
export enum UserRole {
  USER = 'user',
  TURF_OWNER = 'turf_owner',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
  SUB_ADMIN = 'sub_admin',
}

// Booking Status
export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
  REFUNDED = 'refunded',
}

// Payment Status
export enum PaymentStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

// Group Match Status
export enum GroupMatchStatus {
  PENDING = 'pending',
  FILLING = 'filling',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
}

// Time Slots (24-hour format)
export const TIME_SLOTS = [
  '06:00', '06:30', '07:00', '07:30', '08:00', '08:30',
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
  '21:00', '21:30', '22:00', '22:30', '23:00', '23:30',
];

// Sports Types
export const SPORTS = [
  'Football',
  'Basketball',
  'Tennis',
  'Cricket',
  'Badminton',
  'Volleyball',
  'Hockey',
  'Other',
];

// Amenities
export const AMENITIES = [
  'Parking',
  'Changing Room',
  'Washroom',
  'Canteen',
  'First Aid',
  'Water Facility',
  'Lighting',
  'Seating Area',
  'Equipment Rental',
];
