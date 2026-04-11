'use client';

import * as React from 'react';
import { BarChart, Filter, Download, PieChart } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ReportHeaderProps {
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
  onExport: () => void;
}

export function ReportHeader({ showFilters, setShowFilters, onExport }: ReportHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-zinc-100 dark:border-zinc-800">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <PieChart className="w-6 h-6 md:w-8 md:h-8" />
          </div>
          <h1 className="text-xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase leading-tight">
            Intelligence <span className="text-indigo-600 dark:text-indigo-400">Reports</span>
          </h1>
        </div>
        <p className="text-zinc-500 max-w-xl text-base md:text-lg font-medium leading-relaxed">
          Aggregated governance insights across the entire RAI model registry.
        </p>
      </div>

      <div className="flex items-center gap-2 md:gap-3 print:hidden">
        <Button 
          variant={showFilters ? "primary" : "outline"} 
          className="flex-1 lg:flex-none gap-2 h-12 rounded-xl px-4 md:px-6 font-bold text-sm border-zinc-200 dark:border-zinc-800"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4" /> 
          <span className="hidden sm:inline">Refine View</span>
          <span className="sm:hidden">Filters</span>
        </Button>
        <Button 
          variant="primary" 
          className="flex-1 lg:flex-none gap-2 h-12 rounded-xl px-4 md:px-6 font-black text-sm shadow-xl shadow-indigo-600/10"
          onClick={onExport}
        >
          <Download className="w-4 h-4" /> 
          <span className="hidden sm:inline">Export Master CSV</span>
          <span className="sm:hidden">Export</span>
        </Button>
      </div>
    </div>
  );
}
