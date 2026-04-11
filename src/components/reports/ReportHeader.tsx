'use client';

import * as React from 'react';
import { BarChart, Filter, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ReportHeaderProps {
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
  onExport: () => void;
}

export function ReportHeader({ showFilters, setShowFilters, onExport }: ReportHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl">
            <BarChart className="w-6 h-6" />
          </div>
          Reporting & Analytics
        </h1>
        <p className="text-zinc-500 max-w-2xl text-lg">
          Platform-wide aggregation of all active AI governance models, threshold bounds, and export options.
        </p>
      </div>
      <div className="mt-4 md:mt-0 flex gap-3 print:hidden">
        <Button 
          variant={showFilters ? "primary" : "outline"} 
          className="gap-2 shadow-sm border-zinc-200 dark:border-zinc-800 h-11 rounded-xl px-5 font-semibold"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4" /> Filter Views
        </Button>
        <Button 
          variant="primary" 
          className="gap-2 shadow-md h-11 rounded-xl px-5 font-bold"
          onClick={onExport}
        >
          <Download className="w-4 h-4" /> Export Master CSV
        </Button>
      </div>
    </div>
  );
}
