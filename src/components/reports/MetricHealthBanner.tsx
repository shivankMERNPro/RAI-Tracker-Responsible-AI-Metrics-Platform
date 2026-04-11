'use client';

import * as React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { Metric } from '@/types/metric';

interface MetricHealthBannerProps {
  isHealthy: boolean;
  metric: Metric;
  variance: number;
}

export function MetricHealthBanner({ isHealthy, metric, variance }: MetricHealthBannerProps) {
  return (
    <div className={`p-8 rounded-[2rem] mb-10 border-2 shadow-sm animate-in zoom-in-95 duration-500 ${
      isHealthy 
        ? 'bg-emerald-50/50 border-emerald-200 dark:bg-emerald-500/5 dark:border-emerald-500/20' 
        : 'bg-rose-50/50 border-rose-200 dark:bg-rose-500/5 dark:border-rose-500/20'
    }`}>
      <div className="flex gap-6 items-start">
        <div className={`p-4 rounded-2xl shadow-inner ${
          isHealthy 
            ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' 
            : 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400'
        }`}>
          {isHealthy ? <CheckCircle className="w-8 h-8" strokeWidth={2.5} /> : <AlertCircle className="w-8 h-8" strokeWidth={2.5} />}
        </div>
        <div>
          <h2 className={`font-black text-2xl mb-2 ${
            isHealthy ? 'text-emerald-900 dark:text-emerald-50' : 'text-rose-900 dark:text-rose-50'
          }`}>
            {isHealthy ? 'System performing within bounds' : 'High variance detected'}
          </h2>
          <p className={`text-base leading-relaxed font-medium max-w-3xl ${
            isHealthy ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
          }`}>
            The 14-day aggregated data analysis for "{metric.name}" {isHealthy 
              ? 'shows stable compliance and healthy threshold adherence.' 
              : `indicates a significant deviation of ${variance.toFixed(1)}% from the target threshold. Escalation protocol (${metric.alertConfig.escalationPolicy}) has been initiated.`
            }
          </p>
        </div>
      </div>
    </div>
  );
}
