'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { MetricReportHeader } from '@/components/reports/MetricReportHeader';
import { MetricHealthBanner } from '@/components/reports/MetricHealthBanner';
import { MetricReportTrends } from '@/components/reports/MetricReportTrends';
import { MetricReportDetails } from '@/components/reports/MetricReportDetails';

export default function MetricReportPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { getMetric, isLoading } = useMetrics();
  
  const resolvedParams = React.use(params);
  const metric = getMetric(resolvedParams.id);

  if (isLoading) {
    return (
      <div className="h-[70vh] flex items-center justify-center">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
          </div>
        </div>
      </div>
    );
  }

  if (!metric) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center px-6">
        <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-3xl mb-6 flex items-center justify-center">
          <span className="text-4xl">🔎</span>
        </div>
        <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-2 tracking-tight">Report Missing</h2>
        <p className="text-zinc-500 mb-8 max-w-sm">The specific metric analysis you are looking for does not exist in our active tracking registry.</p>
        <Button variant="primary" className="h-12 rounded-xl px-8 font-bold gap-2" onClick={() => router.push('/')}>
          <ArrowLeft className="w-4 h-4" /> Return to Library
        </Button>
      </div>
    );
  }

  // Pure mathematical mocks for reporting
  const currentVal = Math.random() * (metric.threshold.target * 1.5);
  const isHealthy = currentVal <= metric.threshold.target;
  const variance = ((currentVal - metric.threshold.target) / metric.threshold.target) * 100;
  
  const chartData = Array.from({ length: 14 }).map((_, i) => ({
    day: `D-${14-i}`,
    val: metric.threshold.target * (0.8 + Math.random() * 0.4),
  }));

  const handleExportCSV = () => {
    const headers = ['Metric ID', 'Name', 'Category', 'Status', 'Owner', 'DataSource', 'Target Threshold', 'Minimum Threshold', 'Current Variance', 'Is Healthy'];
    const row = [
      metric.id,
      `"${metric.name}"`,
      metric.category,
      metric.status,
      `"${metric.owner}"`,
      metric.dataSource,
      metric.threshold.target,
      metric.threshold.min,
      `${variance.toFixed(2)}%`,
      isHealthy ? 'Yes' : 'No'
    ];
    const csvContent = headers.join(',') + '\n' + row.join(',');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${metric.name.replace(/\s+/g, '_').toLowerCase()}_report.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full pb-24 animate-in fade-in duration-700">
      <div className="sticky -top-4 md:-top-8 z-30 bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md -mx-4 md:-mx-8 px-4 md:px-8 pt-2 pb-6 mb-8 transition-all border-b border-zinc-200 dark:border-zinc-800">
        <MetricReportHeader metric={metric} onExportCSV={handleExportCSV} />
      </div>

      <MetricHealthBanner isHealthy={isHealthy} metric={metric} variance={variance} />

      <MetricReportTrends 
        currentVal={currentVal} 
        metric={metric} 
        chartData={chartData} 
      />

      <MetricReportDetails metric={metric} />
    </div>
  );
}
