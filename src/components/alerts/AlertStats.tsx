'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Zap, AlertCircle, Clock } from 'lucide-react';

interface AlertStatsProps {
  totalAlerts: number;
  criticalAlerts: number;
  avgResolutionTime: string;
}

export function AlertStats({ totalAlerts, criticalAlerts, avgResolutionTime }: AlertStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card className="p-7 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 flex flex-col justify-center relative overflow-hidden group hover:border-rose-200 dark:hover:border-rose-900/50 transition-all duration-300">
        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-500">
          <Zap className="w-16 h-16 text-rose-500" />
        </div>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Total Triggered Alerts</p>
        <h3 className="text-4xl font-black text-zinc-900 dark:text-white tabular-nums">{totalAlerts}</h3>
      </Card>
      
      <Card className="p-7 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 flex flex-col justify-center relative overflow-hidden group hover:border-amber-200 dark:hover:border-amber-900/50 transition-all duration-300">
        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-500">
          <AlertCircle className="w-16 h-16 text-amber-500" />
        </div>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Critical Escalations</p>
        <h3 className="text-4xl font-black text-zinc-900 dark:text-white tabular-nums">
          {criticalAlerts}
        </h3>
      </Card>
      
      <Card className="p-7 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 flex flex-col justify-center relative overflow-hidden group hover:border-indigo-200 dark:hover:border-indigo-900/50 transition-all duration-300">
        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-500">
          <Clock className="w-16 h-16 text-indigo-500" />
        </div>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Avg. Resolution Time</p>
        <div className="flex items-end gap-2">
          <h3 className="text-4xl font-black text-zinc-900 dark:text-white tabular-nums">{avgResolutionTime}</h3>
          <span className="text-base text-zinc-500 mb-1.5 font-bold">hours</span>
        </div>
      </Card>
    </div>
  );
}
