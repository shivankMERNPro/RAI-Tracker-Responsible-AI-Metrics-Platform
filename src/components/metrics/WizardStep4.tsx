'use client';

import * as React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Settings, BarChart2, Bell, Database, Clock, ArrowRight, User, Mail, MessageSquare, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function WizardStep4({
  data,
  setStep
}: {
  data: any,
  setStep: (step: number) => void
}) {
  const threshold = data.threshold || { min: 0, target: 0, unit: '' };
  const alertConfig = data.alertConfig || { recipients: [], conditions: [], escalationPolicy: '' };

  const getStatusColor = () => data.status === 'active' ? 'bg-indigo-600' : 'bg-amber-500';

  return (
    <div className="space-y-6 max-w-4xl w-full animate-in fade-in slide-in-from-right-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Review & Confirm</h2>
        <p className="text-zinc-500 text-sm">Please verify all metric configuration details before publishing.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        {/* Card 1: Basic Details */}
        <Card className="flex flex-col bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative group overflow-hidden">
          <div className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-start mb-6 w-full">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                  <Settings className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-base">Basic Details</h3>
                  <p className="text-xs text-zinc-500">Core identity and taxonomy</p>
                </div>
              </div>
              <button onClick={() => setStep(1)} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Edit Details
              </button>
            </div>

            <div className="space-y-4 flex-1">
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Metric Name</p>
                <p className="font-medium text-lg text-zinc-900 dark:text-zinc-100 leading-tight">
                  {data.name || <span className="text-zinc-400 italic">Not provided</span>}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-4">
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Category</p>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 text-xs font-semibold border border-purple-100 dark:border-purple-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                    {data.category || 'None'}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">System Types</p>
                  <div className="flex gap-2">
                    {(data.aiSystemTypes || []).map((t: string) => (
                      <Badge key={t} variant="secondary" className="bg-indigo-50 text-indigo-700 dark:bg-zinc-800 dark:text-zinc-300 font-medium">
                        {t}
                      </Badge>
                    ))}
                    {!(data.aiSystemTypes?.length) && <span className="text-xs text-zinc-400">None</span>}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Description</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {data.description || 'No description provided.'}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Card 2: Measurement */}
        <Card className="flex flex-col bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative group overflow-hidden">
          <div className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-start mb-6 w-full">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <BarChart2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-base">Measurement</h3>
                  <p className="text-xs text-zinc-500">Data logic & boundaries</p>
                </div>
              </div>
              <button onClick={() => setStep(2)} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Edit
              </button>
            </div>

            <div className="space-y-6 flex-1">
              <div className="flex gap-x-12 gap-y-4">
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Source</p>
                  <p className="font-semibold text-sm flex items-center gap-2 text-zinc-800 dark:text-zinc-200">
                    <Database className="w-4 h-4 text-zinc-400" />
                    {data.dataSource || 'Not selected'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">Frequency</p>
                  <p className="font-semibold text-sm flex items-center gap-2 text-zinc-800 dark:text-zinc-200">
                    <Clock className="w-4 h-4 text-zinc-400" />
                    {data.frequency || 'Not selected'}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Threshold Indicator</p>

                <div className="relative pt-6 pb-2">
                  {/* Min / Target scale UI */}
                  <div className="h-2 w-full rounded-full bg-gradient-to-r from-blue-300 via-zinc-200 to-rose-400 dark:from-blue-600 dark:via-zinc-700 dark:to-rose-600 relative overflow-hidden">
                    <div className="absolute top-0 bottom-0 left-[75%] w-0.5 bg-zinc-950 dark:bg-white z-10" />
                  </div>
                  {/* labels */}
                  <div className="flex justify-between text-xs font-medium text-zinc-500 mt-2">
                    <span>{threshold.min || '0.00'}</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold ml-16">
                      THRESHOLD: {threshold.target || 'None'}
                    </span>
                    <span>{(threshold.target * 1.33).toFixed(2).replace('NaN', '1.00')}</span>
                  </div>
                  <p className="text-xs text-zinc-500 text-center mt-4 italic">
                    Alerts trigger when value {data.category === 'Robustness' ? 'falls below' : 'exceeds'} {threshold.target || 'target'} {threshold.unit}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Card 3: Alerts & Ownership */}
        <Card className="lg:col-span-2 flex flex-col bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative group overflow-hidden">
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-base">Alerts & Ownership</h3>
                  <p className="text-xs text-zinc-500">Response protocols and accountability</p>
                </div>
              </div>
              <button onClick={() => setStep(3)} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Edit Ownership & Alerts
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Owner */}
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Primary Owner</p>
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden border-2 border-white dark:border-zinc-950">
                    <User className="w-5 h-5 text-zinc-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 leading-tight">
                      {data.owner ? data.owner.split(',')[0] : 'Not assigned'}
                    </p>
                    {data.owner?.includes(',') && (
                      <p className="text-xs text-zinc-500 mt-0.5">{data.owner.split(',')[1]?.trim()}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Recipients */}
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Alert Recipients</p>
                <div className="flex flex-col gap-2">
                  {alertConfig.recipients.map((rec: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800/50 rounded-lg text-sm text-zinc-700 dark:text-zinc-300 font-medium w-fit">
                      {rec.includes('@') ? <Mail className="w-3.5 h-3.5 text-zinc-500" /> : <MessageSquare className="w-3.5 h-3.5 text-zinc-500" />}
                      {rec}
                    </div>
                  ))}
                  {!alertConfig.recipients.length && <p className="text-sm text-zinc-500 italic">No recipients</p>}
                </div>
              </div>

              {/* Protocol */}
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3">Escalation Protocol</p>
                {alertConfig.escalationPolicy ? (
                  <div className="flex items-start gap-2">
                    <AlertCircle className={`w-4 h-4 mt-0.5 ${alertConfig.escalationPolicy.includes('Critical') || alertConfig.escalationPolicy.includes('Block') ? 'text-rose-500' : 'text-amber-500'}`} />
                    <div>
                      <p className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                        {alertConfig.escalationPolicy}
                      </p>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                        {alertConfig.conditions[0] || 'Auto-active threshold breach notification.'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500 italic">No protocol set.</p>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>

    </div>
  );
}
