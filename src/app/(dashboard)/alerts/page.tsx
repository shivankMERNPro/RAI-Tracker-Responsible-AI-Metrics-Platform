'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ShieldAlert, AlertCircle, Clock, Zap, ArrowRight, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export default function AlertsModule() {
  const { metrics } = useMetrics();
  const [isMuted, setIsMuted] = React.useState(false);
  
  // Fake alerts generation based on actual metrics
  const activeAlerts = metrics.flatMap(m => {
    if (m.status !== 'active') return [];
    
    // Randomize some fake ongoing alerts just for demonstration purposes
    const hasAlert = Math.random() > 0.5;
    if (!hasAlert) return [];

    return [{
      id: Math.random().toString(36).substr(2, 9),
      metricId: m.id,
      metricName: m.name,
      severity: m.alertConfig.escalationPolicy?.includes('Critical') || m.alertConfig.escalationPolicy?.includes('Block') ? 'critical' : 'warning',
      message: m.alertConfig.conditions[0] || 'Variance deviation from baseline',
      timestamp: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 3), // random time in last 3 days
      escalation: m.alertConfig.escalationPolicy || 'None',
      recipients: m.alertConfig.recipients.length
    }];
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  const displayAlerts = isMuted ? [] : activeAlerts;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight flex items-center gap-3">
            <div className="p-2 bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl">
              <ShieldAlert className="w-6 h-6" />
            </div>
            Active Alerts & Monitoring
          </h1>
          <p className="text-zinc-500 max-w-2xl text-lg">Central hub for reviewing variance thresholds, active escalations, and system boundaries across all AI models.</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3">
          <Button 
            variant="outline" 
            className={`gap-2 shadow-sm border-zinc-200 dark:border-zinc-800 transition-colors ${isMuted ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-500/20' : 'bg-white dark:bg-zinc-900'}`}
            onClick={() => setIsMuted(!isMuted)}
          >
            <EyeOff className="w-4 h-4" /> {isMuted ? 'Unmute All Alerts' : 'Mute All'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Zap className="w-16 h-16 text-rose-500" />
          </div>
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Total Triggered Alerts</p>
          <h3 className="text-4xl font-extrabold text-zinc-900 dark:text-white">{displayAlerts.length}</h3>
        </Card>
        <Card className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <AlertCircle className="w-16 h-16 text-amber-500" />
          </div>
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Critical Escalations</p>
          <h3 className="text-4xl font-extrabold text-zinc-900 dark:text-white">
            {displayAlerts.filter(a => a.severity === 'critical').length}
          </h3>
        </Card>
        <Card className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Clock className="w-16 h-16 text-indigo-500" />
          </div>
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Avg. Resolution Time</p>
          <div className="flex items-end gap-2">
            <h3 className="text-4xl font-extrabold text-zinc-900 dark:text-white">{isMuted ? '0.0' : '4.2'}</h3>
            <span className="text-lg text-zinc-500 mb-1 font-medium">hours</span>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-4">Incident Log</h3>
        
        {displayAlerts.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl border-dashed">
            <ShieldAlert className={`w-10 h-10 mx-auto mb-4 ${isMuted ? 'text-amber-500' : 'text-zinc-300 dark:text-zinc-700'}`} />
            <h3 className="text-zinc-500 font-medium text-lg">{isMuted ? 'All Alerts Muted' : 'No active alerts present'}</h3>
            <p className="text-zinc-400 text-sm mt-1">{isMuted ? 'You have temporarily silenced global incident alarms.' : 'All monitoring thresholds are perfectly within accepted boundaries.'}</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800">
                  <tr>
                    <th className="font-semibold py-4 px-6">Status / Severity</th>
                    <th className="font-semibold py-4 px-6">Associated Metric</th>
                    <th className="font-semibold py-4 px-6">Trigger Message</th>
                    <th className="font-semibold py-4 px-6">Escalation Protocol</th>
                    <th className="font-semibold py-4 px-6">Time Identified</th>
                    <th className="font-semibold py-4 px-6">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
                  {displayAlerts.map((alert) => (
                    <tr key={alert.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-colors">
                      <td className="py-4 px-6">
                        <Badge variant={alert.severity === 'critical' ? 'danger' : 'warning'} className="gap-1.5 shadow-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                          {alert.severity === 'critical' ? 'P1 Critical' : 'Warning'}
                        </Badge>
                      </td>
                      <td className="py-4 px-6 font-semibold text-zinc-900 dark:text-zinc-100">
                        {alert.metricName}
                      </td>
                      <td className="py-4 px-6 text-zinc-600 dark:text-zinc-400 max-w-xs truncate">
                        {alert.message}
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 font-medium text-zinc-600 dark:text-zinc-300 text-xs">
                          {alert.escalation}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-zinc-500 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        {formatDate(alert.timestamp)}
                      </td>
                      <td className="py-4 px-6">
                        <Link href={`/metrics/${alert.metricId}`} className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center gap-1">
                          Investigate <ArrowRight className="w-3 h-3 mt-0.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
