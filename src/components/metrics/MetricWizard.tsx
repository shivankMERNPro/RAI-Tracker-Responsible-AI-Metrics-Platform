'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { WizardStep1 } from './WizardStep1';
import { WizardStep2 } from './WizardStep2';
import { WizardStep3 } from './WizardStep3';
import { WizardStep4 } from './WizardStep4';
import { Button } from '../ui/Button';
import { useMetrics } from '@/hooks/useMetrics';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { Metric } from '@/types/metric';

export function MetricWizard({ initialData, metricId }: { initialData?: Partial<Metric>, metricId?: string }) {
  const router = useRouter();
  const { addMetric, updateMetric } = useMetrics();
  
  const [currentStep, setCurrentStep] = React.useState(1);
  const [data, setData] = React.useState<Partial<Metric>>(initialData || {
    status: 'active',
    aiSystemTypes: [],
    alertConfig: { recipients: [], conditions: [], escalationPolicy: 'None' }
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [successPopup, setSuccessPopup] = React.useState<{ show: boolean; name: string; status: string }>({ show: false, name: '', status: '' });

  const updateData = (updates: any) => {
    setData((prev) => ({ ...prev, ...updates }));
    setErrors({});
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!data.name) newErrors.name = 'Name is required';
      if (!data.category) newErrors.category = 'Category is required';
    }
    if (step === 2) {
      if (!data.dataSource) newErrors.dataSource = 'Data Source is required';
      if (!data.frequency) newErrors.frequency = 'Frequency is required';
      if (data.threshold?.min === undefined || String(data.threshold.min) === '') newErrors.min = 'Minimum threshold is required';
      if (data.threshold?.target === undefined || String(data.threshold.target) === '') newErrors.target = 'Target threshold is required';
      if (!data.threshold?.unit) newErrors.unit = 'Unit is required';
    }
    if (step === 3) {
      if (!data.owner) newErrors.owner = 'Owner is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(c => c + 1);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
  };

  const handleSubmit = (status: 'draft' | 'active') => {
    let metricName = data.name || 'Metric';
    if (metricId) {
      updateMetric(metricId, { ...data, status });
    } else {
      const newMetric: Metric = {
        ...(data as any),
        status,
        id: `m-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addMetric(newMetric);
    }
    // Show success popup then redirect
    setSuccessPopup({ show: true, name: metricName, status });
    setTimeout(() => {
      setSuccessPopup(p => ({ ...p, show: false }));
      setTimeout(() => router.push('/'), 400);
    }, 3500);
  };

  const steps = [
    { num: 1, title: 'Basic Details' },
    { num: 2, title: 'Measurement' },
    { num: 3, title: 'Alerts & Ownership' },
    { num: 4, title: 'Review & Confirm' }
  ];

  return (
    <div className="max-w-5xl mx-auto w-full pb-20">
      {/* Header and Stepper Row - specifically matching user UI */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">
            {metricId ? 'Edit Metric' : 'Configure Metric'}
          </h1>
          <p className="text-zinc-500">Step {currentStep} of 4: {steps[currentStep-1].title}</p>
        </div>

        {/* Dash Stepper */}
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          {steps.map((s) => (
            <div 
              key={s.num} 
              className={`h-2.5 w-12 rounded-full transition-all duration-300 ${
                s.num <= currentStep 
                  ? 'bg-indigo-600 dark:bg-indigo-500' 
                  : 'bg-zinc-200 dark:bg-zinc-800'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="min-h-[400px] mb-20 p-8 sm:p-10 bg-zinc-50/50 dark:bg-zinc-900/10 backdrop-blur-3xl border border-zinc-200 dark:border-zinc-800 rounded-[2rem] shadow-sm">
        {currentStep === 1 && <WizardStep1 data={data} updateData={updateData} errors={errors} />}
        {currentStep === 2 && <WizardStep2 data={data} updateData={updateData} errors={errors} />}
        {currentStep === 3 && <WizardStep3 data={data} updateData={updateData} errors={errors} />}
        {currentStep === 4 && <WizardStep4 data={data} setStep={setCurrentStep} />}
      </div>

      {/* Floating Action footer matching the UI */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 p-4 px-8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 flex justify-between items-center z-20">
        <div>
          {currentStep > 1 && (
            <Button 
              variant="ghost" 
              onClick={handleBack} 
              className="text-zinc-600 dark:text-zinc-300 font-semibold text-base py-6 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-6 rounded-xl"
            >
              ← Back
            </Button>
          )}
        </div>
        
        <div className="flex gap-4">
          {currentStep === 4 ? (
            <>
              <Button 
                variant="outline" 
                onClick={() => handleSubmit('draft')}
                className="py-6 px-6 font-semibold rounded-xl text-indigo-600 dark:text-indigo-400 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 shadow-sm"
              >
                Save as Draft
              </Button>
              <Button 
                variant="primary" 
                onClick={() => handleSubmit('active')}
                className="py-6 px-6 font-semibold rounded-xl"
              >
                ⚡ {metricId ? 'Save Changes' : 'Activate Metric'}
              </Button>
            </>
          ) : (
             <Button 
                variant="primary" 
                onClick={handleNext}
                className="py-6 px-8 font-semibold rounded-xl shadow-md"
              >
                Continue to {steps[currentStep]?.title}
             </Button>
          )}
        </div>
      </div>
      {/* ── Success Popup ───────────────────────────────────── */}
      <AnimatePresence>
        {successPopup.show && (
          <motion.div
            key="success-overlay"
            className="fixed inset-0 z-[100] flex items-end justify-center pb-12 px-4 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              key="success-card"
              className="pointer-events-auto max-w-md w-full bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden"
              initial={{ y: 80, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 60, opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            >
              {/* top animated progress bar */}
              <motion.div
                className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400"
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 3.5, ease: 'linear' }}
              />

              <div className="p-6 flex items-start gap-5">
                {/* Animated check icon */}
                <div className="relative shrink-0">
                  <motion.div
                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-indigo-500 flex items-center justify-center shadow-lg"
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20, delay: 0.1 }}
                  >
                    <CheckCircle2 className="w-7 h-7 text-white" strokeWidth={2.5} />
                  </motion.div>
                  <motion.div
                    className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-amber-400 rounded-full shadow"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.35, type: 'spring', stiffness: 600 }}
                  >
                    <Sparkles className="w-3 h-3 text-white" />
                  </motion.div>
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <motion.p
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    {successPopup.status === 'draft' ? 'Saved as Draft' : 'Metric Activated'}
                  </motion.p>
                  <motion.h3
                    className="font-bold text-zinc-900 dark:text-white text-lg leading-snug truncate"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {successPopup.name}
                  </motion.h3>
                  <motion.p
                    className="text-sm text-zinc-500 mt-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {successPopup.status === 'draft'
                      ? 'Your metric has been saved. Activate it anytime from the library.'
                      : 'Monitoring is live. Thresholds are now being tracked across your AI fleet.'}
                  </motion.p>
                  <motion.div
                    className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-zinc-400 dark:text-zinc-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <span>Redirecting to Metrics Library</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.div>
                </div>

                {/* Dismiss */}
                <button
                  onClick={() => {
                    setSuccessPopup(p => ({ ...p, show: false }));
                    setTimeout(() => router.push('/'), 400);
                  }}
                  className="shrink-0 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors mt-0.5 p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  aria-label="Dismiss"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
