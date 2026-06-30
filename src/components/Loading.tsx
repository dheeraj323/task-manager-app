/**
 * components/Loading.tsx
 *
 * Full-screen or inline loading spinner.
 * Used while fetching data or processing actions.
 */

import React from 'react';
import {View, ActivityIndicator, Text, StyleSheet} from 'react-native';
import {useThemeStore} from '../store/themeStore';
import {getTheme, spacing} from '../theme';

interface LoadingProps {
  message?: string;
  fullScreen?: boolean;
}

const Loading: React.FC<LoadingProps> = ({
  message = 'Loading...',
  fullScreen = true,
}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);

  return (
    <View
      style={[
        styles.container,
        fullScreen && styles.fullScreen,
        {backgroundColor: fullScreen ? theme.colors.background : 'transparent'},
      ]}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message && (
        <Text style={[styles.message, {color: theme.colors.textSecondary}]}>
          {message}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  fullScreen: {
    flex: 1,
  },
  message: {
    marginTop: spacing.lg,
    fontSize: 14,
  },
});

export default Loading;
