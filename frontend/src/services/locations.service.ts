import { api } from '@/lib/api';
import { Location } from '@/types';

export interface CreateLocationData {
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  meterSerialNumber?: string;
  meterType: 'monofasico' | 'trifasico';
  description?: string;
}

export interface UpdateLocationData extends Partial<CreateLocationData> {
  isActive?: boolean;
}

export const locationsService = {
  async getAll(): Promise<Location[]> {
    const response = await api.get<Location[]>('/locations');
    return response.data;
  },

  async getOne(id: string): Promise<Location> {
    const response = await api.get<Location>(`/locations/${id}`);
    return response.data;
  },

  async create(data: CreateLocationData): Promise<Location> {
    const response = await api.post<Location>('/locations', data);
    return response.data;
  },

  async update(id: string, data: UpdateLocationData): Promise<Location> {
    const response = await api.patch<Location>(`/locations/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/locations/${id}`);
  },

  async toggleActive(id: string): Promise<Location> {
    const response = await api.patch<Location>(`/locations/${id}/toggle-active`);
    return response.data;
  },
};
