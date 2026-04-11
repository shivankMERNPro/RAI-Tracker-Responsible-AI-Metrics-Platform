'use client';

import { createContext, useContext, ReactNode, useState, useEffect, useMemo } from 'react';
import { Metric } from '@/types/metric';
import { initialMetrics } from '@/lib/mockData';
import { useLocalStorage } from './useLocalStorage';

interface MetricsContextType {
  metrics: Metric[];
  addMetric: (metric: Metric) => void;
  updateMetric: (id: string, updates: Partial<Metric>) => void;
  deleteMetric: (id: string) => void;
  getMetric: (id: string) => Metric | undefined;
  isLoading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeAlertsCount: number;
}

const MetricsContext = createContext<MetricsContextType | undefined>(undefined);

export function MetricsProvider({ children }: { children: ReactNode }) {
  const [storedMetrics, setStoredMetrics, isMounted] = useLocalStorage<Metric[]>('rait-metrics', initialMetrics);

  // Create a clean ref reference so hydration matches server rendering
  const [metrics, setMetricsState] = useState<Metric[]>(initialMetrics);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isMounted) {
      setMetricsState(storedMetrics);
    }
  }, [isMounted, storedMetrics]);

  const addMetric = (metric: Metric) => {
    const newMetrics = [metric, ...metrics];
    setMetricsState(newMetrics);
    setStoredMetrics(newMetrics);
  };

  const updateMetric = (id: string, updates: Partial<Metric>) => {
    const newMetrics = metrics.map((m) => {
      if (m.id === id) {
        return { ...m, ...updates, updatedAt: new Date() };
      }
      return m;
    });
    setMetricsState(newMetrics);
    setStoredMetrics(newMetrics);
  };

  const deleteMetric = (id: string) => {
    const newMetrics = metrics.filter((m) => m.id !== id);
    setMetricsState(newMetrics);
    setStoredMetrics(newMetrics);
  };

  const getMetric = (id: string) => {
    return metrics.find((m) => m.id === id);
  };

  const activeAlertsCount = useMemo(() => {
    return metrics.filter(m => {
      if (m.status !== 'active') return false;
      const seed = m.name.length;
      return (seed % 3) === 0;
    }).length;
  }, [metrics]);

  const value = useMemo(() => ({
    metrics,
    addMetric,
    updateMetric,
    deleteMetric,
    getMetric,
    isLoading: !isMounted,
    searchQuery,
    setSearchQuery,
    activeAlertsCount
  }), [metrics, isMounted, searchQuery, activeAlertsCount]);

  return (
    <MetricsContext.Provider value={value}>
      {children}
    </MetricsContext.Provider>
  );
}

export function useMetrics() {
  const context = useContext(MetricsContext);
  if (context === undefined) {
    throw new Error('useMetrics must be used within a MetricsProvider');
  }
  return context;
}
