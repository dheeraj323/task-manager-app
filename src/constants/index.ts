/**
 * constants/index.ts
 *
 * All app-wide constants in one place.
 * Makes it easy to change values without hunting through code.
 */

// ── App Info ──────────────────────────────────────────
export const APP_NAME = 'TaskFlow';

// ── Hardcoded Credentials ─────────────────────────────
export const VALID_EMAIL = 'admin@test.com';
export const VALID_PASSWORD = '123456';
export const USER_NAME = 'Admin User';

// ── AsyncStorage Keys ─────────────────────────────────
export const STORAGE_KEYS = {
  AUTH: '@taskflow_auth',
  TASKS: '@taskflow_tasks',
  THEME: '@taskflow_theme',
  HAS_FETCHED: '@taskflow_has_fetched', // tracks if API was called
};

// ── API ───────────────────────────────────────────────
export const API_URL = 'https://jsonplaceholder.typicode.com/todos';
export const MAX_API_TASKS = 20; // limit tasks fetched from API

// ── Messages ──────────────────────────────────────────
export const MESSAGES = {
  LOGIN_SUCCESS: 'Welcome back!',
  LOGIN_FAILED: 'Invalid email or password',
  EMAIL_REQUIRED: 'Email is required',
  PASSWORD_REQUIRED: 'Password is required',
  INVALID_EMAIL: 'Please enter a valid email',
  TASK_ADDED: 'Task added successfully!',
  TASK_DELETED: 'Task deleted',
  TASK_UPDATED: 'Task updated',
  TASK_COMPLETED: 'Great job! Task completed',
  TITLE_REQUIRED: 'Task title is required',
  API_ERROR: 'Failed to load tasks. Please try again.',
  NO_TASKS: 'No tasks yet',
  NO_TASKS_MESSAGE: 'Tap the + button to create your first task',
  NO_RESULTS: 'No matching tasks',
  NO_RESULTS_MESSAGE: 'Try a different search term or filter',
  DELETE_CONFIRM_TITLE: 'Delete Task',
  DELETE_CONFIRM_MESSAGE: 'Are you sure you want to delete this task?',
  LOGOUT_CONFIRM_TITLE: 'Logout',
  LOGOUT_CONFIRM_MESSAGE: 'Are you sure you want to logout?',
};
