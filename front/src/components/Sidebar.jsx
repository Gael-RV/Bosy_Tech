
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  UserCircle,
  GraduationCap,
  Calendar,
  BarChart3
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/students', icon: Users, label: 'Étudiants' },
    { path: '/classes', icon: GraduationCap, label: 'Classes' },
    { path: '/teachers', icon: UserCircle, label: 'Enseignants' },
    { path: '/subjects', icon: BookOpen, label: 'Matières' },
    { path: '/semesters', icon: Calendar, label: 'Semestres' },
    { path: '/grades', icon: BarChart3, label: 'Notes' },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-[#17152F] via-[#211B45] to-[#302052] border-r border-[#41365D] flex flex-col">

      <div className="p-6 border-b border-[#41365D]">
        <h1 className="text-2xl font-bold text-white">Bôsy_Tech</h1>
        <p className="text-sm text-indigo-200/70 mt-1">
          Système de gestion académique
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-violet-500/20 text-violet-300 border-l-2 border-violet-400'
                  : 'text-indigo-100/80 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-[#41365D]">
        <div className="bg-[#332956]/80 border border-[#493D6A] rounded-lg p-4">
          <p className="text-sm text-violet-300 font-bold">
            Méthode d'Euler
          </p>
          <p className="text-xs text-indigo-200/70 mt-1">
            Prédiction des notes
          </p>
        </div>
      </div>

    </div>
  );
};

export default Sidebar;
