import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import Navbar from '../common/Navbar';

const AppLayout = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f0f4f9] dark:bg-[#070d18] text-slate-800 dark:text-slate-100 font-montserrat">
      {/* Left fixed Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto relative no-scrollbar">
        {/* Floating Top Navbar */}
        <Navbar />

        {/* Dynamic Page Views */}
        <main className="flex-1 px-6 pb-12 pt-6 sm:pt-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
