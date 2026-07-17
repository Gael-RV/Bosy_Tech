import React from 'react';
import { Search } from 'lucide-react';
import Mdg from '../assets/mdg.png';
import Logo from '../assets/logo.png';

const Header = () => {
  return (
    <header className="bg-[#47BBBD] border-b border-gray-500 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center flex-1">
          <div className="relative w-96">
            <Search className="w-5 h-5 text-indigo-700 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher un étudiant, une matière..."
              className="w-full pl-10 pr-4 py-2 bg-indigo-50 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex items-center space-x-0.2">
          
          <img src={Mdg} alt="Logo de l'application" className="w-10 h-10" />
            
          
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            
          </button>
          <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
            <img src={Logo} alt="Logo de l'application" className="w-14 h-11" />
            </div>
            
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;