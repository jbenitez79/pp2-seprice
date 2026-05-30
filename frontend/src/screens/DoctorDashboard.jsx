import React from 'react';
import { Stethoscope, UserCheck, Bell } from 'lucide-react';

export default function DoctorDashboard({ setCurrentScreen }) {
  const waitingPatients = [
    { id: 1, name: 'Juan Pérez', time: '10:00 AM', status: 'Esperando' },
    { id: 2, name: 'María González', time: '10:30 AM', status: 'Esperando' },
  ];

  return (
    <div className="h-full flex flex-col xl:flex-row gap-8 max-w-7xl mx-auto">
      
      {/* Área Principal (Izquierda/Centro) */}
      <div className="flex-1 flex flex-col">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">¡Bienvenido, Dr. García!</h2>
          <p className="text-lg text-slate-500 mt-2 font-medium">Centro de Comandos - Consultorio 1</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => setCurrentScreen('clinical_history')}
            className="group bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-teal-100 transition-all duration-300 flex flex-col items-start text-left"
          >
            <div className="p-4 rounded-2xl bg-teal-50 mb-6 group-hover:scale-110 transition-transform duration-300">
              <Stethoscope className="w-10 h-10 text-teal-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Historia Clínica</h3>
            <p className="text-slate-500 font-medium leading-relaxed">Ver y editar historial médico completo del paciente.</p>
          </button>

          <button
            onClick={() => setCurrentScreen('attendance')}
            className="group bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 flex flex-col items-start text-left"
          >
            <div className="p-4 rounded-2xl bg-indigo-50 mb-6 group-hover:scale-110 transition-transform duration-300">
              <UserCheck className="w-10 h-10 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Asistencia</h3>
            <p className="text-slate-500 font-medium leading-relaxed">Registrar presencia o ausencia del paciente para la cita.</p>
          </button>
        </div>
      </div>

      {/* Panel Lateral Derecho (Pacientes en Sala de Espera) */}
      <div className="w-full xl:w-96 bg-slate-100 rounded-3xl p-6 border border-slate-200 shadow-inner flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800">Sala de Espera</h3>
          <div className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <Bell className="w-3 h-3" />
            {waitingPatients.length} en espera
          </div>
        </div>

        <div className="space-y-4 flex-1 overflow-y-auto">
          {waitingPatients.map(patient => (
            <div key={patient.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${patient.name}&backgroundColor=e0e7ff`} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 leading-tight">{patient.name}</h4>
                  <p className="text-xs font-semibold text-slate-500">Turno: {patient.time} | Consultorio 1</p>
                </div>
              </div>
              <button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-md shadow-teal-600/20 text-sm">
                Confirmar Llamado
              </button>
            </div>
          ))}
          {waitingPatients.length === 0 && (
            <div className="text-center text-slate-400 font-medium py-8">
              No hay pacientes esperando.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
