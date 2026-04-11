'use client';

import * as React from 'react';
import { Metric } from '@/types/metric';
import { MetricCard } from './MetricCard';
import { motion, Variants } from 'framer-motion';

interface MetricGridProps {
  metrics: Metric[];
}

const containerVars: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVars: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export function MetricGrid({ metrics }: MetricGridProps) {
  if (metrics.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/50">
        <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl">📭</span>
        </div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">No metrics found</h3>
        <p className="text-sm text-zinc-500 mt-1 max-w-sm">Try adjusting your filters or search query to find what you're looking for.</p>
      </div>
    );
  }

  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      variants={containerVars}
      initial="hidden"
      animate="show"
    >
      {metrics.map((metric) => (
        <motion.div key={metric.id} variants={itemVars}>
          <MetricCard metric={metric} />
        </motion.div>
      ))}
    </motion.div>
  );
}
