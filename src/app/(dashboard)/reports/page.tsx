'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { Button } from '@/components/ui/Button';
import { Filter } from 'lucide-react';
import { FilterSidebar } from '@/components/metrics/FilterSidebar';
import { ReportHeader } from '@/components/reports/ReportHeader';
import { ReportSummaryStats } from '@/components/reports/ReportSummaryStats';
import { AuditSection } from '@/components/reports/AuditSection';
import { ReportMetricGrid } from '@/components/reports/ReportMetricGrid';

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
    <div className="max-w-6xl mx-auto space-y-8 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ReportHeader 
        showFilters={showFilters} 
        setShowFilters={setShowFilters} 
        onExport={handleExportCSV} 
      />

      {/* Right Sliding Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 flex justify-end print:hidden">
          <div 
            className="absolute inset-0 bg-zinc-900/20 dark:bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 cursor-pointer"
            onClick={() => setShowFilters(false)}
          />
          <div className="relative w-full max-w-md h-full bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="font-bold text-xl text-zinc-900 dark:text-white flex items-center gap-2">
                <Filter className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Filter Criteria
              </h2>
              <button 
                onClick={() => setShowFilters(false)}
                className="p-2 -mr-2 text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 bg-transparent hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-colors"
                aria-label="Close filters"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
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
            
            <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
              <Button variant="primary" className="w-full h-12 rounded-xl font-bold" onClick={() => setShowFilters(false)}>
                Show {filteredMetrics.length} Results
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <ReportSummaryStats 
          totalMetrics={filteredMetrics.length} 
          activeTrackers={filteredMetrics.filter(m => m.status === 'active').length} 
        />
        <AuditSection />
      </div>

      <ReportMetricGrid metrics={filteredMetrics} />
    </div>
  );
}
