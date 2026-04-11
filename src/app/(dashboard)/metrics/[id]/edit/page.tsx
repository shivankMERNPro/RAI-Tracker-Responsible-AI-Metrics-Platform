'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { MetricWizard } from '@/components/metrics/MetricWizard';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function EditMetricPage({ params }: { params: Promise<{ id: string }> }) {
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
        <p className="text-zinc-500 mb-6">The metric you're trying to edit doesn't exist.</p>
        <Button variant="primary" className="h-12 rounded-xl px-8 font-bold gap-2" onClick={() => router.push('/')}>
          <ArrowLeft className="w-4 h-4" /> Return to Library
        </Button>
      </div>
    );
  }

  return <MetricWizard initialData={metric} metricId={metric.id} />;
}
