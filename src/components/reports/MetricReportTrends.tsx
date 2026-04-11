'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { TrendingUp } from 'lucide-react';
import { Metric } from '@/types/metric';

interface MetricReportTrendsProps {
  currentVal: number;
  metric: Metric;
  chartData: { day: string, val: number }[];
}

export function MetricReportTrends({ currentVal, metric, chartData }: MetricReportTrendsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <Card className="p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-center animate-in slide-in-from-left duration-500">
        <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">Current Aggregate Score</p>
        <div className="flex items-end gap-3 mb-4">
          <h3 className="text-5xl font-black text-zinc-900 dark:text-white tabular-nums tracking-tighter">{currentVal.toFixed(2)}</h3>
          <span className="text-xl text-zinc-500 mb-2 font-bold">{metric.threshold.unit}</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 w-fit px-3 py-1 rounded-full">
          <TrendingUp className="w-4 h-4" /> 2.1% improvement WoW
        </div>
      </Card>
      
      <Card className="lg:col-span-2 p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm animate-in slide-in-from-right duration-500">
        <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-6">14-Day Trend Velocity Analysis</p>
        <div className="h-32 flex items-end gap-2 w-full">
          {chartData.map((d, i) => {
            const h = (d.val / (metric.threshold.target * 1.5)) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col justify-end group cursor-help">
                <div 
                  className={`w-full rounded-t-lg transition-all duration-500 ease-out delay-[${i * 50}ms] shadow-sm ${
                    d.val > metric.threshold.target ? 'bg-rose-400 dark:bg-rose-500' : 'bg-indigo-400 dark:bg-indigo-500'
                  } group-hover:brightness-125 group-hover:scale-y-105`}
                  style={{ height: `${Math.min(Math.max(h, 5), 100)}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex justify-between border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-4">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Baseline (Past 14d)</span>
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Current Active Real-time</span>
        </div>
      </Card>
    </div>
  );
}
