import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../api/axios';

export default function Reserve({ setCurrentScreen }) {
  const [dniPaciente, setDniPaciente] = useState('');
  const [especialidad, setEspecialidad] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);
  const offset = 3;
  const times = ['09:00 AM', '09:30 AM', '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '04:30 PM'];

  const handleSubmit = async () => {
    setError(null);
    setSuccess(null);

    if (!dniPaciente || !especialidad || !selectedDate || !selectedTime) {
      setError('Por favor, completa todos los campos y selecciona fecha y hora.');
      return;
    }

    // Convertir '10:00 AM' a una fecha real
    const [timeStr, period] = selectedTime.split(' ');
    let [hours, minutes] = timeStr.split(':').map(Number);
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;

    const fechaHora = new Date();
    fechaHora.setFullYear(2026, 5, selectedDate); // Junio 2026 por ejemplo (mes es 0-indexed)
    fechaHora.setHours(hours, minutes, 0, 0);

    try {
      const res = await api.post('/turnos/reservar', {
        dniPaciente,
        especialidad,
        fechaHora: fechaHora.toISOString()
      });

      setSuccess(res.data.message || 'Turno reservado exitosamente.');
      setTimeout(() => setCurrentScreen('dashboard'), 2500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al conectar con el servidor.');
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="mb-8 border-b border-slate-100 pb-6">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Reservar un Nuevo Turno</h2>
          <p className="text-slate-500 font-medium mt-2">Completa la información para agendar la cita médica.</p>
        </div>

        <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
          {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm font-medium">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm font-medium">{success}</div>}

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs">1</span>
              Datos Personales
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <label className="text-sm font-semibold text-slate-700 block">DNI del Paciente</label>
                <input type="text" value={dniPaciente} onChange={(e) => setDniPaciente(e.target.value)} required placeholder="Ej. 12345678" className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium" />
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs">2</span>
              Detalles de la Consulta
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 block">Especialidad</label>
                <select value={especialidad} onChange={(e) => setEspecialidad(e.target.value)} required className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium cursor-pointer">
                  <option value="" disabled>Seleccionar especialidad</option>
                  <option value="FISIO_KINESIOLOGIA">Fisioterapia</option>
                  <option value="SALUD_MENTAL">Salud Mental</option>
                  <option value="GENERAL">Medicina General</option>
                </select>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs">3</span>
              Selección de Cita
            </h3>
            <div className="flex flex-col xl:flex-row gap-8">
              <div className="flex-1 bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-base font-bold text-slate-900">Junio 2026</h4>
                  <div className="flex gap-1">
                    <button type="button" className="p-1 hover:bg-slate-100 rounded-full text-slate-500"><ChevronLeft className="w-5 h-5" /></button>
                    <button type="button" className="p-1 hover:bg-slate-100 rounded-full text-slate-500"><ChevronRight className="w-5 h-5" /></button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {days.map(day => <div key={day} className="text-center text-xs font-bold text-slate-400 py-1">{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: offset }).map((_, i) => <div key={`empty-${i}`} className="p-2" />)}
                  {dates.map(date => {
                    const isSelected = selectedDate === date;
                    return (
                      <button
                        key={date}
                        type="button"
                        onClick={() => setSelectedDate(date)}
                        className={`aspect-square rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 hover:bg-indigo-50 cursor-pointer ${isSelected ? 'bg-indigo-900 text-white shadow-md scale-105' : 'text-slate-700'}`}
                      >
                        {date}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex-1">
                <h4 className="text-sm font-bold text-slate-500 uppercase mb-4">Horarios Disponibles</h4>
                <div className="grid grid-cols-2 gap-3">
                  {times.map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 px-4 rounded-xl text-sm font-bold border transition-all duration-200 ${selectedTime === time ? 'bg-indigo-900 border-indigo-900 text-white shadow-md' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50'}`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 pt-6 border-t border-slate-100 mt-8">
            <button type="submit" className="flex-1 bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-900/20 transition-all duration-200 hover:-translate-y-0.5">
              Reservar Turno
            </button>
            <button type="button" onClick={() => setCurrentScreen('dashboard')} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-4 rounded-xl border border-slate-200 transition-all duration-200">
              Cancelar y volver
            </button>
          </div>
        </form>
      </div>

      <div className="hidden lg:flex w-2/5 relative overflow-hidden bg-sky-50 items-center justify-center p-12 border-l border-slate-100">
        <div className="absolute inset-0 z-0 opacity-40">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-sky-200 fill-current">
            <path d="M0 50 C 20 20, 40 80, 60 50 C 80 20, 100 80, 100 50 L 100 100 L 0 100 Z" opacity="0.3" />
            <path d="M0 60 C 30 30, 50 90, 70 60 C 90 30, 100 70, 100 60 L 100 100 L 0 100 Z" opacity="0.5" />
            <path d="M0 70 C 40 40, 60 100, 80 70 C 90 50, 100 80, 100 70 L 100 100 L 0 100 Z" opacity="0.8" />
          </svg>
        </div>
        <div className="relative z-10 text-center">
          <div className="w-32 h-32 bg-indigo-600 rounded-3xl mx-auto flex items-center justify-center shadow-xl shadow-indigo-200 mb-6 rotate-3">
            <span className="text-white font-black text-6xl">S</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">SePrise</h2>
          <p className="text-lg font-bold text-slate-500 uppercase tracking-widest mt-2">Clínica de Salud</p>
        </div>
      </div>
    </div>
  );
}
