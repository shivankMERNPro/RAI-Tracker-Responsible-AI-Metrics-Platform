'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Database, TrendingUp, Sparkles, Activity } from 'lucide-react';

interface ReportSummaryStatsProps {
  totalMetrics: number;
  activeTrackers: number;
}

export function ReportSummaryStats({ totalMetrics, activeTrackers }: ReportSummaryStatsProps) {
  return (
    <>
      <Card className="p-6 md:p-8 bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm relative overflow-hidden group hover:border-indigo-200 dark:hover:border-indigo-500/50 transition-all rounded-[2rem]">
        <div className="absolute -top-2 -right-2 p-6 opacity-5 group-hover:scale-110 transition-transform group-hover:rotate-12">
          <Database className="w-20 h-20 text-indigo-600 dark:text-white" />
        </div>
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Total Registry</p>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white tabular-nums tracking-tighter">
              {totalMetrics}
            </h3>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-tight">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Fully Indexed
          </div>
        </div>
      </Card>
      
      <Card className="p-6 md:p-8 bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm relative overflow-hidden group hover:border-emerald-200 dark:hover:border-emerald-500/50 transition-all rounded-[2rem]">
        <div className="absolute -top-2 -right-2 p-6 opacity-5 group-hover:scale-110 transition-transform -group-hover:rotate-12">
          <Activity className="w-20 h-20 text-emerald-600 dark:text-white" />
        </div>
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Live Monitoring</p>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-emerald-600 dark:text-emerald-400 tabular-nums tracking-tighter">
              {activeTrackers}
            </h3>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-tight">
             Real-time streaming enabled
          </div>
        </div>
      </Card>
    </>
  );
}
