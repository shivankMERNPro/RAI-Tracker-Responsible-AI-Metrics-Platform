'use client';

import * as React from 'react';
import { MetricCategory, MetricStatus } from '@/types/metric';
import { Label } from '../ui/Label';

interface FilterSidebarProps {
  categories: MetricCategory[];
  statuses: MetricStatus[];
  selectedCategories: string[];
  selectedStatuses: string[];
  onCategoryChange: (category: string) => void;
  onStatusChange: (status: string) => void;
}

export function FilterSidebar({
  categories,
  statuses,
  selectedCategories,
  selectedStatuses,
  onCategoryChange,
  onStatusChange,
}: FilterSidebarProps) {
  return (
    <div className="w-44 shrink-0 space-y-8 pr-2">
      <div>
        <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 mb-4 uppercase tracking-wider">Status</h3>
        <div className="space-y-3">
          {statuses.map((status) => (
            <label key={status} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={selectedStatuses.includes(status)}
                onChange={() => onStatusChange(status)}
              />
              <div className="w-5 h-5 rounded-md border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 peer-checked:bg-indigo-600 dark:peer-checked:bg-indigo-500 peer-checked:border-indigo-600 dark:peer-checked:border-indigo-500 transition-all group-hover:border-indigo-400 shrink-0 flex items-center justify-center relative">
                <svg className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 peer-checked:text-indigo-600 dark:peer-checked:text-indigo-400 capitalize transition-all">
                {status}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-zinc-200 dark:bg-zinc-800" />

      <div>
        <h3 className="font-black text-[10px] text-zinc-400 dark:text-zinc-500 mb-4 uppercase tracking-[0.2em]">Category</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <label key={category} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={selectedCategories.includes(category)}
                onChange={() => onCategoryChange(category)}
              />
              <div className="w-5 h-5 rounded-md border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 peer-checked:bg-indigo-600 dark:peer-checked:bg-indigo-500 peer-checked:border-indigo-600 dark:peer-checked:border-indigo-500 transition-all group-hover:border-indigo-400 shrink-0 flex items-center justify-center relative">
                <svg className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 peer-checked:text-indigo-600 dark:peer-checked:text-indigo-400 transition-all">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
