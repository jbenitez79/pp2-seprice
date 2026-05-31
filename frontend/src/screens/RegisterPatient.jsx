import React, { useState } from 'react';
import { User, CreditCard, Phone, Mail } from 'lucide-react';
import api from '../api/axios';

export default function RegisterPatient({ setCurrentScreen }) {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    dni: '',
    telefono: '',
    email: ''
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const res = await api.post('/pacientes', formData);
      setSuccess(res.data.message || 'Paciente registrado exitosamente.');
      // Opcional: Volver al dashboard después de un registro exitoso
      setTimeout(() => setCurrentScreen('dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al conectar con el servidor.');
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="mb-8 border-b border-slate-100 pb-6">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Administración - Registrar Paciente</h2>
          <p className="text-slate-500 font-medium mt-2">Completa la información para dar de alta al nuevo paciente.</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm font-medium">{error}</div>}
          {success && <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm font-medium">{success}</div>}
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">Nombre</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-slate-400" />
              </div>
              <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required placeholder="Ej. Juan" className="w-full pl-10 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">Apellido</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-slate-400" />
              </div>
              <input type="text" name="apellido" value={formData.apellido} onChange={handleChange} required placeholder="Ej. Pérez" className="w-full pl-10 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">DNI</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CreditCard className="h-5 w-5 text-slate-400" />
              </div>
              <input type="text" name="dni" value={formData.dni} onChange={handleChange} required placeholder="Ej. 12345678" className="w-full pl-10 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">Número de Teléfono</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-slate-400" />
              </div>
              <input type="text" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="Ej. +54 9 11 1234-5678" className="w-full pl-10 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 block">Correo Electrónico</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-slate-400" />
              </div>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Ej. juan.perez@email.com" className="w-full pl-10 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium" />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-6 mt-8">
            <button type="submit" className="flex-1 bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-900/20 transition-all duration-200 hover:-translate-y-0.5">
              Guardar Paciente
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
            <circle cx="50" cy="50" r="20" opacity="0.3" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="50" cy="50" r="35" opacity="0.2" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="50" cy="50" r="50" opacity="0.1" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="50" cy="50" r="65" opacity="0.05" fill="none" stroke="currentColor" strokeWidth="2" />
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
