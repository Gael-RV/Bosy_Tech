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
    <div className="w-64 bg-linear-to-b from-[#38B8B5] via-[#3CA5C7] to-[#4C7EF5] border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-100">Bôsy_Tech</h1>
        <p className="text-sm text-white mt-1">Système de gestion académique</p>
      </div>
      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-500'
                  : 'text-gray-100 hover:bg-gray-50/30 hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gray-100/80 rounded-lg p-4">
          <p className="text-sm text-indigo-600 font-bold">Méthode d'Euler</p>
          <p className="text-xs text-indigo-500 mt-1">Prédiction des notes</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;