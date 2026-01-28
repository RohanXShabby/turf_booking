import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api';
import { Venue, VenueSearchParams, VenueAvailability } from '../types/venue.types';

export const venueService = {
  async getVenues(params?: { page?: number; limit?: number }): Promise<any> {
    return apiService.get(API_ENDPOINTS.VENUES.LIST, { params });
  },

  async getVenueById(id: string): Promise<Venue> {
    return apiService.get<Venue>(API_ENDPOINTS.VENUES.DETAIL(id));
  },

  async searchVenues(params: VenueSearchParams): Promise<any> {
    return apiService.get(API_ENDPOINTS.VENUES.SEARCH, { params });
  },

  async getVenueAvailability(
    id: string,
    date: string
  ): Promise<VenueAvailability> {
    return apiService.get<VenueAvailability>(
      API_ENDPOINTS.VENUES.AVAILABILITY(id),
      { params: { date } }
    );
  },
};
