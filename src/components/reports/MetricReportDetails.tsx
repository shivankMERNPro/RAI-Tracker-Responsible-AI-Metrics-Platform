'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Clock, ShieldAlert, Target, Info, Activity, History, Download } from 'lucide-react';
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
      <Card className="p-6 md:p-10 bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm animate-in slide-in-from-bottom duration-500 rounded-[2.5rem]">
        <div className="mb-8 pb-6 border-b border-zinc-100 dark:border-zinc-800">
           <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl">
              <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h3 className="font-black text-xl text-zinc-900 dark:text-white tracking-tighter uppercase">Threshold Registry</h3>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Fixed Governance Snapshots</p>
            </div>
          </div>
        </div>
        <div className="py-4">
          <ThresholdIndicator metric={metric} />
        </div>
        <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-[2rem] mt-8 border border-zinc-100 dark:border-zinc-800/50">
          <h4 className="text-[10px] font-black text-zinc-500 mb-4 uppercase tracking-[0.2em]">Active Policy Rules</h4>
          <ul className="text-sm text-zinc-600 dark:text-zinc-400 space-y-4 font-bold">
            <li className="flex justify-between items-center bg-white dark:bg-zinc-900 p-3 rounded-2xl px-5 shadow-sm border border-zinc-100 dark:border-zinc-800">
              <span className="flex items-center gap-2 text-xs">Target Bound</span>
              <span className="text-base font-black text-zinc-900 dark:text-white">{metric.threshold.target}</span>
            </li>
            <li className="flex justify-between items-center bg-white dark:bg-zinc-900 p-3 rounded-2xl px-5 shadow-sm border border-zinc-100 dark:border-zinc-800">
              <span className="flex items-center gap-2 text-xs">Safe Bound</span>
              <span className="text-base font-black text-zinc-900 dark:text-white">{metric.threshold.min}</span>
            </li>
            <li className="flex justify-between items-center bg-white dark:bg-zinc-900 p-3 rounded-2xl px-5 shadow-sm border border-zinc-100 dark:border-zinc-800">
              <span className="flex items-center gap-2 text-xs">Telemetry Lag</span>
              <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{metric.frequency}</span>
            </li>
          </ul>
        </div>
      </Card>

      <Card className="p-6 md:p-10 bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm animate-in slide-in-from-bottom duration-500 delay-100 rounded-[2.5rem]">
        <div className="mb-8 pb-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-50 dark:bg-rose-500/10 rounded-xl">
              <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </div>
            <div>
              <h3 className="font-black text-xl text-zinc-900 dark:text-white tracking-tighter uppercase">Violation Logs</h3>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Real-time Accountability Audit</p>
            </div>
          </div>
          <div className="hidden sm:block">
             <Badge variant="outline" className="border-rose-100 dark:border-rose-500/20 text-rose-600 text-[10px] font-black uppercase tracking-widest">{fakeAlerts.length} Critical Events</Badge>
          </div>
        </div>
        
        <div className="space-y-6">
          {fakeAlerts.map((alert, i) => (
            <div key={i} className="flex gap-4 items-start group relative">
              <div className="mt-1.5 flex-shrink-0 z-10">
                <div className={`w-3.5 h-3.5 rounded-full border-2 border-white dark:border-zinc-950 shadow-md ${alert.type === 'Critical' ? 'bg-rose-500 animate-pulse ring-4 ring-rose-500/20' : 'bg-amber-500 ring-4 ring-amber-500/20'}`} />
              </div>
              {i < fakeAlerts.length - 1 && <div className="absolute left-[7px] top-6 bottom-[-24px] w-0.5 bg-zinc-100 dark:bg-zinc-800" />}
              <div className="flex-1 bg-zinc-50/50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-100/50 dark:border-zinc-800/50 group-hover:border-rose-200 dark:group-hover:border-rose-500/20 transition-all">
                <div className="flex flex-wrap gap-x-4 gap-y-2 items-center mb-2">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg ${
                    alert.type === 'Critical' 
                      ? 'bg-rose-500 text-white' 
                      : 'bg-amber-500 text-white'
                  }`}>
                    {alert.type}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-bold flex items-center gap-1.5 uppercase tracking-widest">
                    <Clock className="w-3.5 h-3.5" /> {formatDate(alert.date)}
                  </span>
                </div>
                <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-snug font-bold">{alert.desc}</p>
              </div>
            </div>
          ))}

          <Button variant="ghost" className="w-full mt-4 h-12 rounded-xl text-zinc-400 hover:text-indigo-600 font-black text-xs uppercase tracking-[0.2em] transition-all gap-2">
            <History className="w-4 h-4" /> Full Audit History Index →
          </Button>
        </div>
      </Card>
    </div>
  );
}
