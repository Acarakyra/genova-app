
import React from 'react';

interface ImageCountSelectorProps {
  selectedCount: number;
  onCountChange: (count: number) => void;
  isDisabled: boolean;
}

const COUNTS = [1, 2, 3, 4];

const ImageCountSelector: React.FC<ImageCountSelectorProps> = ({ selectedCount, onCountChange, isDisabled }) => {
  return (
    <div className="w-full">
      <h3 className="text-sm font-medium text-gray-300 mb-2">Jumlah Gambar</h3>
      <div className="grid grid-cols-4 gap-3">
        {COUNTS.map((count) => (
          <button
            key={count}
            type="button"
            onClick={() => onCountChange(count)}
            disabled={isDisabled}
            className={`
              flex flex-col items-center justify-center
              px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
              ${selectedCount === count
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700
            `}
          >
            <div className="text-2xl font-bold">{count}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ImageCountSelector;