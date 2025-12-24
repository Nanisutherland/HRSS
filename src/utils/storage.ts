import type { Board } from '../types';

const STORAGE_KEY = 'todo-app-board';
const THEME_KEY = 'todo-app-theme';

export const saveBoard = (board: Board): void => {
  try {
    const serializedBoard = {
      ...board,
      tasks: Object.fromEntries(
        Object.entries(board.tasks).map(([id, task]) => [
          id,
          {
            ...task,
            endDate: task.endDate?.toISOString() || null,
            createdAt: task.createdAt.toISOString(),
            updatedAt: task.updatedAt.toISOString(),
          },
        ])
      ),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializedBoard));
  } catch (error) {
    console.error('Failed to save board to localStorage:', error);
  }
};

export const loadBoard = (): Board | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored);

    // Deserialize dates
    const board: Board = {
      ...parsed,
      tasks: Object.fromEntries(
        Object.entries(parsed.tasks).map(([id, task]: [string, any]) => [
          id,
          {
            ...task,
            endDate: task.endDate ? new Date(task.endDate) : null,
            createdAt: new Date(task.createdAt),
            updatedAt: new Date(task.updatedAt),
          },
        ])
      ),
    };

    return board;
  } catch (error) {
    console.error('Failed to load board from localStorage:', error);
    return null;
  }
};

export const getInitialBoard = (): Board => {
  const loadedBoard = loadBoard();
  if (loadedBoard) return loadedBoard;

  return {
    columns: {
      'todo': {
        id: 'todo',
        title: 'To-Do',
        taskIds: [],
      },
      'in-progress': {
        id: 'in-progress',
        title: 'In Progress',
        taskIds: [],
      },
      'done': {
        id: 'done',
        title: 'Done',
        taskIds: [],
      },
    },
    tasks: {},
  };
};

export const saveTheme = (isDarkMode: boolean): void => {
  try {
    localStorage.setItem(THEME_KEY, JSON.stringify(isDarkMode));
  } catch (error) {
    console.error('Failed to save theme to localStorage:', error);
  }
};

export const loadTheme = (): boolean => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (!stored) {
      // Check system preference
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to load theme from localStorage:', error);
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
};
