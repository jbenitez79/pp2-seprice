import React, { useState } from 'react';
import { Search, ChevronLeft } from 'lucide-react';

export default function VerifyAppointment({ setCurrentScreen }) {
  const [searched, setSearched] = useState(false);
  const [dni, setDni] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (dni.trim()) {
      setSearched(true);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-indigo-200 transition-colors shadow-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver a Verificación
        </button>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Administración - Verificar Turno</h2>
      </div>

      {/* Componente de Búsqueda */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 mb-8 max-w-xl mx-auto w-full">
        <h3 className="text-lg font-bold text-slate-700 text-center mb-4">Ingresar DNI del Paciente</h3>
        <form onSubmit={handleSearch} className="flex flex-col gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder="Ej. 12.345.678" 
              value={dni}
              onChange={(e) => setDni(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-lg text-center tracking-wider" 
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-900/20 transition-all duration-200 hover:-translate-y-0.5 text-lg"
          >
            Buscar
          </button>
        </form>
      </div>

      {/* Vista de Resultados */}
      {searched && (
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center space-y-4">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">PACIENTE ID-293819</p>
            <h3 className="text-2xl font-black text-slate-900 uppercase">JUAN DIAZ - DNI 12948298</h3>
            <div className="w-16 h-1 bg-indigo-100 mx-auto rounded-full my-4"></div>
            
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 max-w-2xl mx-auto text-left">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase mb-1">DÍA</span>
                <span className="text-lg font-bold text-slate-700">14/04</span>
              </div>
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
