import React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';

export default function Header() {
  const currentDate = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  
  // Capitalize first letter
  const formattedDate = currentDate.charAt(0).toUpperCase() + currentDate.slice(1);

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
          <span className="text-white font-bold text-xl">S</span>
        </div>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight leading-none">SePrise</h1>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Gestión de Turnos</p>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-2 text-slate-600 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
          <CalendarIcon className="w-4 h-4 text-indigo-500" />
          <span className="text-sm font-medium">{formattedDate}</span>
        </div>

        <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-none mb-1">Ana Gómez</p>
            <p className="text-xs font-medium text-slate-500">Recepcionista</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-indigo-100 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ana&backgroundColor=e0e7ff" 
              alt="Avatar de Ana Gómez" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
