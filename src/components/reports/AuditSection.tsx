'use client';

import * as React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileOutput } from 'lucide-react';

export function AuditSection() {
  return (
    <Card className="md:col-span-2 p-7 bg-indigo-600 text-white border-transparent shadow-md relative overflow-hidden flex flex-col justify-between group">
      <div className="absolute -top-10 -right-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
        <FileOutput className="w-48 h-48" />
      </div>
      <div className="relative z-10">
         <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-2">Quarterly Audit</p>
         <h3 className="text-2xl font-black mb-1.5 tracking-tight">Generate comprehensive compliance audit</h3>
         <p className="text-sm text-indigo-100 mb-6 max-w-sm font-medium leading-relaxed">
           Packages all historical bounding limits, violation logs, and threshold aggregates into a unified PDF.
         </p>
      </div>
      <Button 
        className="w-fit bg-white text-indigo-600 hover:bg-zinc-100 font-black px-8 py-3 h-auto rounded-xl border-transparent shadow-lg mt-auto relative z-10 print:hidden transition-transform active:scale-95"
        onClick={() => window.print()}
      >
         GENERATE AUDIT PDF
      </Button>
    </Card>
  );
}
