
import React from 'react';
import { Search } from 'lucide-react';
import Mdg from '../assets/mdg.png';
import Logo from '../assets/logo.png';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-[#17152F] via-[#211B45] to-[#302052] border-b border-[#41365D] px-6 py-4">
      <div className="flex items-center justify-between">
        
        <div className="flex items-center flex-1">
          <div className="relative w-96">
            <Search className="w-5 h-5 text-indigo-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher un étudiant, une matière..."
              className="w-full pl-10 pr-4 py-2 bg-[#292344] text-white placeholder-indigo-300/60 border border-[#493D6A] rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center ">
          <img src={Mdg} alt="Logo de l'application" className="w-10 h-10" />

          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          </button>

          <div className="flex items-center space-x-1 border-l border-[#493D6A] pl-1">
            <div className="w-10 h-10 bg-[#332956] rounded-full flex items-center justify-center">
              <img src={Logo} alt="Logo de l'application" className="w-25 h-20" />
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;
