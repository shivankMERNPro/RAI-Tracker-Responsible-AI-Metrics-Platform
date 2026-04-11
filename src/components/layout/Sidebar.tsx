'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, PlusCircle, Settings, BarChart2, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProfile } from '@/hooks/useProfile';

const navItems = [
  { href: '/', exact: true, icon: LayoutDashboard, label: 'Metrics Library' },
  { href: '/metrics/new', icon: PlusCircle, label: 'Create Metric' },
  { href: '/reports', icon: BarChart2, label: 'Reports' },
  { href: '/alerts', icon: ShieldAlert, label: 'Alerts' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { profile, initials } = useProfile();

  return (
    <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-xl h-screen sticky top-0 flex flex-col p-4 shadow-sm z-10">
      <div className="flex items-center gap-3 px-2 py-4 mb-8">
        <div className="bg-indigo-600 p-2 rounded-xl text-white">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-xl leading-none text-zinc-900 dark:text-white tracking-tight">
            RAIT <span className="text-indigo-600 dark:text-indigo-400">Tracker</span>
          </h1>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mt-1">Responsible AI</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = item.exact 
            ? pathname === item.href 
            : pathname.startsWith(item.href);
            
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group relative flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ease-out',
                isActive
                  ? 'text-indigo-700 dark:text-indigo-300 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:-translate-y-0.5'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 bg-white dark:bg-zinc-800/80 border border-zinc-200/50 dark:border-zinc-700/50 rounded-xl shadow-sm"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {/* Optional hover background for inactive items */}
              {!isActive && (
                <div className="absolute inset-0 bg-zinc-100 dark:bg-zinc-800/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
              
              <item.icon className={cn(
                "w-5 h-5 relative z-10 transition-colors duration-200",
                isActive ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 group-hover:text-indigo-500"
              )} />
              <span className="relative z-10 tracking-tight">{item.label}</span>
              
              {isActive && (
                <motion.div 
                  layoutId="active-nav-indicator"
                  className="absolute left-0 w-1 h-6 bg-indigo-600 dark:bg-indigo-400 rounded-r-full z-10"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3 px-3 py-2">
          {/* Avatar: photo if uploaded, else initials */}
          {profile.avatarDataUrl ? (
            <img
              src={profile.avatarDataUrl}
              alt={profile.name}
              className="w-8 h-8 rounded-full object-cover border-2 border-indigo-200 dark:border-indigo-800 shadow-sm shrink-0"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-inner flex items-center justify-center text-white font-bold text-sm shrink-0">
              {initials}
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{profile.name}</span>
            <span className="text-xs text-zinc-500 truncate">{profile.jobTitle}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
