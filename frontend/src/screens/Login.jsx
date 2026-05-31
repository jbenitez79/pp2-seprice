import React, { useState } from 'react';
import { User, Lock, EyeOff } from 'lucide-react';
import api from '../api/axios';

export default function Login({ setCurrentScreen }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;
      
      // Guardamos en localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      if (user.rol === 'Administrador') {
        setCurrentScreen('dashboard');
      } else if (user.rol === 'Doctor') {
        setCurrentScreen('doctor_dashboard');
      } else {
        setError('Rol de usuario no reconocido.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al conectar con el servidor.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-50 relative overflow-hidden">
      {/* Patrón de ondas de fondo (simulado con formas SVG absolutas para el prototipo) */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-sky-200 fill-current">
          <path d="M0 50 C 20 20, 40 80, 60 50 C 80 20, 100 80, 100 50 L 100 100 L 0 100 Z" opacity="0.3" />
          <path d="M0 60 C 30 30, 50 90, 70 60 C 90 30, 100 70, 100 60 L 100 100 L 0 100 Z" opacity="0.5" />
          <path d="M0 70 C 40 40, 60 100, 80 70 C 90 50, 100 80, 100 70 L 100 100 L 0 100 Z" opacity="0.8" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-md bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/60 backdrop-blur-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-indigo-200 mb-4">
            <span className="text-white font-black text-3xl">S</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">SePrise</h1>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mt-1">Clínica de Salud</p>
          <h2 className="text-lg font-medium text-slate-600 mt-6">Ingreso a la plataforma</h2>
        </div>

        <form className="space-y-5" onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}
          <div className="space-y-1.5">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="email"
                placeholder="Email de Usuario"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-11 pr-11 py-3.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-200 font-medium"
              />
              <button type="button" className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors">
                <EyeOff className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-6">
            <button
              type="submit"
              className="w-full bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-900/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              Ingresar al Sistema
            </button>
          </div>

          <div className="text-center mt-6">
            <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
              Olvidé mi contraseña
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
