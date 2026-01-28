import { Request as ExpressRequest } from 'express';
export { ExpressRequest as Request };

import { JwtPayload } from 'jsonwebtoken';

// Extended Request interface with user
export interface AuthRequest extends ExpressRequest {
  user?: {
    id: string;
    email: string;
    role: UserRole;
  };
}

// User Roles
export enum UserRole {
  USER = 'user',
  TURF_OWNER = 'turf_owner',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
  SUB_ADMIN = 'sub_admin'
}

// JWT Payload
export interface JWTPayload extends JwtPayload {
  id: string;
  email: string;
  role: UserRole;
}

// Booking Status
export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
  REFUNDED = 'refunded'
}

// Payment Status
export enum PaymentStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}

// Group Match Status
export enum GroupMatchStatus {
  PENDING = 'pending',
  FILLING = 'filling',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed'
}

// Venue Status
export enum VenueStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended'
}

// Pagination
export interface PaginationParams {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// Location
export interface Location {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

// Time Slot
export interface TimeSlot {
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  price: number;
  isAvailable: boolean;
}

// API Response
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}
