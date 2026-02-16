
import React from 'react';
import MagicWandIcon from './icons/MagicWandIcon';
import EditIcon from './icons/EditIcon';

type ImageModel = 'imagen-4.0-generate-001' | 'gemini-2.5-flash-image-preview';

interface ImageModelSelectorProps {
  selectedModel: ImageModel;
  onModelChange: (model: ImageModel) => void;
  isDisabled: boolean;
}

const MODELS = [
  {
    id: 'gemini-2.5-flash-image-preview' as ImageModel,
    name: 'Nano Banana',
    description: 'Edit gambar. Hasilkan hingga 4 variasi dengan sudut kamera berbeda.',
    icon: EditIcon,
  },
  {
    id: 'imagen-4.0-generate-001' as ImageModel,
    name: 'Imagen',
    description: 'Hasilkan hingga 4 gambar baru dari teks.',
    icon: MagicWandIcon,
  },
];

const ImageModelSelector: React.FC<ImageModelSelectorProps> = ({ selectedModel, onModelChange, isDisabled }) => {
  return (
    <div className="w-full">
      <h3 className="text-sm font-medium text-gray-300 mb-2">Model Gambar</h3>
      <div className="grid grid-cols-2 gap-3">
        {MODELS.map((model) => (
          <button
            key={model.id}
            type="button"
            onClick={() => onModelChange(model.id)}
            disabled={isDisabled}
            className={`
              flex items-start text-left
              p-4 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
              ${selectedModel === model.id
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700
            `}
          >
            <model.icon className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
            <div>
              <div className="font-bold">{model.name}</div>
              <div className="text-xs opacity-80">{model.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ImageModelSelector;
