import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Calendar, Tag, Trash2, Edit2, GripVertical } from 'lucide-react';
import type { Task } from '../types';
import { formatTaskDate, isTaskOverdue } from '../utils/helpers';
import { useBoard } from '../contexts/BoardContext';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit }) => {
  const { deleteTask } = useBoard();
  const [isHovered, setIsHovered] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(task);
  };

  const isOverdue = isTaskOverdue(task.endDate);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card p-4 mb-3 cursor-grab active:cursor-grabbing ${
        isDragging ? 'shadow-2xl' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Drag Handle and Actions */}
      <div className="flex items-start justify-between mb-2">
        <div
          {...attributes}
          {...listeners}
          className="flex items-center gap-2 flex-1 min-w-0"
        >
          <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0 cursor-grab" />
          <h3 className="font-medium text-gray-900 dark:text-gray-100 break-words">
            {task.name}
          </h3>
        </div>

        {isHovered && (
          <div className="flex items-center gap-1 ml-2 flex-shrink-0">
            <button
              onClick={handleEdit}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
              title="Edit task"
            >
              <Edit2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <button
              onClick={handleDelete}
              className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
            </button>
          </div>
        )}
      </div>

      {/* Color Bar */}
      {task.color && (
        <div
          className="h-1 rounded-full mb-3"
          style={{ backgroundColor: task.color }}
        />
      )}

      {/* Labels */}
      {task.labels.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.labels.map((label, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              <Tag className="w-3 h-3" />
              {label}
            </span>
          ))}
        </div>
      )}

      {/* Due Date */}
      {task.endDate && (
        <div
          className={`flex items-center gap-1 text-xs ${
            isOverdue
              ? 'text-red-600 dark:text-red-400 font-medium'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          <Calendar className="w-3 h-3" />
          <span>{formatTaskDate(task.endDate)}</span>
          {isOverdue && <span className="ml-1">(Overdue)</span>}
        </div>
      )}
    </div>
  );
};
