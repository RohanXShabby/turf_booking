import apiService from './api.service';
import { API_ENDPOINTS } from '../config/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse, LoginCredentials, RegisterData } from '../types/auth.types';

export const authService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    return apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, data);
  },

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials);
    if (response.data?.accessToken) {
      await AsyncStorage.setItem('authToken', response.data.accessToken);
      await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response;
  },

  async logout(): Promise<void> {
    try {
      await apiService.post(API_ENDPOINTS.AUTH.LOGOUT);
    } finally {
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('user');
    }
  },

  async refreshToken(): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.REFRESH_TOKEN);
    if (response.data?.accessToken) {
      await AsyncStorage.setItem('authToken', response.data.accessToken);
    }
    return response;
  },

  async getStoredToken(): Promise<string | null> {
    return AsyncStorage.getItem('authToken');
  },

  async getStoredUser(): Promise<any | null> {
    const user = await AsyncStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};
