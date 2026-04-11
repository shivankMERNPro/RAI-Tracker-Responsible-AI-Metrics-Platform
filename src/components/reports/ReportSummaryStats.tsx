'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Database, TrendingUp } from 'lucide-react';

interface ReportSummaryStatsProps {
  totalMetrics: number;
  activeTrackers: number;
}

export function ReportSummaryStats({ totalMetrics, activeTrackers }: ReportSummaryStatsProps) {
  return (
    <>
      <Card className="p-7 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group hover:border-blue-200 dark:hover:border-blue-900/50 transition-all">
        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
          <Database className="w-16 h-16 text-zinc-900 dark:text-white" />
        </div>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Total Metrics</p>
        <h3 className="text-4xl font-black text-zinc-900 dark:text-white tabular-nums">{totalMetrics}</h3>
      </Card>
      
      <Card className="p-7 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden text-emerald-600 dark:text-emerald-400 group hover:border-emerald-200 dark:hover:border-emerald-900/50 transition-all">
        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
          <TrendingUp className="w-16 h-16" />
        </div>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Active Trackers</p>
        <h3 className="text-4xl font-black tabular-nums">{activeTrackers}</h3>
      </Card>
    </>
  );
}
