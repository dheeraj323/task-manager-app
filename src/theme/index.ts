/**
 * theme/index.ts
 *
 * Light and Dark theme definitions.
 * Contains all colors, spacing, typography, and shadow values.
 *
 * Usage: import { getTheme } from '../theme';
 *        const theme = getTheme('light');
 */

import {ThemeMode} from '../types';

// ── Color Palettes ────────────────────────────────────

const lightColors = {
  // Backgrounds
  background: '#F8FAFC',
  card: '#FFFFFF',
  surface: '#F1F5F9',

  // Brand colors
  primary: '#6366F1',
  primaryLight: '#A5B4FC',
  accent: '#8B5CF6',

  // Text
  text: '#111827',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',

  // Status
  success: '#22C55E',
  error: '#DC2626',
  warning: '#F59E0B',
  info: '#3B82F6',

  // Borders & Dividers
  border: '#E5E7EB',
  divider: '#F3F4F6',

  // Specific UI
  inputBackground: '#F9FAFB',
  modalOverlay: 'rgba(15, 23, 42, 0.5)',
  badge: '#ECFDF5',
  badgeText: '#059669',
  deleteButton: '#FEF2F2',
  deleteButtonText: '#DC2626',
};

const darkColors = {
  // Backgrounds
  background: '#0F172A',
  card: '#1E293B',
  surface: '#334155',

  // Brand colors
  primary: '#818CF8',
  primaryLight: '#6366F1',
  accent: '#A78BFA',

  // Text
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',

  // Status
  success: '#34D399',
  error: '#F87171',
  warning: '#FBBF24',
  info: '#60A5FA',

  // Borders & Dividers
  border: '#334155',
  divider: '#1E293B',

  // Specific UI
  inputBackground: '#1E293B',
  modalOverlay: 'rgba(0, 0, 0, 0.7)',
  badge: '#064E3B',
  badgeText: '#6EE7B7',
  deleteButton: '#7F1D1D',
  deleteButtonText: '#FCA5A5',
};

// ── Spacing Scale ─────────────────────────────────────

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

// ── Border Radius ─────────────────────────────────────

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

// ── Typography ────────────────────────────────────────

export const typography = {
  largeTitle: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 22,
    fontWeight: '600' as const,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400' as const,
  },
  small: {
    fontSize: 11,
    fontWeight: '500' as const,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
};

// ── Shadows ───────────────────────────────────────────

export const shadows = {
  light: {
    small: {
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.04,
      shadowRadius: 2,
      elevation: 1,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.06,
      shadowRadius: 6,
      elevation: 2,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    },
  },
  dark: {
    small: {
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 1,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 2,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 4,
    },
  },
};

// ── Theme Object ──────────────────────────────────────

export interface Theme {
  mode: ThemeMode;
  colors: typeof lightColors;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  typography: typeof typography;
  shadows: typeof shadows.light;
}

/**
 * Get the complete theme object for a given mode.
 * Usage: const theme = getTheme('dark');
 */
export const getTheme = (mode: ThemeMode): Theme => ({
  mode,
  colors: mode === 'light' ? lightColors : darkColors,
  spacing,
  borderRadius,
  typography,
  shadows: mode === 'light' ? shadows.light : shadows.dark,
});
