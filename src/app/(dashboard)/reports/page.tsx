'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { Button } from '@/components/ui/Button';
import { Filter, SlidersHorizontal, Check } from 'lucide-react';
import { FilterSidebar } from '@/components/metrics/FilterSidebar';
import { ReportHeader } from '@/components/reports/ReportHeader';
import { ReportSummaryStats } from '@/components/reports/ReportSummaryStats';
import { AuditSection } from '@/components/reports/AuditSection';
import { ReportMetricGrid } from '@/components/reports/ReportMetricGrid';
import { AnimatePresence, motion } from 'framer-motion';

const ALL_CATEGORIES = ['Fairness', 'Transparency', 'Safety', 'Privacy', 'Accountability', 'Robustness'];
const ALL_STATUSES = ['active', 'draft', 'archived'];

export default function GlobalReportsModule() {
  const { metrics, searchQuery } = useMetrics();

  const [showFilters, setShowFilters] = React.useState(false);
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = React.useState<string[]>(['active', 'draft']);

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
    const q = searchQuery.toLowerCase().trim();
    return metrics.filter(m => {
      const searchMatch = !q || m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q) || (m.owner && m.owner.toLowerCase().includes(q));
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(m.category);
      const statusMatch = selectedStatuses.length === 0 || selectedStatuses.includes(m.status);
      return searchMatch && categoryMatch && statusMatch;
    });
  }, [metrics, searchQuery, selectedCategories, selectedStatuses]);

  const handleExportCSV = () => {
    if (metrics.length === 0) return;
    const headers = ['Metric ID', 'Name', 'Category', 'Status', 'Owner', 'Target Threshold', 'Minimum Threshold', 'Frequency'];
    const rows = filteredMetrics.map(m => [
      m.id,
      `"${m.name}"`,
      m.category,
      m.status,
      `"${m.owner}"`,
      m.threshold.target,
      m.threshold.min,
      m.frequency
    ].join(','));
    const csvContent = headers.join(',') + '\n' + rows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `global_metrics_report.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 md:space-y-8 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="sticky -top-4 md:-top-8 z-30 bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md -mx-4 md:-mx-8 px-4 md:px-8 pt-2 pb-6 mb-8 transition-all border-b border-zinc-200 dark:border-zinc-800">
        <ReportHeader 
          showFilters={showFilters} 
          setShowFilters={setShowFilters} 
          onExport={handleExportCSV} 
        />
      </div>

      {/* Floating Filter Button (Mobile only) */}
      <button
        onClick={() => setShowFilters(true)}
        className="md:hidden fixed bottom-6 right-6 z-40 bg-indigo-600 text-white p-4 rounded-full shadow-[0_8px_30px_rgb(79,70,229,0.3)] hover:scale-110 active:scale-95 transition-all"
      >
        <SlidersHorizontal className="w-6 h-6" />
      </button>

      {/* Mobile/Desktop Filter Drawer */}
      <AnimatePresence>
        {showFilters && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowFilters(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-sm h-full bg-white dark:bg-zinc-950 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-800">
                <h2 className="font-black text-xl text-zinc-900 dark:text-white uppercase tracking-tighter">Report Filters</h2>
                <button 
                  onClick={() => setShowFilters(false)}
                  className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors"
                >
                  <Filter className="w-5 h-5 text-indigo-600" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto flex-1">
                 <FilterSidebar
                  categories={ALL_CATEGORIES as any}
                  statuses={ALL_STATUSES as any}
                  selectedCategories={selectedCategories}
                  selectedStatuses={selectedStatuses}
                  onCategoryChange={toggleCategory}
                  onStatusChange={toggleStatus}
                />
              </div>
              
              <div className="p-6 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                <Button variant="primary" className="w-full h-14 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-indigo-600/20 gap-2" onClick={() => setShowFilters(false)}>
                  <Check className="w-5 h-5 text-indigo-200" /> APPLY SYSTEM FILTERS
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <ReportSummaryStats 
          totalMetrics={filteredMetrics.length} 
          activeTrackers={filteredMetrics.filter(m => m.status === 'active').length} 
        />
        <div className="md:col-span-2">
          <AuditSection />
        </div>
      </div>

      <ReportMetricGrid metrics={filteredMetrics} />
    </div>
  );
}
