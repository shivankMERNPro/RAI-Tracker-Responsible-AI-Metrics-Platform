'use client';

import * as React from 'react';
import { ArrowLeft, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { Metric } from '@/types/metric';

interface MetricReportHeaderProps {
  metric: Metric;
  onExportCSV: () => void;
}

export function MetricReportHeader({ metric, onExportCSV }: MetricReportHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
      <div>
        <Button 
          variant="ghost" 
          onClick={() => router.back()} 
          className="gap-2 mb-4 -ml-4 text-zinc-500 hover:text-indigo-600 font-bold transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Metrics
        </Button>
        <h1 className="text-4xl font-black text-zinc-900 dark:text-white mb-2 tracking-tight">Executive Report</h1>
        <p className="text-zinc-500 font-medium text-lg">
          System generated analysis for: <span className="font-bold text-indigo-600 dark:text-indigo-400">{metric.name}</span>
        </p>
      </div>
      <div className="flex gap-3 print:hidden">
        <Button 
          variant="outline" 
          className="gap-2 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 h-12 rounded-xl px-5 font-bold shadow-sm"
          onClick={onExportCSV}
        >
          <FileText className="w-4 h-4 text-zinc-400" /> Export CSV
        </Button>
        <Button 
          variant="primary" 
          className="gap-2 shadow-md h-12 rounded-xl px-6 font-black"
          onClick={() => window.print()}
        >
          <Download className="w-4 h-4" /> Download PDF
        </Button>
      </div>
    </div>
  );
}
