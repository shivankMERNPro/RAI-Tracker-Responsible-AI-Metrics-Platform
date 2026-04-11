import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { MetricsProvider } from '@/hooks/useMetrics';
import { ProfileProvider } from '@/hooks/useProfile';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RAIT Tracker - Responsible AI Metrics',
  description: 'A Responsible AI Metrics Configuration platform.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased h-full">
      <body className={`${inter.className} min-h-full bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 selection:bg-indigo-500/30`}>
        <ProfileProvider>
          <MetricsProvider>
            {children}
          </MetricsProvider>
        </ProfileProvider>
      </body>
    </html>
  );
}
