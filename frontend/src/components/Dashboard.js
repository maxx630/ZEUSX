import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './dashboard/Sidebar';
import Overview from './dashboard/Overview';
import Analytics from './dashboard/Analytics';
import Trading from './dashboard/Trading';
import Settings from './dashboard/Settings';
import Logs from './dashboard/Logs';

const Dashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="h-full overflow-auto">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/trading" element={<Trading />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/logs" element={<Logs />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;