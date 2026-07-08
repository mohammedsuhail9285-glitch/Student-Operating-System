import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, GraduationCap, Video, BookOpen, FileText, Map, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Sidebar() {
  const { user, profile, logout } = useAuth();
  
  const personas = profile?.personas || [];

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Browse Courses', path: '/courses', icon: GraduationCap },
  ];

  const personaItems = [];
  if (personas.includes('school')) {
    personaItems.push({ name: 'Find My Video', path: '/coming-soon', icon: Video, color: 'text-supernova' });
  }
  if (personas.includes('college')) {
    personaItems.push({ name: 'Study Materials', path: '/coming-soon', icon: BookOpen, color: 'text-nebula' });
  }
  if (personas.includes('jobseeker')) {
    personaItems.push({ name: 'Resume Analyzer', path: '/coming-soon', icon: FileText, color: 'text-stardust' });
  }
  if (personas.includes('learner')) {
    personaItems.push({ name: 'Learning Paths', path: '/coming-soon', icon: Map, color: 'text-green-400' });
  }

  return (
    <div className="w-64 h-screen border-r border-white/10 bg-[#030305]/80 backdrop-blur-xl flex flex-col p-4 z-20 shrink-0">
      <div className="flex items-center space-x-3 mb-8 px-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-supernova to-nebula shadow-[0_0_15px_rgba(255,69,0,0.5)]"></div>
        <h1 className="text-xl font-heading font-bold text-white tracking-wider">AI-SOS</h1>
      </div>
      
      <div className="mb-6 px-2">
        <p className="text-sm text-text-muted">Welcome back,</p>
        <p className="text-sm font-medium text-white truncate">{profile?.full_name || user?.email}</p>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-supernova/10 text-supernova border border-supernova/20 shadow-[inset_0_0_10px_rgba(255,69,0,0.1)]' 
                  : 'text-text-secondary hover:text-white hover:bg-white/5'
              }`
            }
          >
            <item.icon size={20} />
            <span className="font-medium text-sm">{item.name}</span>
          </NavLink>
        ))}

        {personaItems.length > 0 && (
          <>
            <div className="my-4 border-t border-white/5"></div>
            <div className="px-3 mb-2 text-xs font-semibold text-text-muted uppercase tracking-wider">My Tools</div>
            {personaItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/10 text-white' 
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <item.icon size={20} className={item.color} />
                <span className="font-medium text-sm">{item.name}</span>
              </NavLink>
            ))}
          </>
        )}

        {user?.role === 'admin' && (
          <>
            <div className="my-4 border-t border-white/5"></div>
            <div className="px-3 mb-2 text-xs font-semibold text-text-muted uppercase tracking-wider">Admin</div>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                    : 'text-text-secondary hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Shield size={20} />
              <span className="font-medium text-sm">Admin Panel</span>
            </NavLink>
          </>
        )}
      </nav>
      
      <div className="mt-auto pt-4 border-t border-white/10">
        <button 
          onClick={logout}
          className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-text-secondary hover:text-white hover:bg-white/5 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
}
