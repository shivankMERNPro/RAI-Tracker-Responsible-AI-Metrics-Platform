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
    <div className="w-64 shrink-0 space-y-8 pr-6">
      <div>
        <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 mb-4 uppercase tracking-wider">Status</h3>
        <div className="space-y-3">
          {statuses.map((status) => (
            <label key={status} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={selectedStatuses.includes(status)}
                  onChange={() => onStatusChange(status)}
                />
                <div className="w-5 h-5 rounded border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-all group-hover:border-indigo-400">
                  <svg className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 absolute top-0.5 left-0.5 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              </div>
              <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 capitalize transition-colors">
                {status}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-zinc-200 dark:bg-zinc-800" />

      <div>
        <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 mb-4 uppercase tracking-wider">Category</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <label key={category} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={selectedCategories.includes(category)}
                  onChange={() => onCategoryChange(category)}
                />
                <div className="w-5 h-5 rounded border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-all group-hover:border-indigo-400">
                  <svg className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 absolute top-0.5 left-0.5 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              </div>
              <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
