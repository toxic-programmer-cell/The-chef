import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  Image,
} from 'react-native';
import { KeyboardAwareContainer } from '../src/components/common/KeyboardAwareContainer';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, Shadows, Typography } from '../src/theme';
import { useAuth } from '../src/auth/useAuth';

const LOGIN_LOGO = require('../assets/login-logo.png');

// Validation Schema using Zod
const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters long'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const router = useRouter();
  const { login, clearError } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const passwordInputRef = useRef<TextInput>(null);

  // Input Focus States for interactive borders
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    clearError();

    try {
      await login(data);
      router.replace('/(tabs)');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Login failed. Please check credentials.';
      setServerError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAwareContainer contentContainerStyle={styles.scrollContent}>


      {/* Premium Login Card */}
      <View style={styles.formCard}>
        {/* Server / Network Error Alert Banner */}

        {/* Header Hero Branding Section */}
        <View style={styles.headerHeroContainer}>
          <View style={styles.logoBadgeContainer}>
            <View style={styles.logoBadgeInner}>
              <Image source={LOGIN_LOGO} style={styles.logoImage} resizeMode="contain" />
            </View>
          </View>

          <Text style={styles.welcomeTitle}>Welcome Back</Text>
          {/* <Text style={styles.subtitleText}>Sign in to continue</Text> */}
        </View>

        {serverError && (
          <View style={styles.errorAlertContainer}>
            <MaterialCommunityIcons
              name="alert-circle-outline"
              size={20}
              color={Colors.dangerText}
            />
            <Text style={styles.errorAlertText}>{serverError}</Text>
          </View>
        )}

        {/* Email Field */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Email</Text>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <View
                style={[
                  styles.inputContainer,
                  emailFocused && styles.inputFocusedBorder,
                  errors.email && styles.inputErrorBorder,
                ]}
              >
                <MaterialCommunityIcons
                  name="email-outline"
                  size={20}
                  color={
                    errors.email
                      ? Colors.danger
                      : emailFocused
                        ? Colors.primary
                        : Colors.textSecondary
                  }
                  style={styles.inputLeftIcon}
                />
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter your email"
                  placeholderTextColor={Colors.placeholder}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => passwordInputRef.current?.focus()}
                  textContentType="emailAddress"
                  autoComplete="email"
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => {
                    setEmailFocused(false);
                    onBlur();
                  }}
                  onChangeText={(text) => {
                    onChange(text);
                    if (serverError) setServerError(null);
                  }}
                  value={value}
                  editable={!isSubmitting}
                />
              </View>
            )}
          />
          {errors.email && (
            <View style={styles.fieldErrorRow}>
              <MaterialCommunityIcons
                name="information-outline"
                size={14}
                color={Colors.danger}
              />
              <Text style={styles.fieldErrorText}>{errors.email.message}</Text>
            </View>
          )}
        </View>

        {/* Password Field */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Password</Text>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <View
                style={[
                  styles.inputContainer,
                  passwordFocused && styles.inputFocusedBorder,
                  errors.password && styles.inputErrorBorder,
                ]}
              >
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={20}
                  color={
                    errors.password
                      ? Colors.danger
                      : passwordFocused
                        ? Colors.primary
                        : Colors.textSecondary
                  }
                  style={styles.inputLeftIcon}
                />
                <TextInput
                  ref={passwordInputRef}
                  style={styles.textInput}
                  placeholder="Enter your password"
                  placeholderTextColor={Colors.placeholder}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  returnKeyType="done"
                  onSubmitEditing={handleSubmit(onSubmit)}
                  textContentType="password"
                  autoComplete="password"
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => {
                    setPasswordFocused(false);
                    onBlur();
                  }}
                  onChangeText={(text) => {
                    onChange(text);
                    if (serverError) setServerError(null);
                  }}
                  value={value}
                  editable={!isSubmitting}
                />
                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIconPressable}
                  hitSlop={12}
                >
                  <MaterialCommunityIcons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={
                      passwordFocused ? Colors.primary : Colors.textSecondary
                    }
                  />
                </Pressable>
              </View>
            )}
          />
          {errors.password && (
            <View style={styles.fieldErrorRow}>
              <MaterialCommunityIcons
                name="information-outline"
                size={14}
                color={Colors.danger}
              />
              <Text style={styles.fieldErrorText}>{errors.password.message}</Text>
            </View>
          )}
        </View>

        {/* Single Log In Button */}
        <Pressable
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          style={({ pressed }) => [
            styles.submitButton,
            isSubmitting && styles.buttonDisabled,
            pressed && !isSubmitting && styles.buttonPressed,
          ]}
        >
          {isSubmitting ? (
            <View style={styles.buttonContent}>
              <ActivityIndicator size="small" color={Colors.white} />
              <Text style={styles.submitButtonText}>Authenticating...</Text>
            </View>
          ) : (
            <View style={styles.buttonContent}>
              <MaterialCommunityIcons name="login" size={20} color={Colors.white} />
              <Text style={styles.submitButtonText}>Log In</Text>
            </View>
          )}
        </Pressable>
      </View>
    </KeyboardAwareContainer>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxl,
    justifyContent: 'center',
  },
  headerHeroContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  logoBadgeContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
    padding: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  logoBadgeInner: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.headerBackground,
    letterSpacing: -0.5,
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  formCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
    shadowColor: Colors.headerBackground,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  errorAlertContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: '#FEF2F2',
    borderColor: '#FCA5A5',
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    marginBottom: Spacing.lg,
  },
  errorAlertText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.dangerText,
  },
  fieldGroup: {
    marginBottom: Spacing.lg,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderInput,
    borderRadius: 14,
    paddingHorizontal: Spacing.md,
    height: 54,
  },
  inputFocusedBorder: {
    borderColor: Colors.primary,
    borderWidth: 1.5,
    backgroundColor: Colors.white,
  },
  inputErrorBorder: {
    borderColor: Colors.danger,
    borderWidth: 1.5,
    backgroundColor: '#FFF5F5',
  },
  inputLeftIcon: {
    marginRight: Spacing.sm,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textPrimary,
    height: '100%',
  },
  eyeIconPressable: {
    padding: Spacing.xs,
  },
  fieldErrorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  fieldErrorText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.dangerText,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    height: 54,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.xs,
    ...Shadows.none,
  },
  submitButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
});
