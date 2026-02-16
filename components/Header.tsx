import React from 'react';
import GenovaIcon from './icons/GenovaIcon';
import LogoutIcon from './icons/LogoutIcon';
import KeyIcon from './icons/KeyIcon';

interface HeaderProps {
  email: string;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ email, onLogout }) => {
  return (
    <header className="w-full py-6 relative">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-4">
          <GenovaIcon className="w-12 h-12 text-white" />
          <h1 className="text-5xl font-bold text-white tracking-widest">GENOVA</h1>
        </div>
        <p className="mt-3 text-base text-gray-400">
          Genova adalah tools berbasis AI yang dirancang khusus untuk membantu kamu membuat konten gambar dan video dengan cepat, mudah, dan berkualitas tinggi.
        </p>
      </div>
      <div className="absolute top-6 right-0 flex items-center gap-2">
          <span className="text-gray-300 text-sm hidden sm:block">
              <span className="font-bold">{email}</span>
          </span>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-300 bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors"
            aria-label="Logout"
          >
            <LogoutIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
      </div>
    </header>
  );
};

export default Header;