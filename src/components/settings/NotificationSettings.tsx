'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Mail, Bell } from 'lucide-react';

export function NotificationSettings() {
  const notifications = [
    { 
      title: "Critical Threshold Breaches", 
      desc: "Immediate notification when a P1 metric falls out of acceptable bound logic.", 
      email: true, 
      app: true 
    },
    { 
      title: "System Drift Warning", 
      desc: "Notification when predictive models trigger warnings.", 
      email: false, 
      app: true 
    },
    { 
      title: "Weekly Governance Report", 
      desc: "Digest of all tracked metrics sent every Monday.", 
      email: true, 
      app: false 
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <Card className="p-8 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">Notification Routing</h2>
        <p className="text-sm text-zinc-500 mb-8">Manage how and when you receive different types of alerts.</p>

        <div className="space-y-6">
          {notifications.map((notif, i) => (
            <div 
              key={i} 
              className="flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-zinc-100 dark:border-zinc-800 last:border-0 last:pb-0 gap-4 group"
            >
              <div className="flex-1">
                <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {notif.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed max-w-lg">{notif.desc}</p>
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer group/label">
                  <input 
                    type="checkbox" 
                    defaultChecked={notif.email} 
                    className="w-4 h-4 rounded-md border-zinc-300 text-indigo-600 focus:ring-indigo-500 transition-all" 
                  />
                  <span className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 group-hover/label:text-zinc-900 dark:group-hover/label:text-zinc-200">
                    <Mail className="w-4 h-4" /> Email
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group/label">
                  <input 
                    type="checkbox" 
                    defaultChecked={notif.app} 
                    className="w-4 h-4 rounded-md border-zinc-300 text-indigo-600 focus:ring-indigo-500 transition-all" 
                  />
                  <span className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 group-hover/label:text-zinc-900 dark:group-hover/label:text-zinc-200">
                    <Bell className="w-4 h-4" /> Push
                  </span>
                </label>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
