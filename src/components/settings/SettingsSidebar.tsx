'use client';

import * as React from 'react';
import { User, Bell, Monitor, LucideIcon } from 'lucide-react';

interface Tab {
  id: string;
  icon: LucideIcon;
  label: string;
}

interface SettingsSidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const TABS: Tab[] = [
  { id: 'profile', icon: User, label: 'Profile' },
  { id: 'appearance', icon: Monitor, label: 'Appearance' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
];

export function SettingsSidebar({ activeTab, setActiveTab }: SettingsSidebarProps) {
  return (
    <div className="w-full md:w-64 flex-shrink-0">
      <nav className="flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-4 md:pb-0 hide-scrollbar">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 whitespace-nowrap ${
                isActive
                  ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm border border-zinc-200/60 dark:border-zinc-700/60 scale-[1.02]'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <tab.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'text-indigo-600 dark:text-indigo-400 scale-110' : 'text-zinc-400'}`} />
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
