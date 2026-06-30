/**
 * components/EmptyState.tsx
 *
 * Shown when there are no tasks to display.
 * Provides a friendly message and visual cue.
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useThemeStore} from '../store/themeStore';
import {getTheme, spacing} from '../theme';

interface EmptyStateProps {
  icon?: string;
  title: string;
  message: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📋',
  title,
  message,
}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.title, {color: theme.colors.text}]}>{title}</Text>
      <Text style={[styles.message, {color: theme.colors.textSecondary}]}>
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: 80,
  },
  icon: {
    fontSize: 56,
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default EmptyState;
