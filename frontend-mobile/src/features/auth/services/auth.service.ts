import { apiClient } from '../../../services/api/axios';
import { AuthResponse, SendOtpPayload, VerifyOtpPayload } from '../../../types/auth.types';

export const authService = {
  requestOtp: async (payload: SendOtpPayload): Promise<void> => {
    await apiClient.post('/auth/send-otp', payload);
  },
  
  verifyOtp: async (payload: VerifyOtpPayload): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/verify-otp', payload);
    return response.data;
  },
  
  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  }
};
