'use client';

import * as React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FileText, Download, TrendingUp, Filter, BarChart, Database, Zap, FileOutput } from 'lucide-react';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { ThresholdIndicator } from '@/components/metrics/ThresholdIndicator';
import { FilterSidebar } from '@/components/metrics/FilterSidebar';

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

  const activeMetrics = filteredMetrics.filter(m => m.status === 'active');
  const draftMetrics = filteredMetrics.filter(m => m.status === 'draft');

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl">
              <BarChart className="w-6 h-6" />
            </div>
            Reporting & Analytics
          </h1>
          <p className="text-zinc-500 max-w-2xl text-lg">Platform-wide aggregation of all active AI governance models, threshold bounds, and export options.</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3 print:hidden">
          <Button 
            variant={showFilters ? "primary" : "outline"} 
            className="gap-2 shadow-sm border-zinc-200 dark:border-zinc-800"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4" /> Filter Views
          </Button>
          <Button 
            variant="primary" 
            className="gap-2 shadow-md"
            onClick={() => {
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
            }}
          >
            <Download className="w-4 h-4" /> Export Master CSV
          </Button>
        </div>
      </div>

      {/* Right Sliding Drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 flex justify-end print:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-zinc-900/20 dark:bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 cursor-pointer"
            onClick={() => setShowFilters(false)}
          />
          
          {/* Drawer */}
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
              <Button 
                variant="primary" 
                className="w-full"
                onClick={() => setShowFilters(false)}
              >
                Show {filteredMetrics.length} Results
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5">
            <Database className="w-16 h-16 text-zinc-900 dark:text-white" />
          </div>
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Total Metrics</p>
          <h3 className="text-4xl font-extrabold text-zinc-900 dark:text-white">{filteredMetrics.length}</h3>
        </Card>
        
        <Card className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden text-emerald-600 dark:text-emerald-400">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <TrendingUp className="w-16 h-16" />
          </div>
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Active Trackers</p>
          <h3 className="text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">{activeMetrics.length}</h3>
        </Card>

        <Card className="md:col-span-2 p-6 bg-indigo-600 text-white border-transparent shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-10 -right-10 opacity-20">
            <FileOutput className="w-48 h-48" />
          </div>
          <div className="relative z-10">
             <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-2">Quarterly Audit</p>
             <h3 className="text-xl font-bold mb-1">Generate comprehensive Q3 compliance audit report</h3>
             <p className="text-sm text-indigo-200 mb-4 max-w-sm">Packages all historical bounding limits into a unified PDF.</p>
          </div>
          <Button 
            className="w-fit bg-white text-indigo-600 hover:bg-zinc-100 font-bold px-6 border-transparent shadow-sm mt-auto relative z-10 print:hidden"
            onClick={() => window.print()}
          >
             Generate PDF
          </Button>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
           <h3 className="font-bold text-lg text-zinc-900 dark:text-white">Metric Insight Overview</h3>
        </div>
        
        {filteredMetrics.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl border-dashed">
            <FileText className="w-10 h-10 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
            <h3 className="text-zinc-500 font-medium text-lg">No metrics found.</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredMetrics.map((m) => (
              <Card key={m.id} className="p-6 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 transition-all hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-500/50 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-zinc-50 tracking-tight text-lg leading-tight mb-1">{m.name}</h4>
                    <p className="text-xs text-zinc-500">Owner: {m.owner}</p>
                  </div>
                  <Badge variant={m.status === 'active' ? 'success' : 'default'} className="uppercase tracking-wider text-[10px] px-2 py-0.5 font-bold">
                    {m.status}
                  </Badge>
                </div>
                
                <div className="pt-2">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Threshold Bounds ({m.threshold.unit})</p>
                  <div className="px-2">
                    <ThresholdIndicator metric={m} />
                  </div>
                </div>

                <div className="mt-auto pt-4 flex justify-between items-center border-t border-zinc-100 dark:border-zinc-800/50">
                  <div className="flex gap-2">
                     <Badge variant="secondary" className="text-[10px]">{m.category}</Badge>
                     {m.aiSystemTypes?.slice(0,1).map(type => (
                       <Badge key={type} variant="secondary" className="text-[10px] bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">{type}</Badge>
                     ))}
                  </div>
                  <Link href={`/metrics/${m.id}/report`}>
                     <Button variant="ghost" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-semibold gap-1 px-3 py-1.5 h-auto text-xs">
                        View Detailed Report
                     </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
