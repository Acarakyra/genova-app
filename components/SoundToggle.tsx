
import React from 'react';

interface SoundToggleProps {
  isEnabled: boolean;
  onToggle: (enabled: boolean) => void;
  isDisabled: boolean;
}

const SoundToggle: React.FC<SoundToggleProps> = ({ isEnabled, onToggle, isDisabled }) => {
  return (
    <div className="w-full">
        <h3 className="text-sm font-medium text-gray-300 mb-2">Audio</h3>
        <button
            type="button"
            role="switch"
            aria-checked={isEnabled}
            onClick={() => onToggle(!isEnabled)}
            disabled={isDisabled}
            className={`
                relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
                ${isEnabled ? 'bg-indigo-600' : 'bg-gray-600'}
                ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
        >
            <span className="sr-only">Enable Sound</span>
            <span
                className={`
                    inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200 ease-in-out
                    ${isEnabled ? 'translate-x-6' : 'translate-x-1'}
                `}
            />
        </button>
        <p className="text-xs text-gray-500 mt-1">Sertakan audio yang dihasilkan AI dalam video Anda.</p>
    </div>
  );
};

export default SoundToggle;
