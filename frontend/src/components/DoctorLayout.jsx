import React from 'react';
import DoctorSidebar from './DoctorSidebar';
import DoctorHeader from './DoctorHeader';

export default function DoctorLayout({ children, setCurrentScreen }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <DoctorHeader />
      <div className="flex flex-1 overflow-hidden">
        <DoctorSidebar setCurrentScreen={setCurrentScreen} />
        <main className="flex-1 overflow-y-auto p-8 relative">
          {children}
        </main>
      </div>
    </div>
  );
}
