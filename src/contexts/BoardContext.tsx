import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Board, Task, ColumnId, TaskFormData } from '../types';
import { getInitialBoard, saveBoard } from '../utils/storage';
import { generateId } from '../utils/helpers';

interface BoardContextType {
  board: Board;
  addTask: (columnId: ColumnId, taskData: TaskFormData) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  moveTask: (taskId: string, sourceColumnId: ColumnId, destinationColumnId: ColumnId, newIndex: number) => void;
  reorderTask: (taskId: string, columnId: ColumnId, newIndex: number) => void;
}

const BoardContext = createContext<BoardContextType | undefined>(undefined);

export const BoardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [board, setBoard] = useState<Board>(() => getInitialBoard());

  // Save to localStorage whenever board changes
  useEffect(() => {
    saveBoard(board);
  }, [board]);

  const addTask = (columnId: ColumnId, taskData: TaskFormData) => {
    const newTask: Task = {
      id: generateId(),
      name: taskData.name,
      endDate: taskData.endDate,
      labels: taskData.labels,
      color: taskData.color,
      columnId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setBoard((prev) => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [newTask.id]: newTask,
      },
      columns: {
        ...prev.columns,
        [columnId]: {
          ...prev.columns[columnId],
          taskIds: [...prev.columns[columnId].taskIds, newTask.id],
        },
      },
    }));
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setBoard((prev) => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [taskId]: {
          ...prev.tasks[taskId],
          ...updates,
          updatedAt: new Date(),
        },
      },
    }));
  };

  const deleteTask = (taskId: string) => {
    const task = board.tasks[taskId];
    if (!task) return;

    setBoard((prev) => {
      const newTasks = { ...prev.tasks };
      delete newTasks[taskId];

      return {
        ...prev,
        tasks: newTasks,
        columns: {
          ...prev.columns,
          [task.columnId]: {
            ...prev.columns[task.columnId],
            taskIds: prev.columns[task.columnId].taskIds.filter((id) => id !== taskId),
          },
        },
      };
    });
  };

  const moveTask = (
    taskId: string,
    sourceColumnId: ColumnId,
    destinationColumnId: ColumnId,
    newIndex: number
  ) => {
    setBoard((prev) => {
      // Remove from source column
      const sourceTaskIds = prev.columns[sourceColumnId].taskIds.filter((id) => id !== taskId);

      // Add to destination column
      const destTaskIds = [...prev.columns[destinationColumnId].taskIds];
      destTaskIds.splice(newIndex, 0, taskId);

      return {
        ...prev,
        tasks: {
          ...prev.tasks,
          [taskId]: {
            ...prev.tasks[taskId],
            columnId: destinationColumnId,
            updatedAt: new Date(),
          },
        },
        columns: {
          ...prev.columns,
          [sourceColumnId]: {
            ...prev.columns[sourceColumnId],
            taskIds: sourceTaskIds,
          },
          [destinationColumnId]: {
            ...prev.columns[destinationColumnId],
            taskIds: destTaskIds,
          },
        },
      };
    });
  };

  const reorderTask = (taskId: string, columnId: ColumnId, newIndex: number) => {
    setBoard((prev) => {
      const taskIds = [...prev.columns[columnId].taskIds];
      const currentIndex = taskIds.indexOf(taskId);

      // Remove from current position
      taskIds.splice(currentIndex, 1);
      // Insert at new position
      taskIds.splice(newIndex, 0, taskId);

      return {
        ...prev,
        columns: {
          ...prev.columns,
          [columnId]: {
            ...prev.columns[columnId],
            taskIds,
          },
        },
      };
    });
  };

  return (
    <BoardContext.Provider
      value={{
        board,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        reorderTask,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
};

export const useBoard = (): BoardContextType => {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error('useBoard must be used within a BoardProvider');
  }
  return context;
};
