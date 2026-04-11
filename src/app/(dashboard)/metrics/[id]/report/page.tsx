'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ArrowLeft, Download, FileText, AlertCircle, CheckCircle, TrendingUp, TrendingDown, Clock, ShieldAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/lib/utils';
import { ThresholdIndicator } from '@/components/metrics/ThresholdIndicator';

export default function MetricReportPage({ params }: { params: Promise<{ id: string }> }) {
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
        <Button onClick={() => router.push('/')}>Return to Library</Button>
      </div>
    );
  }

  // Pure mathematical mocks for visual reporting feel
  const currentVal = Math.random() * (metric.threshold.target * 1.5);
  const isHealthy = currentVal <= metric.threshold.target;
  const variance = ((currentVal - metric.threshold.target) / metric.threshold.target) * 100;
  
  // Fake chart data
  const chartData = Array.from({ length: 14 }).map((_, i) => ({
    day: `D-${14-i}`,
    val: metric.threshold.target * (0.8 + Math.random() * 0.4),
  }));

  const fakeAlerts = [
    { date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), type: 'Warning', desc: 'Approaching minimum threshold during peak traffic.' },
    { date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), type: 'Critical', desc: 'Variance alert triggered by Data pipeline lag.' },
  ];

  return (
    <div className="max-w-5xl mx-auto w-full pb-20 animate-in fade-in duration-500">
      <div className="flex justify-between items-start mb-8">
        <div>
          <Button 
            variant="ghost" 
            onClick={() => router.back()} 
            className="gap-2 mb-4 -ml-4 text-zinc-500 hover:text-zinc-900 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Metric
          </Button>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">Executive Report</h1>
          <p className="text-zinc-500">System generated analysis for: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{metric.name}</span></p>
        </div>
        <div className="flex gap-3 print:hidden">
          <Button 
            variant="outline" 
            className="gap-2 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800"
            onClick={() => {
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
            }}
          >
            <FileText className="w-4 h-4 text-zinc-400" /> Export CSV
          </Button>
          <Button 
            variant="primary" 
            className="gap-2 shadow-sm"
            onClick={() => window.print()}
          >
            <Download className="w-4 h-4" /> Download PDF
          </Button>
        </div>
      </div>

      {/* Hero Banner Insight */}
      <div className={`p-6 rounded-2xl mb-8 border ${isHealthy ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-500/20' : 'bg-rose-50 border-rose-200 dark:bg-rose-500/10 dark:border-rose-500/20'}`}>
        <div className="flex gap-4 items-start">
          <div className={`p-3 rounded-xl ${isHealthy ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400'}`}>
            {isHealthy ? <CheckCircle className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
          </div>
          <div>
            <h2 className={`font-bold text-lg mb-1 ${isHealthy ? 'text-emerald-900 dark:text-emerald-100' : 'text-rose-900 dark:text-rose-100'}`}>
              {isHealthy ? 'System performing within bounds' : 'High variance detected'}
            </h2>
            <p className={`text-sm leading-relaxed ${isHealthy ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
              The 14-day aggregated data for "{metric.name}" {isHealthy ? 'shows stable compliance.' : `indicates a deviation of ${variance.toFixed(1)}% from the target threshold. Escalation protocol (${metric.alertConfig.escalationPolicy}) may be active.`}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-center">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Current Aggregate</p>
          <div className="flex items-end gap-3 mb-2">
            <h3 className="text-4xl font-extrabold text-zinc-900 dark:text-white">{currentVal.toFixed(2)}</h3>
            <span className="text-lg text-zinc-500 mb-1">{metric.threshold.unit}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="w-4 h-4" /> 2.1% improvement WoW
          </div>
        </Card>
        
        <Card className="lg:col-span-2 p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4">14-Day Trend Velocity</p>
          <div className="h-24 flex items-end gap-1.5 w-full">
            {chartData.map((d, i) => {
              const h = (d.val / (metric.threshold.target * 1.5)) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col justify-end group">
                  <div 
                    className={`w-full rounded-t-sm transition-all duration-300 ${d.val > metric.threshold.target ? 'bg-rose-400 dark:bg-rose-500' : 'bg-indigo-300 dark:bg-indigo-500'} group-hover:brightness-110`}
                    style={{ height: `${Math.min(h, 100)}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between border-t border-zinc-100 dark:border-zinc-800 pt-2 mt-2">
            <span className="text-[10px] text-zinc-400">2 weeks ago</span>
            <span className="text-[10px] text-zinc-400">Today</span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
          <div className="mb-6 pb-4 border-b border-zinc-100 dark:border-zinc-800">
            <h3 className="font-bold text-zinc-900 dark:text-white">Threshold Indicator Snapshot</h3>
            <p className="text-xs text-zinc-500">Fixed bounds logic representation</p>
          </div>
          <div className="py-2">
            <ThresholdIndicator metric={metric} />
          </div>
          <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl mt-6">
            <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Configured Rules:</h4>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5">
              <li>• Hard Target: {metric.threshold.target}</li>
              <li>• Allowed Minimum: {metric.threshold.min}</li>
              <li>• Polling Frequency: {metric.frequency}</li>
            </ul>
          </div>
        </Card>

        <Card className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
          <div className="mb-6 pb-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-white">Recent Violations / Alerts</h3>
              <p className="text-xs text-zinc-500">Historical compliance logs</p>
            </div>
            <ShieldAlert className="w-5 h-5 text-rose-500" />
          </div>
          
          <div className="space-y-4">
            {fakeAlerts.map((alert, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="mt-1 flex-shrink-0">
                  <div className={`w-2 h-2 rounded-full ${alert.type === 'Critical' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                </div>
                <div>
                  <div className="flex gap-2 items-center mb-0.5">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${alert.type === 'Critical' ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'}`}>{alert.type}</span>
                    <span className="text-xs text-zinc-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDate(alert.date)}</span>
                  </div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-snug">{alert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

    </div>
  );
}
