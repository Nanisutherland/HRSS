import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import type { Column as ColumnType, Task, ColumnId } from '../types';
import { TaskCard } from './TaskCard';
import { AddTaskModal } from './AddTaskModal';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
}

export const Column: React.FC<ColumnProps> = ({ column, tasks }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="flex-1 min-w-[300px]">
      <div className="column-container h-full flex flex-col">
        {/* Column Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              {column.title}
            </h2>
            <span className="px-2 py-0.5 text-sm bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
              {tasks.length}
            </span>
          </div>
          <button
            onClick={handleAddTask}
            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            title="Add task"
          >
            <Plus className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Tasks Container */}
        <div
          ref={setNodeRef}
          className="flex-1 overflow-y-auto min-h-[200px] pr-1"
          style={{ maxHeight: 'calc(100vh - 250px)' }}
        >
          <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
            {tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-32 text-gray-400 dark:text-gray-600">
                <p className="text-sm">No tasks yet</p>
                <button
                  onClick={handleAddTask}
                  className="mt-2 text-sm text-primary-600 dark:text-primary-400 hover:underline"
                >
                  Add your first task
                </button>
              </div>
            ) : (
              tasks.map((task) => <TaskCard key={task.id} task={task} onEdit={handleEditTask} />)
            )}
          </SortableContext>
        </div>
      </div>

      {/* Add/Edit Task Modal */}
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        columnId={column.id as ColumnId}
        editingTask={editingTask}
      />
    </div>
  );
};
