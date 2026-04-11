'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { MetricDetailView } from '@/components/metrics/MetricDetailView';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function MetricDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { getMetric, isLoading } = useMetrics();
  
  const resolvedParams = React.use(params);
  const metric = getMetric(resolvedParams.id);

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
        <Button onClick={() => router.push('/')}>Return to Library</Button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <Button 
        variant="ghost" 
        onClick={() => router.back()} 
        className="gap-2 mb-6 -ml-4 text-zinc-500 hover:text-zinc-900"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Button>
      
      <MetricDetailView metric={metric} />
    </div>
  );
}
