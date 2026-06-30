/**
 * utils/index.ts
 *
 * Simple helper functions used across the app.
 * Each function does one thing and is easy to understand.
 */

/**
 * Generate a simple unique ID.
 * Uses timestamp + random number (good enough for local storage).
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
};

/**
 * Basic email validation.
 * Checks for something@something.something pattern.
 */
export const validateEmail = (email: string): boolean => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim());
};

/**
 * Format a date string into a readable format.
 * Example: "Jun 28, 2025"
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Truncate text to a maximum length.
 * Adds "..." if text is longer than maxLength.
 */
export const truncateText = (text: string, maxLength: number = 60): string => {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength).trim() + '...';
};
