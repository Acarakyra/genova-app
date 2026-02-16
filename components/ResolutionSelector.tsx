
import React from 'react';
import type { Resolution } from '../types';

interface ResolutionSelectorProps {
  selectedResolution: Resolution;
  onResolutionChange: (resolution: Resolution) => void;
  isDisabled: boolean;
}

const RESOLUTIONS: { value: Resolution; label: string }[] = [
  { value: '720p', label: 'HD' },
  { value: '1080p', label: 'Full HD' },
];

const ResolutionSelector: React.FC<ResolutionSelectorProps> = ({ selectedResolution, onResolutionChange, isDisabled }) => {
  return (
    <div className="w-full">
      <h3 className="text-sm font-medium text-gray-300 mb-2">Resolusi Video</h3>
      <div className="grid grid-cols-2 gap-3">
        {RESOLUTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => onResolutionChange(value)}
            disabled={isDisabled}
            className={`
              flex flex-col items-center justify-center
              px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
              ${selectedResolution === value
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700
            `}
          >
            <div className="font-bold">{value}</div>
            <div className="text-xs">{label}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ResolutionSelector;
