import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import PageTransition from './PageTransition';

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-[#030305] overflow-hidden text-text-primary">
      {/* Background Meshes */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-supernova opacity-10 blur-[150px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-nebula opacity-10 blur-[150px]"></div>
      </div>
      
      <Sidebar />
      
      <main className="flex-1 h-screen overflow-y-auto relative z-10 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        <PageTransition>
          <div className="p-6 md:p-10 max-w-7xl mx-auto min-h-full">
            <Outlet />
          </div>
        </PageTransition>
      </main>
    </div>
  );
}
