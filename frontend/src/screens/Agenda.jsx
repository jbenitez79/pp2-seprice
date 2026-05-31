import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, User, Stethoscope, Video, MapPin } from 'lucide-react';
import api from '../api/axios';

export default function Agenda({ setCurrentScreen }) {
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  // Usamos el mes actual (junio 2026 para testing)
  const currentMonth = 5; // 0-indexed
  const currentYear = 2026;
  
  const [turnos, setTurnos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dates = Array.from({ length: 30 }, (_, i) => i + 1); // Junio tiene 30
  const offset = 1; // Junio 2026 empieza en Lunes

  useEffect(() => {
    fetchAgenda(selectedDate);
  }, [selectedDate]);

  const fetchAgenda = async (day) => {
    setLoading(true);
    setError(null);
    try {
      const formattedMonth = String(currentMonth + 1).padStart(2, '0');
      const formattedDay = String(day).padStart(2, '0');
      const fechaParam = `${currentYear}-${formattedMonth}-${formattedDay}`;
      
      const response = await api.get(`/turnos/agenda/${fechaParam}`);
      setTurnos(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al obtener agenda.');
      setTurnos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-8">
      
      {/* Columna Izquierda: Calendario */}
      <div className="w-full lg:w-1/3 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm h-fit">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Agenda Diaria</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">Selecciona una fecha para ver los turnos</p>
        </div>

        <div className="flex items-center justify-between mb-6 bg-slate-50 p-2 rounded-2xl">
          <button type="button" className="p-2 hover:bg-white rounded-xl text-slate-500 shadow-sm transition-all"><ChevronLeft className="w-5 h-5" /></button>
          <h4 className="text-base font-bold text-slate-800">Junio 2026</h4>
          <button type="button" className="p-2 hover:bg-white rounded-xl text-slate-500 shadow-sm transition-all"><ChevronRight className="w-5 h-5" /></button>
        </div>
        
        <div className="grid grid-cols-7 gap-1 mb-2">
          {days.map(day => <div key={day} className="text-center text-xs font-bold text-slate-400 py-2">{day}</div>)}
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
                className={`aspect-square rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 hover:bg-indigo-50 cursor-pointer
                  ${isSelected ? 'bg-indigo-900 text-white shadow-md scale-105' : 'text-slate-700 bg-white'}
                `}
              >
                {date}
              </button>
            );
          })}
        </div>
      </div>

      {/* Columna Derecha: Línea de Tiempo / Resultados */}
      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-indigo-600" />
            Turnos asignados para el {selectedDate} de Junio, 2026
          </h3>
        </div>

        <div className="flex-1 p-8 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <p className="text-slate-500 font-medium animate-pulse">Cargando agenda...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium">
              {error}
            </div>
          ) : turnos.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-70">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-2">
                <CalendarIcon className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-700">La agenda está libre</h3>
              <p className="text-sm text-slate-500 max-w-sm">No hay turnos asignados para esta fecha. Puedes usar el módulo de reservas para asignar nuevos pacientes.</p>
              <button onClick={() => setCurrentScreen('reserve')} className="mt-4 px-6 py-2 bg-indigo-50 text-indigo-700 font-bold rounded-xl hover:bg-indigo-100 transition-colors">
                Ir a Reservar
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {turnos.map((turno) => (
                <div key={turno.id} className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:shadow-md hover:border-indigo-100 transition-all group">
                  {/* Hora */}
                  <div className="w-32 flex-shrink-0 pt-1">
                    <span className="text-lg font-black text-slate-900 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                      {turno.hora}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 mt-1 block uppercase tracking-wider">{turno.estado}</span>
                  </div>

                  {/* Detalle Tarjeta */}
                  <div className="flex-1 pl-0 sm:pl-4 sm:border-l border-slate-100 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                          <User className="w-4 h-4 text-slate-400" />
                          {turno.paciente.nombre} {turno.paciente.apellido}
                        </h4>
                        <p className="text-sm font-medium text-slate-500 mt-0.5 ml-6">DNI: {turno.paciente.dni}</p>
                      </div>
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full flex items-center gap-1 ${
                        turno.modalidad === 'Presencial' ? 'bg-sky-100 text-sky-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {turno.modalidad === 'Presencial' ? <MapPin className="w-3 h-3" /> : <Video className="w-3 h-3" />}
                        {turno.modalidad}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm bg-slate-50 p-3 rounded-xl border border-slate-100/50">
                      <div className="flex items-center gap-1.5 font-medium text-slate-700">
                        <Stethoscope className="w-4 h-4 text-indigo-500" />
                        {turno.detalles.especialidad}
                      </div>
                      <div className="flex items-center gap-1.5 font-medium text-slate-700">
                        <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">DL</div>
                        {turno.profesional_asignado}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
