import React, { useEffect } from 'react';
import { Slot, useRouter, useSegments } from 'expo-router';
import { Platform } from 'react-native';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import * as SplashScreen from 'expo-splash-screen';
import { store } from '../store';
import { useAppSelector, useAppDispatch } from '../hooks/useAppHooks';
import { secureStore } from '../services/storage/secureStore';
import { setCredentials, setInitializing } from '../store/slices/authSlice';
import { userApi } from '../services/api/user.api';

if (Platform.OS === 'web') {
  require('../global.css');
}

const queryClient = new QueryClient();

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

function InitialLayout() {
  const segments = useSegments();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated, isInitializing, role } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = await secureStore.getAccessToken();
        if (token) {
          const user = await userApi.getProfile();
          const refreshToken = await secureStore.getRefreshToken() || '';
          dispatch(setCredentials({ user, accessToken: token, refreshToken }));
        }
      } catch (error) {
        await secureStore.clearSession();
      } finally {
        dispatch(setInitializing(false));
      }
    };

    initializeAuth();
  }, [dispatch]);

  useEffect(() => {
    if (isInitializing) return;

    // Hide splash screen once initialization is done
    SplashScreen.hideAsync();

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated) {
      if (!inAuthGroup) {
        router.replace('/(auth)/login');
      }
    } else {
      if (inAuthGroup) {
        if (role === 'PATIENT') {
          router.replace('/(main)');
        } else if (role === 'DOCTOR') {
          router.replace('/(doctor)');
        } else if (role === 'ADMIN') {
          router.replace('/(admin)');
        }
      }
    }
  }, [isAuthenticated, isInitializing, segments, role]);

  return <Slot />;
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <InitialLayout />
      </QueryClientProvider>
    </Provider>
  );
}
