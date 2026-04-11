'use client';

import * as React from 'react';
import { Metric } from '@/types/metric';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ThresholdIndicator } from './ThresholdIndicator';
import { formatDate } from '@/lib/utils';
import { Calendar, User, Database, Activity, AlertTriangle, ShieldCheck, Mail, Zap, Edit3, FileBarChart, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Label } from '../ui/Label';
import { useRouter } from 'next/navigation';
import { useMetrics } from '@/hooks/useMetrics';

export function MetricDetailView({ metric, hideHeader = false }: { metric: Metric, hideHeader?: boolean }) {
  const router = useRouter();
  const { deleteMetric } = useMetrics();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this metric? This action cannot be undone.')) {
      deleteMetric(metric.id);
      router.push('/');
    }
  };
  return (
    <div className="w-full space-y-6 px-4 md:px-0">
      {/* Header with Title and Actions - Hidden if provided from parent */}
      {!hideHeader && (
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="flex-1 w-full min-w-0">
          <div className="flex flex-wrap gap-2 items-center mb-4">
            <Badge variant="primary" className="text-xs px-2.5 py-1 font-bold">{metric.category}</Badge>
            <Badge variant={metric.status === 'active' ? 'success' : metric.status === 'draft' ? 'warning' : 'default'} className="text-xs px-2.5 py-1 font-bold capitalize border-none">
              {metric.status}
            </Badge>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white tracking-tighter mb-3 leading-tight truncate">
            {metric.name}
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-3xl text-base md:text-lg font-medium leading-relaxed">
            {metric.description || 'No description provided.'}
          </p>
        </div>
        <div className="flex flex-row md:flex-row w-full md:w-auto gap-3 shrink-0">
          <Button 
            variant="outline" 
            className="flex-1 md:flex-none h-11 px-4 lg:px-5 rounded-xl font-bold gap-2 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900/30 hover:bg-rose-50 dark:hover:bg-rose-500/10"
            onClick={handleDelete}
            title="Delete Metric"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
          <Button 
            variant="outline" 
            className="flex-1 md:flex-none h-11 px-6 rounded-xl font-bold gap-2"
            onClick={() => router.push(`/metrics/${metric.id}/edit`)}
          >
            <Edit3 className="w-4 h-4" />
            <span className="hidden sm:inline">Edit Metric</span>
            <span className="sm:hidden">Edit</span>
          </Button>
          <Button 
            variant="primary" 
            className="flex-1 md:flex-none h-11 px-6 rounded-xl font-black shadow-lg shadow-indigo-500/10 gap-2"
            onClick={() => router.push(`/metrics/${metric.id}/report`)}
          >
            <FileBarChart className="w-4 h-4" />
            <span className="hidden sm:inline">Generate Report</span>
            <span className="sm:hidden">Report</span>
          </Button>
        </div>
      </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-[2rem] border-zinc-200 dark:border-zinc-800">
            <CardHeader className="p-6 md:p-8 pb-4">
              <CardTitle className="flex items-center gap-3 text-xl font-black tracking-tight">
                <Activity className="w-6 h-6 text-indigo-500" />
                Performance Tracking
              </CardTitle>
              <CardDescription className="font-medium">Current metric performance against defined thresholds</CardDescription>
            </CardHeader>
            <CardContent className="p-6 md:p-8 pt-0">
              <div className="p-5 bg-zinc-50 dark:bg-sky-500/5 rounded-[1.5rem] mb-8 border border-zinc-100 dark:border-sky-500/10">
                <ThresholdIndicator metric={metric} />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Target', value: metric.threshold.target },
                  { label: 'Minimum', value: metric.threshold.min },
                  { label: 'Unit', value: metric.threshold.unit },
                  { label: 'Frequency', value: metric.frequency },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/50 rounded-2xl p-4 shadow-sm group hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-all">
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5">{item.label}</p>
                    <p className="text-lg md:text-xl font-black text-zinc-900 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors uppercase">{item.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <CardHeader className="p-6 md:p-8 pb-4">
              <CardTitle className="flex items-center gap-3 text-xl font-black tracking-tight">
                <ShieldCheck className="w-6 h-6 text-emerald-500" />
                AI Systems & Sources
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 md:p-8 pt-0">
              <div className="space-y-8">
                <div>
                  <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2 mb-4">
                    <Database className="w-4 h-4" /> Principal Data Source
                  </h4>
                  <div className="bg-zinc-50 dark:bg-zinc-900 px-5 py-4 rounded-xl text-sm font-bold border border-zinc-100 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200">
                    {metric.dataSource}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-4">Applied AI System Architectures</h4>
                  <div className="flex flex-wrap gap-2.5">
                    {metric.aiSystemTypes?.map(type => (
                      <Badge key={type} variant="secondary" className="px-4 py-1.5 text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 border-none rounded-lg">
                        {type}
                      </Badge>
                    ))}
                    {(!metric.aiSystemTypes || metric.aiSystemTypes.length === 0) && (
                      <p className="text-sm text-zinc-500 font-medium">No architecture types specified</p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-[2rem] border-zinc-200 dark:border-zinc-800">
            <CardHeader className="p-6 pb-4">
              <CardTitle className="flex items-center gap-3 text-xl font-black tracking-tight">
                <AlertTriangle className="w-6 h-6 text-rose-500" />
                Alert Logic
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-6">
              <div>
                <Label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-3 block">Trigger Conditions</Label>
                <ul className="space-y-3">
                  {metric.alertConfig.conditions.map(cond => (
                    <li key={cond} className="text-sm font-bold text-zinc-700 dark:text-zinc-300 flex items-start gap-3 bg-zinc-50 dark:bg-zinc-900 p-3 rounded-xl border border-zinc-100 dark:border-zinc-800">
                      <Zap className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <Label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-3 block">Escalation Protocol</Label>
                <Badge variant={metric.alertConfig.escalationPolicy === 'Block deployment' ? 'danger' : 'warning'} className="w-full justify-center py-2.5 text-xs font-black uppercase tracking-widest rounded-xl">
                  {metric.alertConfig.escalationPolicy}
                </Badge>
              </div>

              <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <Label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-3 block">Notification Routing</Label>
                <div className="space-y-3">
                  {metric.alertConfig.recipients.map(email => (
                    <div key={email} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-50/50 dark:bg-indigo-500/5 text-sm font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/10">
                      <Mail className="w-4 h-4 text-indigo-400" />
                      <span className="truncate">{email}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-zinc-200 dark:border-zinc-800 bg-zinc-50/30 dark:bg-zinc-900/10">
            <CardHeader className="p-6 pb-2">
              <CardTitle className="text-xs font-black text-zinc-400 uppercase tracking-widest">Metadata Registry</CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-2">
              {[
                { label: 'Owner', icon: User, value: metric.owner },
                { label: 'Created', icon: Calendar, value: formatDate(metric.createdAt) },
                { label: 'Updated', icon: Activity, value: formatDate(metric.updatedAt) },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b last:border-0 border-zinc-100 dark:border-zinc-800/50">
                  <span className="text-xs font-bold text-zinc-500 flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-zinc-400" /> {item.label}
                  </span>
                  <span className="text-xs font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">{item.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
