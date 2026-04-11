'use client';

import * as React from 'react';
import { Bell, Search } from 'lucide-react';
import { Input } from '../ui/Input';
import { useMetrics } from '@/hooks/useMetrics';
import Link from 'next/link';

export function Header() {
  const { searchQuery, setSearchQuery } = useMetrics();
  const [localQuery, setLocalQuery] = React.useState(searchQuery);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);
  return (
    <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-xl sticky top-0 z-10 flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center gap-4 w-full max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <Input 
            type="search" 
            placeholder="Search metrics, categories, or owners..." 
            className="pl-9 bg-zinc-50/50 dark:bg-zinc-900/50 border-none focus-visible:ring-1"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/alerts">
          <button className="relative p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-zinc-950"></span>
          </button>
        </Link>
      </div>
    </header>
  );
}
