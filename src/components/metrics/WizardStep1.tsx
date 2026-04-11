'use client';

import { Input } from '../ui/Input';
import { Label } from '../ui/Label';

const CATEGORIES = ['Fairness', 'Transparency', 'Safety', 'Privacy', 'Accountability', 'Robustness'];
const AI_SYSTEM_TYPES = ['Classification', 'NLP', 'Computer Vision', 'Generative AI', 'Recommendation'];

export function WizardStep1({ 
  data, 
  updateData, 
  errors 
}: { 
  data: any, 
  updateData: (d: any) => void,
  errors: Record<string, string>
}) {
  const toggleSystemType = (type: string) => {
    const current = data.aiSystemTypes || [];
    const updated = current.includes(type) 
      ? current.filter((t: string) => t !== type)
      : [...current, type];
    updateData({ aiSystemTypes: updated });
  };

  return (
    <div className="space-y-6 max-w-2xl animate-in fade-in slide-in-from-bottom-4">
      <div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Basic Details</h2>
        <p className="text-zinc-500 text-sm">Core identity and taxonomy for your new metric.</p>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="metric-name" className="mb-1.5 block" required>
            Metric Name
          </Label>
          <Input
            id="metric-name"
            type="text"
            placeholder="e.g. Algorithmic Bias Drift Coefficient"
            value={data.name || ''}
            onChange={(e) => updateData({ name: e.target.value })}
            error={errors.name}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="category" className="mb-1.5 block" required>
              Category
            </Label>
            <select
              id="category"
              className="w-full flex h-10 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              value={data.category || ''}
              onChange={(e) => updateData({ category: e.target.value })}
            >
              <option value="" disabled>Select a category</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="mt-1 text-xs text-rose-500">{errors.category}</p>}
          </div>
        </div>

        <div>
          <Label className="mb-3 block">
            Applicable AI System Types
          </Label>
          <div className="flex flex-wrap gap-2">
            {AI_SYSTEM_TYPES.map(type => {
              const isSelected = (data.aiSystemTypes || []).includes(type);
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleSystemType(type)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                    isSelected 
                      ? 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20' 
                      : 'bg-white text-zinc-600 border-zinc-200 hover:border-indigo-300 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500/50'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <Label htmlFor="description" className="mb-1.5 block">
            Description
          </Label>
          <textarea
            id="description"
            className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 min-h-[100px] resize-y"
            placeholder="Measures the variance between demographic parity across sub-populations over a rolling window..."
            value={data.description || ''}
            onChange={(e) => updateData({ description: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
