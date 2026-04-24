import type { Request as ExpressRequest, Response as ExpressResponse } from 'express';
export type { ExpressRequest as Request, ExpressResponse as Response };

import { JwtPayload } from 'jsonwebtoken';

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
  OWNER = 'owner',
  SUPER_ADMIN = 'super_admin',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
  TURF_OWNER = 'turf_owner',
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
  SUSPENDED = 'suspended',
  PENDING = 'pending'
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
  googleMapsUrl?: string;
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
  error?: any;
}
