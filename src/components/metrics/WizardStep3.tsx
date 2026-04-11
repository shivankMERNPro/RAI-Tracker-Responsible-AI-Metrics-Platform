'use client';

import * as React from 'react';
import { Input } from '../ui/Input';
import { Label } from '../ui/Label';
import { Bell, Shield, Mail, Plus, X } from 'lucide-react';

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
    <div className="space-y-6 max-w-2xl mx-auto md:mx-0 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-2">
        <h2 className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white mb-2 tracking-tight">Alerts & Ownership</h2>
        <p className="text-zinc-500 text-sm font-medium leading-relaxed">Define response protocols and high-level accountability for this registry entry.</p>
      </div>

      <div className="space-y-8">
        <div>
          <Label htmlFor="owner" className="mb-2 block text-xs font-black uppercase tracking-widest text-zinc-400" required>
            Primary Governance Owner
          </Label>
          <Input
            id="owner"
            type="text"
            placeholder="e.g. Marcus Chen, Principal Governance Lead"
            className="h-12 rounded-xl text-base"
            value={data.owner || ''}
            onChange={(e) => updateData({ owner: e.target.value })}
            error={errors.owner}
          />
        </div>

        <div className="pt-8 border-t border-zinc-100 dark:border-zinc-800">
          <Label htmlFor="escalation-policy" className="mb-3 block text-xs font-black uppercase tracking-widest text-zinc-400">Automated Escalation Protocol</Label>
          <select
            id="escalation-policy"
            className="w-full h-12 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-base font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 transition-all"
            value={alertConfig.escalationPolicy}
            onChange={(e) => updateAlertConfig({ escalationPolicy: e.target.value })}
          >
            {POLICIES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div>
          <Label htmlFor="alert-recipients" className="mb-3 block text-xs font-black uppercase tracking-widest text-zinc-400">Notification Routing (Emails / Slack)</Label>
          <div className="flex gap-2 mb-4">
            <div className="flex-1">
              <Input
                id="alert-recipients"
                ref={currentRecipientInput}
                type="text"
                placeholder="e.g. #ai-alerts"
                className="h-12 rounded-xl"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRecipient())}
              />
            </div>
            <button 
              type="button" 
              onClick={addRecipient} 
              className="px-6 h-12 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          {errors.recipients && (
            <p className="mt-[-0.5rem] mb-4 text-xs text-rose-500 font-bold animate-in fade-in slide-in-from-top-1">
              {errors.recipients}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {alertConfig.recipients.map((rec: string) => (
              <span key={rec} className="inline-flex items-center gap-2 pl-3 pr-2 py-2 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 rounded-xl text-sm font-bold border border-indigo-100 dark:border-indigo-500/10">
                <Mail className="w-3.5 h-3.5 opacity-60" />
                {rec}
                <button type="button" onClick={() => removeRecipient(rec)} className="hover:bg-indigo-200 dark:hover:bg-indigo-500/20 p-1 rounded-lg transition-colors ml-1">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-100 dark:border-zinc-800">
          <Label className="mb-5 block text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
            <Bell className="w-4 h-4" /> Trigger Conditions
          </Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {REQUIRED_CONDITIONS.map(cond => (
              <label key={cond} className="flex items-center gap-3 cursor-pointer group p-3 rounded-xl border border-zinc-100 dark:border-zinc-800 hover:border-indigo-500/30 transition-all bg-zinc-50/50 dark:bg-zinc-900/50">
                <div className="relative w-6 h-6 shrink-0">
                  <input
                    type="checkbox"
                    className="peer absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    checked={alertConfig.conditions.includes(cond)}
                    onChange={() => toggleCondition(cond)}
                  />
                  <div className="absolute inset-0 rounded-lg border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 peer-checked:bg-indigo-600 peer-checked:border-indigo-600 group-hover:border-indigo-400 transition-all" />
                  <svg
                    className="absolute inset-0 w-full h-full p-1 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="text-sm font-bold text-zinc-700 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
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
