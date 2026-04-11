'use client';

import * as React from 'react';
import { Metric } from '@/types/metric';
import { motion } from 'framer-motion';

export function ThresholdIndicator({ metric }: { metric: Metric }) {
  const { min, target, unit } = metric.threshold;

  // Safe simulated value based on status
  const simulatedCurrentValue =
    metric.status === 'active'
      ? target * 0.95
      : metric.status === 'draft'
      ? 0
      : Math.max(0, min * 0.9);

  const isHealthy = simulatedCurrentValue >= min;

  // Normalize scale: range is always 0 → scaleMax
  // If target === min, avoid division by zero by adding a buffer
  const scaleMax = target > 0 ? target * 1.4 : 100;

  const progressPct = Math.min((simulatedCurrentValue / scaleMax) * 100, 100);
  // Clamp min marker between 2% and 95% so it never overflows
  const minMarkerPct = Math.min(Math.max((min / scaleMax) * 100, 2), 95);

  // Format number: no decimals for integers, 2 decimals otherwise
  const fmt = (n: number) =>
    Number.isInteger(n) ? String(n) : n.toFixed(2);

  return (
    <div className="w-full mt-4 bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
      {/* Row: current value + target */}
      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Current Status</p>
      <div className="flex items-end justify-between gap-2 mb-3">
        {/* Current value */}
        <div className="flex items-baseline gap-1.5 min-w-0">
          <span
            className={`text-2xl font-extrabold tabular-nums leading-none ${
              isHealthy ? 'text-emerald-500' : 'text-rose-500'
            }`}
          >
            {fmt(simulatedCurrentValue)}
          </span>
          {unit && (
            <span className="text-xs text-zinc-500 font-medium shrink-0 leading-none mb-0.5">
              {unit}
            </span>
          )}
        </div>
        {/* Target */}
        <div className="text-right shrink-0">
          <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wide leading-none mb-1">Target</p>
          <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
            {fmt(target)}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative h-2 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          className={`absolute left-0 top-0 h-full rounded-full ${
            isHealthy ? 'bg-emerald-500' : 'bg-rose-500'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        {/* Min marker line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-zinc-700 dark:bg-zinc-300 z-10"
          style={{ left: `${minMarkerPct}%` }}
        />
      </div>

      {/* Scale labels */}
      <div className="flex justify-between text-[10px] text-zinc-400 mt-1.5">
        <span>0</span>
        <span>Min: {fmt(min)}</span>
      </div>
    </div>
  );
}
