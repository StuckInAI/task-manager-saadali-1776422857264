'use client';

import { useState } from 'react';
import type { Priority } from './TodoApp';

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
    setPriority('medium');
  };

  const priorityColors: Record<Priority, string> = {
    low: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    medium: 'bg-amber-100 text-amber-700 border-amber-200',
    high: 'bg-red-100 text-red-700 border-red-200'
  };

  const priorities: Priority[] = ['low', 'medium', 'high'];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-2">
        {priorities.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPriority(p)}
            className={`flex-1 py-1.5 text-xs font-medium rounded-lg border capitalize transition ${
              priority === p
                ? priorityColors[p] + ' ring-2 ring-offset-1 ring-current'
                : 'bg-gray-50 text-gray-400 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setText(e.target.value)
          }
          placeholder="Add a new task..."
          className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-transparent transition"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="px-5 py-3 bg-gradient-to-r from-violet-500 to-indigo-500 text-white rounded-xl font-medium text-sm hover:from-violet-600 hover:to-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-md shadow-violet-200"
        >
          Add
        </button>
      </div>
    </form>
  );
}
