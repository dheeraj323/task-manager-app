/**
 * store/authStore.ts
 *
 * Zustand store for authentication.
 * Manages login, logout, and persisting auth state.
 */

import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AuthState} from '../types';
import {VALID_EMAIL, VALID_PASSWORD, USER_NAME, STORAGE_KEYS} from '../constants';

// Helper to determine userId (1-10) based on email
const getUserIdFromEmail = (email: string): number => {
  const cleanEmail = email.trim().toLowerCase();
  // If the email has a number like user5@test.com, use that number (1-10)
  const match = cleanEmail.match(/(\d+)/);
  if (match) {
    const num = parseInt(match[0], 10);
    if (num >= 1 && num <= 10) {
      return num;
    }
  }
  // Otherwise, use a simple hash of character codes
  let sum = 0;
  for (let i = 0; i < cleanEmail.length; i++) {
    sum += cleanEmail.charCodeAt(i);
  }
  return (sum % 10) + 1;
};

// Helper to determine display name from email
const getNameFromEmail = (email: string): string => {
  const cleanEmail = email.trim();
  if (cleanEmail.toLowerCase() === VALID_EMAIL) {
    return USER_NAME;
  }
  const part = cleanEmail.split('@')[0];
  return part.charAt(0).toUpperCase() + part.slice(1);
};

export const useAuthStore = create<AuthState>((set) => ({
  // ── State ─────────────────────────────────────────
  isLoggedIn: false,
  user: null,
  isLoading: true, // true initially while checking stored auth

  // ── Actions ───────────────────────────────────────

  /**
   * Login with email and password.
   * Accepts any email with password '123456'.
   * Returns true if successful, false otherwise.
   */
  login: async (email: string, password: string): Promise<boolean> => {
    // Validate password
    if (password !== VALID_PASSWORD) {
      return false;
    }

    const cleanEmail = email.trim().toLowerCase();
    const userId = getUserIdFromEmail(cleanEmail);
    const name = getNameFromEmail(email);

    const user = {email: cleanEmail, name, userId};

    try {
      // Save auth state to AsyncStorage
      await AsyncStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(user));
      set({isLoggedIn: true, user});
      return true;
    } catch (error) {
      console.error('Error saving auth:', error);
      return false;
    }
  },

  /**
   * Logout and clear stored auth data.
   */
  logout: async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.AUTH);
    } catch (error) {
      console.error('Error clearing auth:', error);
    }
    set({isLoggedIn: false, user: null});
  },

  /**
   * Check if user is already logged in (from AsyncStorage).
   * Called on app startup for auto-login.
   */
  checkAuth: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.AUTH);
      if (stored) {
        const user = JSON.parse(stored);
        set({isLoggedIn: true, user, isLoading: false});
      } else {
        set({isLoading: false});
      }
    } catch (error) {
      console.error('Error checking auth:', error);
      set({isLoading: false});
    }
  },
}));
