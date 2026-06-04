import React from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ActivityIndicator,
  KeyboardAvoidingView, Platform, ScrollView, StyleSheet, StatusBar,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { LoginSchema, LoginFormData } from '../schemas/auth.schema';
import { useLoginMutation } from '../hooks/useAuth';

export const LoginScreen = () => {
  const router = useRouter();
  const { mutate: requestOtp, isPending, error } = useLoginMutation();

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { phone: '' },
  });

  const onSubmit = (data: LoginFormData) => {
    requestOtp(
      { phone: data.phone },
      {
        onSuccess: () => {
          router.push({ pathname: '/(auth)/otp', params: { phone: data.phone } });
        },
      }
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1D4ED8" />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* ── Blue Header ── */}
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <View style={styles.crossH} />
            <View style={styles.crossV} />
          </View>
          <Text style={styles.appName}>HealthSetu</Text>
          <Text style={styles.headerSub}>Trusted Healthcare Platform</Text>
        </View>

        {/* ── White Card ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome Back 👋</Text>
          <Text style={styles.cardSub}>Enter your mobile number to continue</Text>

          {/* Phone Input */}
          <View style={styles.fieldWrap}>
            <Text style={styles.label}>Mobile Number</Text>
            <View style={[styles.inputRow, errors.phone ? styles.inputRowError : null]}>
              {/* Country Code */}
              <View style={styles.prefix}>
                <Text style={styles.flag}>🇮🇳</Text>
                <Text style={styles.prefixText}>+91</Text>
                <View style={styles.divider} />
              </View>

              <Controller
                control={control}
                name="phone"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={styles.phoneInput}
                    placeholder="Enter 10-digit number"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="phone-pad"
                    maxLength={10}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    editable={!isPending}
                  />
                )}
              />
            </View>

            {errors.phone && (
              <Text style={styles.errorText}>⚠ {errors.phone.message}</Text>
            )}
            {error && !errors.phone && (
              <Text style={styles.errorText}>⚠ Failed to send OTP. Please try again.</Text>
            )}
          </View>

          {/* Send OTP Button */}
          <TouchableOpacity
            style={[styles.btn, isPending ? styles.btnDisabled : null]}
            onPress={handleSubmit(onSubmit)}
            disabled={isPending}
            activeOpacity={0.85}
          >
            {isPending ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text style={styles.btnText}>Send OTP →</Text>
            )}
          </TouchableOpacity>

          {/* Info */}
          <View style={styles.infoRow}>
            <Text style={styles.infoText}>🔒  OTP will be sent via SMS to your number</Text>
          </View>
        </View>

        {/* ── Footer: T&C + Privacy ── */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>By continuing, you agree to our </Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.link}>Terms of Service</Text>
          </TouchableOpacity>
          <Text style={styles.footerText}> and </Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.link}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1D4ED8' },
  scroll: { flexGrow: 1 },

  /* Header */
  header: {
    alignItems: 'center',
    paddingTop: 68,
    paddingBottom: 44,
    paddingHorizontal: 24,
  },
  logoCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.32)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  crossH: {
    position: 'absolute',
    width: 32,
    height: 9,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  crossV: {
    position: 'absolute',
    width: 9,
    height: 32,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  appName: {
    fontSize: 30,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
  },
  headerSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.62)',
    marginTop: 6,
  },

  /* Card */
  card: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  cardTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  cardSub: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 28,
  },

  /* Form */
  fieldWrap: { marginBottom: 22 },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    overflow: 'hidden',
  },
  inputRowError: { borderColor: '#EF4444' },
  prefix: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    gap: 6,
  },
  flag: { fontSize: 18 },
  prefixText: { fontSize: 15, fontWeight: '600', color: '#374151' },
  divider: { width: 1, height: 22, backgroundColor: '#E5E7EB', marginLeft: 6 },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    paddingVertical: 14,
    paddingHorizontal: 12,
    letterSpacing: 1,
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 6,
    marginLeft: 2,
  },

  /* Button */
  btn: {
    backgroundColor: '#2563EB',
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 5,
  },
  btnDisabled: { backgroundColor: '#93C5FD', shadowOpacity: 0 },
  btnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.4,
  },

  /* Info */
  infoRow: { alignItems: 'center', marginTop: 16 },
  infoText: { fontSize: 12, color: '#9CA3AF' },

  /* Footer */
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 10,
  },
  footerText: { fontSize: 12, color: '#9CA3AF' },
  link: { fontSize: 12, color: '#2563EB', fontWeight: '600' },
});
