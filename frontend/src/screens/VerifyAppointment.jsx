import React, { useState } from 'react';
import { Search, ChevronLeft, Calendar, Clock, User, Stethoscope, AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';

export default function VerifyAppointment({ setCurrentScreen }) {
  const [searchDni, setSearchDni] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [isCanceled, setIsCanceled] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchDni.trim()) {
      setHasSearched(true);
      setIsCanceled(false);
      setShowCancelConfirm(false);
    }
  };

  const handleCancelAppointment = () => {
    setIsCanceled(true);
    setShowCancelConfirm(false);
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-indigo-200 transition-colors shadow-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver al Panel
        </button>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Verificar Turno</h2>
        <p className="text-slate-500 font-medium mt-2">Búsqueda y gestión de citas programadas.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-8">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Documento del Paciente (DNI)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-indigo-500" />
              </div>
              <input 
                type="text" 
                placeholder="Ej: 12345678" 
                value={searchDni}
                onChange={(e) => setSearchDni(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-bold tracking-wide" 
              />
            </div>
          </div>
          <button 
            type="submit"
            className="w-full sm:w-auto bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-indigo-900/20 transition-all duration-200 hover:-translate-y-0.5"
          >
            Buscar Turno
          </button>
        </form>
      </div>

      {hasSearched && !isCanceled && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-8 flex flex-col items-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Detalles del Turno</h3>
          <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase mb-1">HORARIO</span>
                <span className="text-lg font-bold text-slate-700">14HRS</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase mb-1">ESPECIALIDAD</span>
                <span className="text-lg font-bold text-slate-700 uppercase">SALUD MENTAL</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase mb-1">MEDIO DE ORIGEN</span>
                <span className="text-lg font-bold text-slate-700 uppercase">TELEFÓNICO</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase mb-1">PROFESIONAL</span>
                <span className="text-lg font-bold text-slate-700 uppercase">MARIA GUEMES</span>
              </div>
              <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                <span className="block text-xs font-bold text-indigo-400 uppercase mb-1">CONSULTORIO</span>
                <span className="text-lg font-bold text-indigo-900 uppercase">CONSULTORIO A - SALA 5</span>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => setCurrentScreen('billing')}
                className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-teal-500/30 transition-all duration-200 hover:scale-105 uppercase tracking-wide text-lg"
              >
                Ir a pagar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
