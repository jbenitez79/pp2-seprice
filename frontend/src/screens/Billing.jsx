import React, { useState } from 'react';
import { ChevronLeft, User, Calendar, Stethoscope, MapPin, CheckCircle, FileText } from 'lucide-react';

export default function Billing({ setCurrentScreen }) {
  const [paymentMethod, setPaymentMethod] = useState('obra_social');

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <button 
          onClick={() => setCurrentScreen('verify')}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-indigo-200 transition-colors shadow-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver a Verificación
        </button>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Facturación y Cobro de Turno</h2>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto pb-6">
        
        {/* Panel 1 - Resumen del Turno */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Resumen del Turno</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm"><User className="w-5 h-5 text-indigo-500" /></div>
                <div><p className="text-xs text-slate-500 uppercase font-bold">Paciente</p><p className="font-bold text-slate-800">JUAN DIAZ (DNI: 12948298)</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm"><Calendar className="w-5 h-5 text-indigo-500" /></div>
                <div><p className="text-xs text-slate-500 uppercase font-bold">Fecha</p><p className="font-bold text-slate-800">14/04 - 14HRS</p></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm"><Stethoscope className="w-5 h-5 text-indigo-500" /></div>
                <div><p className="text-xs text-slate-500 uppercase font-bold">Especialidad / Profesional</p><p className="font-bold text-slate-800">Salud Mental - MARIA GUEMES</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm"><MapPin className="w-5 h-5 text-indigo-500" /></div>
                <div><p className="text-xs text-slate-500 uppercase font-bold">Consultorio</p><p className="font-bold text-slate-800 uppercase">Consultorio A - Sala 5</p></div>
              </div>
            </div>
          </div>
        </div>

        {/* Panel 2 - Forma de Pago */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-200">
            <button 
              onClick={() => setPaymentMethod('obra_social')}
              className={`flex-1 py-4 text-center font-bold text-sm uppercase tracking-wider transition-colors ${paymentMethod === 'obra_social' ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Obra Social
            </button>
            <button 
              onClick={() => setPaymentMethod('particular')}
              className={`flex-1 py-4 text-center font-bold text-sm uppercase tracking-wider transition-colors ${paymentMethod === 'particular' ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Particular (Efectivo/Tarjeta)
            </button>
          </div>
          
          <div className="p-6">
            {paymentMethod === 'obra_social' && (
              <div className="flex flex-col sm:flex-row gap-4">
                <label className="flex items-center gap-3 p-4 border border-indigo-200 bg-indigo-50 rounded-xl cursor-pointer">
                  <input type="radio" name="os" className="w-5 h-5 text-indigo-600" defaultChecked />
                  <span className="font-bold text-indigo-900">O.S.A. (Seleccionado)</span>
                </label>
                <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                  <input type="radio" name="os" className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-slate-700">Prepaga+</span>
                </label>
                <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                  <input type="radio" name="os" className="w-5 h-5 text-slate-400" />
                  <span className="font-medium text-slate-700">Coaseguro</span>
                </label>
              </div>
            )}
            {paymentMethod === 'particular' && (
              <div className="text-slate-500 font-medium py-4 text-center">
                El paciente abonará la totalidad de la consulta de forma particular.
              </div>
            )}
          </div>
        </div>

        {/* Panel 3 - Detalles de la Factura */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm text-right space-y-3">
          <p className="text-slate-600 font-medium text-lg">Concepto: <span className="font-bold text-slate-900">Consulta Especializada</span></p>
          <p className="text-slate-500 font-medium">Costo Total: $3500.00</p>
          {paymentMethod === 'obra_social' && (
            <p className="text-emerald-600 font-medium">Cobertura O.S. (O.S.A.): -$2800.00 (80%)</p>
          )}
          <p className="text-slate-700 font-bold text-lg">Bono/Copago (A Pagar): ${paymentMethod === 'obra_social' ? '700.00' : '3500.00'}</p>
          
          <div className="border-t border-slate-200 my-4"></div>
          
          <p className="text-3xl font-black text-slate-900">
            Total a Pagar (Saldo): <span className="text-indigo-600">${paymentMethod === 'obra_social' ? '700.00' : '3500.00'}</span>
          </p>
        </div>

        {/* Botones de Acción (Inferior) */}
        <div className="flex items-center gap-4 pt-4">
          <button className="flex-1 bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-900/20 transition-all duration-200 hover:-translate-y-0.5 flex justify-center items-center gap-2 text-lg">
            <CheckCircle className="w-6 h-6" />
            Registrar Pago
          </button>
          <button className="flex-1 bg-white hover:bg-slate-50 text-slate-700 font-bold py-4 rounded-xl border-2 border-slate-200 transition-all duration-200 flex justify-center items-center gap-2 text-lg">
            <FileText className="w-6 h-6" />
            Emitir Comprobante/Factura
          </button>
        </div>

      </div>
    </div>
  );
}
