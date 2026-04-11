'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { AlertHeader } from '@/components/alerts/AlertHeader';
import { AlertStats } from '@/components/alerts/AlertStats';
import { AlertIncidentLog } from '@/components/alerts/AlertIncidentLog';
import { AlertEmptyState } from '@/components/alerts/AlertEmptyState';

export default function AlertsModule() {
  const { metrics } = useMetrics();
  const [isMuted, setIsMuted] = React.useState(false);
  
  // Fake alerts generation based on actual metrics
  const activeAlerts = React.useMemo(() => {
    return metrics.flatMap(m => {
      if (m.status !== 'active') return [];
      
      // Randomize some fake ongoing alerts just for demonstration purposes
      const seed = m.name.length; // Use name as seed for consistent-ish results
      const hasAlert = (seed % 3) === 0; 
      if (!hasAlert) return [];

      return [{
        id: `alert-${m.id}-${seed}`,
        metricId: m.id,
        metricName: m.name,
        severity: (m.alertConfig.escalationPolicy?.includes('Critical') || m.alertConfig.escalationPolicy?.includes('Block')) ? 'critical' : 'warning' as any,
        message: m.alertConfig.conditions[0] || 'Variance deviation from baseline detected in validation set.',
        timestamp: new Date(Date.now() - (seed * 1000 * 60 * 30)), // logical past time
        escalation: m.alertConfig.escalationPolicy || 'None',
        recipients: m.alertConfig.recipients.length
      }];
    }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [metrics]);

  const displayAlerts = isMuted ? [] : activeAlerts;
  const criticalCount = activeAlerts.filter(a => a.severity === 'critical').length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <AlertHeader isMuted={isMuted} setIsMuted={setIsMuted} />

      <AlertStats 
        totalAlerts={activeAlerts.length} 
        criticalAlerts={criticalCount} 
        avgResolutionTime={isMuted ? '0.0' : '4.2'} 
      />

      {displayAlerts.length === 0 ? (
        <AlertEmptyState isMuted={isMuted} />
      ) : (
        <AlertIncidentLog alerts={displayAlerts} />
      )}
    </div>
  );
}
