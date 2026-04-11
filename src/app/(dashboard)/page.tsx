'use client';

import * as React from 'react';
import { MetricGrid } from '@/components/metrics/MetricGrid';
import { FilterSidebar } from '@/components/metrics/FilterSidebar';
import { useMetrics } from '@/hooks/useMetrics';
import { Button } from '@/components/ui/Button';
import { PlusCircle, SlidersHorizontal, X, Grid3X3, Check } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const ALL_CATEGORIES = ['Fairness', 'Transparency', 'Safety', 'Privacy', 'Accountability', 'Robustness'];
const ALL_STATUSES = ['active', 'draft', 'archived'];

export default function MetricsLibraryPage() {
  const { metrics, isLoading, searchQuery } = useMetrics();
  
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = React.useState<string[]>(['active', 'draft']); 
  const [showMobileFilters, setShowMobileFilters] = React.useState(false);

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
    <div className="flex flex-col h-full animate-in fade-in duration-500 px-4 md:px-0">
      {/* Header Section - Sticky */}
      <div className="sticky -top-4 md:-top-8 z-30 bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md -mx-4 md:-mx-8 px-4 md:px-8 pt-2 pb-6 mb-8 transition-all border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Grid3X3 className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h1 className="text-xl md:text-4xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase leading-tight">Metric <span className="text-indigo-600 dark:text-indigo-400">Library</span></h1>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-lg font-medium">Holistic governance and tracking for RAI models.</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="lg:hidden gap-2 h-10 px-4"
              onClick={() => setShowMobileFilters(true)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </Button>
            <Link href="/metrics/new" className="flex-1 sm:flex-none">
              <Button variant="primary" className="gap-2 w-full h-10 px-4">
                <PlusCircle className="w-4 h-4" />
                <span className="hidden xs:inline">Create Metric</span>
                <span className="xs:hidden">New</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-1 gap-4 items-start relative">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block sticky top-24 w-44 shrink-0">
          <div className="flex items-center gap-2 mb-6 text-zinc-900 dark:text-white font-bold">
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

        {/* Mobile Filters Drawer */}
        <AnimatePresence>
          {showMobileFilters && (
            <>
              {/* Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowMobileFilters(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] lg:hidden"
              />
              
              {/* Drawer */}
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 h-full w-[280px] sm:w-[350px] bg-white dark:bg-zinc-950 z-[101] shadow-2xl p-6 lg:hidden flex flex-col"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Filters</h3>
                  <button 
                    onClick={() => setShowMobileFilters(false)}
                    className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                    aria-label="Close filters"
                  >
                    <X className="w-5 h-5 text-zinc-500" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto pr-2 -mr-2">
                  <FilterSidebar
                    categories={ALL_CATEGORIES as any}
                    statuses={ALL_STATUSES as any}
                    selectedCategories={selectedCategories}
                    selectedStatuses={selectedStatuses}
                    onCategoryChange={toggleCategory}
                    onStatusChange={toggleStatus}
                  />
                </div>
                
                <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                  <Button 
                    variant="primary" 
                    className="w-full h-12 rounded-xl font-black text-xs uppercase tracking-widest gap-2"
                    onClick={() => setShowMobileFilters(false)}
                  >
                    <Check className="w-4 h-4" /> Show {filteredMetrics.length} Results
                  </Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <div className="flex-1 w-full min-w-0">
          <div className="mb-4 flex items-center justify-between text-sm text-zinc-500 font-semibold">
            <p>Showing {filteredMetrics.length} active metrics</p>
          </div>
          <MetricGrid metrics={filteredMetrics} />
        </div>
      </div>
    </div>
  );
}
