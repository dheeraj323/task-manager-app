/**
 * store/themeStore.ts
 *
 * Zustand store for theme management.
 * Toggles between light and dark mode, persists preference.
 */

import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ThemeState, ThemeMode} from '../types';
import {STORAGE_KEYS} from '../constants';

export const useThemeStore = create<ThemeState>((set, get) => ({
  // ── State ─────────────────────────────────────────
  mode: 'light' as ThemeMode,

  // ── Actions ───────────────────────────────────────

  /**
   * Toggle between light and dark theme.
   * Saves the preference to AsyncStorage.
   */
  toggleTheme: async () => {
    const newMode = get().mode === 'light' ? 'dark' : 'light';
    set({mode: newMode});

    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME, newMode);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  },

  /**
   * Load saved theme preference from AsyncStorage.
   * Called on app startup.
   */
  loadTheme: async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === 'light' || saved === 'dark') {
        set({mode: saved});
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    }
  },
}));
