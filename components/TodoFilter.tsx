'use client';

import type { FilterType } from '@/types';

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFilter({
  current,
  onChange,
  counts,
}: {
  current: FilterType;
  onChange: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}) {
  return (
    <div className="flex items-center justify-center gap-1 rounded-lg bg-gray-100 p-1">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          className={`rounded-md px-4 py-1.5 text-xs font-medium transition-all ${
            current === f.value
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {f.label}
          <span className="ml-1.5 text-xs text-gray-400">({counts[f.value]})</span>
        </button>
      ))}
    </div>
  );
}
