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
import { CheckCircle2, Sparkles, ArrowRight, Settings } from 'lucide-react';
import { Metric } from '@/types/metric';
import { validateSafeInput, isValidEmail, sanitizeInput } from '@/lib/security';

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
    const sanitizedUpdates: any = {};
    for (const [key, value] of Object.entries(updates)) {
      if (typeof value === 'string' && key !== 'id') {
        sanitizedUpdates[key] = sanitizeInput(value);
      } else {
        sanitizedUpdates[key] = value;
      }
    }
    setData((prev) => ({ ...prev, ...sanitizedUpdates }));
    setErrors({});
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!data.name) newErrors.name = 'Name is required';
      else {
        const securityError = validateSafeInput(data.name, 'Metric Name');
        if (securityError) newErrors.name = securityError;
      }
      if (!data.category) newErrors.category = 'Category is required';
    }
    if (step === 2) {
      if (!data.dataSource) newErrors.dataSource = 'Data Source is required';
      else {
        const securityError = validateSafeInput(data.dataSource, 'Data Source');
        if (securityError) newErrors.dataSource = securityError;
      }
      if (!data.frequency) newErrors.frequency = 'Frequency is required';
      if (data.threshold?.min === undefined || String(data.threshold.min) === '') newErrors.min = 'Minimum threshold is required';
      if (data.threshold?.target === undefined || String(data.threshold.target) === '') newErrors.target = 'Target threshold is required';
      if (!data.threshold?.unit) newErrors.unit = 'Unit is required';
    }
    if (step === 3) {
      if (!data.owner) newErrors.owner = 'Owner is required';
      else {
        const securityError = validateSafeInput(data.owner, 'Owner Name');
        if (securityError) newErrors.owner = securityError;
      }
      
      // Email validation for recipients
      if (data.alertConfig?.recipients) {
        const invalidEmails = data.alertConfig.recipients.filter(email => !isValidEmail(email));
        if (invalidEmails.length > 0) {
          newErrors.recipients = 'One or more recipient emails are invalid.';
        }
      }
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
    <div className="w-full pb-32 px-4 md:px-0">
      {/* Header and Stepper Row - Sticky */}
      <div className="sticky -top-4 md:-top-8 z-30 bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md -mx-4 md:-mx-8 px-4 md:px-8 pt-2 pb-6 mb-8 transition-all border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Settings className="w-6 h-6" />
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase whitespace-nowrap">
                Metric <span className="text-indigo-600 dark:text-indigo-400">Configuration</span>
              </h1>
            </div>
            <p className="text-zinc-500 font-medium text-sm md:text-lg">Step {currentStep} of 4: <span className="text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-wider">{steps[currentStep-1].title}</span></p>
          </div>

          {/* Dash Stepper */}
          <div className="flex items-center gap-1.5 md:gap-2 mb-2">
            {steps.map((s) => (
              <div 
                key={s.num} 
                className={`h-2 md:h-2.5 flex-1 md:w-16 rounded-full transition-all duration-500 ${
                  s.num <= currentStep 
                    ? 'bg-indigo-600 dark:bg-indigo-500 shadow-sm shadow-indigo-600/20' 
                    : 'bg-zinc-200 dark:bg-zinc-800'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="min-h-[400px] mb-12 p-6 sm:p-12 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentStep === 1 && <WizardStep1 data={data} updateData={updateData} errors={errors} />}
            {currentStep === 2 && <WizardStep2 data={data} updateData={updateData} errors={errors} />}
            {currentStep === 3 && <WizardStep3 data={data} updateData={updateData} errors={errors} />}
            {currentStep === 4 && <WizardStep4 data={data} setStep={setCurrentStep} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Action footer optimized for all screens */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 p-4 md:p-6 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 flex justify-between items-center z-50 transition-all duration-300">
        <div className="max-w-5xl mx-auto w-full flex justify-between items-center gap-4">
          <div className="min-w-[80px]">
            {currentStep > 1 && (
              <Button 
                variant="ghost" 
                onClick={handleBack} 
                className="h-12 px-5 font-bold text-zinc-600 dark:text-zinc-300 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                ← Back
              </Button>
            )}
          </div>
          
          <div className="flex gap-3">
            {currentStep === 4 ? (
              <>
                <Button 
                  variant="outline" 
                  onClick={() => handleSubmit('draft')}
                  className="h-12 px-4 md:px-8 font-bold rounded-xl text-indigo-600 dark:text-indigo-400 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm"
                >
                  <span className="hidden xs:inline">Save as Draft</span>
                  <span className="xs:hidden">Draft</span>
                </Button>
                <Button 
                  variant="primary" 
                  onClick={() => handleSubmit('active')}
                  className="h-12 px-6 md:px-10 font-black rounded-xl shadow-lg shadow-indigo-500/10"
                >
                  {metricId ? 'Update' : 'Activate'}
                </Button>
              </>
            ) : (
               <Button 
                  variant="primary" 
                  onClick={handleNext}
                  className="h-12 px-6 md:px-10 font-black rounded-xl shadow-lg shadow-indigo-500/10 flex items-center gap-2 group"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
               </Button>
            )}
          </div>
        </div>
      </div>

      {/* ── Success Popup ───────────────────────────────────── */}
      <AnimatePresence>
        {successPopup.show && (
          <motion.div
            key="success-overlay"
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 pb-24 sm:pb-4 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              key="success-card"
              className="pointer-events-auto max-w-md w-full bg-white dark:bg-zinc-900 rounded-[2rem] shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden"
              initial={{ y: 80, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 60, opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            >
              <motion.div
                className="h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400"
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 3.5, ease: 'linear' }}
              />

              <div className="p-8 flex flex-col items-center text-center gap-4">
                <div className="relative">
                  <motion.div
                    className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-400 to-indigo-500 flex items-center justify-center shadow-lg"
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20, delay: 0.1 }}
                  >
                    <CheckCircle2 className="w-10 h-10 text-white" strokeWidth={2.5} />
                  </motion.div>
                  <motion.div
                    className="absolute -top-1 -right-1 w-6 h-6 flex items-center justify-center bg-amber-400 rounded-full shadow"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.35, type: 'spring', stiffness: 600 }}
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                  </motion.div>
                </div>

                <div className="min-w-0">
                  <motion.p
                    className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    {successPopup.status === 'draft' ? 'Registry Saved' : 'Metric Active'}
                  </motion.p>
                  <motion.h3
                    className="font-black text-zinc-900 dark:text-white text-xl leading-tight mb-2 truncate"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {successPopup.name}
                  </motion.h3>
                  <p className="text-zinc-500 font-medium">
                    {successPopup.status === 'draft'
                      ? 'Your metric configuration has been cached successfully.'
                      : 'Threshold monitoring is now live across the network.'}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
