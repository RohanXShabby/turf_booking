import { ENV } from './env';

// API Configuration
export const API_CONFIG = {
  BASE_URL: __DEV__
    ? `http://${ENV.HOST_IP}:5000/api/v1`
    : 'https://your-production-api.com/api/v1',
  TIMEOUT: 30000,
  HEADERS: {
    'Content-Type': 'application/json',
  },
};

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
    VERIFY_EMAIL: '/auth/verify-email',
  },
  // User
  USER: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    BOOKINGS: '/users/bookings',
    GROUP_MATCHES: '/users/group-matches',
  },
  // Venues
  VENUES: {
    LIST: '/venues',
    SEARCH: '/venues/search',
    DETAIL: (id: string) => `/venues/${id}`,
    AVAILABILITY: (id: string) => `/venues/${id}/availability`,
  },
  // Bookings
  BOOKINGS: {
    CREATE: '/bookings',
    DETAIL: (id: string) => `/bookings/${id}`,
    MY_BOOKINGS: '/bookings/user/my-bookings',
    CANCEL: (id: string) => `/bookings/${id}/cancel`,
  },
  // Payments
  PAYMENTS: {
    CREATE_ORDER: '/payments/create-order',
    VERIFY: '/payments/verify',
    DETAIL: (id: string) => `/payments/${id}`,
  },
  // Group Matches
  GROUP_MATCHES: {
    CREATE: '/group-matches',
    LIST: '/group-matches',
    DETAIL: (id: string) => `/group-matches/${id}`,
    JOIN: (id: string) => `/group-matches/${id}/join`,
    LEAVE: (id: string) => `/group-matches/${id}/leave`,
    CANCEL: (id: string) => `/group-matches/${id}/cancel`,
  },
  // Reviews
  REVIEWS: {
    CREATE: '/reviews',
    VENUE_REVIEWS: (venueId: string) => `/reviews/venue/${venueId}`,
    DETAIL: (id: string) => `/reviews/${id}`,
    UPDATE: (id: string) => `/reviews/${id}`,
    DELETE: (id: string) => `/reviews/${id}`,
  },
  // Admin
  ADMIN: {
    DASHBOARD_STATS: '/admin/dashboard/stats',
    USERS: '/admin/users',
    USER_DETAIL: (id: string) => `/admin/users/${id}`,
    UPDATE_USER_STATUS: (id: string) => `/admin/users/${id}/status`,
    VENUES: '/admin/venues',
    BOOKINGS: '/admin/bookings',
    SETTINGS: '/admin/settings',
  },
  // Owner
  OWNER: {
    VENUES: '/owner/venues',
    VENUE_DETAIL: (id: string) => `/owner/venues/${id}`,
    VENUE_BOOKINGS: (id: string) => `/owner/venues/${id}/bookings`,
    VENUE_AVAILABILITY: (id: string) => `/owner/venues/${id}/availability`,
  },
};
