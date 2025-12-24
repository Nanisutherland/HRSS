import { format, isToday, isTomorrow, isPast, isThisWeek } from 'date-fns';

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const formatTaskDate = (date: Date | null): string => {
  if (!date) return 'No due date';

  if (isToday(date)) {
    return `Today, ${format(date, 'h:mm a')}`;
  }

  if (isTomorrow(date)) {
    return `Tomorrow, ${format(date, 'h:mm a')}`;
  }

  if (isThisWeek(date)) {
    return format(date, 'EEEE, h:mm a');
  }

  return format(date, 'MMM d, yyyy');
};

export const isTaskOverdue = (date: Date | null): boolean => {
  if (!date) return false;
  return isPast(date) && !isToday(date);
};

export const getContrastColor = (hexColor: string): string => {
  // Remove # if present
  const hex = hexColor.replace('#', '');

  // Convert to RGB
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);

  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  // Return black or white based on luminance
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

export const searchTasks = (
  tasks: any[],
  searchTerm: string,
  filters: {
    labels?: string[];
    dateRange?: { start: Date | null; end: Date | null };
    columns?: string[];
  }
): any[] => {
  return tasks.filter((task) => {
    // Search term filter
    if (searchTerm && !task.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Label filter
    if (filters.labels && filters.labels.length > 0) {
      const hasMatchingLabel = task.labels.some((label: string) =>
        filters.labels!.includes(label)
      );
      if (!hasMatchingLabel) return false;
    }

    // Date range filter
    if (filters.dateRange) {
      const { start, end } = filters.dateRange;
      if (task.endDate) {
        if (start && task.endDate < start) return false;
        if (end && task.endDate > end) return false;
      }
    }

    // Column filter
    if (filters.columns && filters.columns.length > 0) {
      if (!filters.columns.includes(task.columnId)) return false;
    }

    return true;
  });
};
