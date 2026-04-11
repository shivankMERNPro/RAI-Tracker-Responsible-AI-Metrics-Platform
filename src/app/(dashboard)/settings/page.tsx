'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Label } from '@/components/ui/Label';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Settings, User, Bell, Monitor, Check, Moon, Sun, Mail, MessageSquare, Smartphone } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';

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

  // Local draft of profile fields (committed on Save)
  const [draft, setDraft] = React.useState({ ...profile });
  React.useEffect(() => { setDraft({ ...profile }); }, [profile.name]);

  const avatarInputRef = React.useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_048_576) { alert('Image must be under 1 MB'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setDraft(prev => ({ ...prev, avatarDataUrl: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  // Functional mock states removed (security + api tabs gone)

  const handleSaveAll = () => {
    setIsSaving(true);
    setTimeout(() => {
      // Persist profile draft to context → localStorage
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
      // Apply density
      document.documentElement.dataset.density = density;
      localStorage.setItem('rait-density', density);

      setTimeout(() => setIsSaved(false), 3000);
    }, 800);
  };


  const tabs = [
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'appearance', icon: Monitor, label: 'Appearance' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
  ];


  return (
    <div className="max-w-6xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight flex items-center gap-3">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <Settings className="w-6 h-6" />
            </div>
            System Settings
          </h1>
          <p className="text-zinc-500 max-w-2xl text-lg">Manage your account preferences, notification rules, and platform appearance.</p>
        </div>
        <div className="flex gap-3">
          <Button
            variant={isSaved ? "outline" : "primary"}
            onClick={handleSaveAll}
            disabled={isSaving}
            className={`transition-all duration-300 w-40 ${isSaved ? 'text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400' : ''}`}
          >
            {isSaving ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...
              </span>
            ) : isSaved ? (
              <span className="flex items-center gap-2"><Check className="w-4 h-4" /> Saved Changes</span>
            ) : (
              'Save All Changes'
            )}
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 flex-shrink-0">
          <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${isActive
                      ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm border border-zinc-200/60 dark:border-zinc-700/60'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/40'
                    }`}
                >
                  <tab.icon className={`w-5 h-5 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex-1 min-w-0">
          {/* PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <Card className="p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">Personal Information</h2>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
                  {/* Avatar preview */}
                  {draft.avatarDataUrl ? (
                    <img
                      src={draft.avatarDataUrl}
                      alt={draft.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-zinc-900 shadow-md flex-shrink-0"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-inner flex items-center justify-center text-white font-bold text-3xl border-4 border-white dark:border-zinc-900 flex-shrink-0">
                      {initials}
                    </div>
                  )}
                  <div className="space-y-2">
                    {/* Hidden real file input */}
                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/gif"
                      className="hidden"
                      onChange={handleAvatarChange}
                    />
                    <Button variant="outline" className="text-xs h-8" onClick={() => avatarInputRef.current?.click()}>
                      Upload New Avatar
                    </Button>
                    <p className="text-xs text-zinc-500">JPG, GIF or PNG. 1MB max.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="mb-1.5 block">Full Name</Label>
                    <Input value={draft.name} onChange={e => setDraft(p => ({ ...p, name: e.target.value }))} />
                  </div>
                  <div>
                    <Label className="mb-1.5 block">Email Address</Label>
                    <Input value={draft.email} onChange={e => setDraft(p => ({ ...p, email: e.target.value }))} type="email" />
                  </div>
                  <div>
                    <Label className="mb-1.5 block">Job Title</Label>
                    <Input value={draft.jobTitle} onChange={e => setDraft(p => ({ ...p, jobTitle: e.target.value }))} />
                  </div>
                  <div>
                    <Label className="mb-1.5 block">Department</Label>
                    <select
                      className="flex h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 shadow-sm transition-all"
                      value={draft.department}
                      onChange={e => setDraft(p => ({ ...p, department: e.target.value }))}
                    >
                      <option>AI Governance</option>
                      <option>Engineering</option>
                      <option>Legal &amp; Compliance</option>
                    </select>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* APPEARANCE */}
          {activeTab === 'appearance' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <Card className="p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Theme Preferences</h2>
                <p className="text-sm text-zinc-500 mb-8">Select or customize your UI theme representation.</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                  {/* Light Theme */}
                  <div
                    onClick={() => setTheme('light')}
                    className={`cursor-pointer group relative rounded-2xl border-2 transition-all p-1 ${theme === 'light' ? 'border-indigo-600 dark:border-indigo-500' : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-300'}`}
                  >
                    <div className="bg-zinc-50 rounded-xl h-32 w-full p-3 shadow-inner flex flex-col gap-2">
                      <div className="h-4 w-1/3 bg-white rounded-md shadow-sm border border-zinc-100"></div>
                      <div className="h-full w-full bg-white rounded-lg shadow-sm border border-zinc-100 p-2 space-y-2">
                        <div className="h-2 w-1/2 bg-zinc-200 rounded-sm"></div>
                        <div className="h-2 w-3/4 bg-zinc-100 rounded-sm"></div>
                      </div>
                    </div>
                    <div className={`absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center transition-all ${theme === 'light' ? 'opacity-100 translate-y-0 text-indigo-600' : 'translate-y-2 opacity-0 group-hover:opacity-100'}`}>
                      <Check className={`w-4 h-4 ${theme === 'light' ? 'text-indigo-600' : 'text-zinc-300'}`} />
                    </div>
                    <p className="text-center font-medium text-sm mt-4 text-zinc-700 dark:text-zinc-300 flex items-center justify-center gap-2">
                      <Sun className="w-4 h-4" /> Light
                    </p>
                  </div>

                  {/* Dark Theme */}
                  <div
                    onClick={() => setTheme('dark')}
                    className={`cursor-pointer group relative rounded-2xl border-2 transition-all p-1 ${theme === 'dark' ? 'border-indigo-600 dark:border-indigo-500' : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-300'}`}
                  >
                    <div className="bg-zinc-950 rounded-xl h-32 w-full p-3 shadow-inner flex flex-col gap-2 border border-zinc-800">
                      <div className="h-4 w-1/3 bg-zinc-900 rounded-md shadow-sm border border-zinc-800"></div>
                      <div className="h-full w-full bg-zinc-900 rounded-lg shadow-sm border border-zinc-800 p-2 space-y-2">
                        <div className="h-2 w-1/2 bg-zinc-800 rounded-sm"></div>
                        <div className="h-2 w-3/4 bg-zinc-800/50 rounded-sm"></div>
                      </div>
                    </div>
                    <div className={`absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center transition-all ${theme === 'dark' ? 'opacity-100 translate-y-0 text-indigo-600' : 'translate-y-2 opacity-0 group-hover:opacity-100'}`}>
                      <Check className={`w-4 h-4 ${theme === 'dark' ? 'text-indigo-600' : 'text-zinc-300'}`} />
                    </div>
                    <p className="text-center font-medium text-sm mt-4 text-zinc-700 dark:text-zinc-300 flex items-center justify-center gap-2">
                      <Moon className="w-4 h-4" /> Dark
                    </p>
                  </div>

                  {/* System Theme */}
                  <div
                    onClick={() => setTheme('system')}
                    className={`cursor-pointer group relative rounded-2xl border-2 transition-all p-1 ${theme === 'system' ? 'border-indigo-600 dark:border-indigo-500' : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-300'}`}
                  >
                    <div className="bg-gradient-to-br from-zinc-100 to-zinc-900 rounded-xl h-32 w-full p-3 shadow-inner flex flex-col gap-2 border border-zinc-800/20">
                      <div className="h-4 w-1/3 bg-white/50 rounded-md backdrop-blur-md border border-white/20"></div>
                      <div className="h-full w-full bg-white/10 rounded-lg backdrop-blur-md border border-white/10 p-2 space-y-2">
                        <div className="h-2 w-1/2 bg-white/40 rounded-sm"></div>
                        <div className="h-2 w-3/4 bg-black/20 rounded-sm"></div>
                      </div>
                    </div>
                    <div className={`absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center transition-all ${theme === 'system' ? 'opacity-100 translate-y-0 text-indigo-600' : 'translate-y-2 opacity-0 group-hover:opacity-100'}`}>
                      <Check className={`w-4 h-4 ${theme === 'system' ? 'text-indigo-600' : 'text-zinc-300'}`} />
                    </div>
                    <p className="text-center font-medium text-sm mt-4 text-zinc-700 dark:text-zinc-300 flex items-center justify-center gap-2">
                      <Smartphone className="w-4 h-4" /> System
                    </p>
                  </div>
                </div>

                <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
                  <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Display Density</h2>
                  <p className="text-sm text-zinc-500 mb-6">Choose how much information is shown on screen.</p>
                  <div className="flex gap-4">
                    <label className={`cursor-pointer flex items-center gap-3 px-4 py-3 rounded-xl border ${density === 'comfortable' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-500/10' : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}>
                      <input type="radio" checked={density === 'comfortable'} onChange={() => setDensity('comfortable')} className="w-4 h-4 text-indigo-600 focus:ring-indigo-500" />
                      <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100">Comfortable</span>
                    </label>
                    <label className={`cursor-pointer flex items-center gap-3 px-4 py-3 rounded-xl border ${density === 'compact' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-500/10' : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}>
                      <input type="radio" checked={density === 'compact'} onChange={() => setDensity('compact')} className="w-4 h-4 text-indigo-600 focus:ring-indigo-500" />
                      <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100">Compact</span>
                    </label>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <Card className="p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Notification Routing</h2>
                <p className="text-sm text-zinc-500 mb-8">Manage how and when you receive different types of alerts.</p>

                <div className="space-y-6">
                  {[
                    { title: "Critical Threshold Breaches", desc: "Immediate notification when a P1 metric falls out of acceptable bound logic.", email: true, app: true },
                    { title: "System Drift Warning", desc: "Notification when predictive models trigger warnings.", email: false, app: true },
                    { title: "Weekly Governance Report", desc: "Digest of all tracked metrics sent every Monday.", email: true, app: false },
                  ].map((notif, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between py-5 border-b border-zinc-100 dark:border-zinc-800 last:border-0 last:pb-0 gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">{notif.title}</h3>
                        <p className="text-sm text-zinc-500">{notif.desc}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" defaultChecked={notif.email} className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500" />
                          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5"><Mail className="w-4 h-4" /> Email</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" defaultChecked={notif.app} className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500" />
                          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5"><Bell className="w-4 h-4" /> Push</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
