import React from 'react';
import type { AspectRatio } from '../types';

interface AspectRatioSelectorProps {
  selectedRatio: AspectRatio;
  onRatioChange: (ratio: AspectRatio) => void;
  isDisabled: boolean;
  ratios: { value: AspectRatio; label: string }[];
}

const AspectRatioIcon: React.FC<{ ratio: AspectRatio }> = ({ ratio }) => {
  const getRectProps = () => {
    switch (ratio) {
      case '16:9':
        // A wide rectangle
        return { width: 20, height: 11.25, x: 2, y: 6.375 };
      case '9:16':
        // A tall rectangle
        return { width: 11.25, height: 20, x: 6.375, y: 2 };
      case '1:1':
        // A square
        return { width: 16, height: 16, x: 4, y: 4 };
      case '3:4':
        // A portrait rectangle, taller than wide
        return { width: 13.5, height: 18, x: 5.25, y: 3 };
      default:
        // Should not happen
        return { width: 0, height: 0, x: 0, y: 0 };
    }
  };

  const rectProps = getRectProps();

  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      className="mb-1"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect {...rectProps} rx="1.5" ry="1.5" />
    </svg>
  );
};


const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedRatio, onRatioChange, isDisabled, ratios }) => {
  return (
    <div className="w-full">
      <h3 className="text-sm font-medium text-gray-300 mb-2">Rasio Aspek</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ratios.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => onRatioChange(value)}
            disabled={isDisabled}
            className={`
              flex flex-col items-center justify-center
              px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
              ${selectedRatio === value 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700
            `}
          >
            <AspectRatioIcon ratio={value} />
            <div className="font-bold">{value}</div>
            <div className="text-xs">{label}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AspectRatioSelector;