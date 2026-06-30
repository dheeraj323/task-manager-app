/**
 * store/taskStore.ts
 *
 * Zustand store for task management.
 * Handles all CRUD operations, search, filter, and AsyncStorage persistence.
 */

import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {TaskState, Task, FilterType} from '../types';
import {STORAGE_KEYS} from '../constants';
import {generateId} from '../utils';
import {fetchTodosFromApi} from '../services/api';

import {useAuthStore} from './authStore';

/**
 * Helper: Save tasks array to AsyncStorage.
 */
const saveTasksToStorage = async (tasks: Task[], userId: number) => {
  try {
    await AsyncStorage.setItem(`${STORAGE_KEYS.TASKS}_${userId}`, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

const getUserId = () => useAuthStore.getState().user?.userId || 1;

export const useTaskStore = create<TaskState>((set, get) => ({
  // ── State ─────────────────────────────────────────
  tasks: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  filter: 'all' as FilterType,

  // ── Actions ───────────────────────────────────────

  /**
   * Fetch tasks — from API on first launch, from AsyncStorage after.
   */
  fetchTasks: async () => {
    const userId = getUserId();
    set({isLoading: true, error: null});

    const tasksKey = `${STORAGE_KEYS.TASKS}_${userId}`;
    const hasFetchedKey = `${STORAGE_KEYS.HAS_FETCHED}_${userId}`;

    try {
      // Check if we've already fetched from API before for this user
      const hasFetched = await AsyncStorage.getItem(hasFetchedKey);
      const storedTasks = await AsyncStorage.getItem(tasksKey);

      if (hasFetched && storedTasks) {
        // Load from local storage (not first launch)
        const tasks: Task[] = JSON.parse(storedTasks);
        set({tasks, isLoading: false});
      } else {
        // First launch — fetch from API
        const tasks = await fetchTodosFromApi(userId);
        await saveTasksToStorage(tasks, userId);
        await AsyncStorage.setItem(hasFetchedKey, 'true');
        set({tasks, isLoading: false});
      }
    } catch (error) {
      // If API fails, try loading from storage as fallback
      try {
        const storedTasks = await AsyncStorage.getItem(tasksKey);
        if (storedTasks) {
          set({tasks: JSON.parse(storedTasks), isLoading: false, error: null});
          return;
        }
      } catch (_) {
        // Storage also failed
      }
      set({
        isLoading: false,
        error: 'Failed to load tasks. Please try again.',
      });
    }
  },

  /**
   * Add a new task.
   */
  addTask: (title: string, description: string = '') => {
    const userId = getUserId();
    const newTask: Task = {
      id: generateId(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    const updatedTasks = [newTask, ...get().tasks];
    set({tasks: updatedTasks});
    saveTasksToStorage(updatedTasks, userId);
  },

  /**
   * Update an existing task's title and description.
   */
  updateTask: (id: string, title: string, description: string) => {
    const userId = getUserId();
    const updatedTasks = get().tasks.map((task) =>
      task.id === id
        ? {...task, title: title.trim(), description: description.trim()}
        : task,
    );
    set({tasks: updatedTasks});
    saveTasksToStorage(updatedTasks, userId);
  },

  /**
   * Delete a task by ID.
   */
  deleteTask: (id: string) => {
    const userId = getUserId();
    const updatedTasks = get().tasks.filter((task) => task.id !== id);
    set({tasks: updatedTasks});
    saveTasksToStorage(updatedTasks, userId);
  },

  /**
   * Toggle the completed status of a task.
   */
  toggleComplete: (id: string) => {
    const userId = getUserId();
    const updatedTasks = get().tasks.map((task) =>
      task.id === id ? {...task, completed: !task.completed} : task,
    );
    set({tasks: updatedTasks});
    saveTasksToStorage(updatedTasks, userId);
  },

  /**
   * Update search query.
   */
  setSearchQuery: (query: string) => {
    set({searchQuery: query});
  },

  /**
   * Update filter type (all / completed / pending).
   */
  setFilter: (filter: FilterType) => {
    set({filter});
  },

  /**
   * Get filtered and searched tasks.
   * Applied filters: search query + completion status filter.
   */
  getFilteredTasks: (): Task[] => {
    const {tasks, searchQuery, filter} = get();

    let filtered = tasks;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query),
      );
    }

    // Apply completion filter
    if (filter === 'completed') {
      filtered = filtered.filter((task) => task.completed);
    } else if (filter === 'pending') {
      filtered = filtered.filter((task) => !task.completed);
    }

    return filtered;
  },
}));
