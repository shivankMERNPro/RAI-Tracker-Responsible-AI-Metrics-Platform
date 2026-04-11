'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Clock, ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface Alert {
  id: string;
  metricId: string;
  metricName: string;
  severity: 'critical' | 'warning';
  message: string;
  timestamp: Date;
  escalation: string;
}

interface AlertIncidentLogProps {
  alerts: Alert[];
}

export function AlertIncidentLog({ alerts }: AlertIncidentLogProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-xl text-zinc-900 dark:text-zinc-50 tracking-tight">System Incident Log</h3>
        <Badge variant="secondary" className="px-3 py-1 text-xs">{alerts.length} Incidents</Badge>
      </div>
      
      <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm group/log">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="font-bold py-5 px-8 uppercase tracking-widest text-[10px]">Severity State</th>
                <th className="font-bold py-5 px-8 uppercase tracking-widest text-[10px]">Source Metric</th>
                <th className="font-bold py-5 px-8 uppercase tracking-widest text-[10px]">Violation Context</th>
                <th className="font-bold py-5 px-8 uppercase tracking-widest text-[10px]">Escalation</th>
                <th className="font-bold py-5 px-8 uppercase tracking-widest text-[10px]">Identified At</th>
                <th className="font-bold py-5 px-8 uppercase tracking-widest text-[10px] text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
              {alerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-zinc-50/80 dark:hover:bg-zinc-900/40 transition-all duration-200 group/row">
                  <td className="py-5 px-8">
                    <Badge variant={alert.severity === 'critical' ? 'danger' : 'warning'} className="gap-2 px-3 py-1 shadow-sm border-transparent animate-in slide-in-from-left-2">
                      <span className={`w-2 h-2 rounded-full ${alert.severity === 'critical' ? 'bg-white animate-pulse' : 'bg-amber-600'}`} />
                      <span className="font-bold uppercase tracking-wider text-[10px]">
                        {alert.severity === 'critical' ? 'P0 CRITICAL' : 'WARNING'}
                      </span>
                    </Badge>
                  </td>
                  <td className="py-5 px-8 font-extrabold text-zinc-900 dark:text-zinc-100">
                    {alert.metricName}
                  </td>
                  <td className="py-5 px-8 text-zinc-500 dark:text-zinc-400 max-w-xs truncate font-medium">
                    {alert.message}
                  </td>
                  <td className="py-5 px-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 font-bold text-zinc-600 dark:text-zinc-300 text-[11px] shadow-sm">
                      {alert.escalation}
                    </span>
                  </td>
                  <td className="py-5 px-8 text-zinc-500">
                    <div className="flex items-center gap-2.5 font-medium">
                      <Clock className="w-4 h-4 text-zinc-400" />
                      {formatDate(alert.timestamp)}
                    </div>
                  </td>
                  <td className="py-5 px-8 text-right">
                    <Link 
                      href={`/metrics/${alert.metricId}`} 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold text-xs hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-all transform hover:-translate-x-1"
                    >
                      Investigate <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
