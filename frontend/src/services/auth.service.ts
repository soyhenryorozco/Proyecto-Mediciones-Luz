import { api } from '@/lib/api';
import { AuthResponse, LoginCredentials, RegisterData, User } from '@/types';
import Cookies from 'js-cookie';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    if (response.data.access_token) {
      Cookies.set('token', response.data.access_token, { expires: 7 });
    }
    return response.data;
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', data);
    if (response.data.access_token) {
      Cookies.set('token', response.data.access_token, { expires: 7 });
    }
    return response.data;
  },

  async getProfile(): Promise<User> {
    const response = await api.get<User>('/auth/profile');
    return response.data;
  },

  logout() {
    Cookies.remove('token');
  },

  getToken(): string | undefined {
    return Cookies.get('token');
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};


