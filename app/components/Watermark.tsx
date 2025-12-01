// components/Watermark.tsx
'use client';

import React from 'react';
import { Heart, Users } from 'lucide-react';

const Watermark = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none select-none">
      <div className="bg-gradient-to-br from-black/90 to-slate-800/90 backdrop-blur-md text-white rounded-2xl px-6 py-4 shadow-2xl border border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-xs font-bold border-2 border-white">E</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-xs font-bold border-2 border-white">I</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-xs font-bold border-2 border-white">P</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-xs font-bold border-2 border-white">Pa</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center text-xs font-bold border-2 border-white">D</div>
          </div>
          <div className="text-left">
            <p className="text-xs opacity-75 flex items-center gap-1">
              <Users className="w-3 h-3" /> Equipo 5 Finanzas
            </p>
            <p className="text-sm font-bold leading-tight">
              Estefanía • Iris • Paulina • Paola • Daniela
            </p>
            <p className="text-xs opacity-60 flex items-center gap-1 mt-1">
              <Heart className="w-3 h-3 text-red-400 animate-pulse" />
              Con pasión y excelencia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Watermark;