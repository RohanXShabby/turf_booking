export enum UserRole {
  USER = 'user',
  TURF_OWNER = 'turf_owner',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
  SUB_ADMIN = 'sub_admin',
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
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
