import { api } from '@/lib/api';
import { Expense } from '@/types';

interface MonthlyStats {
  year: number;
  monthlyData: number[];
  total: number;
  expenses: Expense[];
}

export const expensesService = {
  async getAll(locationId?: string, status?: string): Promise<Expense[]> {
    const params: any = {};
    if (locationId) params.locationId = locationId;
    if (status) params.status = status;
    const response = await api.get<Expense[]>('/expenses', { params });
    return response.data;
  },

  async getOne(id: string): Promise<Expense> {
    const response = await api.get<Expense>(`/expenses/${id}`);
    return response.data;
  },

  async create(data: Partial<Expense>): Promise<Expense> {
    const response = await api.post<Expense>('/expenses', data);
    return response.data;
  },

  async update(id: string, data: Partial<Expense>): Promise<Expense> {
    const response = await api.patch<Expense>(`/expenses/${id}`, data);
    return response.data;
  },

  async updateStatus(id: string, status: string): Promise<Expense> {
    const response = await api.patch<Expense>(`/expenses/${id}/status/${status}`);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/expenses/${id}`);
  },

  async getTotalByLocation(locationId: string): Promise<number> {
    const response = await api.get<number>(`/expenses/location/${locationId}/total`);
    return response.data;
  },

  async getMonthlyStats(locationId: string, year: number): Promise<MonthlyStats> {
    const response = await api.get<MonthlyStats>(
      `/expenses/location/${locationId}/monthly/${year}`
    );
    return response.data;
  },
};



