import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api';
import { Review, CreateReviewData } from '../types/review.types';

export const reviewService = {
  async createReview(data: CreateReviewData): Promise<Review> {
    return apiService.post<Review>(API_ENDPOINTS.REVIEWS.CREATE, data);
  },

  async getVenueReviews(venueId: string): Promise<Review[]> {
    return apiService.get<Review[]>(API_ENDPOINTS.REVIEWS.VENUE_REVIEWS(venueId));
  },

  async getReviewById(id: string): Promise<Review> {
    return apiService.get<Review>(API_ENDPOINTS.REVIEWS.DETAIL(id));
  },

  async updateReview(id: string, data: Partial<CreateReviewData>): Promise<Review> {
    return apiService.put<Review>(API_ENDPOINTS.REVIEWS.UPDATE(id), data);
  },

  async deleteReview(id: string): Promise<void> {
    return apiService.delete(API_ENDPOINTS.REVIEWS.DELETE(id));
  },
};
