import { apiClient } from './axios';
import { User } from '../../types/user.types';

export const doctorApi = {
  searchDoctors: async (query?: string): Promise<User[]> => {
    const response = await apiClient.get<User[]>('/doctors/search', { params: { query } });
    return response.data;
  },
};
