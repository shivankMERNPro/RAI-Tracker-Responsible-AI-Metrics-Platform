'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Check, Moon, Sun, Smartphone } from 'lucide-react';

interface AppearanceSettingsProps {
  theme: string;
  setTheme: (theme: string) => void;
  density: 'comfortable' | 'compact';
  setDensity: (density: 'comfortable' | 'compact') => void;
}

export function AppearanceSettings({ theme, setTheme, density, setDensity }: AppearanceSettingsProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <Card className="p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Theme Preferences</h2>
        <p className="text-sm text-zinc-500 mb-8">Select or customize your UI theme representation.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {/* Light Theme */}
          <div
            onClick={() => setTheme('light')}
            className={`cursor-pointer group relative rounded-2xl border-2 transition-all p-1 ${
              theme === 'light' 
                ? 'border-indigo-600 dark:border-indigo-500 shadow-md' 
                : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-300'
            }`}
          >
            <div className="bg-zinc-50 rounded-xl h-32 w-full p-3 shadow-inner flex flex-col gap-2">
              <div className="h-4 w-1/3 bg-white rounded-md shadow-sm border border-zinc-100"></div>
              <div className="h-full w-full bg-white rounded-lg shadow-sm border border-zinc-100 p-2 space-y-2">
                <div className="h-2 w-1/2 bg-zinc-200 rounded-sm"></div>
                <div className="h-2 w-3/4 bg-zinc-100 rounded-sm"></div>
              </div>
            </div>
            <div className={`absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center transition-all ${
              theme === 'light' ? 'opacity-100 scale-100' : 'scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100'
            }`}>
              <Check className={`w-4 h-4 ${theme === 'light' ? 'text-indigo-600' : 'text-zinc-300'}`} />
            </div>
            <p className="text-center font-medium text-sm mt-4 text-zinc-700 dark:text-zinc-300 flex items-center justify-center gap-2">
              <Sun className="w-4 h-4" /> Light
            </p>
          </div>

          {/* Dark Theme */}
          <div
            onClick={() => setTheme('dark')}
            className={`cursor-pointer group relative rounded-2xl border-2 transition-all p-1 ${
              theme === 'dark' 
                ? 'border-indigo-600 dark:border-indigo-500 shadow-md' 
                : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-300'
            }`}
          >
            <div className="bg-zinc-950 rounded-xl h-32 w-full p-3 shadow-inner flex flex-col gap-2 border border-zinc-800">
              <div className="h-4 w-1/3 bg-zinc-900 rounded-md shadow-sm border border-zinc-800"></div>
              <div className="h-full w-full bg-zinc-900 rounded-lg shadow-sm border border-zinc-800 p-2 space-y-2">
                <div className="h-2 w-1/2 bg-zinc-800 rounded-sm"></div>
                <div className="h-2 w-3/4 bg-zinc-800/50 rounded-sm"></div>
              </div>
            </div>
            <div className={`absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center transition-all ${
              theme === 'dark' ? 'opacity-100 scale-100' : 'scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100'
            }`}>
              <Check className={`w-4 h-4 ${theme === 'dark' ? 'text-indigo-600' : 'text-zinc-300'}`} />
            </div>
            <p className="text-center font-medium text-sm mt-4 text-zinc-700 dark:text-zinc-300 flex items-center justify-center gap-2">
              <Moon className="w-4 h-4" /> Dark
            </p>
          </div>

          {/* System Theme */}
          <div
            onClick={() => setTheme('system')}
            className={`cursor-pointer group relative rounded-2xl border-2 transition-all p-1 ${
              theme === 'system' 
                ? 'border-indigo-600 dark:border-indigo-500 shadow-md' 
                : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-300'
            }`}
          >
            <div className="bg-gradient-to-br from-zinc-100 to-zinc-900 rounded-xl h-32 w-full p-3 shadow-inner flex flex-col gap-2 border border-zinc-800/20">
              <div className="h-4 w-1/3 bg-white/50 rounded-md backdrop-blur-md border border-white/20"></div>
              <div className="h-full w-full bg-white/10 rounded-lg backdrop-blur-md border border-white/10 p-2 space-y-2">
                <div className="h-2 w-1/2 bg-white/40 rounded-sm"></div>
                <div className="h-2 w-3/4 bg-black/20 rounded-sm"></div>
              </div>
            </div>
            <div className={`absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center transition-all ${
              theme === 'system' ? 'opacity-100 scale-100' : 'scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100'
            }`}>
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
            <label className={`cursor-pointer flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all ${
              density === 'comfortable' 
                ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-500/10 shadow-sm' 
                : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
            }`}>
              <input 
                type="radio" 
                checked={density === 'comfortable'} 
                onChange={() => setDensity('comfortable')} 
                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500" 
              />
              <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">Comfortable</span>
            </label>
            <label className={`cursor-pointer flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all ${
              density === 'compact' 
                ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-500/10 shadow-sm' 
                : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900'
            }`}>
              <input 
                type="radio" 
                checked={density === 'compact'} 
                onChange={() => setDensity('compact')} 
                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500" 
              />
              <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">Compact</span>
            </label>
          </div>
        </div>
      </Card>
    </div>
  );
}
