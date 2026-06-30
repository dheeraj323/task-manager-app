/**
 * services/api.ts
 *
 * API service for fetching tasks from JSONPlaceholder.
 * Only called once on first launch, then data is loaded from AsyncStorage.
 */

import {Task} from '../types';
import {API_URL, MAX_API_TASKS} from '../constants';
import {generateId} from '../utils';

// Shape of the API response from JSONPlaceholder
interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export const fetchTodosFromApi = async (userId: number): Promise<Task[]> => {
  try {
    const response = await fetch(`${API_URL}?userId=${userId}`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data: ApiTodo[] = await response.json();

    // Map to our Task format
    const tasks: Task[] = data.slice(0, MAX_API_TASKS).map((todo) => ({
      id: generateId(),
      title: todo.title.charAt(0).toUpperCase() + todo.title.slice(1), // Capitalize
      description: '', // API doesn't provide descriptions
      completed: todo.completed,
      createdAt: new Date().toISOString(),
    }));

    return tasks;
  } catch (error) {
    console.error('Error fetching todos:', error);
    throw error; // Let the caller handle it
  }
};
