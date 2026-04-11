'use client';

import * as React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Settings, BarChart2, Bell, Database, Clock, ArrowRight, User, Mail, MessageSquare, AlertCircle, Edit3 } from 'lucide-react';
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

  return (
    <div className="space-y-6 max-w-4xl w-full mx-auto md:mx-0 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-2">
        <h2 className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white mb-2 tracking-tight">Review & Confirm</h2>
        <p className="text-zinc-500 text-sm font-medium leading-relaxed">Verify governance parameters before final registration.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full pt-4">
        {/* Card 1: Basic Details */}
        <Card className="flex flex-col bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative group overflow-hidden rounded-[2rem]">
          <div className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-start mb-6 w-full">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                  <Settings className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-base uppercase tracking-tight leading-none mb-1">Identity</h3>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Base Metadata</p>
                </div>
              </div>
              <button 
                onClick={() => setStep(1)} 
                className="p-2 bg-zinc-50 dark:bg-zinc-900 rounded-xl text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                aria-label="Edit Basic Details"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-5 flex-1">
              <div>
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 opacity-60">Metric Name</p>
                <p className="font-black text-xl text-zinc-900 dark:text-zinc-100 leading-tight">
                  {data.name || <span className="text-zinc-300 italic">Undefined</span>}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                <div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 opacity-60">Category</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 text-xs font-black border border-indigo-100 dark:border-indigo-500/10 uppercase tracking-tight">
                    {data.category || 'N/A'}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 opacity-60">Architectures</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(data.aiSystemTypes || []).map((t: string) => (
                      <span key={t} className="text-[10px] font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-1 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 opacity-60">Performance Narrative</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium line-clamp-2">
                  {data.description || 'No descriptive narrative provided.'}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Card 2: Measurement */}
        <Card className="flex flex-col bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative group overflow-hidden rounded-[2rem]">
          <div className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-start mb-6 w-full">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 dark:bg-sky-500/10 dark:text-sky-400">
                  <BarChart2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-base uppercase tracking-tight leading-none mb-1">Metrics</h3>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Logic & Limits</p>
                </div>
              </div>
              <button 
                onClick={() => setStep(2)} 
                className="p-2 bg-zinc-50 dark:bg-zinc-900 rounded-xl text-zinc-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                aria-label="Edit Measurement"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-6 flex-1">
              <div className="flex gap-6">
                <div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 opacity-60">Source</p>
                  <p className="font-bold text-sm flex items-center gap-2 text-zinc-800 dark:text-zinc-200">
                    <Database className="w-4 h-4 text-zinc-400" />
                    {data.dataSource || 'Pending'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1.5 opacity-60">Frequency</p>
                  <p className="font-bold text-sm flex items-center gap-2 text-zinc-800 dark:text-zinc-200">
                    <Clock className="w-4 h-4 text-zinc-400" />
                    {data.frequency || 'Pending'}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4 opacity-60">Threshold Visualizer</p>
                <div className="relative pt-4 pb-2">
                  <div className="h-3 w-full rounded-full bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden">
                    <div className="absolute top-0 bottom-0 left-0 w-[70%] bg-gradient-to-r from-sky-400/20 to-indigo-500 rounded-full" />
                    <div className="absolute top-0 bottom-0 left-[70%] w-0.5 bg-zinc-900 dark:bg-white z-10" />
                  </div>
                  <div className="flex justify-between text-[10px] font-black text-zinc-500 mt-2 uppercase">
                    <span>{threshold.min || '0'}</span>
                    <span className="text-zinc-900 dark:text-white font-black">{threshold.target || 'N/A'} {threshold.unit}</span>
                    <span>{(Number(threshold.target || 0) * 1.5).toFixed(1)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Card 3: Alerts & Ownership */}
        <Card className="md:col-span-2 flex flex-col bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm relative group overflow-hidden rounded-[2.5rem]">
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-8">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-zinc-900 dark:text-zinc-100 text-base uppercase tracking-tight leading-none mb-1">Response Protocol</h3>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Accountability</p>
                </div>
              </div>
              <button 
                onClick={() => setStep(3)} 
                className="p-2 bg-zinc-50 dark:bg-zinc-900 rounded-xl text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                aria-label="Edit Alerts"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4 opacity-70">Primary Owner</p>
                <div className="flex gap-3 items-center bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center shadow-sm shrink-0">
                    <User className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-black text-sm text-zinc-900 dark:text-white truncate">
                      {data.owner ? data.owner.split(',')[0] : 'Unassigned'}
                    </p>
                    <p className="text-[10px] font-bold text-zinc-500 truncate uppercase mt-0.5">Contact Lead</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4 opacity-70">Notification Routing</p>
                <div className="flex flex-wrap gap-2">
                  {alertConfig.recipients.map((rec: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-2 bg-rose-50 dark:bg-rose-500/10 rounded-xl text-xs text-rose-700 dark:text-rose-300 font-black border border-rose-100 dark:border-rose-500/10">
                      <Mail className="w-3.5 h-3.5 opacity-60" />
                      {rec}
                    </div>
                  ))}
                  {!alertConfig.recipients.length && <p className="text-sm text-zinc-500 font-medium italic">Internal Log Only</p>}
                </div>
              </div>

              <div className="sm:border-l sm:border-zinc-100 sm:dark:border-zinc-800 sm:pl-8">
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-4 opacity-70">Automated Protocol</p>
                {alertConfig.escalationPolicy ? (
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-xl shrink-0 ${alertConfig.escalationPolicy.includes('Block') ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20' : 'bg-amber-100 text-amber-600 dark:bg-amber-500/20'}`}>
                      <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-sm text-zinc-900 dark:text-white uppercase tracking-tight">
                        {alertConfig.escalationPolicy}
                      </p>
                      <p className="text-[10px] font-bold text-zinc-500 mt-1 uppercase tracking-widest opacity-80">
                        {alertConfig.conditions[0] || 'Standard Trigger'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500 font-medium italic">No protocol defined.</p>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
