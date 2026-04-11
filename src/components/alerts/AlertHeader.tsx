'use client';

import * as React from 'react';
import { ShieldAlert, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface AlertHeaderProps {
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export function AlertHeader({ isMuted, setIsMuted }: AlertHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl">
            <ShieldAlert className="w-6 h-6 md:w-8 md:h-8" />
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-rose-900 dark:text-white tracking-tighter flex items-center gap-3 uppercase">
            Active Alerts <span className="text-rose-600 dark:text-rose-400">& Monitoring</span>
          </h1>
        </div>
        <p className="text-zinc-500 max-w-2xl text-sm md:text-lg font-medium leading-relaxed">
          Central hub for reviewing variance thresholds, active escalations, and system boundaries across all AI models.
        </p>
      </div>
      <div className="mt-4 md:mt-0 flex gap-3">
        <Button 
          variant="outline" 
          className={`gap-2 shadow-sm border-zinc-200 dark:border-zinc-800 transition-all duration-300 h-11 rounded-xl px-5 ${
            isMuted 
              ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-500/20 font-bold' 
              : 'bg-white dark:bg-zinc-900 font-semibold'
          }`}
          onClick={() => setIsMuted(!isMuted)}
        >
          <EyeOff className={`w-4 h-4 ${isMuted ? 'animate-pulse' : ''}`} /> 
          {isMuted ? 'Unmute All Alerts' : 'Mute All Notifications'}
        </Button>
      </div>
    </div>
  );
}
