import React, { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import type {
  DragOverEvent,
  DragStartEvent,
} from '@dnd-kit/core';
import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { Header } from './Header';
import { FilterPanel } from './FilterPanel';
import { useBoard } from '../contexts/BoardContext';
import type { ColumnId, Task } from '../types';
import { searchTasks } from '../utils/helpers';

export const Board: React.FC = () => {
  const { board, moveTask, reorderTask } = useBoard();
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<{
    columns: ColumnId[];
    labels: string[];
  }>({
    columns: [],
    labels: [],
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Get all unique labels from all tasks
  const availableLabels = useMemo(() => {
    const labels = new Set<string>();
    Object.values(board.tasks).forEach((task) => {
      task.labels.forEach((label) => labels.add(label));
    });
    return Array.from(labels);
  }, [board.tasks]);

  // Get tasks for each column with filters applied
  const getColumnTasks = (columnId: ColumnId) => {
    const columnTaskIds = board.columns[columnId].taskIds;
    const tasks = columnTaskIds
      .map((id) => board.tasks[id])
      .filter((task) => task !== undefined);

    // Apply filters
    return searchTasks(tasks, searchTerm, {
      labels: filters.labels.length > 0 ? filters.labels : undefined,
      columns: filters.columns.length > 0 ? filters.columns : undefined,
    });
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = board.tasks[active.id as string];
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find active task
    const activeTask = board.tasks[activeId];
    if (!activeTask) return;

    // Check if dragging over a column or another task
    const overColumn = board.columns[overId as ColumnId];
    const overTask = board.tasks[overId];

    if (overColumn) {
      // Dragging over a column
      if (activeTask.columnId !== overId) {
        const newIndex = board.columns[overId as ColumnId].taskIds.length;
        moveTask(activeId, activeTask.columnId, overId as ColumnId, newIndex);
      }
    } else if (overTask) {
      // Dragging over another task
      const overColumnId = overTask.columnId;

      if (activeTask.columnId === overColumnId) {
        // Reordering within the same column
        const taskIds = board.columns[overColumnId].taskIds;
        const activeIndex = taskIds.indexOf(activeId);
        const overIndex = taskIds.indexOf(overId);

        if (activeIndex !== overIndex) {
          reorderTask(activeId, overColumnId, overIndex);
        }
      } else {
        // Moving to a different column
        const taskIds = board.columns[overColumnId].taskIds;
        const overIndex = taskIds.indexOf(overId);
        moveTask(activeId, activeTask.columnId, overColumnId, overIndex);
      }
    }
  };

  const handleDragEnd = () => {
    setActiveTask(null);
  };

  const handleFilterChange = (newFilters: { columns: ColumnId[]; labels: string[] }) => {
    setFilters(newFilters);
  };

  const columnOrder: ColumnId[] = ['todo', 'in-progress', 'done'];

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Header
        onSearchChange={setSearchTerm}
        onFilterToggle={() => setShowFilters(!showFilters)}
        showFilters={showFilters}
      />

      <FilterPanel
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        onFilterChange={handleFilterChange}
        availableLabels={availableLabels}
      />

      <div className="flex-1 overflow-hidden">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="h-full p-6">
            <div className="max-w-7xl mx-auto h-full">
              <div className="flex gap-6 h-full overflow-x-auto pb-4">
                {columnOrder.map((columnId) => (
                  <Column
                    key={columnId}
                    column={board.columns[columnId]}
                    tasks={getColumnTasks(columnId)}
                  />
                ))}
              </div>
            </div>
          </div>

          <DragOverlay>
            {activeTask ? (
              <div className="rotate-3 opacity-90">
                <TaskCard task={activeTask} onEdit={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
};
