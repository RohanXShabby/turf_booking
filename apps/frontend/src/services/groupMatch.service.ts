import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api';
import { GroupMatch, CreateGroupMatchData } from '../types/groupMatch.types';

export const groupMatchService = {
  async createGroupMatch(data: CreateGroupMatchData): Promise<GroupMatch> {
    return apiService.post<GroupMatch>(API_ENDPOINTS.GROUP_MATCHES.CREATE, data);
  },

  async getGroupMatches(params?: { sport?: string; date?: string }): Promise<GroupMatch[]> {
    return apiService.get<GroupMatch[]>(API_ENDPOINTS.GROUP_MATCHES.LIST, { params });
  },

  async getGroupMatchById(id: string): Promise<GroupMatch> {
    return apiService.get<GroupMatch>(API_ENDPOINTS.GROUP_MATCHES.DETAIL(id));
  },

  async joinGroupMatch(id: string): Promise<GroupMatch> {
    return apiService.post<GroupMatch>(API_ENDPOINTS.GROUP_MATCHES.JOIN(id));
  },

  async leaveGroupMatch(id: string): Promise<GroupMatch> {
    return apiService.post<GroupMatch>(API_ENDPOINTS.GROUP_MATCHES.LEAVE(id));
  },

  async cancelGroupMatch(id: string): Promise<GroupMatch> {
    return apiService.put<GroupMatch>(API_ENDPOINTS.GROUP_MATCHES.CANCEL(id));
  },
};
