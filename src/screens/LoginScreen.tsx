/**
 * screens/LoginScreen.tsx
 *
 * Login screen with email and password fields.
 * Validates against hardcoded credentials.
 * Shows error messages for invalid input.
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';
import {useThemeStore} from '../store/themeStore';
import {useAuthStore} from '../store/authStore';
import {getTheme, spacing, borderRadius} from '../theme';
import {MESSAGES, APP_NAME} from '../constants';
import {validateEmail} from '../utils';
import Input from '../components/Input';
import Button from '../components/Button';
import ThemeToggle from '../components/ThemeToggle';
import Toast from '../components/Toast';
import {
  LogoIcon,
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  InfoIcon,
  ArrowRightIcon,
} from '../components/Icons';

const LoginScreen: React.FC = () => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);
  const login = useAuthStore((state) => state.login);

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Error state
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Toast state
  const [toast, setToast] = useState({
    visible: false,
    message: '',
    type: 'error' as 'error' | 'success',
  });

  // Validate form inputs
  const validate = (): boolean => {
    let valid = true;

    if (!email.trim()) {
      setEmailError(MESSAGES.EMAIL_REQUIRED);
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError(MESSAGES.INVALID_EMAIL);
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password.trim()) {
      setPasswordError(MESSAGES.PASSWORD_REQUIRED);
      valid = false;
    } else {
      setPasswordError('');
    }

    return valid;
  };

  // Handle login
  const handleLogin = async () => {
    if (!validate()) {
      return;
    }

    setIsLoading(true);
    const success = await login(email.trim(), password);
    setIsLoading(false);

    if (!success) {
      setToast({
        visible: true,
        message: MESSAGES.LOGIN_FAILED,
        type: 'error',
      });
    }
  };

  return (
    <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />

      {/* Theme Toggle (top right) */}
      <View style={styles.themeToggleContainer}>
        <ThemeToggle />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          {/* App Branding */}
          <View style={styles.branding}>
            <Text style={[styles.appName, {color: theme.colors.text}]}>
              {APP_NAME}
            </Text>
            <Text
              style={[
                styles.tagline,
                {color: theme.colors.textSecondary},
              ]}>
              Organize your day, one task at a time
            </Text>
          </View>

          {/* Login Card */}
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
              },
              theme.shadows.small,
            ]}>
            <Text style={[styles.cardTitle, {color: theme.colors.text}]}>
              Welcome Back
            </Text>
            <Text
              style={[
                styles.cardSubtitle,
                {color: theme.colors.textSecondary},
              ]}>
              Sign in to continue
            </Text>

            {/* Email Input */}
            <Input
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (text.trim()) {
                  setEmailError('');
                }
              }}
              error={emailError}
              icon={<MailIcon color={theme.colors.textSecondary} />}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            {/* Password Input */}
            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (text.trim()) {
                  setPasswordError('');
                }
              }}
              error={passwordError}
              icon={<LockIcon color={theme.colors.textSecondary} />}
              secureTextEntry={!showPassword}
              rightIcon={
                showPassword ? (
                  <EyeOffIcon color={theme.colors.textSecondary} />
                ) : (
                  <EyeIcon color={theme.colors.textSecondary} />
                )
              }
              onRightIconPress={() => setShowPassword(!showPassword)}
            />

            {/* Login Button */}
            <Button
              title="Sign In"
              onPress={handleLogin}
              loading={isLoading}
              icon={<ArrowRightIcon color="#FFFFFF" />}
              style={styles.loginBtn}
            />

            {/* Premium Demo Credentials Info Card */}
            <View
              style={[
                styles.infoCard,
                {
                  backgroundColor: theme.colors.primary + '0A',
                  borderColor: theme.colors.primary + '20',
                },
              ]}>
              <View style={styles.infoIconWrapper}>
                <InfoIcon size={18} color={theme.colors.primary} />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={[styles.infoTitle, {color: theme.colors.text}]}>
                  Demo Mode Enabled
                </Text>
                <Text style={[styles.infoDescription, {color: theme.colors.textSecondary}]}>
                  Use any email (e.g., <Text style={styles.boldText}>user1@test.com</Text>) with password <Text style={styles.boldText}>123456</Text> to load different tasks.
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Toast */}
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast({...toast, visible: false})}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  themeToggleContainer: {
    position: 'absolute',
    top: 50,
    right: spacing.xl,
    zIndex: 10,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xxxl,
  },
  branding: {
    alignItems: 'center',
    marginBottom: spacing.xxl + spacing.md,
  },
  logoContainer: {
    marginBottom: spacing.md,
  },
  appName: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 13,
    fontWeight: '400',
    marginTop: spacing.xs,
  },
  card: {
    borderRadius: borderRadius.xl,
    padding: spacing.xxl,
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    marginBottom: spacing.xxl,
  },
  loginBtn: {
    marginTop: spacing.md,
  },
  infoCard: {
    flexDirection: 'row',
    marginTop: spacing.xl + spacing.xs,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    alignItems: 'flex-start',
  },
  infoIconWrapper: {
    marginRight: spacing.md,
    marginTop: 1.5,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
  },
  infoDescription: {
    fontSize: 12,
    lineHeight: 17,
  },
  boldText: {
    fontWeight: '600',
  },
});

export default LoginScreen;
