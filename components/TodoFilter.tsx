'use client';

import type { FilterType } from './TodoApp';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  completedCount: number;
  onClearCompleted: () => void;
}

export default function TodoFilter({
  filter,
  onFilterChange,
  completedCount,
  onClearCompleted
}: TodoFilterProps) {
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
              filter === f
                ? 'bg-white text-violet-600 shadow-sm'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-xs text-gray-400 hover:text-red-400 transition"
        >
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}
