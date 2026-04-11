'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FileText, ArrowRight } from 'lucide-react';
import { ThresholdIndicator } from '@/components/metrics/ThresholdIndicator';
import { Metric } from '@/types/metric';

interface ReportMetricGridProps {
  metrics: Metric[];
}

export function ReportMetricGrid({ metrics }: ReportMetricGridProps) {
  if (metrics.length === 0) {
    return (
      <div className="text-center py-24 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] border-dashed animate-in fade-in zoom-in-95">
        <FileText className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
        <h3 className="text-zinc-500 font-bold text-xl">No metrics identified.</h3>
        <p className="text-zinc-400 text-sm">Adjust your filters to see historical reporting data.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
         <h3 className="font-bold text-xl text-zinc-900 dark:text-white tracking-tight">Metric Insight Overview</h3>
         <Badge variant="secondary" className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider">{metrics.length} Tracks</Badge>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {metrics.map((m) => (
          <Card key={m.id} className="p-7 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 transition-all hover:shadow-xl hover:border-indigo-200 dark:hover:border-indigo-500/50 flex flex-col gap-5 group">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-black text-zinc-900 dark:text-zinc-50 tracking-tight text-xl leading-tight mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {m.name}
                </h4>
                <p className="text-xs font-medium text-zinc-500 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-zinc-300" /> Owner: {m.owner}
                </p>
              </div>
              <Badge variant={m.status === 'active' ? 'success' : 'default'} className="uppercase tracking-widest text-[9px] px-2.5 py-1 font-black shadow-sm">
                {m.status}
              </Badge>
            </div>
            
            <div className="py-2">
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                Threshold Bounds Tracking <span className="text-[9px] lowercase font-medium opacity-60">({m.threshold.unit})</span>
              </p>
              <div className="px-1">
                <ThresholdIndicator metric={m} />
              </div>
            </div>

            <div className="mt-auto pt-5 flex justify-between items-center border-t border-zinc-100 dark:border-zinc-800/50">
              <div className="flex gap-2">
                 <Badge variant="secondary" className="text-[10px] font-bold bg-zinc-100 dark:bg-zinc-800/50">{m.category}</Badge>
                 {m.aiSystemTypes?.slice(0,1).map(type => (
                   <Badge key={type} variant="secondary" className="text-[10px] font-bold bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 border-transparent">{type}</Badge>
                 ))}
              </div>
              <Link href={`/metrics/${m.id}/report`}>
                 <Button variant="ghost" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-bold gap-2 px-4 py-2 h-auto text-xs rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all">
                    View Detailed Report <ArrowRight className="w-3.5 h-3.5" />
                 </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
