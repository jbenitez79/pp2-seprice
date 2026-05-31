import React, { useState } from 'react';
import { Home, Users, Calendar, Settings, LogOut } from 'lucide-react';

export default function Sidebar({ setCurrentScreen }) {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const menuItems = [
    { icon: Home, label: 'Inicio', screen: 'dashboard' },
    { icon: Users, label: 'Directorio de Pacientes', screen: 'patient_directory' },
    { icon: Calendar, label: 'Agenda', screen: 'agenda' },
    { icon: Calendar, label: 'Reservar Turno', screen: 'reserve' },
    { icon: Settings, label: 'Configuración', screen: 'dashboard' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Menú Principal</h2>
        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => setCurrentScreen(item.screen)}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200 font-medium"
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-100 relative">
        {showLogoutConfirm ? (
          <div className="absolute bottom-full left-4 right-4 mb-4 bg-white p-4 rounded-2xl shadow-xl border border-slate-200 animate-in slide-in-from-bottom-2">
            <p className="text-sm font-bold text-slate-800 mb-3 text-center">¿Seguro que deseas salir?</p>
            <div className="flex gap-2">
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 px-3 py-2 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors">Cancelar</button>
              <button onClick={() => setCurrentScreen('login')} className="flex-1 px-3 py-2 text-xs font-bold bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">Salir</button>
            </div>
          </div>
        ) : null}

        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 font-medium"
        >
          <LogOut className="w-5 h-5" />
          Salir
        </button>
      </div>
    </aside>
  );
}
