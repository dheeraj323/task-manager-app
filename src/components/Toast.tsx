/**
 * components/Toast.tsx
 *
 * Lightweight toast notification component.
 * Auto-dismisses after a set duration.
 * Shows success, error, or info messages.
 */

import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {ToastType} from '../types';
import {useThemeStore} from '../store/themeStore';
import {getTheme, borderRadius, spacing} from '../theme';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
  duration?: number; // ms
  onDismiss: () => void;
}

const Toast: React.FC<ToastProps> = ({
  visible,
  message,
  type = 'info',
  duration = 3000,
  onDismiss,
}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);
  const translateY = useRef(new Animated.Value(-100)).current;

  // Get colors based on type
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: theme.colors.success,
          icon: '✅',
        };
      case 'error':
        return {
          bg: theme.colors.error,
          icon: '❌',
        };
      case 'info':
      default:
        return {
          bg: theme.colors.primary,
          icon: 'ℹ️',
        };
    }
  };

  const typeStyles = getTypeStyles();

  useEffect(() => {
    if (visible) {
      // Slide in
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }).start();

      // Auto dismiss
      const timer = setTimeout(() => {
        hideToast();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  const hideToast = () => {
    Animated.timing(translateY, {
      toValue: -100,
      duration: 200,
      useNativeDriver: true,
    }).start(() => onDismiss());
  };

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: typeStyles.bg,
          transform: [{translateY}],
        },
      ]}>
      <TouchableOpacity
        onPress={hideToast}
        style={styles.content}
        activeOpacity={0.8}>
        <Text style={styles.icon}>{typeStyles.icon}</Text>
        <Text style={styles.message} numberOfLines={2}>
          {message}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: spacing.xl,
    right: spacing.xl,
    borderRadius: borderRadius.md,
    zIndex: 9999,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  icon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  message: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Toast;
