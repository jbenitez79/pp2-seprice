import React, { useState } from 'react';
import { Search, Activity, FileText, ChevronLeft, Save } from 'lucide-react';

export default function ClinicalHistory({ setCurrentScreen }) {
  const [activeTab, setActiveTab] = useState('historia_clinica');

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={() => setCurrentScreen('doctor_dashboard')}
          className="flex items-center gap-2 text-slate-500 hover:text-teal-600 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-teal-200 transition-colors shadow-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver al Centro de Comandos
        </button>
      </div>

      {/* Buscador Superior */}
      <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100 mb-6 max-w-2xl mx-auto w-full">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-teal-600" />
          </div>
          <input 
            type="text" 
            placeholder="BUSCAR PACIENTE (Identificador o Datos Personales)" 
            defaultValue="1234567-8"
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all font-bold tracking-wide" 
          />
        </div>
      </div>

      {/* Tarjeta de Perfil del Paciente */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        {/* Cabecera */}
        <div className="p-8 border-b border-slate-100 bg-slate-50 flex items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-indigo-100 shadow-sm overflow-hidden flex-shrink-0">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=AnaMaria&backgroundColor=e0e7ff" alt="Avatar Ana María" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">ANA MARÍA LÓPEZ ORTIZ</h2>
            <div className="flex flex-wrap gap-4 mt-3">
              <span className="text-sm font-bold text-slate-600"><span className="text-slate-400">CI:</span> 1234567-8</span>
              <span className="text-sm font-bold text-slate-600"><span className="text-slate-400">F. Nac:</span> 12/05/1980</span>
              <span className="text-sm font-bold text-slate-600"><span className="text-slate-400">Edad:</span> 44 Años</span>
              <span className="text-sm font-bold text-slate-600"><span className="text-slate-400">Sexo:</span> Femenino</span>
              <span className="text-sm font-bold text-slate-600"><span className="text-slate-400">Seguro:</span> OSDE 310</span>
            </div>
          </div>
        </div>

        {/* Navegación por Pestañas */}
        <div className="flex border-b border-slate-200 bg-white">
          {['Resumen', 'HISTORIA CLÍNICA', 'Antecedentes', 'Consultas'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase().replace(' ', '_'))}
              className={`flex-1 py-4 text-center font-bold text-sm tracking-wide transition-colors uppercase ${
                activeTab === tab.toLowerCase().replace(' ', '_') || (tab === 'HISTORIA CLÍNICA' && activeTab === 'historia_clínica')
                  ? 'text-teal-700 border-b-4 border-teal-600 bg-teal-50/50'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Detalles del Historial (sección activa) */}
        <div className="p-8">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-600" />
            Reciente médico
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 border border-red-100 rounded-xl p-4">
              <p className="text-xs font-bold uppercase text-red-400 mb-1">Alergias</p>
              <p className="text-base font-bold text-red-900">Penicilina</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-xs font-bold uppercase text-blue-400 mb-1">Medicamentos Activos</p>
              <p className="text-base font-bold text-blue-900">Metformina 500mg</p>
            </div>
          </div>
        </div>
      </div>

      {/* Formulario CONSULTA ACTUAL */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <h3 className="text-xl font-black text-slate-900 mb-6 uppercase flex items-center gap-2">
          <FileText className="w-6 h-6 text-indigo-600" />
          Consulta Actual
        </h3>
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block uppercase tracking-wider">Motivo de Consulta</label>
            <textarea rows="2" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 font-medium resize-none"></textarea>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block uppercase tracking-wider">Examen Físico</label>
            <textarea rows="3" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 font-medium resize-none"></textarea>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block uppercase tracking-wider">Diagnóstico</label>
            <input type="text" placeholder="Ej. Gripe Estacional - J10" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block uppercase tracking-wider">Tratamiento (Descripción)</label>
            <textarea rows="3" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 font-medium resize-none"></textarea>
          </div>
          
          <div className="pt-4 flex justify-end">
            <button type="button" className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-teal-600/20 transition-all flex items-center gap-2">
              <Save className="w-5 h-5" />
              Guardar y Finalizar Consulta
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}
