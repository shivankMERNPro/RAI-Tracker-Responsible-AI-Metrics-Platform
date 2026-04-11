'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, PlusCircle, Settings, BarChart2, ShieldAlert, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useProfile } from '@/hooks/useProfile';

const navItems = [
  { href: '/', exact: true, icon: LayoutDashboard, label: 'Metrics Library' },
  { href: '/metrics/new', icon: PlusCircle, label: 'Create Metric' },
  { href: '/reports', icon: BarChart2, label: 'Reports' },
  { href: '/alerts', icon: ShieldAlert, label: 'Alerts' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();
  const { profile, initials } = useProfile();

  return (
    <aside className="w-full lg:w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-xl h-full lg:h-screen lg:sticky top-0 flex flex-col p-4 shadow-sm z-10 transition-all duration-300">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3 px-2 py-4">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-600/20">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-black text-xl leading-none text-zinc-900 dark:text-white tracking-tighter">
              RAIT <span className="text-indigo-600 dark:text-indigo-400">Tracker</span>
            </h1>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-black mt-1 opacity-70">Responsible AI</p>
          </div>
        </div>
        
        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="lg:hidden p-2 text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1.5 px-1">
        {navItems.map((item) => {
          const isActive = item.exact 
            ? pathname === item.href 
            : pathname.startsWith(item.href);
            
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'group relative flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ease-out',
                isActive
                  ? 'text-indigo-700 dark:text-indigo-300 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:translate-x-1'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 bg-white dark:bg-zinc-800/80 border border-zinc-100 dark:border-zinc-700/50 rounded-2xl shadow-sm"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {!isActive && (
                <div className="absolute inset-0 bg-zinc-100 dark:bg-zinc-800/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
              
              <item.icon className={cn(
                "w-5.5 h-5.5 relative z-10 transition-colors duration-200",
                isActive ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 group-hover:text-indigo-500"
              )} />
              <span className="relative z-10 tracking-tight">{item.label}</span>
              
              {isActive && (
                <motion.div 
                  layoutId="active-nav-indicator"
                  className="absolute left-0 w-1.5 h-6 bg-indigo-600 dark:bg-indigo-400 rounded-r-full z-10 shadow-[2px_0_8px_rgba(79,70,229,0.3)]"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800/50">
        <div className="flex items-center gap-3 px-3 py-2 bg-white dark:bg-zinc-900/50 rounded-2xl border border-zinc-100 dark:border-zinc-800/50 shadow-sm">
          {profile.avatarDataUrl ? (
            <img
              src={profile.avatarDataUrl}
              alt={profile.name}
              className="w-9 h-9 rounded-xl object-cover border-2 border-indigo-100 dark:border-indigo-800/50 shadow-sm shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-indigo-700 shadow-lg flex items-center justify-center text-white font-black text-xs shrink-0 tracking-widest">
              {initials}
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black text-zinc-900 dark:text-zinc-100 truncate tracking-tight">{profile.name}</span>
            <span className="text-[10px] font-bold text-zinc-500 truncate uppercase tracking-widest opacity-70">{profile.jobTitle}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
