import React, { useState } from 'react';
import { ChevronLeft, CheckCircle2, Circle, Edit3, Plus } from 'lucide-react';

export default function AssignOffice({ setCurrentScreen }) {
  // Mock State for Offices
  const initialOffices = Array.from({ length: 12 }, (_, i) => ({
    id: `C. 10${i + 1}`,
    status: 'libre',
    assignedTo: null
  }));
  const [offices, setOffices] = useState(initialOffices);

  // Mock State for Staff
  const [staff, setStaff] = useState([
    { id: 1, name: 'Dr. García', specialty: 'Salud Mental', arrived: true, assignedOffice: '' },
    { id: 2, name: 'Dra. López', specialty: 'Fisioterapia', arrived: false, assignedOffice: '' },
    { id: 3, name: 'Dr. Martínez', specialty: 'Medicina General', arrived: true, assignedOffice: '' }
  ]);

  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffSpec, setNewStaffSpec] = useState('');

  // Handle assigning an office to a doctor
  const handleAssignOffice = (staffId, officeId) => {
    // 1. Find the staff member
    const doctorIndex = staff.findIndex(s => s.id === staffId);
    if (doctorIndex === -1) return;
    const doctor = staff[doctorIndex];

    // 2. Previous office cleanup
    const oldOfficeId = doctor.assignedOffice;

    setOffices(prev => prev.map(off => {
      // Free the old office
      if (off.id === oldOfficeId) {
        return { ...off, status: 'libre', assignedTo: null };
      }
      // Occupy the new office
      if (off.id === officeId) {
        return { ...off, status: 'ocupado', assignedTo: doctor.name };
      }
      return off;
    }));

    // 3. Update staff member
    setStaff(prev => prev.map(s => s.id === staffId ? { ...s, assignedOffice: officeId } : s));
  };

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (newStaffName && newStaffSpec) {
      setStaff(prev => [
        ...prev, 
        { id: Date.now(), name: newStaffName, specialty: newStaffSpec, arrived: true, assignedOffice: '' }
      ]);
      setNewStaffName('');
      setNewStaffSpec('');
    }
  };

  const arrivedCount = staff.filter(s => s.arrived).length;
  const occupiedCount = offices.filter(o => o.status === 'ocupado').length;
  const freeCount = offices.length - occupiedCount;

  return (
    <div className="h-full flex flex-col max-w-7xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-indigo-200 transition-colors shadow-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver al Panel
        </button>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Panel de Llegada de Personal y Asignación de Consultorios (Médicos)</h2>
      </div>

      {/* Panel de Métricas (Superior) */}
      <div className="flex justify-center gap-4 mb-8">
        <div className="bg-white px-6 py-3 rounded-full border border-slate-200 shadow-sm font-semibold text-slate-700">
          Personal Presente: <span className="text-red-700 font-black ml-1">{arrivedCount}/{staff.length}</span>
        </div>
        <div className="bg-white px-6 py-3 rounded-full border border-slate-200 shadow-sm font-semibold text-slate-700">
          Consultorios Ocupados: <span className="text-indigo-700 font-black ml-1">{occupiedCount}</span>
        </div>
        <div className="bg-white px-6 py-3 rounded-full border border-slate-200 shadow-sm font-semibold text-slate-700">
          Consultorios Libres: <span className="text-emerald-600 font-black ml-1">{freeCount}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 overflow-hidden pb-6">
        
        {/* Columna Izquierda: Gestión de Personal */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex-1 overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Lista de Personal Médico para Hoy (Edición Activada)</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-sm uppercase text-slate-500">
                    <th className="pb-3 font-bold px-2">Llegada</th>
                    <th className="pb-3 font-bold px-2">Médico</th>
                    <th className="pb-3 font-bold px-2">Especialidad</th>
                    <th className="pb-3 font-bold px-2 text-right">Acción (Consultorio)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {staff.map(member => (
                    <tr key={member.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-2">
                        {member.arrived ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-300" />
                        )}
                      </td>
                      <td className="py-4 px-2 font-bold text-slate-800">{member.name}</td>
                      <td className="py-4 px-2 text-slate-600 font-medium">{member.specialty}</td>
                      <td className="py-4 px-2 text-right">
                        <select 
                          className={`appearance-none border text-sm font-bold rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer ${member.assignedOffice ? 'border-indigo-300 bg-indigo-50 text-indigo-800' : 'border-slate-200 bg-slate-50 text-slate-500'}`}
                          value={member.assignedOffice}
                          onChange={(e) => handleAssignOffice(member.id, e.target.value)}
                          disabled={!member.arrived}
                        >
                          <option value="">-- Seleccionar --</option>
                          {offices.map(o => (
                            <option 
                              key={o.id} 
                              value={o.id}
                              disabled={o.status === 'ocupado' && o.id !== member.assignedOffice}
                            >
                              {o.id} {o.status === 'ocupado' && o.id !== member.assignedOffice ? '(Ocupado)' : ''}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-base font-bold text-slate-800 mb-4">Añadir Médico que Llega (Fuera de Agenda)</h3>
            <form onSubmit={handleAddStaff} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Edit3 className="h-4 w-4 text-slate-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="Nombre del Médico" 
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500/50 outline-none font-medium text-sm" 
                />
              </div>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Edit3 className="h-4 w-4 text-slate-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="Especialidad" 
                  value={newStaffSpec}
                  onChange={(e) => setNewStaffSpec(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-indigo-500/50 outline-none font-medium text-sm" 
                />
              </div>
              <button 
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-2.5 rounded-xl shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Añadir a la Lista
              </button>
            </form>
          </div>

        </div>

        {/* Columna Derecha: Mapa de Consultorios */}
        <div className="w-full lg:w-1/2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Mapa y Estado de Consultorios</h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 flex-1 overflow-y-auto content-start pr-2">
            {offices.map(office => (
              <div 
                key={office.id} 
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center p-3 text-center transition-all duration-300 transform shadow-sm
                  ${office.status === 'libre' 
                    ? 'bg-emerald-100 border border-emerald-200' 
                    : 'bg-indigo-900 border-indigo-900 shadow-lg shadow-indigo-900/30 scale-105 z-10'}
                `}
              >
                <span className={`text-xl font-black mb-1 ${office.status === 'libre' ? 'text-emerald-800' : 'text-white'}`}>
                  {office.id}
                </span>
                <span className={`text-xs font-bold uppercase tracking-wider ${office.status === 'libre' ? 'text-emerald-600' : 'text-indigo-300'}`}>
                  {office.status}
                </span>
                {office.status === 'ocupado' && (
                  <span className="mt-2 text-sm font-bold text-white leading-tight">
                    {office.assignedTo}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
