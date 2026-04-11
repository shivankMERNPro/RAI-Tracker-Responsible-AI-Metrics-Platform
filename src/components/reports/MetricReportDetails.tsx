'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Clock, ShieldAlert } from 'lucide-react';
import { ThresholdIndicator } from '@/components/metrics/ThresholdIndicator';
import { formatDate } from '@/lib/utils';
import { Metric } from '@/types/metric';

interface MetricReportDetailsProps {
  metric: Metric;
}

export function MetricReportDetails({ metric }: MetricReportDetailsProps) {
  const fakeAlerts = [
    { date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), type: 'Warning', desc: 'Approaching minimum threshold during peak traffic.' },
    { date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), type: 'Critical', desc: 'Variance alert triggered by Data pipeline lag.' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card className="p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 rounded-3xl animate-in slide-in-from-bottom duration-500">
        <div className="mb-8 pb-4 border-b border-zinc-100 dark:border-zinc-800">
          <h3 className="font-extrabold text-xl text-zinc-900 dark:text-white tracking-tight">Threshold Snapshots</h3>
          <p className="text-sm text-zinc-500 font-medium">Fixed bounds logic representation</p>
        </div>
        <div className="py-2">
          <ThresholdIndicator metric={metric} />
        </div>
        <div className="bg-zinc-50 dark:bg-zinc-900/50 p-5 rounded-2xl mt-8 border border-zinc-100 dark:border-zinc-800/50">
          <h4 className="text-[10px] font-black text-zinc-900 dark:text-zinc-100 mb-3 uppercase tracking-widest">Active Governing Rules:</h4>
          <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-3 font-medium">
            <li className="flex justify-between items-center bg-white dark:bg-zinc-900 p-2.5 rounded-xl px-4 shadow-sm">
              <span>Hard Compliance Target</span>
              <span className="font-black text-zinc-900 dark:text-white">{metric.threshold.target}</span>
            </li>
            <li className="flex justify-between items-center bg-white dark:bg-zinc-900 p-2.5 rounded-xl px-4 shadow-sm">
              <span>Lower Integrity Bound</span>
              <span className="font-black text-zinc-900 dark:text-white">{metric.threshold.min}</span>
            </li>
            <li className="flex justify-between items-center bg-white dark:bg-zinc-900 p-2.5 rounded-xl px-4 shadow-sm">
              <span>Polling Frequency</span>
              <span className="font-black text-zinc-900 dark:text-white uppercase text-xs">{metric.frequency}</span>
            </li>
          </ul>
        </div>
      </Card>

      <Card className="p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 rounded-3xl animate-in slide-in-from-bottom duration-500 delay-100">
        <div className="mb-8 pb-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
          <div>
            <h3 className="font-extrabold text-xl text-zinc-900 dark:text-white tracking-tight">Recent Violations</h3>
            <p className="text-sm text-zinc-500 font-medium">Historical compliance audit logs</p>
          </div>
          <div className="p-2 bg-rose-50 dark:bg-rose-500/10 rounded-xl">
            <ShieldAlert className="w-6 h-6 text-rose-500" />
          </div>
        </div>
        
        <div className="space-y-6">
          {fakeAlerts.map((alert, i) => (
            <div key={i} className="flex gap-4 items-start group">
              <div className="mt-1.5 flex-shrink-0">
                <div className={`w-3 h-3 rounded-full shadow-sm ${alert.type === 'Critical' ? 'bg-rose-500 animate-pulse' : 'bg-amber-500'}`} />
              </div>
              <div className="flex-1">
                <div className="flex gap-3 items-center mb-1.5">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${
                    alert.type === 'Critical' 
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400' 
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
                  }`}>
                    {alert.type}
                  </span>
                  <span className="text-xs text-zinc-400 font-bold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {formatDate(alert.date)}
                  </span>
                </div>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-snug font-semibold">{alert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
