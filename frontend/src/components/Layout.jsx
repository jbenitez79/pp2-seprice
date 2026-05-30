import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ children, setCurrentScreen }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar setCurrentScreen={setCurrentScreen} />
        <main className="flex-1 overflow-y-auto p-8 relative">
          {children}
        </main>
      </div>
    </div>
  );
}
