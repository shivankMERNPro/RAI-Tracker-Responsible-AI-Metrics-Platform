'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileOutput, ShieldCheck, Download } from 'lucide-react';

export function AuditSection() {
  return (
    <Card className="p-6 md:p-8 bg-indigo-600 text-white border-transparent shadow-xl relative overflow-hidden flex flex-col justify-between group rounded-[2.5rem]">
      {/* Decorative background element */}
      <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-110 transition-transform duration-1000 group-hover:rotate-12 pointer-events-none">
        <FileOutput className="w-56 h-56" />
      </div>
      
      <div className="relative z-10">
         <div className="flex items-center gap-2 mb-4 bg-white/10 w-fit px-3 py-1 rounded-full backdrop-blur-md">
           <ShieldCheck className="w-4 h-4 text-indigo-200" />
           <p className="text-[10px] font-black text-indigo-100 uppercase tracking-widest">Compliance Audit</p>
         </div>
         <h3 className="text-xl md:text-2xl font-black mb-2 tracking-tight leading-tight">Generate comprehensive compliance documentation</h3>
         <p className="text-xs md:text-sm text-indigo-100/80 mb-8 max-w-sm font-medium leading-relaxed">
           Packages all historical bounding limits, violation logs, and threshold aggregates into a unified PDF.
         </p>
      </div>

      <Button 
        className="w-full sm:w-fit bg-white text-indigo-600 hover:bg-zinc-100 font-black px-8 py-4 h-auto rounded-2xl border-transparent shadow-2xl mt-auto relative z-10 print:hidden transition-all active:scale-95 text-xs uppercase tracking-widest gap-2"
        onClick={() => window.print()}
      >
         <Download className="w-4 h-4" /> GENERATE AUDIT PDF
      </Button>
    </Card>
  );
}
