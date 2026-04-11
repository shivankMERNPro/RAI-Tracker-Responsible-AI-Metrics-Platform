'use client';

import * as React from 'react';
import { Metric } from '@/types/metric';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import { Calendar, AlertCircle, ArrowRight, User } from 'lucide-react';
import { ThresholdIndicator } from './ThresholdIndicator';
import { motion } from 'framer-motion';

interface MetricCardProps {
  metric: Metric;
}

export function MetricCard({ metric }: MetricCardProps) {
  const statusColor = {
    active: 'success',
    draft: 'warning',
    archived: 'default',
  } as const;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <Link href={`/metrics/${metric.id}`} className="block h-full">
        <Card className="h-full flex flex-col hover:border-indigo-500/50 hover:shadow-indigo-500/10 group cursor-pointer">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-start gap-4 mb-2">
              <div className="flex gap-2 items-center flex-wrap">
                <Badge variant={statusColor[metric.status]} className="capitalize">
                  {metric.status}
                </Badge>
                <Badge variant="primary">{metric.category}</Badge>
              </div>
              <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg text-indigo-600 dark:text-indigo-400">
                <AlertCircle className="w-4 h-4" />
              </div>
            </div>
            <CardTitle title={metric.name} className="text-xl group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1 truncate">
              {metric.name}
            </CardTitle>
            <CardDescription className="line-clamp-2 mt-2 h-10">
              {metric.description || 'No description provided.'}
            </CardDescription>
            {metric.owner && (
              <div className="flex items-center gap-1.5 mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                <User className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate font-medium">{metric.owner}</span>
              </div>
            )}
          </CardHeader>
          
          <CardContent className="flex-1 pb-2">
            <div className="flex flex-wrap gap-2 mb-4">
              {metric.aiSystemTypes?.slice(0, 2).map((type) => (
                <span key={type} className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-1 rounded-md mb-1 border border-zinc-200 dark:border-zinc-700">
                  {type}
                </span>
              ))}
              {(metric.aiSystemTypes?.length || 0) > 2 && (
                <span className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-1 rounded-md mb-1 border border-zinc-200 dark:border-zinc-700">
                  +{(metric.aiSystemTypes?.length || 0) - 2} more
                </span>
              )}
            </div>

            <ThresholdIndicator metric={metric} />

          </CardContent>

          <CardFooter className="pt-4 border-t border-zinc-100 dark:border-zinc-800 mt-auto flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/20 rounded-b-2xl">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <Calendar className="w-3.5 h-3.5" />
              <span>Updated {formatDate(metric.updatedAt)}</span>
            </div>
            <div className="text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 transform duration-200">
              <ArrowRight className="w-4 h-4" />
            </div>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}
