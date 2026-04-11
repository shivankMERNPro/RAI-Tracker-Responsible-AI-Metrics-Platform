'use client';

import * as React from 'react';
import { Metric } from '@/types/metric';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ThresholdIndicator } from './ThresholdIndicator';
import { formatDate } from '@/lib/utils';
import { Calendar, User, Database, Activity, AlertTriangle, ShieldCheck, Mail, Zap } from 'lucide-react';
import { Button } from '../ui/Button';
import { Label } from '../ui/Label';
import { useRouter } from 'next/navigation';

export function MetricDetailView({ metric }: { metric: Metric }) {
  const router = useRouter();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex gap-2 items-center mb-4">
            <Badge variant="primary" className="text-sm px-3 py-1">{metric.category}</Badge>
            <Badge variant={metric.status === 'active' ? 'success' : metric.status === 'draft' ? 'warning' : 'default'} className="text-sm px-3 py-1 capitalize border-none">
              {metric.status}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mb-2">
            {metric.name}
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-3xl text-lg">
            {metric.description || 'No description provided.'}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => router.push(`/metrics/${metric.id}/edit`)}>Edit Metric</Button>
          <Button variant="primary" onClick={() => router.push(`/metrics/${metric.id}/report`)}>Generate Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-500" />
                Performance Tracking
              </CardTitle>
              <CardDescription>Current metric performance against defined thresholds</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl mb-6">
                <ThresholdIndicator metric={metric} />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 text-center">
                  <p className="text-xs text-zinc-500 mb-1">Target</p>
                  <p className="text-xl font-bold">{metric.threshold.target}</p>
                </div>
                <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 text-center">
                  <p className="text-xs text-zinc-500 mb-1">Minimum</p>
                  <p className="text-xl font-bold">{metric.threshold.min}</p>
                </div>
                <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 text-center">
                  <p className="text-xs text-zinc-500 mb-1">Unit</p>
                  <p className="text-xl font-bold">{metric.threshold.unit}</p>
                </div>
                <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-4 text-center">
                  <p className="text-xs text-zinc-500 mb-1">Frequency</p>
                  <p className="text-xl font-bold">{metric.frequency}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-500" />
                AI Systems & Sources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2 mb-3">
                    <Database className="w-4 h-4 text-zinc-500" /> Data Source
                  </h4>
                  <div className="bg-zinc-50 dark:bg-zinc-900 px-4 py-3 rounded-lg text-sm border border-zinc-200 dark:border-zinc-800">
                    {metric.dataSource}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-3">Applied AI System Types</h4>
                  <div className="flex flex-wrap gap-2">
                    {metric.aiSystemTypes?.map(type => (
                      <Badge key={type} variant="secondary" className="px-3 py-1 text-sm bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                        {type}
                      </Badge>
                    ))}
                    {(!metric.aiSystemTypes || metric.aiSystemTypes.length === 0) && (
                      <p className="text-sm text-zinc-500">None specified</p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-500" />
                Alert Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-zinc-500 mb-2 block">Conditions</Label>
                <ul className="space-y-2">
                  {metric.alertConfig.conditions.map(cond => (
                    <li key={cond} className="text-sm flex items-start gap-2">
                      <Zap className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <Label className="text-xs text-zinc-500 mb-2 block">Escalation Policy</Label>
                <Badge variant={metric.alertConfig.escalationPolicy === 'Block deployment' ? 'danger' : 'warning'}>
                  {metric.alertConfig.escalationPolicy}
                </Badge>
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <Label className="text-xs text-zinc-500 mb-2 block">Recipients</Label>
                <div className="space-y-2">
                  {metric.alertConfig.recipients.map(email => (
                    <div key={email} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                      <Mail className="w-4 h-4 text-zinc-400" />
                      {email}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-sm text-zinc-500 flex items-center gap-2">
                  <User className="w-4 h-4" /> Owner
                </span>
                <span className="text-sm font-medium">{metric.owner}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-sm text-zinc-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Created
                </span>
                <span className="text-sm font-medium">{formatDate(metric.createdAt)}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-zinc-500 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> Updated
                </span>
                <span className="text-sm font-medium">{formatDate(metric.updatedAt)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
