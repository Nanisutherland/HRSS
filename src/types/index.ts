export type ColumnId = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  name: string;
  endDate: Date | null;
  labels: string[];
  color: string;
  columnId: ColumnId;
  createdAt: Date;
  updatedAt: Date;
}

export interface Column {
  id: ColumnId;
  title: string;
  taskIds: string[];
}

export interface Board {
  columns: {
    [key in ColumnId]: Column;
  };
  tasks: {
    [key: string]: Task;
  };
}

export interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export interface TaskFormData {
  name: string;
  endDate: Date | null;
  labels: string[];
  color: string;
}

export const TASK_COLORS = [
  { name: 'Red', value: '#ef4444', light: '#fca5a5' },
  { name: 'Orange', value: '#f97316', light: '#fdba74' },
  { name: 'Yellow', value: '#eab308', light: '#fde047' },
  { name: 'Green', value: '#22c55e', light: '#86efac' },
  { name: 'Blue', value: '#3b82f6', light: '#93c5fd' },
  { name: 'Indigo', value: '#6366f1', light: '#a5b4fc' },
  { name: 'Purple', value: '#a855f7', light: '#d8b4fe' },
  { name: 'Pink', value: '#ec4899', light: '#f9a8d4' },
  { name: 'Gray', value: '#6b7280', light: '#d1d5db' },
];

export const DEFAULT_TASK_COLOR = TASK_COLORS[4].value; // Blue
