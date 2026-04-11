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
    <div className="space-y-6 max-w-2xl mx-auto md:mx-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-2">
        <h2 className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white mb-2 tracking-tight">Basic Details</h2>
        <p className="text-zinc-500 text-sm font-medium leading-relaxed">Define the identity and taxonomy for your new metric in the RAI registry.</p>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="metric-name" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400" required>
            Metric Human Name
          </Label>
          <Input
            id="metric-name"
            type="text"
            placeholder="e.g. Algorithmic Bias Drift Coefficient"
            className="h-12 rounded-xl text-base"
            value={data.name || ''}
            onChange={(e) => updateData({ name: e.target.value })}
            error={errors.name}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="category" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400" required>
              Metric Governance Category
            </Label>
            <select
              id="category"
              className="w-full flex h-12 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-base font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 transition-all cursor-pointer"
              value={data.category || ''}
              onChange={(e) => updateData({ category: e.target.value })}
            >
              <option value="" disabled>Select a category</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="mt-2 text-xs font-bold text-rose-500">{errors.category}</p>}
          </div>
        </div>

        <div>
          <Label className="mb-3 block text-xs font-black uppercase tracking-widest text-zinc-400">
            Applicable AI System Architectures
          </Label>
          <div className="flex flex-wrap gap-2.5">
            {AI_SYSTEM_TYPES.map(type => {
              const isSelected = (data.aiSystemTypes || []).includes(type);
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleSystemType(type)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border shadow-sm ${
                    isSelected 
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-600/20' 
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
          <Label htmlFor="description" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400">
            Detailed Description / Intent
          </Label>
          <textarea
            id="description"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 min-h-[120px] resize-none font-medium transition-all"
            placeholder="Describe the variance monitoring logic across sub-populations..."
            value={data.description || ''}
            onChange={(e) => updateData({ description: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
