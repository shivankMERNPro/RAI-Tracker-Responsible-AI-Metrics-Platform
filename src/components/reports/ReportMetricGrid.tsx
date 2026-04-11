'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FileText, ArrowRight, User, MousePointer2 } from 'lucide-react';
import { ThresholdIndicator } from '@/components/metrics/ThresholdIndicator';
import { Metric } from '@/types/metric';

interface ReportMetricGridProps {
  metrics: Metric[];
}

export function ReportMetricGrid({ metrics }: ReportMetricGridProps) {
  if (metrics.length === 0) {
    return (
      <div className="text-center py-24 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] border-dashed animate-in fade-in zoom-in-95">
        <div className="w-16 h-16 bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <FileText className="w-8 h-8 text-zinc-300 dark:text-zinc-600" />
        </div>
        <h3 className="text-zinc-400 font-bold text-xl tracking-tight">No metrics identified</h3>
        <p className="text-zinc-500 text-sm font-medium mt-1">Adjust your filters to see historical reporting data.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center px-2 sm:px-0">
         <h3 className="font-black text-xl text-zinc-900 dark:text-white tracking-tighter uppercase">Metric Index</h3>
         <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
           <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{metrics.length} Tracks Locked</p>
         </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {metrics.map((m) => (
          <Card key={m.id} className="p-6 md:p-8 bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:border-indigo-200 dark:hover:border-indigo-500/30 flex flex-col gap-6 group rounded-[2.5rem]">
            <div className="flex justify-between items-start gap-4">
              <div className="min-w-0 flex-1">
                <h4 className="font-black text-zinc-900 dark:text-zinc-50 tracking-tighter text-xl leading-tight mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                  {m.name}
                </h4>
                <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  <User className="w-3 h-3" />
                  <span className="truncate">{m.owner}</span>
                </div>
              </div>
              <Badge variant={m.status === 'active' ? 'success' : 'default'} className="uppercase tracking-widest text-[9px] px-3 py-1.5 font-black border-none shadow-sm shrink-0">
                {m.status}
              </Badge>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                <span>Performance Bounds</span>
                <span>{m.threshold.unit}</span>
              </div>
              <div className="px-1 py-4 bg-zinc-50/50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-100/50 dark:border-zinc-800/50">
                <ThresholdIndicator metric={m} />
              </div>
            </div>

            <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border-t border-zinc-100 dark:border-zinc-800/50">
              <div className="flex flex-wrap gap-2">
                 <Badge variant="secondary" className="text-[10px] font-black bg-zinc-100 dark:bg-zinc-800/50 uppercase tracking-tight">{m.category}</Badge>
                 {m.aiSystemTypes?.slice(0,1).map(type => (
                   <div key={type} className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-lg uppercase tracking-tight">
                    {type}
                   </div>
                 ))}
              </div>
              <Link href={`/metrics/${m.id}/report`} className="w-full sm:w-auto">
                 <Button variant="ghost" className="w-full sm:w-auto text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-black gap-2 px-6 py-3 h-auto text-[10px] uppercase tracking-widest rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all border border-transparent hover:border-indigo-100">
                    Detailed Analytics <ArrowRight className="w-3.5 h-3.5" />
                 </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
