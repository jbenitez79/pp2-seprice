import React from 'react';
import { Calendar as CalendarIcon, UserRound } from 'lucide-react';

export default function DoctorHeader() {
  const currentDate = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  
  const formattedDate = currentDate.charAt(0).toUpperCase() + currentDate.slice(1);

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-200">
          <span className="text-white font-bold text-xl">S</span>
        </div>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight leading-none">SePrise</h1>
          <p className="text-xs font-semibold text-teal-600 uppercase tracking-widest">Módulo Médico</p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-2 text-slate-600 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
          <CalendarIcon className="w-4 h-4 text-teal-500" />
          <span className="text-sm font-medium">{formattedDate}</span>
        </div>

        <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-none mb-1">Médico: Dr. Carlos García</p>
            <p className="text-xs font-medium text-teal-600">Consultorio 1</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-teal-50 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
            <UserRound className="w-6 h-6 text-teal-600" />
          </div>
        </div>
      </div>
    </header>
  );
}
