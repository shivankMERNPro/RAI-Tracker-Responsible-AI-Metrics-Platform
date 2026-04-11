'use client';

import * as React from 'react';
import { Settings, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useProfile } from '@/hooks/useProfile';
import { ProfileSettings } from '@/components/settings/ProfileSettings';
import { AppearanceSettings } from '@/components/settings/AppearanceSettings';
import { SettingsSidebar } from '@/components/settings/SettingsSidebar';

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
  React.useEffect(() => { setDraft({ ...profile }); }, [profile.name]);

  const handleSaveAll = () => {
    setIsSaving(true);
    setTimeout(() => {
      updateProfile(draft);
      setIsSaving(false);
      setIsSaved(true);
      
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
      {/* Header Section - Sticky on Web */}
      <div className="lg:sticky lg:-top-8 lg:z-30 lg:bg-[#FAFAFA]/80 dark:lg:bg-[#09090B]/80 lg:backdrop-blur-md lg:-mx-8 lg:px-8 lg:pt-2 lg:pb-6 mb-8 transition-all border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white mb-2 tracking-tighter flex items-center gap-3 uppercase">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Settings className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              System <span className="text-indigo-600 dark:text-indigo-400">Settings</span>
            </h1>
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
          {activeTab === 'profile' && (
            <ProfileSettings draft={draft} setDraft={setDraft} initials={initials} />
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
