'use client';

import { createContext, useContext, ReactNode, useState, useEffect } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  jobTitle: string;
  department: string;
  avatarDataUrl: string | null; // base64 data URL for photo
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'System User',
  email: 'user@rait-tracker.com',
  jobTitle: 'Compliance & Governance Team',
  department: 'AI Governance',
  avatarDataUrl: null,
};

const STORAGE_KEY = 'rait-user-profile';

interface ProfileContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  initials: string;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProfile(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  // Derive initials from name
  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');

  return (
    <ProfileContext.Provider value={{ profile, updateProfile, initials }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
