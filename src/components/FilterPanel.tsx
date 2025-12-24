import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { ColumnId } from '../types';

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterChange: (filters: {
    columns: ColumnId[];
    labels: string[];
  }) => void;
  availableLabels: string[];
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  isOpen,
  onClose,
  onFilterChange,
  availableLabels,
}) => {
  const [selectedColumns, setSelectedColumns] = useState<ColumnId[]>([]);
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);

  const columns: { id: ColumnId; name: string }[] = [
    { id: 'todo', name: 'To-Do' },
    { id: 'in-progress', name: 'In Progress' },
    { id: 'done', name: 'Done' },
  ];

  const handleColumnToggle = (columnId: ColumnId) => {
    setSelectedColumns((prev) => {
      const newSelection = prev.includes(columnId)
        ? prev.filter((id) => id !== columnId)
        : [...prev, columnId];
      onFilterChange({ columns: newSelection, labels: selectedLabels });
      return newSelection;
    });
  };

  const handleLabelToggle = (label: string) => {
    setSelectedLabels((prev) => {
      const newSelection = prev.includes(label)
        ? prev.filter((l) => l !== label)
        : [...prev, label];
      onFilterChange({ columns: selectedColumns, labels: newSelection });
      return newSelection;
    });
  };

  const handleClearAll = () => {
    setSelectedColumns([]);
    setSelectedLabels([]);
    onFilterChange({ columns: [], labels: [] });
  };

  if (!isOpen) return null;

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Filters</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={handleClearAll}
              className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
            >
              Clear all
            </button>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Column Filter */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Columns
            </h4>
            <div className="space-y-2">
              {columns.map((column) => (
                <label
                  key={column.id}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={selectedColumns.includes(column.id)}
                    onChange={() => handleColumnToggle(column.id)}
                    className="w-4 h-4 text-primary-600 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100">
                    {column.name}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Label Filter */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Labels
            </h4>
            <div className="space-y-2">
              {availableLabels.length > 0 ? (
                availableLabels.map((label) => (
                  <label
                    key={label}
                    className="flex items-center gap-2 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedLabels.includes(label)}
                      onChange={() => handleLabelToggle(label)}
                      className="w-4 h-4 text-primary-600 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100">
                      {label}
                    </span>
                  </label>
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">No labels available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
