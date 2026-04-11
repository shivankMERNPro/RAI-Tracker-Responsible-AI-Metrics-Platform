'use client';

import * as React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { Input } from '../ui/Input';
import { useMetrics } from '@/hooks/useMetrics';
import Link from 'next/link';
import { sanitizeInput } from '@/lib/security';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { searchQuery, setSearchQuery } = useMetrics();
  const [localQuery, setLocalQuery] = React.useState(searchQuery);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  return (
    <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between px-4 md:px-8 shadow-sm">
      <div className="flex items-center gap-3 md:gap-4 w-full max-w-md">
        <button 
          onClick={onMenuToggle}
          className="lg:hidden p-2 -ml-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-indigo-500 transition-colors" />
          <Input 
            type="search" 
            placeholder="Search registry..." 
            className="pl-9 h-10 bg-zinc-100/50 dark:bg-zinc-900/50 border-none transition-all focus-visible:ring-2 focus-visible:ring-indigo-500/20 text-sm md:text-base font-medium rounded-xl"
            value={localQuery}
            onChange={(e) => setLocalQuery(sanitizeInput(e.target.value))}
            aria-label="Search AI metrics by name or category"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Notifications removed as per request */}
      </div>
    </header>
  );
}
