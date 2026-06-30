/**
 * types/index.ts
 *
 * All TypeScript types used across the app.
 * Keeping them in one place makes it easy to find and update.
 */

// ── Task ──────────────────────────────────────────────
export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string; // ISO date string
}

// ── User ──────────────────────────────────────────────
export interface User {
  email: string;
  name: string;
  userId: number;
}

// ── Auth Store ────────────────────────────────────────
export interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

// ── Task Store ────────────────────────────────────────
export type FilterType = 'all' | 'completed' | 'pending';

export interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  filter: FilterType;
  fetchTasks: () => Promise<void>;
  addTask: (title: string, description?: string) => void;
  updateTask: (id: string, title: string, description: string) => void;
  deleteTask: (id: string) => void;
  toggleComplete: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setFilter: (filter: FilterType) => void;
  getFilteredTasks: () => Task[];
}

// ── Theme ─────────────────────────────────────────────
export type ThemeMode = 'light' | 'dark';

export interface ThemeState {
  mode: ThemeMode;
  toggleTheme: () => void;
  loadTheme: () => Promise<void>;
}

// ── Navigation ────────────────────────────────────────
export type RootStackParamList = {
  Login: undefined;
  TaskList: undefined;
  TaskDetails: { taskId: string };
};

// ── Toast ─────────────────────────────────────────────
export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}
