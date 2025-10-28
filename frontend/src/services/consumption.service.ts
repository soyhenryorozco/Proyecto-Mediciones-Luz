import { api } from '@/lib/api';
import { Consumption } from '@/types';

interface ConsumptionQuery {
  locationId?: string;
  startDate?: string;
  endDate?: string;
}

interface ConsumptionStats {
  total: number;
  average: number;
  max: number;
  min: number;
  count: number;
  period: string;
  data: Consumption[];
}

export const consumptionService = {
  async getAll(query?: ConsumptionQuery): Promise<Consumption[]> {
    const response = await api.get<Consumption[]>('/consumption', { params: query });
    return response.data;
  },

  async getOne(id: string): Promise<Consumption> {
    const response = await api.get<Consumption>(`/consumption/${id}`);
    return response.data;
  },

  async create(data: Partial<Consumption>): Promise<Consumption> {
    const response = await api.post<Consumption>('/consumption', data);
    return response.data;
  },

  async getLatest(locationId: string): Promise<Consumption> {
    const response = await api.get<Consumption>(`/consumption/location/${locationId}/latest`);
    return response.data;
  },

  async getStats(locationId: string, days: number = 7): Promise<ConsumptionStats> {
    const response = await api.get<ConsumptionStats>(
      `/consumption/location/${locationId}/stats`,
      { params: { days } }
    );
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/consumption/${id}`);
  },
};



