'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { MetricDetailView } from '@/components/metrics/MetricDetailView';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Edit3, FileBarChart, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function MetricDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { getMetric, isLoading, deleteMetric } = useMetrics();
  
  const resolvedParams = React.use(params);
  const metric = getMetric(resolvedParams.id);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this metric? This action cannot be undone.')) {
      deleteMetric(resolvedParams.id);
      router.push('/');
    }
  };

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!metric) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Metric Not Found</h2>
        <p className="text-zinc-500 mb-6">The metric you're looking for doesn't exist or has been deleted.</p>
        <Button 
          variant="primary" 
          className="h-12 rounded-xl px-8 font-bold gap-2" 
          onClick={() => router.push('/')}
        >
          <ArrowLeft className="w-4 h-4" /> Return to Library
        </Button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      {/* Sticky Detail Header */}
      <div className="sticky -top-4 md:-top-8 z-30 bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md -mx-4 md:-mx-8 px-4 md:px-8 pt-2 pb-6 mb-8 transition-all border-b border-zinc-200 dark:border-zinc-800">
        <Button 
          variant="ghost" 
          onClick={() => router.back()} 
          className="gap-2 mb-4 -ml-4 text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold"
        >
          <ArrowLeft className="w-4 h-4 shadow-sm" />
          BACK
        </Button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="flex-1 w-full min-w-0">
            <div className="flex flex-wrap gap-2 items-center mb-3">
              <span className="px-2.5 py-1 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-200/50 dark:border-indigo-500/20">
                {metric.category}
              </span>
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                metric.status === 'active' 
                  ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-500/20' 
                  : 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200/50 dark:border-amber-500/20'
              }`}>
                {metric.status}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase leading-tight">
              {metric.name}
            </h1>
          </div>
          
          <div className="flex flex-row w-full md:w-auto gap-3 shrink-0">
            <Button 
              variant="outline" 
              className="flex-1 md:flex-none h-12 md:h-14 px-5 rounded-2xl font-black text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900/30 hover:bg-rose-50 dark:hover:bg-rose-500/10 shadow-sm transition-all active:scale-95 gap-2"
              onClick={handleDelete}
              title="Delete Metric"
            >
              <Trash2 className="w-5 h-5 opacity-70" />
            </Button>
            <Button 
              variant="outline" 
              className="flex-1 md:flex-none h-12 md:h-14 px-6 rounded-2xl font-black text-xs uppercase tracking-widest border-zinc-200 dark:border-zinc-800 shadow-sm transition-all active:scale-95 gap-2"
              onClick={() => router.push(`/metrics/${metric.id}/edit`)}
            >
              <Edit3 className="w-4 h-4 text-zinc-400" /> Edit
            </Button>
            <Button 
              variant="primary" 
              className="flex-1 md:flex-none h-12 md:h-14 px-8 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-600/20 transition-all active:scale-95 gap-2"
              onClick={() => router.push(`/metrics/${metric.id}/report`)}
            >
              <FileBarChart className="w-4 h-4" /> Report
            </Button>
          </div>
        </div>
      </div>
      
      <MetricDetailView metric={metric} hideHeader />
    </div>
  );
}
