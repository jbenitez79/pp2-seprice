import React, { useState, useEffect } from 'react';
import { Search, UserPlus } from 'lucide-react';
import api from '../api/axios';

export default function PatientDirectory({ setCurrentScreen }) {
  const [pacientes, setPacientes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPacientes();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchPacientes();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const fetchPacientes = async () => {
    setLoading(true);
    try {
      const url = searchTerm ? `/pacientes?search=${searchTerm}` : '/pacientes';
      const response = await api.get(url);
      setPacientes(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al obtener pacientes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-8 lg:p-12 overflow-y-auto flex-1 relative">
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-sky-200 fill-current">
            <path d="M0 50 C 20 20, 40 80, 60 50 C 80 20, 100 80, 100 50 L 100 100 L 0 100 Z" opacity="0.1" />
          </svg>
        </div>

        <div className="relative z-10">
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Directorio de Pacientes</h2>
              <p className="text-slate-500 font-medium mt-2">Gestiona todos los pacientes registrados en el sistema.</p>
            </div>
            <button
              onClick={() => setCurrentScreen('register')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl shadow-lg transition-all duration-200 flex items-center gap-2 font-bold"
            >
              <UserPlus className="w-5 h-5" />
              Nuevo Paciente
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar por Nombre, Apellido o DNI..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 font-medium text-lg"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">
                {error}
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">DNI</th>
                    <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Nombre y Apellido</th>
                    <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Teléfono</th>
                    <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Correo Electrónico</th>
                    <th className="py-4 px-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Afiliado / Obra Social</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-slate-500 font-medium">Cargando pacientes...</td>
                    </tr>
                  ) : pacientes.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-slate-500 font-medium">No se encontraron pacientes.</td>
                    </tr>
                  ) : (
                    pacientes.map((p) => (
                      <tr key={p.id_paciente} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-6 font-medium text-slate-900">{p.dni}</td>
                        <td className="py-4 px-6 font-bold text-slate-900">{p.nombre} {p.apellido}</td>
                        <td className="py-4 px-6 text-slate-600">{p.telefono || '-'}</td>
                        <td className="py-4 px-6 text-slate-600">{p.email || '-'}</td>
                        <td className="py-4 px-6">
                          {p.obra_social ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-100 text-sky-800">
                              {p.obra_social}
                            </span>
                          ) : (
                            <span className="text-slate-400 text-sm">Particular</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Paginación (mock visual por ahora, como se pidió una "paginación básica") */}
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-sm text-slate-500">Mostrando {pacientes.length} resultados</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50" disabled>Anterior</button>
                <button className="px-3 py-1 bg-indigo-50 border border-indigo-100 rounded text-sm font-medium text-indigo-600" disabled>1</button>
                <button className="px-3 py-1 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50" disabled>Siguiente</button>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
