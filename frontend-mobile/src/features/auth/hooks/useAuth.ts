import { useDispatch } from 'react-redux';
import { useMutation } from '@tanstack/react-query';
import { secureStore } from '../../../services/storage/secureStore';
import { setCredentials, clearCredentials } from '../../../store/slices/authSlice';
import { authService } from '../services/auth.service';
import { SendOtpPayload, VerifyOtpPayload } from '../../../types/auth.types';

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: (payload: SendOtpPayload) => authService.requestOtp(payload),
  });
};

export const useVerifyOtpMutation = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: (payload: VerifyOtpPayload) => authService.verifyOtp(payload),
    onSuccess: async (data) => {
      await secureStore.setAccessToken(data.accessToken);
      await secureStore.setRefreshToken(data.refreshToken);
      dispatch(setCredentials({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      }));
    },
  });
};

export const useLogoutMutation = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: async () => {
      await secureStore.clearSession();
      dispatch(clearCredentials());
    },
    onError: async () => {
      // Even if API call fails, clear local session
      await secureStore.clearSession();
      dispatch(clearCredentials());
    }
  });
};
