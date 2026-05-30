import React from 'react';
import { Home, Users, Calendar, Settings, LogOut } from 'lucide-react';

export default function DoctorSidebar({ setCurrentScreen }) {
  const menuItems = [
    { icon: Home, label: 'Inicio', screen: 'doctor_dashboard' },
    { icon: Users, label: 'Pacientes', screen: 'clinical_history' },
    { icon: Calendar, label: 'Agenda', screen: 'attendance' },
    { icon: Settings, label: 'Configuración', screen: 'doctor_dashboard' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Módulo Médico</h2>
        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => setCurrentScreen(item.screen)}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-200 font-medium"
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-100">
        <button
          onClick={() => setCurrentScreen('login')}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 font-medium"
        >
          <LogOut className="w-5 h-5" />
          Salir
        </button>
      </div>
    </aside>
  );
}
