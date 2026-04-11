'use client';

import * as React from 'react';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';

const POLICIES = ['None', 'Notify manager', 'Notify compliance team', 'Block deployment'];

const REQUIRED_CONDITIONS = [
  'Below minimum threshold',
  'Approaching minimum threshold',
  'Data unavailable',
  'Configuration change'
];

export function WizardStep3({ 
  data, 
  updateData, 
  errors 
}: { 
  data: any, 
  updateData: (d: any) => void,
  errors: Record<string, string>
}) {
  const alertConfig = data.alertConfig || { recipients: [], conditions: [], escalationPolicy: 'None' };

  const updateAlertConfig = (updates: any) => {
    updateData({ alertConfig: { ...alertConfig, ...updates } });
  };

  const currentRecipientInput = React.useRef<HTMLInputElement>(null);
  const currentConditionInput = React.useRef<HTMLInputElement>(null);

  const addRecipient = () => {
    const val = currentRecipientInput.current?.value;
    if (val && !alertConfig.recipients.includes(val)) {
      updateAlertConfig({ recipients: [...alertConfig.recipients, val] });
      if (currentRecipientInput.current) currentRecipientInput.current.value = '';
    }
  };

  const removeRecipient = (val: string) => {
    updateAlertConfig({ recipients: alertConfig.recipients.filter((r: string) => r !== val) });
  };

  const toggleCondition = (cond: string) => {
    if (alertConfig.conditions.includes(cond)) {
      updateAlertConfig({ conditions: alertConfig.conditions.filter((c: string) => c !== cond) });
    } else {
      updateAlertConfig({ conditions: [...alertConfig.conditions, cond] });
    }
  };

  return (
    <div className="space-y-6 max-w-2xl animate-in fade-in slide-in-from-right-4">
      <div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Alerts & Ownership</h2>
        <p className="text-zinc-500 text-sm">Response protocols and accountability.</p>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="owner" className="mb-1.5 block" required>
            Primary Owner
          </Label>
          <Input
            id="owner"
            type="text"
            placeholder="e.g. Marcus Chen, Principal Governance Lead"
            value={data.owner || ''}
            onChange={(e) => updateData({ owner: e.target.value })}
            error={errors.owner}
          />
        </div>

        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <Label htmlFor="escalation-policy" className="mb-1.5 block">Escalation Protocol</Label>
          <select
            id="escalation-policy"
            className="w-full h-10 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
            value={alertConfig.escalationPolicy}
            onChange={(e) => updateAlertConfig({ escalationPolicy: e.target.value })}
          >
            {POLICIES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div>
          <Label htmlFor="alert-recipients" className="mb-1.5 block">Alert Recipients (Emails, Slack Channels)</Label>
          <div className="flex gap-2 mb-2">
            <div className="flex-1">
              <Input
                id="alert-recipients"
                ref={currentRecipientInput}
                type="text"
                placeholder="e.g. Slack: #ai-governance"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRecipient())}
              />
            </div>
            <button type="button" onClick={addRecipient} className="px-4 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700 dark:text-zinc-200 transition">Add</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {alertConfig.recipients.map((rec: string) => (
              <span key={rec} className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 rounded-lg text-sm">
                {rec}
                <button type="button" onClick={() => removeRecipient(rec)} className="hover:text-indigo-900 dark:hover:text-indigo-200 ml-1">&times;</button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <Label className="mb-3 block">Alert Conditions</Label>
          <div className="space-y-3">
            {REQUIRED_CONDITIONS.map(cond => (
              <label key={cond} className="flex items-center gap-3 cursor-pointer group">
                {/* All three elements are siblings so peer-checked works correctly */}
                <div className="relative w-5 h-5 shrink-0">
                  <input
                    type="checkbox"
                    className="peer absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    checked={alertConfig.conditions.includes(cond)}
                    onChange={() => toggleCondition(cond)}
                  />
                  {/* Visual box — sibling of input */}
                  <div className="absolute inset-0 rounded border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 peer-checked:bg-indigo-600 peer-checked:border-indigo-600 group-hover:border-indigo-400 transition-all" />
                  {/* Checkmark SVG — sibling of input */}
                  <svg
                    className="absolute inset-0 w-full h-full p-0.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                  {cond}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
