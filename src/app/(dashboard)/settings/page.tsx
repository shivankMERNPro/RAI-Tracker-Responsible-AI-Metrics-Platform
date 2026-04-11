'use client';

import * as React from 'react';
import { Button } from '@/components/ui/Button';
import { ProfileSettings } from '@/components/settings/ProfileSettings';
import { AppearanceSettings } from '@/components/settings/AppearanceSettings';
import { SettingsSidebar } from '@/components/settings/SettingsSidebar';
import { useProfile, UserProfile } from '@/hooks/useProfile';
import { sanitizeInput, validateSafeInput, isValidEmail } from '@/lib/security';
import { Settings, Check, AlertTriangle } from 'lucide-react';

export default function SettingsModule() {
  const { profile, updateProfile, initials } = useProfile();
  const [activeTab, setActiveTab] = React.useState('profile');
  const [theme, setTheme] = React.useState('system');
  const [density, setDensity] = React.useState<'comfortable' | 'compact'>('comfortable');
  const [isSaving, setIsSaving] = React.useState(false);
  const [isSaved, setIsSaved] = React.useState(false);

  // Restore density from localStorage on mount
  React.useEffect(() => {
    const saved = localStorage.getItem('rait-density') as 'comfortable' | 'compact' | null;
    if (saved) {
      setDensity(saved);
      document.documentElement.dataset.density = saved;
    }
  }, []);

  // Local draft of profile fields
  const [draft, setDraft] = React.useState({ ...profile });
  const [securityErrors, setSecurityErrors] = React.useState<string[]>([]);
  React.useEffect(() => { setDraft({ ...profile }); }, [profile.name]);

  const handleUpdateDraft = (updates: Partial<UserProfile>) => {
    const sanitizedUpdates: any = {};
    for (const [key, value] of Object.entries(updates)) {
      if (typeof value === 'string' && key !== 'avatarDataUrl') {
        sanitizedUpdates[key] = sanitizeInput(value);
      } else {
        sanitizedUpdates[key] = value;
      }
    }
    setDraft(prev => ({ ...prev, ...sanitizedUpdates }));
    setSecurityErrors([]);
  };

  const handleSaveAll = () => {
    // Security & Presence validation
    const errors: string[] = [];
    
    if (!draft.name?.trim()) errors.push('Full Name is required and cannot be empty.');
    else {
      const securityError = validateSafeInput(draft.name, 'Name');
      if (securityError) errors.push(securityError);
    }
    
    if (!draft.email?.trim()) errors.push('Email Address is required.');
    else if (!isValidEmail(draft.email)) errors.push('Please enter a valid business email address.');
    
    if (!draft.jobTitle?.trim()) errors.push('Job Title is required.');
    else {
      const securityError = validateSafeInput(draft.jobTitle, 'Job Title');
      if (securityError) errors.push(securityError);
    }

    if (errors.length > 0) {
      setSecurityErrors(errors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      const cleanedProfile = {
        ...draft,
        name: draft.name?.trim() || '',
        email: draft.email?.trim() || '',
        jobTitle: draft.jobTitle?.trim() || '',
      };
      updateProfile(cleanedProfile);
      setIsSaving(false);
      setIsSaved(true);
      // ... rest of the logic
      
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else if (theme === 'light') {
        document.documentElement.classList.remove('dark');
      } else {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }

      document.documentElement.dataset.density = density;
      localStorage.setItem('rait-density', density);

      setTimeout(() => setIsSaved(false), 3000);
    }, 800);
  };

  return (
    <div className="pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section - Sticky */}
      <div className="sticky -top-4 md:-top-8 z-30 bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-md -mx-4 md:-mx-8 px-4 md:px-8 pt-2 pb-6 mb-8 transition-all border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Settings className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h1 className="text-xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tighter uppercase leading-tight">
                System <span className="text-indigo-600 dark:text-indigo-400">Settings</span>
              </h1>
            </div>
            <p className="text-zinc-500 max-w-2xl text-sm md:text-lg font-medium">Manage your account preferences, notification rules, and platform appearance.</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant={isSaved ? "outline" : "primary"}
              onClick={handleSaveAll}
              disabled={isSaving}
              className={`transition-all duration-300 w-full md:w-48 h-12 md:h-14 rounded-2xl font-black text-xs uppercase tracking-widest ${
                isSaved ? 'text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400' : 'shadow-xl shadow-indigo-600/20'
              }`}
            >
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...
                </span>
              ) : isSaved ? (
                <span className="flex items-center gap-2"><Check className="w-4 h-4" /> Saved</span>
              ) : (
                'Save All Changes'
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        <SettingsSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="flex-1 min-w-0">
          {securityErrors.length > 0 && (
            <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 rounded-2xl flex items-start gap-3 animate-in slide-in-from-top-2">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-rose-900 dark:text-rose-100 uppercase tracking-tight">Security Validation Failed</p>
                <ul className="text-xs text-rose-600 dark:text-rose-400 font-medium list-disc list-inside">
                  {securityErrors.map((err, i) => <li key={i}>{err}</li>)}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <ProfileSettings draft={draft} initials={initials} onUpdate={handleUpdateDraft} />
          )}

          {activeTab === 'appearance' && (
            <AppearanceSettings 
              theme={theme} 
              setTheme={setTheme} 
              density={density} 
              setDensity={setDensity} 
            />
          )}

        </div>
      </div>
    </div>
  );
}
