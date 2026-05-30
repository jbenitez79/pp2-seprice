import React, { useState } from 'react';
import { ChevronLeft, Calendar, FileText, CheckCircle2, Search, Filter } from 'lucide-react';

export default function Settlement({ setCurrentScreen }) {
  // Simulación de que la tabla ya fue generada
  const [isGenerated, setIsGenerated] = useState(true);

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto pb-8 relative">
      {/* Patrón de ondas de fondo (sutiles) */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-sky-200 fill-current">
          <path d="M0 50 C 20 20, 40 80, 60 50 C 80 20, 100 80, 100 50 L 100 100 L 0 100 Z" opacity="0.3" />
          <path d="M0 60 C 30 30, 50 90, 70 60 C 90 30, 100 70, 100 60 L 100 100 L 0 100 Z" opacity="0.5" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-6 flex items-center gap-4">
          <button 
            onClick={() => setCurrentScreen('dashboard')}
            className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-indigo-200 transition-colors shadow-sm font-medium"
          >
            <ChevronLeft className="w-4 h-4" />
            Volver al Panel
          </button>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Liquidación de Honorarios Médicos</h2>
          <p className="text-slate-500 font-medium mt-1">Generación y registro de pagos para profesionales.</p>
        </div>

        {/* Sección 1: Panel de Filtros y Búsqueda */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Especialidad</label>
              <select className="w-full pl-4 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium appearance-none outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer">
                <option>Salud Mental</option>
                <option>Medicina General</option>
                <option>Fisioterapia</option>
              </select>
            </div>
            
            <div className="flex-1 w-full space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Médico</label>
              <select className="w-full pl-4 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium appearance-none outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer">
                <option>Dr. García</option>
                <option>Dra. López</option>
                <option>Dr. Martínez</option>
              </select>
            </div>
            
            <div className="flex-[1.5] w-full space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Rango de Fechas</label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-4 w-4 text-slate-400" />
                  </div>
                  <input type="text" defaultValue="01/05/2026" className="w-full pl-9 pr-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium outline-none focus:ring-2 focus:ring-indigo-500/50" />
                </div>
                <span className="text-slate-400 font-bold">-</span>
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-4 w-4 text-slate-400" />
                  </div>
                  <input type="text" defaultValue="31/05/2026" className="w-full pl-9 pr-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium outline-none focus:ring-2 focus:ring-indigo-500/50" />
                </div>
              </div>
            </div>

            <div className="w-full md:w-auto mt-4 md:mt-0">
              <button className="w-full bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-3.5 px-8 rounded-xl shadow-md shadow-indigo-900/20 transition-all flex justify-center items-center gap-2 whitespace-nowrap">
                <Filter className="w-4 h-4" />
                Generar Liquidación
              </button>
            </div>
          </div>
        </div>

        {/* Sección 2: Detalle de Honorarios y Totales */}
        {isGenerated && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col flex-1 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Cabecera del reporte */}
            <div className="bg-slate-50/80 p-6 md:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-1">Reporte de Honorarios</h3>
                <h4 className="text-2xl font-black text-slate-900">Dr. García <span className="text-slate-400 font-medium text-lg ml-2">| Salud Mental</span></h4>
              </div>
              <div className="bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm inline-flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-500" />
                <span className="font-bold text-slate-700">01/05/2026 - 31/05/2026</span>
              </div>
            </div>

            {/* Listado detallado */}
            <div className="p-6 md:p-8 flex-1 overflow-y-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-sm font-bold text-slate-400 uppercase border-b border-slate-200">
                    <th className="pb-4 pl-4">Fecha</th>
                    <th className="pb-4">Concepto / Paciente</th>
                    <th className="pb-4 text-center">Tipo</th>
                    <th className="pb-4 pr-4 text-right">Importe</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 pl-4 font-medium text-slate-600">05/05/2026</td>
                    <td className="py-4 font-bold text-slate-800">Atención - Ana López</td>
                    <td className="py-4 text-center"><span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Obra Social</span></td>
                    <td className="py-4 pr-4 text-right font-bold text-slate-700">$50,000</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 pl-4 font-medium text-slate-600">12/05/2026</td>
                    <td className="py-4 font-bold text-slate-800">Atención - Juan Díaz</td>
                    <td className="py-4 text-center"><span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">Particular</span></td>
                    <td className="py-4 pr-4 text-right font-bold text-slate-700">$20,000</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 pl-4 font-medium text-slate-600">18/05/2026</td>
                    <td className="py-4 font-bold text-slate-800">Atención - María González</td>
                    <td className="py-4 text-center"><span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Obra Social</span></td>
                    <td className="py-4 pr-4 text-right font-bold text-slate-700">$15,000</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 pl-4 font-medium text-slate-600">25/05/2026</td>
                    <td className="py-4 font-bold text-slate-800">Atención - Carlos Ruiz</td>
                    <td className="py-4 text-center"><span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Obra Social</span></td>
                    <td className="py-4 pr-4 text-right font-bold text-slate-700">$30,000</td>
                  </tr>
                </tbody>
              </table>

              {/* Cálculo Total */}
              <div className="mt-8 border-t-4 border-slate-800 pt-6 flex justify-end">
                <div className="bg-slate-50 px-8 py-4 rounded-2xl border border-slate-200">
                  <p className="text-3xl font-black text-slate-900 tracking-tight">
                    <span className="text-slate-500 font-bold text-xl mr-4 uppercase">Total a Liquidar:</span>
                    $115,000
                  </p>
                </div>
              </div>

              {/* Sección 3: Botones de Acción */}
              <div className="mt-8 flex justify-end gap-4">
                <button className="bg-white hover:bg-slate-50 text-slate-700 font-bold py-4 px-6 rounded-xl border-2 border-slate-200 shadow-sm transition-all flex items-center justify-center gap-2">
                  <FileText className="w-5 h-5" />
                  Imprimir / Exportar
                </button>
                <button className="bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-indigo-900/20 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-6 h-6" />
                  Confirmar Liquidación
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
