'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { TrendingUp, BarChart3, Clock, Info, ShieldCheck, ShieldAlert } from 'lucide-react';
import { Metric } from '@/types/metric';
import { motion, AnimatePresence } from 'framer-motion';

interface MetricReportTrendsProps {
  currentVal: number;
  metric: Metric;
  chartData: { day: string, val: number }[];
}

export function MetricReportTrends({ currentVal, metric, chartData }: MetricReportTrendsProps) {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
      <Card className="p-6 md:p-10 bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col justify-center animate-in slide-in-from-left duration-500 rounded-[2rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
          <BarChart3 className="w-24 h-24" />
        </div>
        <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          Aggregate Velocity
        </div>
        <div className="flex items-end gap-3 mb-6">
          <h3 className="text-5xl md:text-6xl font-black text-zinc-900 dark:text-white tabular-nums tracking-tighter leading-none">
            {currentVal.toFixed(2)}
          </h3>
          <span className="text-xl text-zinc-400 mb-1 font-black uppercase tracking-widest">{metric.threshold.unit}</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 w-fit px-4 py-2 rounded-xl uppercase tracking-widest shadow-sm shadow-emerald-500/5">
          <TrendingUp className="w-4 h-4" /> 2.1% Alpha Gain
        </div>
      </Card>
      
      <Card className="lg:col-span-2 p-6 md:p-10 bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 shadow-sm animate-in slide-in-from-right duration-500 rounded-[2.5rem] relative">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" /> 14-Day Trajectory Analysis
          </p>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1.5">
               <div className="w-2 h-2 rounded-full bg-indigo-500" />
               <span className="text-[10px] font-black text-zinc-500 uppercase">Within Bounds</span>
             </div>
             <div className="flex items-center gap-1.5">
               <div className="w-2 h-2 rounded-full bg-rose-500" />
               <span className="text-[10px] font-black text-zinc-500 uppercase">Breach</span>
             </div>
          </div>
        </div>
        
        <div className="h-40 md:h-48 flex items-end gap-1.5 md:gap-3 w-full relative">
          {chartData.map((d, i) => {
            const h = (d.val / (metric.threshold.target * 1.5)) * 100;
            const isBreach = d.val > metric.threshold.target;
            
            return (
              <div 
                key={i} 
                className="flex-1 flex flex-col justify-end group cursor-pointer relative h-full"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <AnimatePresence>
                  {hoveredIndex === i && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 z-50 pointer-events-none"
                    >
                      <div className="bg-zinc-900 dark:bg-zinc-800 text-white p-3 rounded-2xl shadow-2xl border border-white/10 min-w-[140px]">
                        <div className="flex items-center justify-between mb-2">
                           <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">{d.day}</span>
                           {isBreach ? <ShieldAlert className="w-3 h-3 text-rose-400" /> : <ShieldCheck className="w-3 h-3 text-emerald-400" />}
                        </div>
                        <div className="flex items-baseline gap-1 mb-1">
                          <span className="text-lg font-black tabular-nums">{d.val.toFixed(2)}</span>
                          <span className="text-[8px] font-bold text-zinc-400 uppercase">{metric.threshold.unit}</span>
                        </div>
                        <div className={`text-[8px] font-black uppercase tracking-tight ${isBreach ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {isBreach ? 'Threshold Breach' : 'Target Adherence'}
                        </div>
                      </div>
                      <div className="w-2 h-2 bg-zinc-900 dark:bg-zinc-800 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2 border-r border-b border-white/10" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div 
                  className={`w-full rounded-t-lg transition-all duration-500 ease-out shadow-lg ${
                    isBreach ? 'bg-rose-500 shadow-rose-500/20' : 'bg-indigo-500 shadow-indigo-500/20'
                  } group-hover:brightness-125 group-hover:scale-y-[1.05] animate-in slide-in-from-bottom duration-500`}
                  style={{ height: `${Math.min(Math.max(h, 8), 100)}%`, transitionDelay: `${i * 10}ms` }}
                />
              </div>
            );
          })}
        </div>

        <div className="flex justify-between border-t border-zinc-100 dark:border-zinc-800 pt-6 mt-6">
          <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest opacity-60 font-black">History</span>
          <span className="text-[10px] font-black text-zinc-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
            Real-time Monitoring <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          </span>
        </div>
      </Card>
    </div>
  );
}
