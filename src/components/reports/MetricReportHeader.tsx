'use client';

import * as React from 'react';
import { ArrowLeft, FileText, Download, ShieldCheck } from 'lucide-react';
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
    <div className="flex flex-col lg:flex-row justify-between items-start mb-8 md:mb-12 gap-6 px-2 sm:px-0">
      <div className="flex-1 w-full">
        <button 
          onClick={() => router.back()} 
          className="group flex items-center gap-2 mb-6 text-zinc-500 hover:text-indigo-600 transition-all font-bold text-sm"
          aria-label="Go back to the metrics registry"
        >
          <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/10 transition-colors">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          </div>
          Registry Index
        </button>
        <div className="flex items-center gap-3 mb-2">
           <div className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-1.5 border border-emerald-100 dark:border-emerald-500/10">
             <ShieldCheck className="w-3 h-3" /> Certified Report
           </div>
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white mb-2 tracking-tighter uppercase leading-none">
          Deep <span className="text-indigo-600 dark:text-indigo-400">Analysis</span>
        </h1>
        <p className="text-zinc-500 font-medium text-base md:text-lg">
          Governing: <span className="font-bold text-zinc-900 dark:text-zinc-100">{metric.name}</span>
        </p>
      </div>

      <div className="flex w-full lg:w-auto gap-2 md:gap-3 print:hidden">
        <Button 
          variant="outline" 
          className="flex-1 lg:flex-none gap-2 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 h-12 md:h-14 rounded-2xl px-5 font-black text-xs uppercase tracking-widest shadow-sm hover:shadow-md transition-all active:scale-95"
          onClick={onExportCSV}
          aria-label="Export report data as CSV"
        >
          <FileText className="w-4 h-4 text-zinc-400" /> Export CSV
        </Button>
        <Button 
          variant="primary" 
          className="flex-1 lg:flex-none gap-2 h-12 md:h-14 rounded-2xl px-6 md:px-8 font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-600/20 active:scale-95"
          onClick={() => window.print()}
          aria-label="Download the full report analysis as a PDF"
        >
          <Download className="w-4 h-4" /> Finalize PDF
        </Button>
      </div>
    </div>
  );
}
