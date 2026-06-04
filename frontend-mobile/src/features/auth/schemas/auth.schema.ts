import { z } from 'zod';

export const LoginSchema = z.object({
  phone: z
    .string()
    .trim()
    .length(10, 'Enter a valid 10-digit mobile number')
    .regex(/^[6-9]\d{9}$/, 'Enter a valid Indian mobile number (must start with 6, 7, 8 or 9)'),
});

export type LoginFormData = z.infer<typeof LoginSchema>;

export const OtpSchema = z.object({
  otp: z
    .string()
    .length(6, 'OTP must be exactly 6 digits')
    .regex(/^\d+$/, 'OTP must contain only digits'),
});

export type OtpFormData = z.infer<typeof OtpSchema>;
