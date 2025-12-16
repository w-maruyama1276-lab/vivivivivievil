
import React from 'react';
import type { Tab } from '../types';
import { HomeIcon, BookIcon, MagicIcon } from './icons';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const NavItem: React.FC<{ icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }> = ({ icon, label, isActive, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ease-in-out">
    <div className={`transform transition-transform duration-200 ${isActive ? 'scale-110 -translate-y-1' : ''}`}>
      {icon}
    </div>
    <span className={`text-xs mt-1 transition-all ${isActive ? 'font-bold text-[#007BFF]' : 'text-gray-500'}`}>{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="h-20 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] rounded-t-2xl flex justify-around items-center">
      <NavItem
        icon={<HomeIcon className={`w-7 h-7 ${activeTab === 'Home' ? 'text-[#007BFF]' : 'text-gray-400'}`} />}
        label="マイ水槽"
        isActive={activeTab === 'Home'}
        onClick={() => setActiveTab('Home' as Tab)}
      />
      <NavItem
        icon={<BookIcon className={`w-7 h-7 ${activeTab === 'Encyclopedia' ? 'text-[#007BFF]' : 'text-gray-400'}`} />}
        label="図鑑"
        isActive={activeTab === 'Encyclopedia'}
        onClick={() => setActiveTab('Encyclopedia' as Tab)}
      />
      <NavItem
        icon={<MagicIcon className={`w-7 h-7 ${activeTab === 'Ebinator' ? 'text-[#007BFF]' : 'text-gray-400'}`} />}
        label="エビネーター"
        isActive={activeTab === 'Ebinator'}
        onClick={() => setActiveTab('Ebinator' as Tab)}
      />
    </nav>
  );
};

export default BottomNav;
