'use client';

import * as React from 'react';
import { MetricGrid } from '@/components/metrics/MetricGrid';
import { FilterSidebar } from '@/components/metrics/FilterSidebar';
import { useMetrics } from '@/hooks/useMetrics';
import { Button } from '@/components/ui/Button';
import { PlusCircle, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';

const ALL_CATEGORIES = ['Fairness', 'Transparency', 'Safety', 'Privacy', 'Accountability', 'Robustness'];
const ALL_STATUSES = ['active', 'draft', 'archived'];

export default function MetricsLibraryPage() {
  const { metrics, isLoading, searchQuery } = useMetrics();
  
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = React.useState<string[]>(['active', 'draft']); // Default hide archived

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleStatus = (status: string) => {
    setSelectedStatuses(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  const filteredMetrics = React.useMemo(() => {
    return metrics.filter(m => {
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(m.category);
      const statusMatch = selectedStatuses.length === 0 || selectedStatuses.includes(m.status);
      
      const query = searchQuery.toLowerCase().trim();
      const searchMatch = !query || 
         m.name.toLowerCase().includes(query) || 
         m.category.toLowerCase().includes(query) || 
         (m.owner && m.owner.toLowerCase().includes(query));

      return categoryMatch && statusMatch && searchMatch;
    });
  }, [metrics, selectedCategories, selectedStatuses, searchQuery]);

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-zinc-500 font-medium animate-pulse">Loading Metrics Library...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-2">Metrics Library</h1>
          <p className="text-zinc-500 dark:text-zinc-400">View and manage all Responsible AI metrics across your organization.</p>
        </div>
        <Link href="/metrics/new">
          <Button variant="primary" className="gap-2">
            <PlusCircle className="w-4 h-4" />
            Create Metric
          </Button>
        </Link>
      </div>

      <div className="flex flex-1 gap-8 items-start">
        <div className="hidden lg:block sticky top-24">
          <div className="flex items-center gap-2 mb-6 text-zinc-900 dark:text-white font-semibold">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </div>
          <FilterSidebar
            categories={ALL_CATEGORIES as any}
            statuses={ALL_STATUSES as any}
            selectedCategories={selectedCategories}
            selectedStatuses={selectedStatuses}
            onCategoryChange={toggleCategory}
            onStatusChange={toggleStatus}
          />
        </div>

        <div className="flex-1">
          <div className="mb-4 flex items-center justify-between text-sm text-zinc-500 font-medium">
            <p>Showing {filteredMetrics.length} metrics</p>
          </div>
          <MetricGrid metrics={filteredMetrics} />
        </div>
      </div>
    </div>
  );
}
