import React from 'react';
import type { View } from '../App';
import FilmIcon from './icons/FilmIcon';
import ImageIcon from './icons/ImageIcon';
import InfoIcon from './icons/InfoIcon';

interface BottomNavProps {
  activeView: View;
  setActiveView: (view: View) => void;
  onShowToS: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView, onShowToS }) => {
  const navItems = [
    { view: 'image' as View, label: 'Gambar', icon: ImageIcon },
    { view: 'video' as View, label: 'Video', icon: FilmIcon },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 h-24 bg-gray-900/70 backdrop-blur-md border-t border-gray-700 flex justify-around items-start pt-3">
      {navItems.map(({ view, label, icon: Icon }) => {
        const isActive = activeView === view;
        return (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`flex flex-col items-center gap-1 w-20 text-xs font-medium transition-colors ${
              isActive ? 'text-indigo-400' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Icon className={`w-6 h-6 mb-1 ${isActive ? 'text-indigo-400' : 'text-gray-500'}`} />
            <span>{label}</span>
            {isActive && <div className="w-10 h-1 bg-indigo-500 rounded-full mt-1"></div>}
          </button>
        );
      })}
       <button
        onClick={onShowToS}
        className="flex flex-col items-center gap-1 w-20 text-xs font-medium text-gray-400 hover:text-white transition-colors"
      >
        <InfoIcon className="w-6 h-6 mb-1 text-gray-500" />
        <span>Info</span>
      </button>
    </nav>
  );
};

export default BottomNav;