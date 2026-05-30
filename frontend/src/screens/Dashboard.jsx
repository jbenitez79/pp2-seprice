import React from 'react';
import { CalendarPlus, UserPlus, CalendarCheck, DoorOpen, CreditCard } from 'lucide-react';

export default function Dashboard({ setCurrentScreen }) {
  const actions = [
    { icon: CalendarPlus, title: 'Reservar Turno', desc: 'Asignar un nuevo turno médico', color: 'text-blue-600', bg: 'bg-blue-50', screen: 'reserve' },
    { icon: UserPlus, title: 'Registrar Paciente', desc: 'Añadir datos de un nuevo paciente', color: 'text-emerald-600', bg: 'bg-emerald-50', screen: 'register' },
    { icon: CalendarCheck, title: 'Verificar Turno', desc: 'Validar detalles de un turno existente', color: 'text-amber-600', bg: 'bg-amber-50', screen: 'verify' },
    { icon: DoorOpen, title: 'Asignar Consultorio', desc: 'Asignar consultorio disponible a un médico', color: 'text-purple-600', bg: 'bg-purple-50', screen: 'assign' },
    { icon: CreditCard, title: 'Liquidar Honorarios', desc: 'Administrar y procesar los pagos', color: 'text-rose-600', bg: 'bg-rose-50', screen: 'settlement' },
  ];

  const metrics = [
    { label: 'Turnos Agendados', value: '18', highlight: false },
    { label: 'En Espera', value: '3', highlight: true },
    { label: 'Confirmados', value: '14', highlight: false },
    { label: 'Médicos Presentes', value: '5/10', highlight: false },
  ];

  return (
    <div className="h-full flex flex-col max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">¡Bienvenida, Ana!</h2>
        <p className="text-lg text-slate-500 mt-2 font-medium">¿Qué tarea vamos a gestionar hoy?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentScreen(action.screen)}
            className="group bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 flex flex-col items-start text-left"
          >
            <div className={`p-4 rounded-2xl ${action.bg} mb-5 group-hover:scale-110 transition-transform duration-300`}>
              <action.icon className={`w-8 h-8 ${action.color}`} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{action.title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed">{action.desc}</p>
          </button>
        ))}
      </div>

      <div className="mt-auto">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Resumen del Día</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, idx) => (
            <div key={idx} className={`bg-white p-5 rounded-2xl border ${metric.highlight ? 'border-amber-200 bg-amber-50/30' : 'border-slate-200'} shadow-sm flex flex-col justify-center`}>
              <p className="text-sm font-semibold text-slate-500 mb-1">{metric.label}</p>
              <p className={`text-3xl font-black ${metric.highlight ? 'text-amber-600' : 'text-slate-900'}`}>{metric.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
