/**
 * components/Input.tsx
 *
 * Reusable text input with label, error state, and icon support.
 * Styled to match the app theme.
 */

import React, {useState} from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import {useThemeStore} from '../store/themeStore';
import {getTheme, borderRadius, spacing} from '../theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: string | React.ReactNode;
  rightIcon?: string | React.ReactNode;
  onRightIconPress?: () => void;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  rightIcon,
  onRightIconPress,
  style,
  ...props
}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {/* Label */}
      {label && (
        <Text style={[styles.label, {color: theme.colors.textSecondary}]}>
          {label}
        </Text>
      )}

      {/* Input Row */}
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.colors.inputBackground,
            borderColor: error
              ? theme.colors.error
              : isFocused
              ? theme.colors.primary
              : theme.colors.border,
          },
        ]}>
        {/* Left Icon */}
        {icon && (
          typeof icon === 'string' ? (
            <Text style={styles.icon}>{icon}</Text>
          ) : (
            <View style={styles.iconContainer}>{icon}</View>
          )
        )}

        {/* Text Input */}
        <TextInput
          style={[
            styles.input,
            {color: theme.colors.text},
            style,
          ]}
          placeholderTextColor={theme.colors.textTertiary}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {/* Right Icon (e.g., password toggle) */}
        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress} style={styles.rightIconPressable}>
            {typeof rightIcon === 'string' ? (
              <Text style={styles.icon}>{rightIcon}</Text>
            ) : (
              <View style={styles.iconContainer}>{rightIcon}</View>
            )}
          </TouchableOpacity>
        )}
      </View>

      {/* Error Message */}
      {error && (
        <Text style={[styles.error, {color: theme.colors.error}]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    minHeight: 52,
  },
  icon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  iconContainer: {
    marginRight: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconPressable: {
    padding: spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: spacing.md,
  },
  error: {
    fontSize: 12,
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },
});

export default Input;
