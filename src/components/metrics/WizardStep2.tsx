'use client';

import { Input } from '../ui/Input';
import { Label } from '../ui/Label';

export function WizardStep2({ 
  data, 
  updateData, 
  errors 
}: { 
  data: any, 
  updateData: (d: any) => void,
  errors: Record<string, string>
}) {
  const threshold = data.threshold || { min: '', target: '', unit: '' };

  const updateThreshold = (updates: any) => {
    updateData({ threshold: { ...threshold, ...updates } });
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto md:mx-0 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-2">
        <h2 className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white mb-2 tracking-tight">Measurement</h2>
        <p className="text-zinc-500 text-sm font-medium leading-relaxed">Configure the data logistics and compliance boundaries for this metric.</p>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="data-source" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400" required>
              Source System
            </Label>
            <select
              id="data-source"
              className="w-full h-12 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-base font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 transition-all"
              value={data.dataSource || ''}
              onChange={(e) => updateData({ dataSource: e.target.value })}
            >
              <option value="" disabled>Select a data source</option>
              <option value="Databricks">Databricks</option>
              <option value="Snowflake">Snowflake</option>
              <option value="API endpoint">API endpoint</option>
              <option value="Manual upload">Manual upload</option>
              <option value="Database query">Database query</option>
              <option value="SDK integration">SDK integration</option>
            </select>
            {errors.dataSource && <p className="mt-2 text-xs font-bold text-rose-500">{errors.dataSource}</p>}
          </div>

          <div>
            <Label htmlFor="frequency" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400" required>
              Analysis Frequency
            </Label>
            <select
              id="frequency"
              className="w-full h-12 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-base font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 transition-all"
              value={data.frequency || ''}
              onChange={(e) => updateData({ frequency: e.target.value })}
            >
              <option value="" disabled>Select frequency</option>
              <option value="Real-time">Real-time</option>
              <option value="Every 15m">Every 15m</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
            {errors.frequency && <p className="mt-2 text-xs font-bold text-rose-500">{errors.frequency}</p>}
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-100 dark:border-zinc-800">
          <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900 dark:text-white mb-6">Threshold Configuration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="min-threshold" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400" required>
                Critical Minimum Boundary
              </Label>
              <Input
                id="min-threshold"
                type="number"
                step="any"
                placeholder="e.g. 0.00"
                className="h-12 rounded-xl text-base"
                value={threshold.min}
                onChange={(e) => updateThreshold({ min: e.target.value === '' ? '' : Number(e.target.value) })}
                error={errors.min}
              />
            </div>

            <div>
              <Label htmlFor="target-threshold" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400" required>
                Governance Target Limit
              </Label>
              <Input
                id="target-threshold"
                type="number"
                step="any"
                placeholder="e.g. 0.75"
                className="h-12 rounded-xl text-base"
                value={threshold.target}
                onChange={(e) => updateThreshold({ target: e.target.value === '' ? '' : Number(e.target.value) })}
                error={errors.target}
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="unit" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400" required>
                Unit of Metric Measurement
              </Label>
              <Input
                id="unit"
                type="text"
                placeholder="e.g. %, Ratio, Score (0-1)"
                className="h-12 rounded-xl text-base"
                value={threshold.unit}
                onChange={(e) => updateThreshold({ unit: e.target.value })}
                error={errors.unit}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
