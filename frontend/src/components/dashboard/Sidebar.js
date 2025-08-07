import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  Activity, 
  TrendingUp, 
  Settings, 
  ScrollText,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';

const Sidebar = ({ collapsed, onToggle }) => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/dashboard/overview', icon: BarChart3, label: 'Overview', color: 'text-blue-400' },
    { path: '/dashboard/analytics', icon: TrendingUp, label: 'Analytics', color: 'text-green-400' },
    { path: '/dashboard/trading', icon: Activity, label: 'Trading', color: 'text-yellow-400' },
    { path: '/dashboard/logs', icon: ScrollText, label: 'Logs', color: 'text-purple-400' },
    { path: '/dashboard/settings', icon: Settings, label: 'Settings', color: 'text-gray-400' },
  ];

  return (
    <div className={`fixed left-0 top-0 h-full bg-slate-900 border-r border-slate-800 transition-all duration-300 z-10 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-800">
        <div className={`flex items-center gap-3 transition-opacity duration-300 ${collapsed ? 'opacity-0' : 'opacity-100'}`}>
          <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white">Zeus X</h1>
            <p className="text-xs text-slate-400">v3.1.0</p>
          </div>
        </div>
        
        <button
          onClick={onToggle}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                isActive 
                  ? 'bg-slate-800 border border-slate-700' 
                  : 'hover:bg-slate-800/50'
              }`}
            >
              <Icon 
                size={20} 
                className={`${item.color} ${isActive ? 'scale-110' : 'group-hover:scale-110'} transition-transform`} 
              />
              <span className={`font-medium transition-opacity duration-300 ${
                collapsed ? 'opacity-0 w-0' : 'opacity-100'
              } ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
        <div className={`transition-opacity duration-300 ${collapsed ? 'opacity-0' : 'opacity-100'}`}>
          <div className="text-xs text-slate-500 text-center">
            Quantum Trading System
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;