import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { OtpSchema, OtpFormData } from '../schemas/auth.schema';
import { useVerifyOtpMutation, useLoginMutation } from '../hooks/useAuth';

export const OtpScreen = () => {
  const router = useRouter();
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const { mutate: verifyOtp, isPending: isVerifying, error: verifyError } = useVerifyOtpMutation();
  const { mutate: requestOtp, isPending: isResending } = useLoginMutation();
  
  const [countdown, setCountdown] = useState(30);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    // Auto focus on mount
    setTimeout(() => {
      inputRef.current?.focus();
    }, 500);
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timerId = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [countdown]);

  const { control, handleSubmit, formState: { errors } } = useForm<OtpFormData>({
    resolver: zodResolver(OtpSchema),
    defaultValues: { otp: '' },
  });

  const onSubmit = (data: OtpFormData) => {
    if (!phone) return;
    
    verifyOtp(
      { phone, otp: data.otp },
      {
        onSuccess: () => {
          // Router navigation is handled globally in _layout.tsx based on isAuthenticated and Role
        },
      }
    );
  };

  const handleResend = () => {
    if (phone && countdown === 0) {
      requestOtp({ phone }, {
        onSuccess: () => {
          setCountdown(30); // Reset timer
        }
      });
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <View className="flex-1 px-6 justify-center">
        <View className="mb-10">
          <Text className="text-4xl font-bold text-gray-900 mb-2">Verification</Text>
          <Text className="text-base text-gray-500">We've sent a 6-digit code to</Text>
          <Text className="text-lg font-semibold text-gray-900 mt-1">+91 {phone}</Text>
        </View>

        <View className="mb-6">
          <Controller
            control={control}
            name="otp"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                ref={inputRef}
                className={`border-b-2 ${errors.otp || verifyError ? 'border-red-500 text-red-500' : 'border-gray-300 text-gray-900'} text-center text-3xl font-bold pb-2 tracking-[10px]`}
                placeholder="------"
                placeholderTextColor="#D1D5DB"
                keyboardType="number-pad"
                maxLength={6}
                onBlur={onBlur}
                onChangeText={(val) => {
                  onChange(val);
                  if (val.length === 6) {
                    handleSubmit(onSubmit)();
                  }
                }}
                value={value}
                editable={!isVerifying}
              />
            )}
          />
          {errors.otp && (
            <Text className="text-red-500 text-sm mt-3 text-center">{errors.otp.message}</Text>
          )}
          {verifyError && (
            <Text className="text-red-500 text-sm mt-3 text-center">Invalid OTP code. Try again.</Text>
          )}
        </View>

        <TouchableOpacity 
          onPress={handleSubmit(onSubmit)}
          disabled={isVerifying}
          className={`w-full rounded-xl py-4 items-center justify-center mb-6 ${isVerifying ? 'bg-blue-400' : 'bg-primary'}`}
        >
          {isVerifying ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-lg font-semibold">Verify & Proceed</Text>
          )}
        </TouchableOpacity>

        <View className="flex-row justify-center items-center">
          <Text className="text-gray-500 mr-1">Didn't receive the code?</Text>
          <TouchableOpacity 
            onPress={handleResend} 
            disabled={countdown > 0 || isResending}
          >
            {isResending ? (
              <ActivityIndicator size="small" color="#2563EB" />
            ) : (
              <Text className={`font-semibold ${countdown > 0 ? 'text-gray-400' : 'text-primary'}`}>
                {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};
