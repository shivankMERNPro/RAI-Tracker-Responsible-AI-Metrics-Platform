'use client';

import * as React from 'react';
import { CheckCircle, AlertCircle, ShieldAlert } from 'lucide-react';
import { Metric } from '@/types/metric';

interface MetricHealthBannerProps {
  isHealthy: boolean;
  metric: Metric;
  variance: number;
}

export function MetricHealthBanner({ isHealthy, metric, variance }: MetricHealthBannerProps) {
  return (
    <div className={`p-6 md:p-10 rounded-[2.5rem] mb-8 md:mb-12 border-2 shadow-sm animate-in zoom-in-95 duration-500 overflow-hidden relative ${
      isHealthy 
        ? 'bg-emerald-50/50 border-emerald-100 dark:bg-emerald-500/5 dark:border-emerald-500/20' 
        : 'bg-rose-50/50 border-rose-100 dark:bg-rose-500/5 dark:border-rose-500/20'
    }`}>
      {/* Background Accent */}
      <div className={`absolute -right-8 -bottom-8 opacity-[0.03] scale-150 rotate-12 pointer-events-none ${
        isHealthy ? 'text-emerald-500' : 'text-rose-500'
      }`}>
        {isHealthy ? <CheckCircle className="w-48 h-48" /> : <ShieldAlert className="w-48 h-48" />}
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start relative z-10">
        <div className={`p-4 rounded-[1.25rem] shadow-lg shrink-0 ${
          isHealthy 
            ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
            : 'bg-rose-500 text-white shadow-rose-500/20'
        }`}>
          {isHealthy ? <CheckCircle className="w-8 h-8 md:w-10 md:h-10" strokeWidth={3} /> : <AlertCircle className="w-8 h-8 md:w-10 md:h-10" strokeWidth={3} />}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-2 h-2 rounded-full ${isHealthy ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500 animate-bounce'}`} />
            <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${
              isHealthy ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
            }`}>
              {isHealthy ? 'Stability Verified' : 'Critical Deviation'}
            </p>
          </div>
          <h2 className={`font-black text-2xl md:text-3xl mb-3 tracking-tighter uppercase leading-none ${
            isHealthy ? 'text-zinc-900 dark:text-emerald-50' : 'text-zinc-900 dark:text-rose-50'
          }`}>
            {isHealthy ? 'System operating at optimal bounds' : 'Threshold breach detected'}
          </h2>
          <p className={`text-sm md:text-lg leading-relaxed font-black/60 max-w-3xl ${
            isHealthy ? 'text-emerald-700/80 dark:text-emerald-300' : 'text-rose-700/80 dark:text-rose-300'
          }`}>
            The historical trajectory analysis for "{metric.name}" {isHealthy 
              ? 'confirms perfect alignment with governance protocols.' 
              : `shows a high-risk variance of ${variance.toFixed(1)}%. Escalation policy [${metric.alertConfig.escalationPolicy}] has been locked and prioritized.`
            }
          </p>
        </div>
      </div>
    </div>
  );
}
