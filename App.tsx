/**
 * App.tsx
 *
 * Root component of the TaskFlow app.
 * Bootstraps theme and auth state, then hands off to AppNavigator.
 */

import React, {useEffect} from 'react';
import {useAuthStore} from './src/store/authStore';
import {useThemeStore} from './src/store/themeStore';
import AppNavigator from './src/navigation/AppNavigator';

const App: React.FC = () => {
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const loadTheme = useThemeStore((state) => state.loadTheme);

  // On first mount: restore saved auth session and theme preference
  useEffect(() => {
    loadTheme();
    checkAuth();
  }, []);

  return <AppNavigator />;
};

export default App;
