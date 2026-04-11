'use client';

import * as React from 'react';
import { ShieldAlert } from 'lucide-react';

interface AlertEmptyStateProps {
  isMuted: boolean;
}

export function AlertEmptyState({ isMuted }: AlertEmptyStateProps) {
  return (
    <div className="text-center py-24 bg-white/50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] border-dashed animate-in fade-in zoom-in-95 duration-500">
      <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center ${
        isMuted ? 'bg-amber-100 dark:bg-amber-500/10' : 'bg-emerald-100 dark:bg-emerald-500/10'
      }`}>
        <ShieldAlert className={`w-10 h-10 ${isMuted ? 'text-amber-500' : 'text-emerald-500'}`} />
      </div>
      <h3 className="text-zinc-900 dark:text-zinc-100 font-bold text-2xl mb-2">
        {isMuted ? 'All Alerts Muted' : 'System Healthy'}
      </h3>
      <p className="text-zinc-500 text-lg max-w-md mx-auto px-6">
        {isMuted 
          ? 'You have temporarily silenced global incident alarms. Monitoring remains active in the background.' 
          : 'All monitoring thresholds are perfectly within accepted boundaries. No active violations detected.'}
      </p>
    </div>
  );
}
