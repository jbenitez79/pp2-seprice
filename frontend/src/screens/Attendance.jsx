import React, { useState, useEffect } from 'react';
import { ChevronLeft, Check, X, Bell } from 'lucide-react';

export default function Attendance({ setCurrentScreen }) {
  const [appointments, setAppointments] = useState([
    { id: 1, time: '09:00 AM', name: 'Juan Antonio Pérez García', dni: '12.345.678', age: 34, status: 'pending' },
    { id: 2, name: 'María González López', time: '09:30 AM', dni: '9.876.543', age: 45, status: 'attended' },
    { id: 3, name: 'Carlos Sánchez M.', time: '10:00 AM', dni: '32.145.987', age: 28, status: 'pending' },
    { id: 4, name: 'Laura Gómez O.', time: '11:00 AM', dni: '40.231.555', age: 19, status: 'absent' },
    { id: 5, name: 'Roberto Díaz', time: '11:30 AM', dni: '18.999.000', age: 62, status: 'pending' },
  ]);

  const [notification, setNotification] = useState(null);

  const handleStatusChange = (id, newStatus, patientName) => {
    setAppointments(prev => prev.map(app => app.id === id ? { ...app, status: newStatus } : app));
    
    // Simular guardado en base de datos
    const statusText = newStatus === 'attended' ? 'ATENDIDO' : 'AUSENTE';
    setNotification(`Paciente ${patientName} marcado como ${statusText} exitosamente.`);
    
    // Auto ocultar notificacion
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  return (
    <div className="h-full flex flex-col max-w-6xl mx-auto relative">
      {/* Toast Notification (C 011) */}
      {notification && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 bg-teal-800 text-white px-6 py-3 rounded-full shadow-lg shadow-teal-900/20 flex items-center gap-2 animate-in slide-in-from-top-4 fade-in">
          <Bell className="w-4 h-4" />
          <span className="font-bold text-sm">{notification}</span>
        </div>
      )}

      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={() => setCurrentScreen('doctor_dashboard')}
          className="flex items-center gap-2 text-slate-500 hover:text-teal-600 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-teal-200 transition-colors shadow-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver al Centro de Comandos
        </button>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Citas del Día: Martes 15 de Octubre</h2>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-sm uppercase text-slate-500 tracking-wider">
                <th className="py-4 px-6 font-bold">Hora de Cita</th>
                <th className="py-4 px-6 font-bold">Nombre Completo</th>
                <th className="py-4 px-6 font-bold">Identificador (RUT/DNI)</th>
                <th className="py-4 px-6 font-bold text-center">Edad</th>
                <th className="py-4 px-6 font-bold text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {appointments.map(app => (
                <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 font-bold text-slate-700 whitespace-nowrap">{app.time}</td>
                  <td className="py-5 px-6 font-bold text-slate-900">{app.name}</td>
                  <td className="py-5 px-6 font-medium text-slate-500">{app.dni}</td>
                  <td className="py-5 px-6 font-medium text-slate-600 text-center">{app.age} años</td>
                  <td className="py-5 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleStatusChange(app.id, 'attended', app.name)}
                        className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                          app.status === 'attended' 
                            ? 'bg-teal-500 text-white shadow-md shadow-teal-500/20' 
                            : 'bg-white border border-slate-200 text-slate-500 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50'
                        }`}
                      >
                        <Check className="w-4 h-4" /> Atendido
                      </button>
                      <button 
                        onClick={() => handleStatusChange(app.id, 'absent', app.name)}
                        className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                          app.status === 'absent' 
                            ? 'bg-red-500 text-white shadow-md shadow-red-500/20' 
                            : 'bg-white border border-slate-200 text-slate-500 hover:border-red-500 hover:text-red-600 hover:bg-red-50'
                        }`}
                      >
                        <X className="w-4 h-4" /> Ausente
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
