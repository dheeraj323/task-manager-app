/**
 * navigation/AppNavigator.tsx
 *
 * Main navigation setup using React Navigation.
 * Shows LoginScreen if not authenticated, otherwise shows task screens.
 * Protected routing — unauthenticated users can't access task screens.
 */

import React from 'react';
import {NavigationContainer, DefaultTheme, DarkTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {useThemeStore} from '../store/themeStore';
import {useAuthStore} from '../store/authStore';
import {getTheme} from '../theme';

// Screens
import LoginScreen from '../screens/LoginScreen';
import TaskListScreen from '../screens/TaskListScreen';
import TaskDetailsScreen from '../screens/TaskDetailsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  // Customize navigation theme to match our app theme
  const navigationTheme = {
    ...(mode === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(mode === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.text,
      border: theme.colors.border,
      primary: theme.colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, // We use our own Header component
          animation: 'slide_from_right',
        }}>
        {isLoggedIn ? (
          // ── Authenticated Screens ─────────────────────
          <>
            <Stack.Screen name="TaskList" component={TaskListScreen} />
            <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} />
          </>
        ) : (
          // ── Unauthenticated Screen ────────────────────
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
