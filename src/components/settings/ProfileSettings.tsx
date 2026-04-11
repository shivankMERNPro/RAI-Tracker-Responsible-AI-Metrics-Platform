'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Label } from '@/components/ui/Label';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Upload } from 'lucide-react';
import { UserProfile } from '@/hooks/useProfile';

interface ProfileSettingsProps {
  draft: UserProfile;
  setDraft: React.Dispatch<React.SetStateAction<UserProfile>>;
  initials: string;
}

export function ProfileSettings({ draft, setDraft, initials }: ProfileSettingsProps) {
  const avatarInputRef = React.useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_048_576) {
      alert('Image must be under 1 MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setDraft(prev => ({ ...prev, avatarDataUrl: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  return (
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
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/jpeg,image/png,image/gif"
              className="hidden"
              onChange={handleAvatarChange}
            />
            <Button variant="outline" className="text-xs h-9 rounded-xl gap-2 px-4" onClick={() => avatarInputRef.current?.click()}>
              <Upload className="w-4 h-4" />
              Upload New Avatar
            </Button>
            <p className="text-xs text-zinc-500">JPG, GIF or PNG. 1MB max.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label className="mb-1.5 block">Full Name</Label>
            <Input 
              value={draft.name} 
              onChange={e => setDraft(p => ({ ...p, name: e.target.value }))} 
            />
          </div>
          <div>
            <Label className="mb-1.5 block">Email Address</Label>
            <Input 
              value={draft.email} 
              onChange={e => setDraft(p => ({ ...p, email: e.target.value }))} 
              type="email" 
            />
          </div>
          <div>
            <Label className="mb-1.5 block">Job Title</Label>
            <Input 
              value={draft.jobTitle} 
              onChange={e => setDraft(p => ({ ...p, jobTitle: e.target.value }))} 
            />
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
              <option>Legal & Compliance</option>
            </select>
          </div>
        </div>
      </Card>
    </div>
  );
}
